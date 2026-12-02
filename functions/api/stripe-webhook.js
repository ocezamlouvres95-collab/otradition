import { json, ensureDb } from '../lib/util.js';
import { verifySignature } from '../lib/stripe.js';
import { markPaid } from '../lib/orders.js';
export async function onRequestPost({ request, env }) {
  const raw = await request.text();
  if (!(await verifySignature(env, raw, request.headers.get('stripe-signature')))) return json({ ok: false }, 400);
  await ensureDb(env);
  let ev; try { ev = JSON.parse(raw); } catch { return json({ ok: false }, 400); }
  if (ev.type === 'checkout.session.completed' || ev.type === 'checkout.session.async_payment_succeeded') {
    const s = ev.data.object, id = s.client_reference_id || (s.metadata && s.metadata.order_id);
    if (id && s.payment_status === 'paid') { const o = await env.DB.prepare('SELECT total FROM orders WHERE id=?').bind(id).first(); if (o && o.total === s.amount_total && s.currency === 'eur') await markPaid(env, id, 'CARTE'); }
  }
  return json({ ok: true });
}
