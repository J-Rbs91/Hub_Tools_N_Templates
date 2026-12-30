import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';

/* Contrats de la marque (HF-151, HF-152) : la mire d'un frontofocomètre vue
   dans l'oculaire, verre torique en place, en trois dessins. Règles dans .uxer/identity.md, section 10. Une assertion qui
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

/* Nombre de traits d'un tracé : chaque trait est un segment « M…L… ». */
const segments = d => (d.match(/M/g) || []).length;
const traces = svg => [...svg.matchAll(/<path[^>]* d="([^"]+)"/g)].map(m => m[1]);

test('le dessin « petit » : un disque, six traits, tons échangés sur thème sombre', () => {
  const favicon = lire('assets/favicon.svg');
  assert.match(favicon, /viewBox="0 0 16 16"/, 'grille de 16');
  assert.equal((favicon.match(/<circle/g) || []).length, 1, 'le disque de l\'oculaire');
  assert.deepEqual(traces(favicon).map(segments), [6], 'six traits, ni degrés ni fil sous 24 px');
  assert.match(favicon, /prefers-color-scheme:\s*dark/, 'disque clair sur thème sombre');
});

test('le dessin « grand » porte les degrés, le fil et douze traits ; le « moyen » dix traits seuls', () => {
  const logo = lire('assets/logo.svg');
  assert.deepEqual(traces(logo).map(segments), [36, 1, 12], 'logo.svg : 36 graduations (tous les 10 degrés), le fil d\'axe, douze traits');
  const accueil = lire('index.html');
  const marque = accueil.match(/<span class="brand__mark"[^>]*>([\s\S]*?)<\/span>/);
  assert.ok(marque, 'marque absente de la barre du hub');
  assert.match(marque[0], /aria-hidden="true"/, 'décorative : le nom du magasin la suit en texte');
  assert.match(marque[1], /<circle class="mq-o"/);
  assert.deepEqual(traces(marque[1]).map(segments), [10], 'barre du hub : dix traits');
  assert.match(marque[1], /class="mq-t"/);
});

test('les traits d\'un même dessin sont tous parallèles, sur l\'axe à 30 degrés', () => {
  const dessins = [traces(lire('assets/logo.svg'))[2], traces(lire('assets/favicon.svg'))[0],
    traces(lire('index.html').match(/<span class="brand__mark"[\s\S]*?<\/span>/)[0])[0]];
  for (const d of dessins) {
    for (const [, x1, y1, x2, y2] of d.matchAll(/M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)/g)) {
      const angle = Math.atan2(-(y2 - y1), x2 - x1) * 180 / Math.PI;
      assert.ok(Math.abs(angle - 30) < 1, `trait à ${angle.toFixed(1)} degrés au lieu de 30`);
    }
  }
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
