import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';

/* Contrats de la marque (HF-151, HF-152) : la mire d'un frontofocomètre vue
   dans l'oculaire, verre torique en place, en trois dessins. Le trait n'est
   pas dessiné : c'est un point flouté le long de l'axe (HF-153). Règles dans .uxer/identity.md, section 10. Une assertion qui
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

/* La couronne : un groupe tourné sur l'axe, flouté par un filtre, qui porte les points. */
const couronne = svg => {
  const g = svg.match(/<g [^>]*transform="rotate\(-30 50 50\)"[^>]*filter="url\(#([\w-]+)\)"[^>]*>([\s\S]*?)<\/g>/);
  assert.ok(g, 'couronne absente : groupe tourné de -30 degrés et flouté');
  const filtre = svg.match(new RegExp(`<filter id="${g[1]}"[\\s\\S]*?</filter>`));
  assert.ok(filtre, `filtre #${g[1]} absent`);
  return { groupe: g[0], points: (g[2].match(/<circle/g) || []).length, filtre: filtre[0] };
};
const marqueDuHub = () => {
  const marque = lire('index.html').match(/<span class="brand__mark"[^>]*>([\s\S]*?)<\/span>/);
  assert.ok(marque, 'marque absente de la barre du hub');
  return marque;
};

test('le dessin « petit » : un disque, six points, tons échangés sur thème sombre', () => {
  const favicon = lire('assets/favicon.svg');
  assert.match(favicon, /<circle class="o" cx="50" cy="50" r="50"\/>/, 'le disque de l\'oculaire');
  assert.equal(couronne(favicon).points, 6, 'six points');
  assert.doesNotMatch(favicon, /<path/, 'ni degrés ni fil sous 64 px');
  assert.match(favicon, /prefers-color-scheme:\s*dark/, 'disque clair sur thème sombre');
});

test('le dessin « grand » porte les degrés, le fil et douze points ; le « moyen » huit points seuls', () => {
  const logo = lire('assets/logo.svg');
  const traces = [...logo.matchAll(/<path[^>]* d="([^"]+)"/g)].map(m => (m[1].match(/M/g) || []).length);
  assert.deepEqual(traces, [36, 1], 'logo.svg : 36 graduations (tous les 10 degrés) et le fil d\'axe');
  assert.equal(couronne(logo).points, 12, 'logo.svg : douze points');
  const marque = marqueDuHub();
  assert.match(marque[0], /aria-hidden="true"/, 'décorative : le nom du magasin la suit en texte');
  assert.match(marque[1], /<circle class="mq-o"/);
  assert.match(couronne(marque[1]).groupe, /class="mq-t"/);
  assert.equal(couronne(marque[1]).points, 8, 'barre du hub : huit points');
  assert.doesNotMatch(marque[1], /<path/, 'barre du hub : ni degrés ni fil');
});

test('le flou est directionnel : large le long de l\'axe, presque nul en travers', () => {
  for (const [nom, svg] of [['logo.svg', lire('assets/logo.svg')], ['favicon.svg', lire('assets/favicon.svg')],
    ['app-icon.svg', lire('assets/app-icon.svg')], ['barre du hub', marqueDuHub()[1]], ['bannière', lire('.github/readme-hero.svg')]]) {
    const ecarts = couronne(svg).filtre.match(/<feGaussianBlur stdDeviation="([\d.]+) ([\d.]+)"/);
    assert.ok(ecarts, `${nom} : le flou doit porter deux écarts, un par direction`);
    assert.ok(+ecarts[1] >= 6 * +ecarts[2], `${nom} : flou ${ecarts[1]} le long de l'axe contre ${ecarts[2]} en travers, la direction se perd`);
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
