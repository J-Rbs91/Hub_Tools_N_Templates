import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

/* Contrats de la direction neumorphique : ce qui empêche le relief de devenir illisible.
   Un échec se répare dans la feuille ou dans la page, jamais en abaissant un seuil. */
const lire = chemin => readFileSync(chemin, 'utf8');
const css = lire('assets/css/neumorphisme.css');
const accueilCss = lire('assets/css/hub.css');
const outils = ['cloture-caisse', 'demande-ordonnance', 'epaisseur-verres', 'lentilles-souples'];
const pages = [
  'index.html', 'cgu/index.html',
  ...['campagne-email', ...outils].map(nom => 'outils/' + nom + '/index.html'),
  ...['rgpd-mailing', 'sauvegarde-fichier', 'sync-drive', 'campagne-email'].map(nom => 'docs/' + nom + '/index.html'),
  'docs/formes-types/oma-comparateur.html', 'docs/formes-types/scanner.html', 'tests/securite/index.html',
];

function jeton(nom) {
  const valeur = css.match(new RegExp('--' + nom + ':\\s*(#[\\da-f]{6})\\b', 'i'));
  assert.ok(valeur, 'jeton absent : --' + nom);
  return valeur[1];
}
function luminance(hex) {
  const [r, g, b] = hex.match(/[a-f\d]{2}/gi).map(c => parseInt(c, 16) / 255)
    .map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return r * .2126 + g * .7152 + b * .0722;
}
function contraste(a, b) {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
}
const surfaces = ['matiere', 'matiere-haute', 'fond-creux'];

test('textes à 4,5:1 au moins sur les trois surfaces : plateau, touche et creux', () => {
  for (const encre of ['ink', 'ink-2', 'grey', 'mire', 'danger-ink', 'succes', 'ambre']) {
    for (const surface of surfaces) {
      const c = contraste(jeton(encre), jeton(surface));
      assert.ok(c >= 4.5, '--' + encre + ' sur --' + surface + ' : ' + c.toFixed(2));
    }
  }
  for (const fond of ['mire', 'mire-haute', 'mire-basse']) assert.ok(contraste('#ffffff', jeton(fond)) >= 4.5, 'texte blanc sur --' + fond);
  for (const etat of [['danger-ink', 'danger-bg'], ['succes', 'succes-bg'], ['ambre', 'ambre-bg']]) {
    assert.ok(contraste(jeton(etat[0]), jeton(etat[1])) >= 4.5, etat.join(' sur '));
  }
});

test('arête : le contour d’un contrôle se voit sans compter sur l’ombre (3:1)', () => {
  for (const surface of surfaces) {
    const c = contraste(jeton('arete'), jeton(surface));
    assert.ok(c >= 3, '--arete sur --' + surface + ' : ' + c.toFixed(2));
  }
  // Tout volume qui s'actionne ou se remplit porte cette arête, pas seulement des ombres floues.
  for (const volume of ['relief-1', 'relief-survol', 'creux']) {
    assert.match(css, new RegExp('--' + volume + ':[^;]*var\\(--arete\\)'), 'arête absente de --' + volume);
  }
});

test('contraste renforcé, couleurs forcées et mouvement réduit prévus', () => {
  for (const requete of ['prefers-contrast:more', 'forced-colors:active', 'prefers-reduced-motion:reduce']) {
    assert.ok(css.includes('@media (' + requete + ')'), 'repli absent : ' + requete);
  }
  assert.match(css, /:focus-visible[^{]*\{[^}]*outline:3px solid/);
});

test('l’impression reste gouvernée par chaque page', () => {
  assert.match(css, /@media screen\s*\{/);
  assert.doesNotMatch(css, /@media print\s*\{/);
  // Hors du bloc écran, seule la déclaration de police est admise.
  const avant = css.slice(0, css.search(/@media screen\s*\{/)).replace(/\/\*[\s\S]*?\*\//g, '').replace(/@font-face\s*\{[^}]*\}/g, '');
  assert.equal(avant.trim(), '', 'une règle échappe à @media screen');
});

test('police embarquée : fichier local, licence jointe et consignée', () => {
  const fichiers = [...css.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map(m => m[1]);
  assert.ok(fichiers.length > 0);
  for (const fichier of fichiers) {
    assert.doesNotMatch(fichier, /^(?:https?:)?\/\//, 'ressource distante : ' + fichier);
    assert.ok(existsSync('assets/css/' + fichier), 'fichier absent : ' + fichier);
  }
  assert.ok(existsSync('assets/fonts/OFL-instrument-sans.txt'));
  assert.match(lire('THIRD-PARTY-NOTICES.md'), /Instrument Sans/);
});

for (const page of pages) {
  test('page raccordée à la matière commune : ' + page, () => {
    const html = lire(page);
    const liens = [...html.matchAll(/<link rel="stylesheet" href="([^"]*neumorphisme\.css)">/g)];
    assert.equal(liens.length, 1, 'lien unique attendu');
    assert.equal(liens[0][1], '../'.repeat(page.split('/').length - 1) + 'assets/css/neumorphisme.css');
    const place = liens[0].index;
    assert.ok(place < html.indexOf('</head>'), 'la feuille se charge dans l’en-tête');
    const style = html.indexOf('</style>');
    if (page !== 'index.html') assert.ok(style !== -1 && style < place, 'la feuille suit le CSS de la page');
    assert.doesNotMatch(html, /theme-bleu-gris|repertoire\.css/i, 'feuille d’une identité précédente');
  });
}

test('accueil : sa feuille propre suit la matière commune', () => {
  const accueil = lire('index.html');
  assert.ok(accueil.indexOf('assets/css/hub.css') > accueil.indexOf('assets/css/neumorphisme.css'));
  assert.doesNotMatch(accueilCss, /@import|https?:\/\//);
});

test('contact : l’erreur s’affiche sous son champ, au-dessus de la barre d’actions', () => {
  const accueil = lire('index.html');
  assert.match(accueil, /champ\.closest\('\.field'\)\.after\(noteEl\)/);
  assert.match(accueil, /failEl\.scrollIntoView/);
  assert.match(accueilCss, /\.c-error, \.c-fail \{ scroll-margin-bottom:/);
});

test('râtelier : chaque outil ouvre les trois autres et marque le sien', () => {
  for (const outil of outils) {
    const html = lire('outils/' + outil + '/index.html');
    const nav = html.match(/<nav class="rack"[^>]*aria-label="[^"]+"[^>]*>([\s\S]*?)<\/nav>/);
    assert.ok(nav, 'râtelier absent : ' + outil);
    const liens = [...nav[1].matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)];
    assert.deepEqual(liens.map(l => l[1]).sort(), outils.map(nom => '../' + nom + '/').sort());
    const courant = liens.filter(l => /aria-current="page"/.test(l[0]));
    assert.deepEqual(courant.map(l => l[1]), ['../' + outil + '/']);
    assert.doesNotMatch(nav[1], /campagne-email/, 'la campagne e-mail ne doit pas être proposée');
    assert.match(html, /\.rack[^{}]*\{\s*display:none|interface\.css/, 'râtelier imprimé : ' + outil);
  }
});
