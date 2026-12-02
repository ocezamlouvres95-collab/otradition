import { json, clean, rid, parisNow, ensureDb, loadAll, rateHit, clientIp } from '../lib/util.js';
import { quote } from '../lib/pricing.js';
import { activate } from '../lib/orders.js';
import { stripeOn, createSession } from '../lib/stripe.js';
import { pushSheet } from '../lib/sheet.js';
import { slotOk, heureStr } from '../lib/service.js';
export async function onRequestPost({ request, env, waitUntil }) {
  await ensureDb(env);
  const raw = await request.text();
  if (raw.length > 60000) return json({ ok: false, error: 'Requête trop volumineuse' }, 413);
  let b; try { b = JSON.parse(raw); } catch { return json({ ok: false, error: 'Requête invalide' }, 400); }
  if (b.website) return json({ ok: true, token: 'x' });
  const { catalog, settings, promos } = await loadAll(env);
  if (!settings.open) return json({ ok: false, error: settings.closedMsg || 'Commandes fermées.' }, 403);
  const now = parisNow(), q = quote({ catalog, promos, settings }, b, now);
  if (!q.ok) return json(q, 400);
  if (b.dry) return json({ ok: true, subtotal: q.subtotal, discount: q.discount, promo: q.promo && q.promo.n, fee: q.fee, total: q.total, codeMsg: q.codeMsg });
  if (await rateHit(env, 'ord:' + clientIp(request), 600000, 6)) return json({ ok: false, error: 'Trop de commandes, réessayez dans quelques minutes.' }, 429);
  const prenom = clean(b.prenom, 40), tel = clean(b.telephone, 20);
  if (!prenom || !/^[0-9 +().-]{6,20}$/.test(tel)) return json({ ok: false, error: 'Nom ou téléphone invalide' }, 400);
  const mode = q.mode, adresse = mode === 'LIVRAISON' ? clean(b.adresse, 120) : '', cp = mode === 'LIVRAISON' ? clean(b.code_postal, 10) : '';
  if (mode === 'LIVRAISON' && !adresse) return json({ ok: false, error: 'Adresse de livraison manquante' }, 400);
  const card = b.pay === 'CARTE';
  if (card && !(stripeOn(env) && settings.payOnline)) return json({ ok: false, error: 'Paiement en ligne indisponible' }, 400);
  if (!card && !settings.payOnSite) return json({ ok: false, error: 'Le paiement sur place est désactivé : payez par carte.' }, 400);
  const hSel = clean(b.heure_souhaitee, 30), dSel = /^\d{4}-\d{2}-\d{2}$/.test(b.date_livraison || '') ? b.date_livraison : '';
  const slot = (settings.slots || []).find(s => s.n === hSel);
  if (!slot || !dSel || !slotOk(dSel, hSel, now)) return json({ ok: false, error: 'Livraison du vendredi 12h au dimanche 22h, au moins 45 minutes après la commande : choisissez un jour et un créneau.' }, 400);
  const hTxt = heureStr(dSel, hSel);
  { const c = await env.DB.prepare("SELECT COUNT(*) n FROM orders WHERE heure=? AND status!='ANNULEE'").bind(hTxt).first(); if (c.n >= slot.max) return json({ ok: false, error: 'Ce créneau est complet, choisissez-en un autre.' }, 409); }
  const id = 'o' + rid(10), token = rid(16), ts = Date.now();
  const stmts = [env.DB.prepare(`INSERT INTO orders(id,token,num,day,hour,ts,updated,status,mode,prenom,telephone,adresse,code_postal,heure,remarque,lines,subtotal,discount,fee,total,promo,pay_pref,paid,printed) VALUES(?,?,NULL,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,0,0)`)
    .bind(id, token, now.day, now.hour, ts, ts, card ? 'ATTENTE_PAIEMENT' : 'NOUVELLE', mode, prenom, tel, adresse, cp, hTxt, clean(b.remarque, 150), JSON.stringify(q.lines), q.subtotal, q.discount, q.fee, q.total, q.promo ? q.promo.n : null, card ? 'CARTE' : 'SUR_PLACE')];
  for (const l of q.lines) stmts.push(env.DB.prepare('INSERT INTO lines_stat(order_id,item_id,name,cat,qty,total) VALUES(?,?,?,?,?,?)').bind(id, l.id, l.label, l.cat, l.qty, l.total));
  await env.DB.batch(stmts);
  if (env.SHEET_WEBHOOK) { const p = pushSheet(env, { day: now.day, hm: now.hm, prenom, telephone: tel, adresse, commune: cp, mode, heure: hSel, livraison: dSel, remarque: clean(b.remarque, 150), pay: card ? 'CARTE' : 'SUR_PLACE', subtotal: q.subtotal / 100, discount: q.discount / 100, fee: q.fee / 100, total: q.total / 100, lines: q.lines.map(l => ({ id: l.id, label: l.label, qty: l.qty, unit: l.unit / 100, total: l.total / 100, options: l.detail.join(' | ') })) }); waitUntil ? waitUntil(p) : p; }
  if (Math.random() < 0.01) env.DB.prepare("UPDATE orders SET prenom='Anonymisé', telephone='', adresse='', code_postal='', remarque='' WHERE ts<? AND telephone!=''").bind(Date.now() - 3 * 365 * 864e5).run().catch(() => { });
  if (!card) { await activate(env, id); const o = await env.DB.prepare('SELECT num FROM orders WHERE id=?').bind(id).first(); return json({ ok: true, token, num: o.num, total: q.total }); }
  try {
    const s = await createSession(env, { id, token, total: q.total }, new URL(request.url).origin);
    await env.DB.prepare('UPDATE orders SET stripe_session=? WHERE id=?').bind(s.id, id).run();
    return json({ ok: true, token, url: s.url, total: q.total });
  } catch (e) {
    await env.DB.batch([env.DB.prepare('DELETE FROM lines_stat WHERE order_id=?').bind(id), env.DB.prepare('DELETE FROM orders WHERE id=?').bind(id)]);
    return json({ ok: false, error: 'Paiement indisponible : ' + e.message }, 502);
  }
}
