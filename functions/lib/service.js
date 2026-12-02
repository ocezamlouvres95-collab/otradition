/* Jours et horaires de livraison : du vendredi 12h au dimanche 22h, commande au moins 45 min avant le créneau. */
export const DAYS = [5, 6, 0], LEAD = 45, OPEN_FRI = 12 * 60, CLOSE_SUN = 22 * 60;
const WD = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
const WDL = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const MO = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const mins = s => { const m = /^(\d{1,2})h(\d{2})$/.exec(s); return m ? +m[1] * 60 + +m[2] : NaN; };
const dow = d => new Date(d + 'T12:00:00Z').getUTCDay();
export function slotOk(day, name, now) {
  const w = dow(day); if (!DAYS.includes(w)) return false;
  const [a, b] = String(name).split('-').map(mins); if (isNaN(a) || isNaN(b)) return false;
  if (w === 5 && a < OPEN_FRI) return false;
  if (w === 0 && b > CLOSE_SUN) return false;
  const [y, m, d] = day.split('-').map(Number), [ny, nm, nd] = now.day.split('-').map(Number);
  return Date.UTC(y, m - 1, d, 0, a) - Date.UTC(ny, nm - 1, nd, now.hour, +now.hm.split(':')[1]) >= LEAD * 60000;
}
export const heureStr = (day, slot) => `${WD[dow(day)]} ${day.slice(8)}/${day.slice(5, 7)} · ${slot}`;
/** Prochains vendredis, samedis et dimanches (14 jours) avec leurs créneaux encore réservables. */
export function upcoming(slots, now, days = 14) {
  const out = [], [ny, nm, nd] = now.day.split('-').map(Number);
  for (let i = 0; i < days; i++) {
    const dt = new Date(Date.UTC(ny, nm - 1, nd + i, 12)), day = dt.toISOString().slice(0, 10);
    if (!DAYS.includes(dt.getUTCDay())) continue;
    const sl = slots.filter(s => slotOk(day, s.n, now));
    if (sl.length) out.push({ d: day, label: `${WDL[dt.getUTCDay()]} ${dt.getUTCDate()} ${MO[dt.getUTCMonth()]}`, slots: sl });
  }
  return out;
}
