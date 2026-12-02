import { cents, clean, num } from './util.js';

const inHours = (p, hm) => !p.h1 || !p.h2 || (p.h1 <= p.h2 ? hm >= p.h1 && hm <= p.h2 : hm >= p.h1 || hm <= p.h2);
/** Fenêtre de validité d'une promo (dates, jours, heures, mode) — hors code, hors minimum. */
export function promoWindow(p, ctx) {
  if (!p.on) return false;
  if (p.from && ctx.day < p.from) return false;
  if (p.to && ctx.day > p.to) return false;
  if (p.days && p.days.length && !p.days.includes(ctx.dow)) return false;
  if (!inHours(p, ctx.hm)) return false;
  if (ctx.mode && p.mode && p.mode !== 'ALL' && p.mode !== ctx.mode) return false;
  return true;
}
export const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const findZone = (z, v) => (z || []).find(x => x.communes.some(c => norm(c) === norm(v)));
const eur = c => (c / 100).toFixed(2).replace('.', ',') + ' €';

/**
 * Calcule un panier de façon autoritaire (centimes). body = { items:[{id,qty,sel:{groupId:[noms]},note}], mode, code }
 */
export function quote({ catalog, promos, settings }, body, ctx) {
  const items = new Map(catalog.items.map(i => [i.id, i]));
  const catOn = new Map(catalog.cats.map(c => [c.id, c.on !== false]));
  if (!Array.isArray(body.items) || !body.items.length || body.items.length > 30) return { ok: false, error: 'Panier vide ou invalide' };
  const lines = []; let subtotal = 0;
  for (const it of body.items) {
    const ref = items.get(String(it.id));
    if (!ref || ref.on === false || !catOn.get(ref.c)) return { ok: false, error: 'Article indisponible : ' + clean(it.n || it.id, 60) };
    const qty = Math.max(1, Math.min(20, parseInt(it.qty) || 1));
    let unit = cents(ref.p); const detail = []; const selMap = {};
    for (const g of ref.groups || []) {
      const ch = g.list ? (catalog.lists[g.list]?.ch || []) : (g.ch || []);
      const price = new Map(ch.map(c => [c.n, cents(c.p)]));
      const raw = it.sel && it.sel[g.id];
      const sel = [...new Set((Array.isArray(raw) ? raw : []).map(String))];
      if (sel.some(s => !price.has(s))) return { ok: false, error: 'Choix invalide : ' + g.t };
      const max = g.type === 'single' ? 1 : (g.max ?? 99), min = g.min ?? (g.type === 'single' ? 1 : 0);
      if (sel.length < min || sel.length > max) return { ok: false, error: `À compléter : ${g.t.replace(/\s*\(.*\)\s*$/, '')} (${ref.n})` };
      for (const s of sel) unit += price.get(s);
      selMap[g.id] = sel;
      const t = g.t.replace(/\s*\(.*\)\s*$/, '');
      if (sel.length) detail.push(t + ' : ' + sel.join(', ')); else if (g.empty) detail.push(g.empty);
    }
    const note = clean(it.note, 100);
    const total = unit * qty; subtotal += total;
    lines.push({ id: ref.id, label: ref.n, cat: ref.c, qty, unit, total, inc: ref.inc || [], detail, note, sel: selMap });
  }
  const mode = 'LIVRAISON';   // livraison uniquement
  const zn = mode === 'LIVRAISON' ? findZone(settings.zones, body.code_postal) : null;
  if (mode === 'LIVRAISON' && (settings.zones || []).length && !zn) return { ok: false, error: 'Commune non desservie : choisissez une commune de la liste.' };
  const freeFrom = zn ? zn.free : settings.freeFeeFrom, minDel = zn ? zn.min : settings.minDelivery;
  let fee = mode === 'LIVRAISON' ? cents(zn ? zn.fee : settings.fee) : 0;

  /* promotions : une seule, la plus avantageuse */
  const code = clean(body.code, 30).toUpperCase();
  let best = null, codeFound = false, codeMsg = '';
  const c2 = { ...ctx, mode };
  for (const p of promos) {
    const pc = (p.code || '').trim().toUpperCase();
    if (pc) { if (!code || pc !== code) continue; codeFound = true; }
    if (!promoWindow(p, c2)) { if (pc) codeMsg = "Ce code n'est pas valable actuellement."; continue; }
    if (p.min && subtotal < cents(p.min)) { if (pc) codeMsg = 'Minimum de commande : ' + eur(cents(p.min)); continue; }
    const tg = p.t || [];
    const base = p.scope === 'CAT' ? lines.filter(l => tg.includes(l.cat)).reduce((s, l) => s + l.total, 0)
      : p.scope === 'ITEM' ? lines.filter(l => tg.includes(l.id)).reduce((s, l) => s + l.total, 0) : subtotal;
    let disc = 0;
    if (p.type === 'PERCENT') disc = Math.round(base * Math.min(100, num(p.value)) / 100);
    else if (p.type === 'AMOUNT') disc = Math.min(base, cents(p.value));
    else if (p.type === 'FEEOFF') disc = fee;
    if (disc > 0 && (!best || disc > best.disc)) { best = { id: p.id, n: p.n, disc, type: p.type, viaCode: !!pc }; codeMsg = pc ? '' : codeMsg; }
    else if (pc && !best) codeMsg = "Ce code ne s'applique pas à votre panier.";
  }
  if (code && !codeFound) codeMsg = 'Code promo inconnu.';
  const discount = best ? best.disc : 0;
  const net = subtotal - (best && best.type !== 'FEEOFF' ? discount : 0);
  if (freeFrom > 0 && net >= cents(freeFrom)) { fee = 0; if (best && best.type === 'FEEOFF') return finish(); }
  function finish() { return { ok: true, lines, subtotal, discount: best && best.type === 'FEEOFF' ? 0 : discount, promo: best && best.type === 'FEEOFF' ? null : (best ? { id: best.id, n: best.n } : null), fee, total: subtotal + fee, mode, codeMsg }; }
  if (mode === 'LIVRAISON' && minDel > 0 && net < cents(minDel)) return { ok: false, error: 'Minimum de commande pour la livraison : ' + eur(cents(minDel)) };
  return { ok: true, lines, subtotal, discount, promo: best ? { id: best.id, n: best.n } : null, fee, total: subtotal - discount + fee, mode, codeMsg };
}
