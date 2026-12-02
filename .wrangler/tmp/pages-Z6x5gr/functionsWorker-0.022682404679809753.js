var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// lib/seed.js
var seed_default = { "catalog": { "v": 1, "cats": [{ "id": "couscous_indiv", "n": "Nos couscous", "on": true }, { "id": "partage", "n": "Nos formules \xE0 partager", "on": true }, { "id": "dessert", "n": "Nos desserts", "on": true }, { "id": "boisson", "n": "Nos boissons", "on": true }], "items": [{ "id": "P01", "n": "O\u2019V\xE9g\xE9tal", "c": "couscous_indiv", "p": 9, "d": "Semoule + sauce + l\xE9gumes", "inc": [], "on": true, "img": 0, "groups": [], "s": 0 }, { "id": "P02", "n": "O\u2019Poulet", "c": "couscous_indiv", "p": 12, "d": "Semoule + sauce + l\xE9gumes + cuisse de poulet", "inc": [], "on": true, "img": 0, "groups": [], "s": 1 }, { "id": "P03", "n": "O\u2019Boulettes", "c": "couscous_indiv", "p": 12, "d": "Semoule + sauce + l\xE9gumes + boulettes de viande", "inc": [], "on": true, "img": 0, "groups": [], "s": 2 }, { "id": "P04", "n": "O\u2019Merguez", "c": "couscous_indiv", "p": 12, "d": "Semoule + sauce + l\xE9gumes + merguez", "inc": [], "on": true, "img": 0, "groups": [], "s": 3 }, { "id": "P05", "n": "O\u2019Duo", "c": "couscous_indiv", "p": 15, "d": "Semoule + sauce + l\xE9gumes + 2 viandes au choix", "inc": [], "on": true, "img": 0, "groups": [{ "id": "v1", "t": "Viande 1", "type": "single", "min": 1, "max": 1, "list": "viandes" }, { "id": "v2", "t": "Viande 2", "type": "single", "min": 1, "max": 1, "list": "viandes" }], "s": 4 }, { "id": "P06", "n": "O\u2019Royal", "c": "couscous_indiv", "p": 17, "d": "Semoule + sauce + l\xE9gumes + 3 viandes au choix", "inc": [], "on": true, "img": 0, "groups": [{ "id": "v1", "t": "Viande 1", "type": "single", "min": 1, "max": 1, "list": "viandes" }, { "id": "v2", "t": "Viande 2", "type": "single", "min": 1, "max": 1, "list": "viandes" }, { "id": "v3", "t": "Viande 3", "type": "single", "min": 1, "max": 1, "list": "viandes" }], "s": 5 }, { "id": "P07", "n": "O\u2019Partage", "c": "partage", "p": 38, "d": "4 personnes \u2014 Semoule, sauce, l\xE9gumes, viandes (poulet, merguez, boulettes)", "inc": [], "on": true, "img": 0, "groups": [{ "id": "v1", "t": "Viande 1", "type": "single", "min": 1, "max": 1, "list": "viandes" }, { "id": "v2", "t": "Viande 2", "type": "single", "min": 1, "max": 1, "list": "viandes" }, { "id": "v3", "t": "Viande 3", "type": "single", "min": 1, "max": 1, "list": "viandes" }], "s": 6 }, { "id": "P08", "n": "O\u2019Familiale", "c": "partage", "p": 50, "d": "6 personnes \u2014 Semoule, sauce, l\xE9gumes, viandes (poulet, merguez, boulettes)", "inc": [], "on": true, "img": 0, "groups": [{ "id": "v1", "t": "Viande 1", "type": "single", "min": 1, "max": 1, "list": "viandes" }, { "id": "v2", "t": "Viande 2", "type": "single", "min": 1, "max": 1, "list": "viandes" }, { "id": "v3", "t": "Viande 3", "type": "single", "min": 1, "max": 1, "list": "viandes" }], "s": 7 }, { "id": "D01", "n": "O\u2019Cannelle", "c": "dessert", "p": 5, "d": "Semoule + sucre glace + raisins secs + amandes + cannelle", "inc": ["Th\xE9 offert"], "on": true, "img": 0, "groups": [], "s": 8 }, { "id": "D02", "n": "O\u2019Miel", "c": "dessert", "p": 5, "d": "Semoule + miel + amandes", "inc": ["Th\xE9 offert"], "on": true, "img": 0, "groups": [], "s": 9 }, { "id": "D03", "n": "O\u2019Mille Trou", "c": "dessert", "p": 5, "d": "Cr\xEApes aux mille trous + miel ou Nutella", "inc": ["Th\xE9 offert"], "on": true, "img": 0, "groups": [{ "id": "gar", "t": "Garniture", "type": "single", "min": 1, "max": 1, "list": "garniture" }], "s": 10 }, { "id": "B01", "n": "Coca-Cola", "c": "boisson", "p": 2, "d": "33cl", "inc": [], "on": true, "img": 0, "groups": [], "s": 11 }, { "id": "B02", "n": "Coca-Cola Z\xE9ro", "c": "boisson", "p": 2, "d": "33cl", "inc": [], "on": true, "img": 0, "groups": [], "s": 12 }, { "id": "B03", "n": "Oasis", "c": "boisson", "p": 2, "d": "33cl", "inc": [], "on": true, "img": 0, "groups": [], "s": 13 }, { "id": "B04", "n": "Poms", "c": "boisson", "p": 2, "d": "33cl", "inc": [], "on": true, "img": 0, "groups": [], "s": 14 }, { "id": "B05", "n": "Hawa\xEF", "c": "boisson", "p": 2, "d": "33cl", "inc": [], "on": true, "img": 0, "groups": [], "s": 15 }, { "id": "B06", "n": "Cristaline P\xEAche", "c": "boisson", "p": 2, "d": "50cl", "inc": [], "on": true, "img": 0, "groups": [], "s": 16 }, { "id": "B07", "n": "Cristaline Fraise", "c": "boisson", "p": 2, "d": "50cl", "inc": [], "on": true, "img": 0, "groups": [], "s": 17 }, { "id": "B08", "n": "Eau Cristaline", "c": "boisson", "p": 2, "d": "50cl", "inc": [], "on": true, "img": 0, "groups": [], "s": 18 }, { "id": "B09", "n": "San Pellegrino", "c": "boisson", "p": 2, "d": "50cl", "inc": [], "on": true, "img": 0, "groups": [], "s": 19 }, { "id": "B10", "n": "Th\xE9 (5 personnes)", "c": "boisson", "p": 5, "d": "Th\xE9 \xE0 la menthe pour 5 personnes", "inc": [], "on": true, "img": 0, "groups": [], "s": 20 }], "lists": { "viandes": { "n": "Viandes", "ch": [{ "n": "Poulet", "p": 0 }, { "n": "Merguez", "p": 0 }, { "n": "Boulettes", "p": 0 }] }, "garniture": { "n": "Garniture", "ch": [{ "n": "Miel", "p": 0 }, { "n": "Nutella", "p": 0 }] } } }, "settings": { "name": "O'Tradition", "address": "", "phone": "", "prep": "20 \xE0 30 min", "fee": 0, "zones": [{ "n": "Louvres 95380", "communes": ["Louvres", "Chennevi\xE8res L\xE8s Louvres", "Puiseux En France", "Villeron"], "min": 15, "fee": 0, "free": 15 }, { "n": "zone 2", "communes": ["Roissy En France", "Le Thillay", "Goussainville", "Fontenay En Parisis", "Marly La Ville", "Fosses", "Survilliers", "Saint Witz", "V\xE9mars"], "min": 30, "fee": 10, "free": 30 }], "slots": [{ "n": "18h00-18h30", "max": 5 }, { "n": "18h30-19h00", "max": 5 }, { "n": "19h00-19h30", "max": 5 }, { "n": "19h30-20h00", "max": 5 }, { "n": "20h00-20h30", "max": 5 }, { "n": "20h30-21h00", "max": 5 }, { "n": "21h00-21h30", "max": 5 }, { "n": "21h30-22h00", "max": 5 }, { "n": "22h00-22h30", "max": 5 }, { "n": "22h30-23h00", "max": 5 }] } };

// lib/sheet.js
function csv(t) {
  const rows = [];
  let r = [], f = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) {
      if (c === '"') {
        if (t[i + 1] === '"') {
          f += '"';
          i++;
        } else q = false;
      } else f += c;
    } else if (c === '"') q = true;
    else if (c === ",") {
      r.push(f);
      f = "";
    } else if (c === "\n") {
      r.push(f);
      rows.push(r);
      r = [];
      f = "";
    } else if (c !== "\r") f += c;
  }
  if (f !== "" || r.length) {
    r.push(f);
    rows.push(r);
  }
  return rows;
}
__name(csv, "csv");
var price = /* @__PURE__ */ __name((s) => {
  const n = parseFloat(String(s ?? "").replace(/[^\d,.-]/g, "").replace(",", "."));
  return Number.isFinite(n) ? n : 0;
}, "price");
var yes = /* @__PURE__ */ __name((s) => /^(oui|true|1|x)$/i.test(String(s ?? "").trim()), "yes");
var title = /* @__PURE__ */ __name((s) => s.trim().replace(/\p{L}+/gu, (w) => w[0].toUpperCase() + w.slice(1)), "title");
var head = /* @__PURE__ */ __name((rows, need) => {
  const i = rows.findIndex((r) => need.every((k) => r.map((x) => x.trim()).includes(k)));
  if (i < 0) return null;
  const h = {};
  rows[i].forEach((x, j) => {
    h[x.trim()] = j;
  });
  return { i, h };
}, "head");
var LBL = { couscous_indiv: "Nos couscous", partage: "Nos formules \xE0 partager", dessert: "Nos desserts", boisson: "Nos boissons" };
function buildCatalog(rows) {
  const H = head(rows, ["id", "nom", "categorie", "prix"]);
  if (!H) return null;
  const cats = [], items = [];
  for (let k = H.i + 1; k < rows.length; k++) {
    const r = rows[k], g = /* @__PURE__ */ __name((n) => (r[H.h[n]] ?? "").trim(), "g");
    if (!g("id") || g("id") === "id") break;
    const c = g("categorie").replace(/[^A-Za-z0-9_-]/g, "");
    if (!c || !g("nom")) continue;
    if (!cats.find((x) => x.id === c)) cats.push({ id: c, n: LBL[c] || title(c.replace(/_/g, " ")), on: true });
    const d = g("description"), groups = [];
    const m = d.match(/(\d)\s*viandes?\s+au\s+choix/i), nb = m ? +m[1] : /viandes\s*\(/i.test(d) ? 3 : 0;
    for (let i = 1; i <= nb; i++) groups.push({ id: "v" + i, t: "Viande " + i, type: "single", min: 1, max: 1, list: "viandes" });
    if (/miel ou nutella/i.test(d)) groups.push({ id: "gar", t: "Garniture", type: "single", min: 1, max: 1, list: "garniture" });
    items.push({ id: g("id").replace(/[^A-Za-z0-9_-]/g, ""), n: g("nom"), c, p: price(g("prix")), d: d.slice(0, 300), inc: c === "dessert" ? ["Th\xE9 offert"] : [], on: g("disponible") === "" || yes(g("disponible")), img: 0, groups, s: items.length });
  }
  if (!items.length) return null;
  return { v: 1, cats, items, lists: { viandes: { n: "Viandes", ch: ["Poulet", "Merguez", "Boulettes"].map((n) => ({ n, p: 0 })) }, garniture: { n: "Garniture", ch: ["Miel", "Nutella"].map((n) => ({ n, p: 0 })) } } };
}
__name(buildCatalog, "buildCatalog");
function buildZones(rows) {
  const H = head(rows, ["code", "communes", "min_commande", "frais"]);
  if (!H) return [];
  return rows.slice(H.i + 1).filter((r) => r[0] && yes(r[H.h.actif])).map((r) => ({
    n: (r[H.h.libelle] || r[0]).trim(),
    communes: [...new Set(String(r[H.h.communes] || "").split(";").map((x) => x.trim()).filter(Boolean).map(title))],
    min: price(r[H.h.min_commande]),
    fee: price(r[H.h.frais]),
    free: price(r[H.h.gratuit_des])
  })).filter((z) => z.communes.length);
}
__name(buildZones, "buildZones");
function buildSlots(rows) {
  const H = head(rows, ["creneau", "max_commandes"]);
  if (!H) return [];
  return rows.slice(H.i + 1).map((r) => ({ n: (r[H.h.creneau] || "").trim(), max: parseInt(r[H.h.max_commandes]) || 0 })).filter((s) => /^\d{1,2}h\d{2}-\d{1,2}h\d{2}$/.test(s.n) && s.max > 0);
}
__name(buildSlots, "buildSlots");
var cache = { t: 0, v: null };
var tab = /* @__PURE__ */ __name(async (env, name) => {
  const r = await fetch(`https://docs.google.com/spreadsheets/d/${env.SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(name)}`, { cf: { cacheTtl: 30 } });
  if (!r.ok) throw new Error(name + " " + r.status);
  return csv(await r.text());
}, "tab");
async function sheetData(env) {
  if (!env.SHEET_ID) return null;
  if (cache.v && Date.now() - cache.t < 6e4) return cache.v;
  try {
    const [p, z, c] = await Promise.all([tab(env, "PRODUITS"), tab(env, "LIVRAISON_PALIERS").catch(() => []), tab(env, "CRENEAUX").catch(() => [])]);
    const catalog = buildCatalog(p);
    if (!catalog) throw new Error("PRODUITS vide");
    cache = { t: Date.now(), v: { catalog, zones: buildZones(z), slots: buildSlots(c) } };
  } catch (e) {
    cache.t = Date.now() - 5e4;
  }
  return cache.v;
}
__name(sheetData, "sheetData");
async function pushSheet(env, o) {
  if (!env.SHEET_WEBHOOK) return;
  try {
    await fetch(env.SHEET_WEBHOOK, { method: "POST", headers: { "content-type": "text/plain;charset=utf-8" }, body: JSON.stringify({ secret: env.SHEET_SECRET || "", ...o }) });
  } catch {
  }
}
__name(pushSheet, "pushSheet");

// lib/util.js
var json = /* @__PURE__ */ __name((o, st = 200, extra = {}) => new Response(JSON.stringify(o), { status: st, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra } }), "json");
var clean = /* @__PURE__ */ __name((s, n) => String(s ?? "").replace(/[\u0000-\u001f<>]/g, " ").trim().slice(0, n), "clean");
var num = /* @__PURE__ */ __name((x, d = 0) => {
  const n = Number(x);
  return Number.isFinite(n) ? n : d;
}, "num");
var cents = /* @__PURE__ */ __name((x) => Math.round(num(x) * 100), "cents");
var rid = /* @__PURE__ */ __name((n = 10) => {
  const a = crypto.getRandomValues(new Uint8Array(n));
  return Array.from(a, (b) => "abcdefghijkmnpqrstuvwxyz23456789"[b % 32]).join("");
}, "rid");
var DOW = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
function parisNow(d = /* @__PURE__ */ new Date()) {
  const p = {};
  for (const x of new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23", weekday: "short" }).formatToParts(d)) p[x.type] = x.value;
  return { day: `${p.year}-${p.month}-${p.day}`, hour: +p.hour, hm: `${p.hour}:${p.minute}`, dow: DOW[p.weekday] };
}
__name(parisNow, "parisNow");
var SCHEMA = [
  `CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT NOT NULL, ts INTEGER)`,
  `CREATE TABLE IF NOT EXISTS images (id TEXT PRIMARY KEY, ct TEXT NOT NULL, data TEXT NOT NULL, ts INTEGER)`,
  `CREATE TABLE IF NOT EXISTS counters (day TEXT PRIMARY KEY, n INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS rl (k TEXT PRIMARY KEY, n INTEGER NOT NULL, exp INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS orders (
     id TEXT PRIMARY KEY, token TEXT UNIQUE NOT NULL, num INTEGER, day TEXT, hour INTEGER, ts INTEGER NOT NULL, updated INTEGER,
     status TEXT NOT NULL, mode TEXT NOT NULL, prenom TEXT, telephone TEXT, adresse TEXT, code_postal TEXT, heure TEXT, remarque TEXT,
     lines TEXT NOT NULL, subtotal INTEGER, discount INTEGER DEFAULT 0, fee INTEGER DEFAULT 0, total INTEGER NOT NULL, promo TEXT,
     pay_pref TEXT, pay_method TEXT, paid INTEGER DEFAULT 0, paid_at INTEGER, stripe_session TEXT, printed INTEGER DEFAULT 0)`,
  `CREATE INDEX IF NOT EXISTS idx_orders_day ON orders(day)`,
  `CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status)`,
  `CREATE TABLE IF NOT EXISTS lines_stat (order_id TEXT NOT NULL, item_id TEXT, name TEXT, cat TEXT, qty INTEGER, total INTEGER)`,
  `CREATE INDEX IF NOT EXISTS idx_lines_order ON lines_stat(order_id)`
];
var ready = null;
function ensureDb(env) {
  if (!env.DB) throw new Error("Base D1 non li\xE9e (binding DB manquant)");
  return ready ||= env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s))).catch((e) => {
    ready = null;
    throw e;
  });
}
__name(ensureDb, "ensureDb");
async function kvGetMany(env, keys) {
  const r = await env.DB.prepare(`SELECT k,v FROM kv WHERE k IN (${keys.map(() => "?").join(",")})`).bind(...keys).all();
  const o = {};
  for (const row of r.results) {
    try {
      o[row.k] = JSON.parse(row.v);
    } catch {
    }
  }
  return o;
}
__name(kvGetMany, "kvGetMany");
var kvSet = /* @__PURE__ */ __name((env, k, v) => env.DB.prepare("INSERT INTO kv(k,v,ts) VALUES(?,?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v, ts=excluded.ts").bind(k, JSON.stringify(v), Date.now()).run(), "kvSet");
var DEFAULT_SETTINGS = {
  name: "O'Tradition",
  address: "",
  phone: "",
  whatsapp: "",
  open: true,
  closedMsg: "Les commandes en ligne sont ferm\xE9es pour le moment.",
  prep: "20 \xE0 30 min",
  fee: 0,
  freeFeeFrom: 0,
  minDelivery: 0,
  payOnline: true,
  payOnSite: true,
  printer: { mode: "zebra", width: 576, font: 28, copies: 1, auto: false, header: "O'TRADITION", footer: "Merci et bon app\xE9tit !" }
};
async function loadAll(env) {
  const d = await kvGetMany(env, ["catalog", "settings", "promos"]);
  if (!d.catalog) {
    d.catalog = seed_default.catalog;
    await kvSet(env, "catalog", d.catalog);
  }
  if (!d.settings) {
    d.settings = { ...seed_default.settings };
    await kvSet(env, "settings", d.settings);
  }
  const s = { ...DEFAULT_SETTINGS, ...d.settings, printer: { ...DEFAULT_SETTINGS.printer, ...d.settings.printer || {} } };
  const sh = await sheetData(env);
  let catalog = d.catalog;
  if (sh) {
    const old = new Map(d.catalog.items.map((i) => [i.id, i]));
    catalog = { ...sh.catalog, items: sh.catalog.items.map((i) => {
      const o = old.get(i.id);
      return o ? { ...i, img: o.img || 0, on: i.on && o.on !== false } : i;
    }) };
  }
  s.payOnline = false;
  s.payOnSite = true;
  s.zones = sh && sh.zones.length ? sh.zones : seed_default.settings.zones || [];
  s.slots = sh && sh.slots.length ? sh.slots : seed_default.settings.slots || [];
  return { catalog, settings: s, promos: d.promos || [] };
}
__name(loadAll, "loadAll");
function isAdmin(request, env) {
  const t = request.headers.get("x-admin-token") || "", s = env.ADMIN_TOKEN || "";
  if (!s || t.length !== s.length) return false;
  let d = 0;
  for (let i = 0; i < s.length; i++) d |= t.charCodeAt(i) ^ s.charCodeAt(i);
  return d === 0;
}
__name(isAdmin, "isAdmin");
async function rateHit(env, key, windowMs, max) {
  const b = Math.floor(Date.now() / windowMs), k = `${key}:${b}`;
  const r = await env.DB.prepare("INSERT INTO rl(k,n,exp) VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET n=n+1 RETURNING n").bind(k, Date.now() + windowMs * 2).first();
  if (Math.random() < 0.02) env.DB.prepare("DELETE FROM rl WHERE exp<?").bind(Date.now()).run().catch(() => {
  });
  return r.n > max;
}
__name(rateHit, "rateHit");
var clientIp = /* @__PURE__ */ __name((r) => r.headers.get("cf-connecting-ip") || "x", "clientIp");

// lib/catalog.js
var id = /* @__PURE__ */ __name((s, d) => String(s ?? d ?? "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 30), "id");
var choices = /* @__PURE__ */ __name((a) => (Array.isArray(a) ? a : []).slice(0, 200).map((c) => ({ n: clean(c.n, 60), p: Math.max(0, Math.min(99, num(c.p))) })).filter((c) => c.n), "choices");
function sanitizeCatalog(c) {
  if (!c || !Array.isArray(c.cats) || !Array.isArray(c.items)) throw new Error("Catalogue invalide");
  const cats = c.cats.slice(0, 60).map((x, i) => ({ id: id(x.id, "c" + i), n: clean(x.n, 50), on: x.on !== false })).filter((x) => x.id && x.n);
  const catIds = new Set(cats.map((x) => x.id)), lists = {};
  for (const [k, v] of Object.entries(c.lists || {}).slice(0, 40)) {
    const lk = id(k);
    if (lk) lists[lk] = { n: clean(v.n, 50), ch: choices(v.ch) };
  }
  const seen = /* @__PURE__ */ new Set();
  const items = c.items.slice(0, 1500).map((i, k) => {
    const iid = id(i.id);
    if (!iid || seen.has(iid)) return null;
    seen.add(iid);
    if (!catIds.has(i.c)) return null;
    const groups = (Array.isArray(i.groups) ? i.groups : []).slice(0, 12).map((g, j) => {
      const single = g.type === "single";
      const o = { id: id(g.id, "g" + j), t: clean(g.t, 60), type: single ? "single" : "multi", min: Math.max(0, parseInt(g.min) || 0), max: Math.max(1, parseInt(g.max) || 1) };
      if (single) {
        o.min = Math.min(1, o.min);
        o.max = 1;
      }
      if (g.list && lists[id(g.list)]) o.list = id(g.list);
      else o.ch = choices(g.ch);
      if (Array.isArray(g.def)) o.def = g.def.map((x) => clean(x, 60)).slice(0, 20);
      if (g.empty) o.empty = clean(g.empty, 40);
      return o;
    }).filter((g) => g.t);
    return { id: iid, n: clean(i.n, 80), c: i.c, p: Math.max(0, Math.min(999, num(i.p))), d: clean(i.d, 300), inc: (Array.isArray(i.inc) ? i.inc : []).slice(0, 12).map((x) => clean(x, 80)).filter(Boolean), on: i.on !== false, img: parseInt(i.img) || 0, groups, s: parseInt(i.s) || k };
  }).filter(Boolean);
  return { v: 1, cats, lists, items };
}
__name(sanitizeCatalog, "sanitizeCatalog");
function sanitizePromos(a) {
  if (!Array.isArray(a)) throw new Error("Promotions invalides");
  const hm = /* @__PURE__ */ __name((s) => /^([01]\d|2[0-3]):[0-5]\d$/.test(s || "") ? s : "", "hm"), dt = /* @__PURE__ */ __name((s) => /^\d{4}-\d{2}-\d{2}$/.test(s || "") ? s : "", "dt");
  return a.slice(0, 100).map((p, i) => ({
    id: id(p.id, "p" + i),
    n: clean(p.n, 60),
    d: clean(p.d, 160),
    on: p.on !== false,
    banner: !!p.banner,
    type: ["PERCENT", "AMOUNT", "FEEOFF"].includes(p.type) ? p.type : "PERCENT",
    value: Math.max(0, Math.min(p.type === "PERCENT" ? 100 : 999, num(p.value))),
    scope: ["CART", "CAT", "ITEM"].includes(p.scope) ? p.scope : "CART",
    t: (Array.isArray(p.t) ? p.t : []).map((x) => id(x)).slice(0, 200),
    code: clean(p.code, 30).toUpperCase().replace(/\s+/g, ""),
    min: Math.max(0, num(p.min)),
    from: dt(p.from),
    to: dt(p.to),
    days: (Array.isArray(p.days) ? p.days : []).map(Number).filter((d) => d >= 0 && d <= 6),
    h1: hm(p.h1),
    h2: hm(p.h2),
    mode: ["ALL", "LIVRAISON", "A EMPORTER"].includes(p.mode) ? p.mode : "ALL"
  })).filter((p) => p.n);
}
__name(sanitizePromos, "sanitizePromos");
function sanitizeSettings(s) {
  const pr = s.printer || {};
  return {
    name: clean(s.name, 60),
    address: clean(s.address, 120),
    phone: clean(s.phone, 25),
    whatsapp: clean(s.whatsapp, 20).replace(/\D/g, ""),
    open: !!s.open,
    closedMsg: clean(s.closedMsg, 160),
    prep: clean(s.prep, 40),
    fee: Math.max(0, Math.min(50, num(s.fee))),
    freeFeeFrom: Math.max(0, Math.min(500, num(s.freeFeeFrom))),
    minDelivery: Math.max(0, Math.min(500, num(s.minDelivery))),
    payOnline: !!s.payOnline,
    payOnSite: !!s.payOnSite,
    printer: { mode: pr.mode === "browser" ? "browser" : "zebra", width: Math.max(200, Math.min(1e3, parseInt(pr.width) || 576)), font: Math.max(18, Math.min(60, parseInt(pr.font) || 28)), copies: Math.max(1, Math.min(5, parseInt(pr.copies) || 1)), auto: !!pr.auto, header: clean(pr.header, 40), footer: clean(pr.footer, 80) }
  };
}
__name(sanitizeSettings, "sanitizeSettings");

// api/admin/catalog.js
async function onRequestGet({ env }) {
  return json({ ok: true, catalog: (await loadAll(env)).catalog });
}
__name(onRequestGet, "onRequestGet");
async function onRequestPut({ request, env }) {
  const raw = await request.text();
  if (raw.length > 15e5) return json({ ok: false, error: "Catalogue trop volumineux" }, 413);
  try {
    const c = sanitizeCatalog(JSON.parse(raw).catalog);
    await kvSet(env, "catalog", c);
    return json({ ok: true, catalog: c });
  } catch (e) {
    return json({ ok: false, error: e.message }, 400);
  }
}
__name(onRequestPut, "onRequestPut");

// api/admin/image.js
var OK = ["image/jpeg", "image/png", "image/webp"];
async function onRequestPost({ request, env }) {
  const id2 = new URL(request.url).searchParams.get("id") || "", ct = (request.headers.get("content-type") || "").split(";")[0];
  if (!/^[A-Za-z0-9_-]{1,30}$/.test(id2) || !OK.includes(ct)) return json({ ok: false, error: "Image invalide (JPEG, PNG ou WebP)" }, 400);
  const buf = new Uint8Array(await request.arrayBuffer());
  if (!buf.length || buf.length > 6e5) return json({ ok: false, error: "Image trop lourde (max 600 Ko)" }, 413);
  let s = "";
  for (let i = 0; i < buf.length; i += 8192) s += String.fromCharCode(...buf.subarray(i, i + 8192));
  const ts = Date.now();
  await env.DB.prepare("INSERT INTO images(id,ct,data,ts) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET ct=excluded.ct,data=excluded.data,ts=excluded.ts").bind(id2, ct, btoa(s), ts).run();
  return json({ ok: true, v: ts });
}
__name(onRequestPost, "onRequestPost");
async function onRequestDelete({ request, env }) {
  const id2 = new URL(request.url).searchParams.get("id") || "";
  if (!/^[A-Za-z0-9_-]{1,30}$/.test(id2)) return json({ ok: false }, 400);
  await env.DB.prepare("DELETE FROM images WHERE id=?").bind(id2).run();
  return json({ ok: true });
}
__name(onRequestDelete, "onRequestDelete");

// lib/orders.js
var ACTIVE = ["NOUVELLE", "EN_PREPARATION", "PRETE"];
var STATUSES = ["ATTENTE_PAIEMENT", "NOUVELLE", "EN_PREPARATION", "PRETE", "LIVREE", "ANNULEE"];
var rowToOrder = /* @__PURE__ */ __name((r) => ({ ...r, lines: JSON.parse(r.lines || "[]"), paid: !!r.paid, printed: !!r.printed }), "rowToOrder");
async function activate(env, id2) {
  const cur = await env.DB.prepare("SELECT num FROM orders WHERE id=?").bind(id2).first();
  if (!cur || cur.num) return;
  const { day, hour } = parisNow();
  const r = await env.DB.prepare("INSERT INTO counters(day,n) VALUES(?,1) ON CONFLICT(day) DO UPDATE SET n=n+1 RETURNING n").bind(day).first();
  await env.DB.prepare("UPDATE orders SET num=?, day=?, hour=?, ts=? WHERE id=? AND num IS NULL").bind(r.n, day, hour, Date.now(), id2).run();
}
__name(activate, "activate");
async function markPaid(env, id2, method) {
  const now = Date.now();
  const r = await env.DB.prepare("UPDATE orders SET paid=1, paid_at=?, pay_method=?, updated=?, status=CASE WHEN status='ATTENTE_PAIEMENT' THEN 'NOUVELLE' ELSE status END WHERE id=? AND paid=0 AND status!='ANNULEE'").bind(now, method, now, id2).run();
  if (r.meta.changes === 1) await activate(env, id2);
  return r.meta.changes === 1;
}
__name(markPaid, "markPaid");

// api/admin/orders.js
async function onRequestGet2({ request, env }) {
  const u = new URL(request.url), q = (u.searchParams.get("q") || "").trim().slice(0, 40), today = parisNow().day;
  let r;
  if (q) {
    const like = "%" + q.replace(/[%_]/g, "") + "%";
    r = await env.DB.prepare("SELECT * FROM orders WHERE prenom LIKE ? OR telephone LIKE ? OR num=? ORDER BY ts DESC LIMIT 100").bind(like, like, parseInt(q) || -1).all();
  } else {
    const day = /^\d{4}-\d{2}-\d{2}$/.test(u.searchParams.get("day") || "") ? u.searchParams.get("day") : today;
    r = await env.DB.prepare(`SELECT * FROM orders WHERE day=? OR status IN ('NOUVELLE','EN_PREPARATION','PRETE') ORDER BY ts DESC LIMIT 400`).bind(day).all();
  }
  return json({ ok: true, today, now: Date.now(), orders: r.results.map(rowToOrder) });
}
__name(onRequestGet2, "onRequestGet");
async function onRequestPost2({ request, env }) {
  const b = await request.json().catch(() => ({}));
  const o = await env.DB.prepare("SELECT id,status,paid,num FROM orders WHERE id=?").bind(String(b.id || "")).first();
  if (!o) return json({ ok: false, error: "Commande introuvable" }, 404);
  const now = Date.now();
  if (b.action === "status") {
    if (!STATUSES.includes(b.status) || b.status === "ATTENTE_PAIEMENT") return json({ ok: false, error: "Statut invalide" }, 400);
    await env.DB.prepare("UPDATE orders SET status=?, updated=? WHERE id=?").bind(b.status, now, o.id).run();
    if (ACTIVE.includes(b.status) || b.status === "LIVREE") await activate(env, o.id);
  } else if (b.action === "pay") {
    const m = ["ESPECES", "CB", "TICKET_RESTO", "AUTRE"].includes(b.method) ? b.method : "ESPECES";
    if (b.paid === false) await env.DB.prepare("UPDATE orders SET paid=0, paid_at=NULL, pay_method=NULL, updated=? WHERE id=? AND (pay_method IS NULL OR pay_method!='CARTE')").bind(now, o.id).run();
    else if (o.paid) await env.DB.prepare("UPDATE orders SET pay_method=?, updated=? WHERE id=?").bind(m, now, o.id).run();
    else await markPaid(env, o.id, m);
  } else if (b.action === "printed") await env.DB.prepare("UPDATE orders SET printed=1 WHERE id=?").bind(o.id).run();
  else return json({ ok: false, error: "Action inconnue" }, 400);
  return json({ ok: true, order: rowToOrder(await env.DB.prepare("SELECT * FROM orders WHERE id=?").bind(o.id).first()) });
}
__name(onRequestPost2, "onRequestPost");

// api/admin/promos.js
async function onRequestGet3({ env }) {
  return json({ ok: true, promos: (await loadAll(env)).promos });
}
__name(onRequestGet3, "onRequestGet");
async function onRequestPut2({ request, env }) {
  try {
    const p = sanitizePromos((await request.json()).promos);
    await kvSet(env, "promos", p);
    return json({ ok: true, promos: p });
  } catch (e) {
    return json({ ok: false, error: e.message }, 400);
  }
}
__name(onRequestPut2, "onRequestPut");

// lib/stats.js
function pareto(rows, keyVal) {
  const a = rows.slice().sort((x, y) => keyVal(y) - keyVal(x)), tot = a.reduce((s, r) => s + keyVal(r), 0);
  let cum = 0;
  return a.map((r) => {
    const v = keyVal(r), before = tot ? cum / tot * 100 : 0;
    cum += v;
    return { ...r, v, share: tot ? v / tot * 100 : 0, cum: tot ? cum / tot * 100 : 0, cls: before < 80 ? "A" : before < 95 ? "B" : "C" };
  });
}
__name(pareto, "pareto");
function aggregate(orders, catalog, recipes) {
  const R = { mats: recipes?.mats || {}, items: recipes?.items || {}, choices: recipes?.choices || {} };
  const catName = Object.fromEntries((catalog.cats || []).map((c) => [c.id, c.n]));
  const daily = {}, hours = {}, modes = {}, pays = {}, items = {}, cats = {}, cons = {}, promos = {};
  const T = { n: 0, rev: 0, paid: 0, disc: 0 };
  const add = /* @__PURE__ */ __name((o, k, f) => {
    const r = o[k] ||= { k, n: 0, rev: 0 };
    f(r);
  }, "add");
  const use = /* @__PURE__ */ __name((m, q) => {
    const mt = R.mats[m] || {};
    const r = cons[m] ||= { m, u: mt.u || "portion", q: 0, cost: 0 };
    r.q += q;
    r.cost += q * (mt.cost || 0);
  }, "use");
  for (const o of orders) {
    T.n++;
    T.rev += o.total;
    T.disc += o.discount || 0;
    if (o.paid) T.paid += o.total;
    add(daily, o.day, (r) => {
      r.n++;
      r.rev += o.total;
    });
    add(hours, o.hour, (r) => {
      r.n++;
      r.rev += o.total;
    });
    add(modes, o.mode, (r) => {
      r.n++;
      r.rev += o.total;
    });
    add(pays, o.paid ? o.pay_method || "AUTRE" : "A_ENCAISSER", (r) => {
      r.n++;
      r.rev += o.total;
    });
    if (o.promo) add(promos, o.promo, (r) => {
      r.n++;
      r.rev += o.discount || 0;
    });
    let lines = [];
    try {
      lines = JSON.parse(o.lines || "[]");
    } catch {
    }
    for (const l of lines) {
      add(items, l.id, (r) => {
        r.name = l.label;
        r.cat = catName[l.cat] || l.cat;
        r.q = (r.q || 0) + l.qty;
        r.rev += l.total;
      });
      add(cats, catName[l.cat] || l.cat, (r) => {
        r.q = (r.q || 0) + l.qty;
        r.rev += l.total;
      });
      for (const x of R.items[l.id] || []) use(x.m, x.q * l.qty);
      for (const names of Object.values(l.sel || {})) for (const nm of names) {
        const rec = R.choices[nm];
        if (rec && rec.length) rec.forEach((x) => use(x.m, x.q * l.qty));
        else use(nm, l.qty);
      }
    }
  }
  const consRows = Object.values(cons), hasCost = consRows.some((r) => r.cost > 0);
  return {
    totals: T,
    daily: Object.values(daily).sort((a, b) => a.k < b.k ? -1 : 1),
    hours: Object.values(hours).sort((a, b) => a.k - b.k),
    modes: Object.values(modes),
    pays: Object.values(pays),
    promos: Object.values(promos),
    cats: Object.values(cats).sort((a, b) => b.rev - a.rev),
    items: pareto(Object.values(items), (r) => r.rev),
    consBasis: hasCost ? "cost" : "qty",
    cons: pareto(consRows, (r) => hasCost ? r.cost : r.q)
  };
}
__name(aggregate, "aggregate");
function sanitizeRecipes(r) {
  const s = /* @__PURE__ */ __name((x, n) => String(x ?? "").replace(/[\u0000-\u001f<>]/g, " ").trim().slice(0, n), "s"), q = /* @__PURE__ */ __name((x) => {
    const n = Number(x);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  }, "q");
  const list = /* @__PURE__ */ __name((a) => (Array.isArray(a) ? a : []).slice(0, 40).map((x) => ({ m: s(x.m, 60), q: q(x.q) })).filter((x) => x.m), "list");
  const mats = {}, items = {}, choices2 = {};
  for (const [k, v] of Object.entries(r.mats || {}).slice(0, 500)) if (s(k, 60)) mats[s(k, 60)] = { u: s(v.u, 12) || "portion", cost: q(v.cost) };
  for (const [k, v] of Object.entries(r.items || {}).slice(0, 1500)) items[s(k, 30)] = list(v);
  for (const [k, v] of Object.entries(r.choices || {}).slice(0, 800)) choices2[s(k, 60)] = list(v);
  return { mats, items, choices: choices2 };
}
__name(sanitizeRecipes, "sanitizeRecipes");

// api/admin/recipes.js
async function onRequestGet4({ env }) {
  const k = await kvGetMany(env, ["recipes"]);
  return json({ ok: true, recipes: k.recipes || { mats: {}, items: {}, choices: {} } });
}
__name(onRequestGet4, "onRequestGet");
async function onRequestPut3({ request, env }) {
  try {
    const r = sanitizeRecipes((await request.json()).recipes || {});
    await kvSet(env, "recipes", r);
    return json({ ok: true, recipes: r });
  } catch (e) {
    return json({ ok: false, error: e.message }, 400);
  }
}
__name(onRequestPut3, "onRequestPut");

// lib/stripe.js
var stripeOn = /* @__PURE__ */ __name((env) => !!env.STRIPE_SECRET_KEY, "stripeOn");
async function createSession(env, order, origin) {
  if (order.total < 50) throw new Error("Montant minimum Stripe : 0,50 \u20AC");
  const p = new URLSearchParams();
  p.set("mode", "payment");
  p.set("locale", "fr");
  p.set("success_url", `${origin}/suivi.html?t=${order.token}&paid=1`);
  p.set("cancel_url", `${origin}/suivi.html?t=${order.token}&cancel=1`);
  p.set("client_reference_id", order.id);
  p.set("metadata[order_id]", order.id);
  p.set("payment_intent_data[metadata][order_id]", order.id);
  p.set("expires_at", String(Math.floor(Date.now() / 1e3) + 3600));
  p.set("line_items[0][quantity]", "1");
  p.set("line_items[0][price_data][currency]", "eur");
  p.set("line_items[0][price_data][unit_amount]", String(order.total));
  p.set("line_items[0][price_data][product_data][name]", "Commande O'Tradition");
  p.set("line_items[0][price_data][product_data][description]", "R\xE9f. " + order.id.slice(-6).toUpperCase());
  const r = await fetch("https://api.stripe.com/v1/checkout/sessions", { method: "POST", headers: { Authorization: "Bearer " + env.STRIPE_SECRET_KEY, "Content-Type": "application/x-www-form-urlencoded", "Idempotency-Key": crypto.randomUUID() }, body: p });
  const j = await r.json();
  if (!r.ok) throw new Error(j.error?.message || "Stripe " + r.status);
  return { id: j.id, url: j.url };
}
__name(createSession, "createSession");
async function getSession(env, id2) {
  const r = await fetch("https://api.stripe.com/v1/checkout/sessions/" + encodeURIComponent(id2), { headers: { Authorization: "Bearer " + env.STRIPE_SECRET_KEY } });
  return r.ok ? r.json() : null;
}
__name(getSession, "getSession");
var hex = /* @__PURE__ */ __name((buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join(""), "hex");
async function verifySignature(env, raw, header) {
  const secret = env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !header) return false;
  const parts = header.split(",").map((x) => x.split("="));
  const t = (parts.find((x) => x[0] === "t") || [])[1];
  const sigs = parts.filter((x) => x[0] === "v1").map((x) => x[1]);
  if (!t || !sigs.length || Math.abs(Date.now() / 1e3 - Number(t)) > 300) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const exp = hex(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(t + "." + raw)));
  return sigs.some((s) => {
    if (s.length !== exp.length) return false;
    let d = 0;
    for (let i = 0; i < s.length; i++) d |= s.charCodeAt(i) ^ exp.charCodeAt(i);
    return d === 0;
  });
}
__name(verifySignature, "verifySignature");

// api/admin/settings.js
async function onRequestGet5({ env }) {
  return json({ ok: true, settings: (await loadAll(env)).settings, stripe: { key: stripeOn(env), webhook: !!env.STRIPE_WEBHOOK_SECRET } });
}
__name(onRequestGet5, "onRequestGet");
async function onRequestPut4({ request, env }) {
  try {
    const s = sanitizeSettings((await request.json()).settings || {});
    await kvSet(env, "settings", s);
    return json({ ok: true, settings: s });
  } catch (e) {
    return json({ ok: false, error: e.message }, 400);
  }
}
__name(onRequestPut4, "onRequestPut");

// api/admin/stats.js
async function onRequestGet6({ request, env }) {
  const u = new URL(request.url), re = /^\d{4}-\d{2}-\d{2}$/, from = u.searchParams.get("from") || "", to = u.searchParams.get("to") || from;
  if (!re.test(from) || !re.test(to) || from > to) return json({ ok: false, error: "Dates invalides" }, 400);
  const [{ catalog }, kv, r, c] = await Promise.all([
    loadAll(env),
    kvGetMany(env, ["recipes"]),
    env.DB.prepare("SELECT day,hour,mode,total,paid,pay_method,discount,promo,lines FROM orders WHERE day BETWEEN ?1 AND ?2 AND status NOT IN ('ANNULEE','ATTENTE_PAIEMENT') LIMIT 20000").bind(from, to).all(),
    env.DB.prepare("SELECT COUNT(*) n FROM orders WHERE day BETWEEN ?1 AND ?2 AND status='ANNULEE'").bind(from, to).first()
  ]);
  return json({ ok: true, from, to, cancelled: c.n, ...aggregate(r.results, catalog, kv.recipes) });
}
__name(onRequestGet6, "onRequestGet");

// api/img/[id].js
async function onRequestGet7({ params, env }) {
  const id2 = String(params.id || "");
  if (!/^[A-Za-z0-9_-]{1,30}$/.test(id2) || !env.DB) return new Response("not found", { status: 404 });
  let r;
  try {
    r = await env.DB.prepare("SELECT ct,data FROM images WHERE id=?").bind(id2).first();
  } catch {
    r = null;
  }
  if (!r) return new Response("not found", { status: 404 });
  const bin = atob(r.data), u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return new Response(u, { headers: { "content-type": r.ct, "cache-control": "public, max-age=31536000, immutable", "x-content-type-options": "nosniff" } });
}
__name(onRequestGet7, "onRequestGet");

// api/board.js
async function onRequestGet8({ env }) {
  await ensureDb(env);
  const r = await env.DB.prepare("SELECT num,status FROM orders WHERE day=? AND num IS NOT NULL AND status IN ('NOUVELLE','EN_PREPARATION','PRETE') ORDER BY num").bind(parisNow().day).all();
  const g = /* @__PURE__ */ __name((s) => r.results.filter((x) => s.includes(x.status)).map((x) => x.num), "g");
  return json({ ok: true, prep: g(["NOUVELLE", "EN_PREPARATION"]), ready: g(["PRETE"]).slice(-12) });
}
__name(onRequestGet8, "onRequestGet");

// lib/pricing.js
var inHours = /* @__PURE__ */ __name((p, hm) => !p.h1 || !p.h2 || (p.h1 <= p.h2 ? hm >= p.h1 && hm <= p.h2 : hm >= p.h1 || hm <= p.h2), "inHours");
function promoWindow(p, ctx) {
  if (!p.on) return false;
  if (p.from && ctx.day < p.from) return false;
  if (p.to && ctx.day > p.to) return false;
  if (p.days && p.days.length && !p.days.includes(ctx.dow)) return false;
  if (!inHours(p, ctx.hm)) return false;
  if (ctx.mode && p.mode && p.mode !== "ALL" && p.mode !== ctx.mode) return false;
  return true;
}
__name(promoWindow, "promoWindow");
var norm = /* @__PURE__ */ __name((s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(), "norm");
var findZone = /* @__PURE__ */ __name((z, v) => (z || []).find((x) => x.communes.some((c) => norm(c) === norm(v))), "findZone");
var eur = /* @__PURE__ */ __name((c) => (c / 100).toFixed(2).replace(".", ",") + " \u20AC", "eur");
function quote({ catalog, promos, settings }, body, ctx) {
  const items = new Map(catalog.items.map((i) => [i.id, i]));
  const catOn = new Map(catalog.cats.map((c) => [c.id, c.on !== false]));
  if (!Array.isArray(body.items) || !body.items.length || body.items.length > 30) return { ok: false, error: "Panier vide ou invalide" };
  const lines = [];
  let subtotal = 0;
  for (const it of body.items) {
    const ref = items.get(String(it.id));
    if (!ref || ref.on === false || !catOn.get(ref.c)) return { ok: false, error: "Article indisponible : " + clean(it.n || it.id, 60) };
    const qty = Math.max(1, Math.min(20, parseInt(it.qty) || 1));
    let unit = cents(ref.p);
    const detail = [];
    const selMap = {};
    for (const g of ref.groups || []) {
      const ch = g.list ? catalog.lists[g.list]?.ch || [] : g.ch || [];
      const price2 = new Map(ch.map((c) => [c.n, cents(c.p)]));
      const raw = it.sel && it.sel[g.id];
      const sel = [...new Set((Array.isArray(raw) ? raw : []).map(String))];
      if (sel.some((s) => !price2.has(s))) return { ok: false, error: "Choix invalide : " + g.t };
      const max = g.type === "single" ? 1 : g.max ?? 99, min = g.min ?? (g.type === "single" ? 1 : 0);
      if (sel.length < min || sel.length > max) return { ok: false, error: `\xC0 compl\xE9ter : ${g.t.replace(/\s*\(.*\)\s*$/, "")} (${ref.n})` };
      for (const s of sel) unit += price2.get(s);
      selMap[g.id] = sel;
      const t = g.t.replace(/\s*\(.*\)\s*$/, "");
      if (sel.length) detail.push(t + " : " + sel.join(", "));
      else if (g.empty) detail.push(g.empty);
    }
    const note = clean(it.note, 100);
    const total = unit * qty;
    subtotal += total;
    lines.push({ id: ref.id, label: ref.n, cat: ref.c, qty, unit, total, inc: ref.inc || [], detail, note, sel: selMap });
  }
  const mode = "LIVRAISON";
  const zn = mode === "LIVRAISON" ? findZone(settings.zones, body.code_postal) : null;
  if (mode === "LIVRAISON" && (settings.zones || []).length && !zn) return { ok: false, error: "Commune non desservie : choisissez une commune de la liste." };
  const freeFrom = zn ? zn.free : settings.freeFeeFrom, minDel = zn ? zn.min : settings.minDelivery;
  let fee = mode === "LIVRAISON" ? cents(zn ? zn.fee : settings.fee) : 0;
  const code = clean(body.code, 30).toUpperCase();
  let best = null, codeFound = false, codeMsg = "";
  const c2 = { ...ctx, mode };
  for (const p of promos) {
    const pc = (p.code || "").trim().toUpperCase();
    if (pc) {
      if (!code || pc !== code) continue;
      codeFound = true;
    }
    if (!promoWindow(p, c2)) {
      if (pc) codeMsg = "Ce code n'est pas valable actuellement.";
      continue;
    }
    if (p.min && subtotal < cents(p.min)) {
      if (pc) codeMsg = "Minimum de commande : " + eur(cents(p.min));
      continue;
    }
    const tg = p.t || [];
    const base = p.scope === "CAT" ? lines.filter((l) => tg.includes(l.cat)).reduce((s, l) => s + l.total, 0) : p.scope === "ITEM" ? lines.filter((l) => tg.includes(l.id)).reduce((s, l) => s + l.total, 0) : subtotal;
    let disc = 0;
    if (p.type === "PERCENT") disc = Math.round(base * Math.min(100, num(p.value)) / 100);
    else if (p.type === "AMOUNT") disc = Math.min(base, cents(p.value));
    else if (p.type === "FEEOFF") disc = fee;
    if (disc > 0 && (!best || disc > best.disc)) {
      best = { id: p.id, n: p.n, disc, type: p.type, viaCode: !!pc };
      codeMsg = pc ? "" : codeMsg;
    } else if (pc && !best) codeMsg = "Ce code ne s'applique pas \xE0 votre panier.";
  }
  if (code && !codeFound) codeMsg = "Code promo inconnu.";
  const discount = best ? best.disc : 0;
  const net = subtotal - (best && best.type !== "FEEOFF" ? discount : 0);
  if (freeFrom > 0 && net >= cents(freeFrom)) {
    fee = 0;
    if (best && best.type === "FEEOFF") return finish();
  }
  function finish() {
    return { ok: true, lines, subtotal, discount: best && best.type === "FEEOFF" ? 0 : discount, promo: best && best.type === "FEEOFF" ? null : best ? { id: best.id, n: best.n } : null, fee, total: subtotal + fee, mode, codeMsg };
  }
  __name(finish, "finish");
  if (mode === "LIVRAISON" && minDel > 0 && net < cents(minDel)) return { ok: false, error: "Minimum de commande pour la livraison : " + eur(cents(minDel)) };
  return { ok: true, lines, subtotal, discount, promo: best ? { id: best.id, n: best.n } : null, fee, total: subtotal - discount + fee, mode, codeMsg };
}
__name(quote, "quote");

// lib/service.js
var DAYS = [5, 6, 0];
var LEAD = 45;
var OPEN_FRI = 12 * 60;
var CLOSE_SUN = 22 * 60;
var WD = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
var WDL = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
var MO = ["janvier", "f\xE9vrier", "mars", "avril", "mai", "juin", "juillet", "ao\xFBt", "septembre", "octobre", "novembre", "d\xE9cembre"];
var mins = /* @__PURE__ */ __name((s) => {
  const m = /^(\d{1,2})h(\d{2})$/.exec(s);
  return m ? +m[1] * 60 + +m[2] : NaN;
}, "mins");
var dow = /* @__PURE__ */ __name((d) => (/* @__PURE__ */ new Date(d + "T12:00:00Z")).getUTCDay(), "dow");
function slotOk(day, name, now) {
  const w = dow(day);
  if (!DAYS.includes(w)) return false;
  const [a, b] = String(name).split("-").map(mins);
  if (isNaN(a) || isNaN(b)) return false;
  if (w === 5 && a < OPEN_FRI) return false;
  if (w === 0 && b > CLOSE_SUN) return false;
  const [y, m, d] = day.split("-").map(Number), [ny, nm, nd] = now.day.split("-").map(Number);
  return Date.UTC(y, m - 1, d, 0, a) - Date.UTC(ny, nm - 1, nd, now.hour, +now.hm.split(":")[1]) >= LEAD * 6e4;
}
__name(slotOk, "slotOk");
var heureStr = /* @__PURE__ */ __name((day, slot) => `${WD[dow(day)]} ${day.slice(8)}/${day.slice(5, 7)} \xB7 ${slot}`, "heureStr");
function upcoming(slots, now, days = 14) {
  const out = [], [ny, nm, nd] = now.day.split("-").map(Number);
  for (let i = 0; i < days; i++) {
    const dt = new Date(Date.UTC(ny, nm - 1, nd + i, 12)), day = dt.toISOString().slice(0, 10);
    if (!DAYS.includes(dt.getUTCDay())) continue;
    const sl = slots.filter((s) => slotOk(day, s.n, now));
    if (sl.length) out.push({ d: day, label: `${WDL[dt.getUTCDay()]} ${dt.getUTCDate()} ${MO[dt.getUTCMonth()]}`, slots: sl });
  }
  return out;
}
__name(upcoming, "upcoming");

// api/menu.js
async function onRequestGet9({ env }) {
  await ensureDb(env);
  const { catalog, settings: s, promos } = await loadAll(env);
  const now = parisNow(), cats = catalog.cats.filter((c) => c.on !== false), ids = new Set(cats.map((c) => c.id));
  const items = catalog.items.filter((i) => i.on !== false && ids.has(i.c)).sort((a, b) => (a.s || 0) - (b.s || 0));
  const cnt = {};
  for (const r of (await env.DB.prepare("SELECT heure,COUNT(*) n FROM orders WHERE status!='ANNULEE' AND heure LIKE '%\xB7%' GROUP BY heure").all()).results) cnt[r.heure] = r.n;
  const dates = upcoming(s.slots || [], now).map((x) => ({ d: x.d, label: x.label, slots: x.slots.map((sl) => ({ n: sl.n, full: (cnt[heureStr(x.d, sl.n)] || 0) >= sl.max })) }));
  return json({
    ok: true,
    cats,
    lists: catalog.lists,
    items,
    promos: promos.filter((p) => !p.code && p.banner && promoWindow(p, now)).map((p) => ({ n: p.n, d: p.d })),
    shop: { name: s.name, address: s.address, phone: s.phone, whatsapp: s.whatsapp, open: s.open, closedMsg: s.closedMsg, prep: s.prep, fee: s.fee, freeFeeFrom: s.freeFeeFrom, minDelivery: s.minDelivery, zones: s.zones, dates, payOnline: s.payOnline && stripeOn(env), payOnSite: s.payOnSite }
  });
}
__name(onRequestGet9, "onRequestGet");

// api/order.js
async function onRequestPost3({ request, env, waitUntil }) {
  await ensureDb(env);
  const raw = await request.text();
  if (raw.length > 6e4) return json({ ok: false, error: "Requ\xEAte trop volumineuse" }, 413);
  let b;
  try {
    b = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "Requ\xEAte invalide" }, 400);
  }
  if (b.website) return json({ ok: true, token: "x" });
  const { catalog, settings, promos } = await loadAll(env);
  if (!settings.open) return json({ ok: false, error: settings.closedMsg || "Commandes ferm\xE9es." }, 403);
  const now = parisNow(), q = quote({ catalog, promos, settings }, b, now);
  if (!q.ok) return json(q, 400);
  if (b.dry) return json({ ok: true, subtotal: q.subtotal, discount: q.discount, promo: q.promo && q.promo.n, fee: q.fee, total: q.total, codeMsg: q.codeMsg });
  if (await rateHit(env, "ord:" + clientIp(request), 6e5, 6)) return json({ ok: false, error: "Trop de commandes, r\xE9essayez dans quelques minutes." }, 429);
  const prenom = clean(b.prenom, 40), tel = clean(b.telephone, 20);
  if (!prenom || !/^[0-9 +().-]{6,20}$/.test(tel)) return json({ ok: false, error: "Nom ou t\xE9l\xE9phone invalide" }, 400);
  const mode = q.mode, adresse = mode === "LIVRAISON" ? clean(b.adresse, 120) : "", cp = mode === "LIVRAISON" ? clean(b.code_postal, 10) : "";
  if (mode === "LIVRAISON" && !adresse) return json({ ok: false, error: "Adresse de livraison manquante" }, 400);
  const card = b.pay === "CARTE";
  if (card && !(stripeOn(env) && settings.payOnline)) return json({ ok: false, error: "Paiement en ligne indisponible" }, 400);
  if (!card && !settings.payOnSite) return json({ ok: false, error: "Le paiement sur place est d\xE9sactiv\xE9 : payez par carte." }, 400);
  const hSel = clean(b.heure_souhaitee, 30), dSel = /^\d{4}-\d{2}-\d{2}$/.test(b.date_livraison || "") ? b.date_livraison : "";
  const slot = (settings.slots || []).find((s) => s.n === hSel);
  if (!slot || !dSel || !slotOk(dSel, hSel, now)) return json({ ok: false, error: "Livraison du vendredi 12h au dimanche 22h, au moins 45 minutes apr\xE8s la commande : choisissez un jour et un cr\xE9neau." }, 400);
  const hTxt = heureStr(dSel, hSel);
  {
    const c = await env.DB.prepare("SELECT COUNT(*) n FROM orders WHERE heure=? AND status!='ANNULEE'").bind(hTxt).first();
    if (c.n >= slot.max) return json({ ok: false, error: "Ce cr\xE9neau est complet, choisissez-en un autre." }, 409);
  }
  const id2 = "o" + rid(10), token = rid(16), ts = Date.now();
  const stmts = [env.DB.prepare(`INSERT INTO orders(id,token,num,day,hour,ts,updated,status,mode,prenom,telephone,adresse,code_postal,heure,remarque,lines,subtotal,discount,fee,total,promo,pay_pref,paid,printed) VALUES(?,?,NULL,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,0,0)`).bind(id2, token, now.day, now.hour, ts, ts, card ? "ATTENTE_PAIEMENT" : "NOUVELLE", mode, prenom, tel, adresse, cp, hTxt, clean(b.remarque, 150), JSON.stringify(q.lines), q.subtotal, q.discount, q.fee, q.total, q.promo ? q.promo.n : null, card ? "CARTE" : "SUR_PLACE")];
  for (const l of q.lines) stmts.push(env.DB.prepare("INSERT INTO lines_stat(order_id,item_id,name,cat,qty,total) VALUES(?,?,?,?,?,?)").bind(id2, l.id, l.label, l.cat, l.qty, l.total));
  await env.DB.batch(stmts);
  if (env.SHEET_WEBHOOK) {
    const p = pushSheet(env, { day: now.day, hm: now.hm, prenom, telephone: tel, adresse, commune: cp, mode, heure: hSel, livraison: dSel, remarque: clean(b.remarque, 150), pay: card ? "CARTE" : "SUR_PLACE", subtotal: q.subtotal / 100, discount: q.discount / 100, fee: q.fee / 100, total: q.total / 100, lines: q.lines.map((l) => ({ id: l.id, label: l.label, qty: l.qty, unit: l.unit / 100, total: l.total / 100, options: l.detail.join(" | ") })) });
    waitUntil ? waitUntil(p) : p;
  }
  if (Math.random() < 0.01) env.DB.prepare("UPDATE orders SET prenom='Anonymis\xE9', telephone='', adresse='', code_postal='', remarque='' WHERE ts<? AND telephone!=''").bind(Date.now() - 3 * 365 * 864e5).run().catch(() => {
  });
  if (!card) {
    await activate(env, id2);
    const o = await env.DB.prepare("SELECT num FROM orders WHERE id=?").bind(id2).first();
    return json({ ok: true, token, num: o.num, total: q.total });
  }
  try {
    const s = await createSession(env, { id: id2, token, total: q.total }, new URL(request.url).origin);
    await env.DB.prepare("UPDATE orders SET stripe_session=? WHERE id=?").bind(s.id, id2).run();
    return json({ ok: true, token, url: s.url, total: q.total });
  } catch (e) {
    await env.DB.batch([env.DB.prepare("DELETE FROM lines_stat WHERE order_id=?").bind(id2), env.DB.prepare("DELETE FROM orders WHERE id=?").bind(id2)]);
    return json({ ok: false, error: "Paiement indisponible : " + e.message }, 502);
  }
}
__name(onRequestPost3, "onRequestPost");

// api/pay.js
async function onRequestPost4({ request, env }) {
  await ensureDb(env);
  if (!stripeOn(env)) return json({ ok: false, error: "Paiement en ligne indisponible" }, 400);
  if (await rateHit(env, "pay:" + clientIp(request), 6e5, 10)) return json({ ok: false, error: "Trop de tentatives" }, 429);
  const b = await request.json().catch(() => ({}));
  const o = await env.DB.prepare("SELECT id,token,total,status,paid FROM orders WHERE token=?").bind(String(b.k || "")).first();
  if (!o || o.paid || o.status === "ANNULEE") return json({ ok: false, error: "Commande non payable" }, 400);
  try {
    const s = await createSession(env, o, new URL(request.url).origin);
    await env.DB.prepare("UPDATE orders SET stripe_session=? WHERE id=?").bind(s.id, o.id).run();
    return json({ ok: true, url: s.url });
  } catch (e) {
    return json({ ok: false, error: e.message }, 502);
  }
}
__name(onRequestPost4, "onRequestPost");

// api/stripe-webhook.js
async function onRequestPost5({ request, env }) {
  const raw = await request.text();
  if (!await verifySignature(env, raw, request.headers.get("stripe-signature"))) return json({ ok: false }, 400);
  await ensureDb(env);
  let ev;
  try {
    ev = JSON.parse(raw);
  } catch {
    return json({ ok: false }, 400);
  }
  if (ev.type === "checkout.session.completed" || ev.type === "checkout.session.async_payment_succeeded") {
    const s = ev.data.object, id2 = s.client_reference_id || s.metadata && s.metadata.order_id;
    if (id2 && s.payment_status === "paid") {
      const o = await env.DB.prepare("SELECT total FROM orders WHERE id=?").bind(id2).first();
      if (o && o.total === s.amount_total && s.currency === "eur") await markPaid(env, id2, "CARTE");
    }
  }
  return json({ ok: true });
}
__name(onRequestPost5, "onRequestPost");

// api/track.js
async function onRequestGet10({ request, env }) {
  await ensureDb(env);
  const k = new URL(request.url).searchParams.get("k") || "";
  if (!/^[a-z0-9]{16}$/.test(k)) return json({ ok: false, error: "Lien invalide" }, 400);
  let o = await env.DB.prepare("SELECT * FROM orders WHERE token=?").bind(k).first();
  if (!o) return json({ ok: false, error: "Commande introuvable" }, 404);
  if (o.status === "ATTENTE_PAIEMENT" && o.stripe_session && stripeOn(env)) {
    const s = await getSession(env, o.stripe_session);
    if (s && s.payment_status === "paid" && s.amount_total === o.total && s.currency === "eur") {
      await markPaid(env, o.id, "CARTE");
      o = await env.DB.prepare("SELECT * FROM orders WHERE token=?").bind(k).first();
    }
  }
  const { settings } = await loadAll(env);
  return json({
    ok: true,
    num: o.num,
    status: o.status,
    paid: !!o.paid,
    pay: o.pay_pref,
    mode: o.mode,
    heure: o.heure,
    ts: o.ts,
    total: o.total,
    discount: o.discount,
    fee: o.fee,
    promo: o.promo,
    lines: JSON.parse(o.lines).map((l) => ({ label: l.label, qty: l.qty, detail: [...l.inc || [], ...l.detail || []].join(" \xB7 "), total: l.total })),
    shop: { name: settings.name, phone: settings.phone, whatsapp: settings.whatsapp, prep: settings.prep }
  });
}
__name(onRequestGet10, "onRequestGet");

// api/admin/_middleware.js
async function onRequest({ request, env, next }) {
  await ensureDb(env);
  if (!isAdmin(request, env)) {
    if (await rateHit(env, "adm:" + clientIp(request), 6e5, 15)) return json({ ok: false, error: "Trop de tentatives, patientez quelques minutes." }, 429);
    return json({ ok: false, error: "Acc\xE8s refus\xE9" }, 401);
  }
  return next();
}
__name(onRequest, "onRequest");

// ../.wrangler/tmp/pages-Z6x5gr/functionsRoutes-0.9238269523334578.mjs
var routes = [
  {
    routePath: "/api/admin/catalog",
    mountPath: "/api/admin",
    method: "GET",
    middlewares: [],
    modules: [onRequestGet]
  },
  {
    routePath: "/api/admin/catalog",
    mountPath: "/api/admin",
    method: "PUT",
    middlewares: [],
    modules: [onRequestPut]
  },
  {
    routePath: "/api/admin/image",
    mountPath: "/api/admin",
    method: "DELETE",
    middlewares: [],
    modules: [onRequestDelete]
  },
  {
    routePath: "/api/admin/image",
    mountPath: "/api/admin",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost]
  },
  {
    routePath: "/api/admin/orders",
    mountPath: "/api/admin",
    method: "GET",
    middlewares: [],
    modules: [onRequestGet2]
  },
  {
    routePath: "/api/admin/orders",
    mountPath: "/api/admin",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost2]
  },
  {
    routePath: "/api/admin/promos",
    mountPath: "/api/admin",
    method: "GET",
    middlewares: [],
    modules: [onRequestGet3]
  },
  {
    routePath: "/api/admin/promos",
    mountPath: "/api/admin",
    method: "PUT",
    middlewares: [],
    modules: [onRequestPut2]
  },
  {
    routePath: "/api/admin/recipes",
    mountPath: "/api/admin",
    method: "GET",
    middlewares: [],
    modules: [onRequestGet4]
  },
  {
    routePath: "/api/admin/recipes",
    mountPath: "/api/admin",
    method: "PUT",
    middlewares: [],
    modules: [onRequestPut3]
  },
  {
    routePath: "/api/admin/settings",
    mountPath: "/api/admin",
    method: "GET",
    middlewares: [],
    modules: [onRequestGet5]
  },
  {
    routePath: "/api/admin/settings",
    mountPath: "/api/admin",
    method: "PUT",
    middlewares: [],
    modules: [onRequestPut4]
  },
  {
    routePath: "/api/admin/stats",
    mountPath: "/api/admin",
    method: "GET",
    middlewares: [],
    modules: [onRequestGet6]
  },
  {
    routePath: "/api/img/:id",
    mountPath: "/api/img",
    method: "GET",
    middlewares: [],
    modules: [onRequestGet7]
  },
  {
    routePath: "/api/board",
    mountPath: "/api",
    method: "GET",
    middlewares: [],
    modules: [onRequestGet8]
  },
  {
    routePath: "/api/menu",
    mountPath: "/api",
    method: "GET",
    middlewares: [],
    modules: [onRequestGet9]
  },
  {
    routePath: "/api/order",
    mountPath: "/api",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost3]
  },
  {
    routePath: "/api/pay",
    mountPath: "/api",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost4]
  },
  {
    routePath: "/api/stripe-webhook",
    mountPath: "/api",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost5]
  },
  {
    routePath: "/api/track",
    mountPath: "/api",
    method: "GET",
    middlewares: [],
    modules: [onRequestGet10]
  },
  {
    routePath: "/api/admin",
    mountPath: "/api/admin",
    method: "",
    middlewares: [onRequest],
    modules: []
  }
];

// ../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/path-to-regexp/dist.es2015/index.js
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count--;
          if (count === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
__name(lexer, "lexer");
function parse(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path = "";
  var tryConsume = /* @__PURE__ */ __name(function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  }, "tryConsume");
  var mustConsume = /* @__PURE__ */ __name(function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  }, "mustConsume");
  var consumeText = /* @__PURE__ */ __name(function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  }, "consumeText");
  var isSafe = /* @__PURE__ */ __name(function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  }, "isSafe");
  var safePattern = /* @__PURE__ */ __name(function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  }, "safePattern");
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path += prefix;
        prefix = "";
      }
      if (path) {
        result.push(path);
        path = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path += value;
      continue;
    }
    if (path) {
      result.push(path);
      path = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
__name(parse, "parse");
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
__name(match, "match");
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = /* @__PURE__ */ __name(function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    }, "_loop_1");
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path, index, params };
  };
}
__name(regexpToFunction, "regexpToFunction");
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
__name(escapeString, "escapeString");
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
__name(flags, "flags");
function regexpToRegexp(path, keys) {
  if (!keys)
    return path;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path.source);
  }
  return path;
}
__name(regexpToRegexp, "regexpToRegexp");
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path) {
    return pathToRegexp(path, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
__name(arrayToRegexp, "arrayToRegexp");
function stringToRegexp(path, keys, options) {
  return tokensToRegexp(parse(path, options), keys, options);
}
__name(stringToRegexp, "stringToRegexp");
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
__name(tokensToRegexp, "tokensToRegexp");
function pathToRegexp(path, keys, options) {
  if (path instanceof RegExp)
    return regexpToRegexp(path, keys);
  if (Array.isArray(path))
    return arrayToRegexp(path, keys, options);
  return stringToRegexp(path, keys, options);
}
__name(pathToRegexp, "pathToRegexp");

// ../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/pages-template-worker.ts
var escapeRegex = /[.+?^${}()|[\]\\]/g;
function getOriginalPathPrefix(requestPath, normalizedPrefix) {
  let end = 0;
  for (let index = 0; index < normalizedPrefix.length; index++) {
    end++;
    if (normalizedPrefix[index] === "/") {
      while (requestPath[end] === "/") {
        end++;
      }
    }
  }
  return requestPath.slice(0, end);
}
__name(getOriginalPathPrefix, "getOriginalPathPrefix");
function* executeRequest(request) {
  const requestPath = new URL(request.url).pathname;
  const normalizedRequestPath = requestPath.replace(/\/+/g, "/");
  for (const route of [...routes].reverse()) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath) || routeMatcher(normalizedRequestPath);
    const originalMountMatch = mountMatcher(requestPath);
    const mountMatchResult = originalMountMatch || mountMatcher(normalizedRequestPath);
    if (matchResult && mountMatchResult) {
      const path = originalMountMatch ? originalMountMatch.path : getOriginalPathPrefix(requestPath, mountMatchResult.path);
      for (const handler of route.middlewares.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path
        };
      }
    }
  }
  for (const route of routes) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: true
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult && route.modules.length) {
      for (const handler of route.modules.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: matchResult.path
        };
      }
      break;
    }
  }
}
__name(executeRequest, "executeRequest");
var pages_template_worker_default = {
  async fetch(originalRequest, env, workerContext) {
    let request = originalRequest;
    const handlerIterator = executeRequest(request);
    let data = {};
    let isFailOpen = false;
    const next = /* @__PURE__ */ __name(async (input, init) => {
      if (input !== void 0) {
        let url = input;
        if (typeof input === "string") {
          url = new URL(input, request.url).toString();
        }
        request = new Request(url, init);
      }
      const result = handlerIterator.next();
      if (result.done === false) {
        const { handler, params, path } = result.value;
        const context = {
          request: new Request(request.clone()),
          functionPath: path,
          next,
          params,
          get data() {
            return data;
          },
          set data(value) {
            if (typeof value !== "object" || value === null) {
              throw new Error("context.data must be an object");
            }
            data = value;
          },
          env,
          waitUntil: workerContext.waitUntil.bind(workerContext),
          passThroughOnException: /* @__PURE__ */ __name(() => {
            isFailOpen = true;
          }, "passThroughOnException")
        };
        const response = await handler(context);
        if (!(response instanceof Response)) {
          throw new Error("Your Pages function should return a Response");
        }
        return cloneResponse(response);
      } else if ("ASSETS") {
        const response = await env["ASSETS"].fetch(request);
        return cloneResponse(response);
      } else {
        const response = await fetch(request);
        return cloneResponse(response);
      }
    }, "next");
    try {
      return await next();
    } catch (error) {
      if (isFailOpen) {
        const response = await env["ASSETS"].fetch(request);
        return cloneResponse(response);
      }
      throw error;
    }
  }
};
var cloneResponse = /* @__PURE__ */ __name((response) => (
  // https://fetch.spec.whatwg.org/#null-body-status
  new Response(
    [101, 204, 205, 304].includes(response.status) ? null : response.body,
    response
  )
), "cloneResponse");
export {
  pages_template_worker_default as default
};
