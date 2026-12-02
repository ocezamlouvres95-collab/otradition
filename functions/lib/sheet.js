/* Lecture du Google Sheet "DB OTradition" (onglets PRODUITS, LIVRAISON_PALIERS, CRENEAUX) + envoi des commandes vers le Sheet. */
export function csv(t) {
  const rows = []; let r = [], f = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { r.push(f); f = ''; }
    else if (c === '\n') { r.push(f); rows.push(r); r = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f !== '' || r.length) { r.push(f); rows.push(r); }
  return rows;
}
const price = s => { const n = parseFloat(String(s ?? '').replace(/[^\d,.-]/g, '').replace(',', '.')); return Number.isFinite(n) ? n : 0; };
const yes = s => /^(oui|true|1|x)$/i.test(String(s ?? '').trim());
const title = s => s.trim().replace(/\p{L}+/gu, w => w[0].toUpperCase() + w.slice(1));
const head = (rows, need) => { const i = rows.findIndex(r => need.every(k => r.map(x => x.trim()).includes(k))); if (i < 0) return null; const h = {}; rows[i].forEach((x, j) => { h[x.trim()] = j; }); return { i, h }; };
const LBL = { couscous_indiv: 'Nos couscous', partage: 'Nos formules à partager', dessert: 'Nos desserts', boisson: 'Nos boissons' };

export function buildCatalog(rows) {
  const H = head(rows, ['id', 'nom', 'categorie', 'prix']); if (!H) return null;
  const cats = [], items = [];
  for (let k = H.i + 1; k < rows.length; k++) {
    const r = rows[k], g = n => (r[H.h[n]] ?? '').trim();
    if (!g('id') || g('id') === 'id') break;                       // fin du 1er bloc (le 2e en-tête arrête la lecture)
    const c = g('categorie').replace(/[^A-Za-z0-9_-]/g, '');
    if (!c || !g('nom')) continue;
    if (!cats.find(x => x.id === c)) cats.push({ id: c, n: LBL[c] || title(c.replace(/_/g, ' ')), on: true });
    const d = g('description'), groups = [];
    const m = d.match(/(\d)\s*viandes?\s+au\s+choix/i), nb = m ? +m[1] : (/viandes\s*\(/i.test(d) ? 3 : 0);
    for (let i = 1; i <= nb; i++) groups.push({ id: 'v' + i, t: 'Viande ' + i, type: 'single', min: 1, max: 1, list: 'viandes' });
    if (/miel ou nutella/i.test(d)) groups.push({ id: 'gar', t: 'Garniture', type: 'single', min: 1, max: 1, list: 'garniture' });
    items.push({ id: g('id').replace(/[^A-Za-z0-9_-]/g, ''), n: g('nom'), c, p: price(g('prix')), d: d.slice(0, 300), inc: c === 'dessert' ? ['Thé offert'] : [], on: g('disponible') === '' || yes(g('disponible')), img: 0, groups, s: items.length });
  }
  if (!items.length) return null;
  return { v: 1, cats, items, lists: { viandes: { n: 'Viandes', ch: ['Poulet', 'Merguez', 'Boulettes'].map(n => ({ n, p: 0 })) }, garniture: { n: 'Garniture', ch: ['Miel', 'Nutella'].map(n => ({ n, p: 0 })) } } };
}
export function buildZones(rows) {
  const H = head(rows, ['code', 'communes', 'min_commande', 'frais']); if (!H) return [];
  return rows.slice(H.i + 1).filter(r => r[0] && yes(r[H.h.actif])).map(r => ({
    n: (r[H.h.libelle] || r[0]).trim(), communes: [...new Set(String(r[H.h.communes] || '').split(';').map(x => x.trim()).filter(Boolean).map(title))],
    min: price(r[H.h.min_commande]), fee: price(r[H.h.frais]), free: price(r[H.h.gratuit_des]),
  })).filter(z => z.communes.length);
}
export function buildSlots(rows) {
  const H = head(rows, ['creneau', 'max_commandes']); if (!H) return [];
  return rows.slice(H.i + 1).map(r => ({ n: (r[H.h.creneau] || '').trim(), max: parseInt(r[H.h.max_commandes]) || 0 })).filter(s => /^\d{1,2}h\d{2}-\d{1,2}h\d{2}$/.test(s.n) && s.max > 0);
}

let cache = { t: 0, v: null };
const tab = async (env, name) => {
  const r = await fetch(`https://docs.google.com/spreadsheets/d/${env.SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(name)}`, { cf: { cacheTtl: 30 } });
  if (!r.ok) throw new Error(name + ' ' + r.status);
  return csv(await r.text());
};
/** Données du Sheet (cache 60 s). null si SHEET_ID absent ou Sheet inaccessible -> le site utilise alors la base interne. */
export async function sheetData(env) {
  if (!env.SHEET_ID) return null;
  if (cache.v && Date.now() - cache.t < 60000) return cache.v;
  try {
    const [p, z, c] = await Promise.all([tab(env, 'PRODUITS'), tab(env, 'LIVRAISON_PALIERS').catch(() => []), tab(env, 'CRENEAUX').catch(() => [])]);
    const catalog = buildCatalog(p); if (!catalog) throw new Error('PRODUITS vide');
    cache = { t: Date.now(), v: { catalog, zones: buildZones(z), slots: buildSlots(c) } };
  } catch (e) { cache.t = Date.now() - 50000; }   // on garde la dernière version valide, nouvel essai dans 10 s
  return cache.v;
}
/** Envoie une commande au Sheet via l'Apps Script (google-sheet/apps-script.gs). Sans effet si SHEET_WEBHOOK absent. */
export async function pushSheet(env, o) {
  if (!env.SHEET_WEBHOOK) return;
  try { await fetch(env.SHEET_WEBHOOK, { method: 'POST', headers: { 'content-type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ secret: env.SHEET_SECRET || '', ...o }) }); } catch { }
}
