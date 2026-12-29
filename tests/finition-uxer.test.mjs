import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

/* Contrats de la finition UX de décembre 2026 (HF-130 à HF-136).
   Chaque assertion garde un comportement vérifié en navigateur : elle se
   répare dans la page, jamais en l'affaiblissant ici. */
const lire = chemin => readFileSync(chemin, 'utf8');
const theme = lire('assets/css/theme-bleu-gris.css');
const repertoire = lire('assets/css/repertoire.css');
const caisse = lire('outils/cloture-caisse/index.html');
const ordonnance = lire('outils/demande-ordonnance/index.html');
const epaisseur = lire('outils/epaisseur-verres/index.html');
const lentilles = lire('outils/lentilles-souples/index.html');
const campagne = lire('outils/campagne-email/index.html');
const accueil = lire('index.html');

test('les cinq outils partagent le même lien de retour', () => {
  for (const [nom, source] of Object.entries({ caisse, ordonnance, epaisseur, lentilles, campagne })) {
    assert.match(
      source,
      /<a class="back-link" href="\.\.\/\.\.\/"[^>]*>&#8592; Outils<\/a>/,
      'lien « ← Outils » absent : ' + nom,
    );
  }
  assert.match(theme, /\.site-header \.back-link, \.topbar \.back-link \{[^}]*min-height:44px/);
  assert.doesNotMatch(caisse, /page-kicker">/);
  assert.doesNotMatch(ordonnance, /workspace-kicker">|topbar__name">/);
});

test('jetons de mouvement partagés et repli sans animation', () => {
  assert.match(theme, /--dur-1:\.12s; --dur-2:\.18s;/);
  assert.match(repertoire, /@starting-style/);
  assert.match(repertoire, /prefers-reduced-motion:reduce\)\{\s*\.modal-overlay \.modal/);
  assert.match(ordonnance, /prefers-reduced-motion:reduce\)\{\s*\.ov \.ov-box/);
});

test('accueil : actions de modale toujours visibles, outils fermés toujours absents', () => {
  assert.match(repertoire, /\.modal__actions\{\s*position:sticky;bottom:0/);
  assert.doesNotMatch(accueil, /outils\/campagne-email\//, 'la campagne e-mail ne doit pas être proposée');
});

test('caisse : saisie protégée, suppression rattrapable, impression conservée', () => {
  assert.match(caisse, /addEventListener\('beforeunload'/);
  assert.match(caisse, /saisieNonEnregistree/);
  assert.match(caisse, /id="toast-action"/);
  assert.match(caisse, /label:\s*'Annuler'/);
  assert.match(caisse, /@media print \{\s*\.cash-layout \{ display:grid;grid-template-columns:repeat\(6,1fr\)/);
  assert.match(caisse, /"pieces pieces billets billets paiements paiements" "especes especes especes ecart ecart ecart"/);
  const ordre = ['id="pieces"', 'id="billets"', 'id="especes"', 'id="paiements"', 'id="ecart"', 'id="historique"'].map(id => caisse.indexOf(id));
  assert.ok(ordre.every((position, i) => position > 0 && (i === 0 || position > ordre[i - 1])), 'ordre des sections de caisse modifié');
});

test('ordonnance : finition limitée à l’écran, fenêtre « champs vides » au clavier', () => {
  const debut = ordonnance.indexOf("/* UXER 04 : finition de l'écran de saisie");
  const fin = ordonnance.lastIndexOf('</style>');
  assert.ok(debut !== -1 && fin > debut, 'bloc UXER 04 introuvable');
  const bloc = ordonnance.slice(debut, fin);
  assert.doesNotMatch(bloc, /@media print/);
  const hors = bloc.replace(/\/\*[\s\S]*?\*\//g, '').split(/@media screen[^{]*\{/)[0].trim();
  assert.equal(hors, '', 'une règle de finition échappe à @media screen');
  assert.equal((ordonnance.match(/<(?:input|select|textarea)\b[^>]*\bdata-k="/g) || []).length, 54, 'nombre de champs data-k modifié');
  assert.match(ordonnance, /getElementById\('blank-complete'\)\.focus\(\)/);
});

test('épaisseur : finition limitée à l’écran, résultats lisibles sans défilement latéral', () => {
  const debut = epaisseur.indexOf('/* UXER 04 : finition (2026-12)');
  const fin = epaisseur.indexOf('</style>');
  assert.ok(debut !== -1 && fin > debut, 'bloc UXER 04 introuvable');
  const bloc = epaisseur.slice(debut, fin);
  assert.doesNotMatch(bloc, /@media print/);
  assert.match(bloc, /\.thickness-summary \.res-eyes tbody td:nth-child\(5\)::before \{ content:"Ép\. centre"; \}/);
  assert.match(epaisseur, /<th>Œil<\/th><th>Indice<\/th><th>Ép\. maxi bord<\/th><th>Ép\. mini bord<\/th><th>Ép\. centre<\/th><th>Ø utile<\/th>/, 'ordre des colonnes de résultat modifié : revoir les libellés mobiles');
});

test('lentilles : « œil » écrit correctement dans les textes visibles', () => {
  assert.doesNotMatch(lentilles, /<h3>[^<]*oeil/);
  assert.doesNotMatch(lentilles, /aria-label="[^"]*oeil/);
  assert.match(lentilles, /catalogue \(prochainement\)/);
});

test('aucun tiret cadratin dans les textes visibles des pages retouchées', () => {
  for (const [nom, source] of Object.entries({ caisse, campagne })) {
    /* Lecture hors commentaires : on découpe sur les ouvertures et on ne garde
       que ce qui suit chaque fermeture (ce n'est pas un nettoyage de HTML). */
    const horsBlocs = (texte, ouvre, ferme) => texte.split(ouvre).map((morceau, i) => {
      if (i === 0) return morceau;
      const finBloc = morceau.indexOf(ferme);
      return finBloc === -1 ? '' : morceau.slice(finBloc + ferme.length);
    }).join('');
    const sansCommentaires = horsBlocs(horsBlocs(source, '<!--', '-->'), '/*', '*/')
      .split('\n').filter(ligne => !/^\s*\/\//.test(ligne)).join('\n');
    assert.doesNotMatch(sansCommentaires, /—|&#8212;|&mdash;/, 'tiret cadratin visible : ' + nom);
  }
});
