import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';

/* Contrats de la marque (HF-151) : un verre concave vu en coupe, en trois
   dessins. Règles dans .uxer/identity.md, section 10. Une assertion qui
   échoue se répare dans la page ou dans le fichier, jamais ici. */
const lire = chemin => readFileSync(chemin, 'utf8');
const pages = [
  'index.html',
  'cgu/index.html',
  'outils/campagne-email/index.html',
  'outils/cloture-caisse/index.html',
  'outils/demande-ordonnance/index.html',
  'outils/epaisseur-verres/index.html',
  'outils/lentilles-souples/index.html',
  'docs/campagne-email/index.html',
  'docs/rgpd-mailing/index.html',
  'docs/sauvegarde-fichier/index.html',
  'docs/sync-drive/index.html',
];

test('chaque page référence les trois icônes, par chemin relatif vers assets/', () => {
  const attendus = [
    [/<link rel="icon" href="([^"]+)" sizes="32x32">/, 'assets/favicon.ico'],
    [/<link rel="icon" href="([^"]+)" type="image\/svg\+xml">/, 'assets/favicon.svg'],
    [/<link rel="apple-touch-icon" href="([^"]+)">/, 'assets/apple-touch-icon.png'],
  ];
  for (const page of pages) {
    const source = lire(page);
    for (const [motif, cible] of attendus) {
      const lien = source.match(motif);
      assert.ok(lien, `${page} : lien manquant vers ${cible}`);
      assert.ok(!/^(?:[a-z]+:|\/)/i.test(lien[1]), `${page} : ${lien[1]} doit rester relatif`);
      assert.equal(normalize(join(dirname(page), lien[1])), normalize(cible), `${page} : ${lien[1]} ne mène pas à ${cible}`);
    }
  }
});

test('les fichiers de la marque existent et sont de la nature annoncée', () => {
  for (const f of ['logo.svg', 'favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'app-icon.svg']) {
    assert.ok(existsSync(join('assets', f)), `assets/${f} manquant`);
  }
  const ico = readFileSync('assets/favicon.ico');
  assert.equal(ico.readUInt16LE(0), 0, 'favicon.ico : en-tête');
  assert.equal(ico.readUInt16LE(2), 1, 'favicon.ico : type icône');
  const tailles = Array.from({ length: ico.readUInt16LE(4) }, (_, i) => ico[6 + 16 * i]);
  assert.deepEqual(tailles, [16, 32, 48], 'favicon.ico : 16, 32 et 48 px');
  const png = readFileSync('assets/apple-touch-icon.png');
  assert.equal(png.subarray(1, 4).toString('latin1'), 'PNG');
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [180, 180], 'apple-touch-icon.png : 180 x 180');
  assert.equal(png[25], 2, 'apple-touch-icon.png : opaque (RVB sans canal alpha), le système arrondit lui-même');
});

test('aucun fichier de la marque ne dépend d\'une ressource extérieure', () => {
  for (const f of ['logo.svg', 'favicon.svg', 'app-icon.svg']) {
    const svg = lire(join('assets', f));
    const hors = svg.replaceAll('http://www.w3.org/2000/svg', '');
    assert.doesNotMatch(hors, /https?:|<image|<script|@import|url\((?!#)/, `assets/${f} : référence externe`);
  }
});

test('le dessin « petit » est plein et suit le thème du navigateur', () => {
  const favicon = lire('assets/favicon.svg');
  assert.equal((favicon.match(/<path/g) || []).length, 1, 'un seul tracé : aucune bande sous 24 px');
  assert.match(favicon, /viewBox="0 0 16 16"/, 'grille de 16');
  assert.match(favicon, /prefers-color-scheme:\s*dark/, 'encre claire sur thème sombre');
});

test('le dessin « grand » porte trois bandes par creux, le « moyen » une seule', () => {
  const logo = lire('assets/logo.svg');
  assert.equal((logo.match(/<path/g) || []).length, 4, 'logo.svg : le corps et trois bandes');
  const accueil = lire('index.html');
  const marque = accueil.match(/<span class="brand__mark"[^>]*>([\s\S]*?)<\/span>/);
  assert.ok(marque, 'marque absente de la barre du hub');
  assert.match(marque[0], /aria-hidden="true"/, 'décorative : le nom du magasin la suit en texte');
  assert.equal((marque[1].match(/<path/g) || []).length, 2, 'barre du hub : le corps et une bande');
  assert.match(marque[1], /class="mq-e"/);
  assert.match(marque[1], /class="mq-b"/);
});

test('l\'ancienne paire de lunettes ne revient pas', () => {
  const lunettes = /M2\.5 13 5 7|bm-temple|bm-lens|bm-bridge|mark-draw|class="optic"/;
  for (const f of ['index.html', 'assets/css/hub.css', 'assets/css/repertoire.css', 'assets/favicon.svg', '.github/readme-hero.svg']) {
    assert.doesNotMatch(lire(f), lunettes, `${f} : reste de l'ancienne marque`);
  }
});

test('la marque du hub est fixe', () => {
  const css = lire('assets/css/hub.css');
  const regles = css.match(/\.brand__mark[^{]*\{[^}]*\}/g) || [];
  assert.ok(regles.length > 0);
  for (const regle of regles) assert.doesNotMatch(regle, /animation|transition/, 'aucune animation sur la marque');
});
