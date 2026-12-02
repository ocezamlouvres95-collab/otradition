import { parisNow } from './util.js';
export const ACTIVE = ['NOUVELLE', 'EN_PREPARATION', 'PRETE'];
export const STATUSES = ['ATTENTE_PAIEMENT', 'NOUVELLE', 'EN_PREPARATION', 'PRETE', 'LIVREE', 'ANNULEE'];
export const rowToOrder = r => ({ ...r, lines: JSON.parse(r.lines || '[]'), paid: !!r.paid, printed: !!r.printed });
export async function activate(env, id) {
  const cur = await env.DB.prepare('SELECT num FROM orders WHERE id=?').bind(id).first();
  if (!cur || cur.num) return;
  const { day, hour } = parisNow();
  const r = await env.DB.prepare('INSERT INTO counters(day,n) VALUES(?,1) ON CONFLICT(day) DO UPDATE SET n=n+1 RETURNING n').bind(day).first();
  await env.DB.prepare('UPDATE orders SET num=?, day=?, hour=?, ts=? WHERE id=? AND num IS NULL').bind(r.n, day, hour, Date.now(), id).run();
}
export async function markPaid(env, id, method) {
  const now = Date.now();
  const r = await env.DB.prepare("UPDATE orders SET paid=1, paid_at=?, pay_method=?, updated=?, status=CASE WHEN status='ATTENTE_PAIEMENT' THEN 'NOUVELLE' ELSE status END WHERE id=? AND paid=0 AND status!='ANNULEE'").bind(now, method, now, id).run();
  if (r.meta.changes === 1) await activate(env, id);
  return r.meta.changes === 1;
}
