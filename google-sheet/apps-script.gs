/* Google Sheet "DB OTradition" > Extensions > Apps Script > coller ce code.
   Déployer > Nouveau déploiement > Application Web : exécuter en tant que "Moi", accès "Tout le monde".
   Copier l'URL /exec dans wrangler.toml (SHEET_WEBHOOK). Choisir un SECRET et le mettre aussi dans Cloudflare (SHEET_SECRET). */
const SECRET = 'CHANGER-MOI';
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.secret !== SECRET) return out({ ok: false });
  const ss = SpreadsheetApp.getActive(), c = ss.getSheetByName('COMMANDES'), l = ss.getSheetByName('DETAILS_COMMANDES');
  const ids = c.getLastRow() > 1 ? c.getRange(2, 1, c.getLastRow() - 1, 1).getValues().flat().map(v => parseInt(String(v).replace(/\D/g, '')) || 1000) : [1000];
  const id = 'OT-' + (Math.max(1000, ...ids) + 1), eur = n => Number(n).toFixed(2) + ' €';
  const [y, m, j] = d.day.split('-');
  c.appendRow([id, j + '/' + m + '/' + y + ' ' + d.hm, d.prenom, d.telephone, d.adresse, '', d.commune, d.remarque, d.heure,
    eur(d.subtotal), eur(d.fee), eur(d.total), d.pay === 'CARTE' ? 'CB' : 'ESPECES', d.pay === 'CARTE' ? 'En attente' : 'À payer', 'Nouvelle', '', '', d.commune, '', '', d.livraison || d.day]);
  d.lines.forEach(x => l.appendRow([id, x.id, x.label, x.qty, eur(x.unit), 'NON', eur(x.total), x.options]));
  return out({ ok: true, id: id });
}
const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
