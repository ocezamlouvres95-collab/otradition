import { json, ensureDb, loadAll, parisNow } from '../lib/util.js';
import { promoWindow } from '../lib/pricing.js';
import { upcoming, heureStr } from '../lib/service.js';
import { stripeOn } from '../lib/stripe.js';
export async function onRequestGet({ env }) {
  await ensureDb(env);
  const { catalog, settings: s, promos } = await loadAll(env);
  const now = parisNow(), cats = catalog.cats.filter(c => c.on !== false), ids = new Set(cats.map(c => c.id));
  const items = catalog.items.filter(i => i.on !== false && ids.has(i.c)).sort((a, b) => (a.s || 0) - (b.s || 0));
  const cnt = {}; for (const r of (await env.DB.prepare("SELECT heure,COUNT(*) n FROM orders WHERE status!='ANNULEE' AND heure LIKE '%·%' GROUP BY heure").all()).results) cnt[r.heure] = r.n;
  const dates = upcoming(s.slots || [], now).map(x => ({ d: x.d, label: x.label, slots: x.slots.map(sl => ({ n: sl.n, full: (cnt[heureStr(x.d, sl.n)] || 0) >= sl.max })) }));
  return json({ ok: true, cats, lists: catalog.lists, items,
    promos: promos.filter(p => !p.code && p.banner && promoWindow(p, now)).map(p => ({ n: p.n, d: p.d })),
    shop: { name: s.name, address: s.address, phone: s.phone, whatsapp: s.whatsapp, open: s.open, closedMsg: s.closedMsg, prep: s.prep, fee: s.fee, freeFeeFrom: s.freeFeeFrom, minDelivery: s.minDelivery, zones: s.zones, dates, payOnline: s.payOnline && stripeOn(env), payOnSite: s.payOnSite } });
}
