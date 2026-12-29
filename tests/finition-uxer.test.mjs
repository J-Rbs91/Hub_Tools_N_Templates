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

/* Faux DOM minimal : juste ce que renderResult() manipule. */
function fauxNoeud(balise) {
  const noeud = {
    balise, children: [], className: '', attrs: {}, id: '', scope: '', texte: '', html: '',
    get firstChild() { return this.children[0] || null; },
    removeChild(enfant) { this.children.splice(this.children.indexOf(enfant), 1); },
    appendChild(enfant) { this.children.push(enfant); return enfant; },
    setAttribute(cle, valeur) { this.attrs[cle] = valeur; },
    set textContent(valeur) { this.texte = String(valeur); this.children = []; },
    get textContent() { return this.texte + this.children.map(enfant => enfant.textContent).join(''); },
    set innerHTML(valeur) { this.html = valeur; this.children = []; },
    get innerHTML() { return this.html; },
  };
  noeud.classList = { add(classe) { noeud.className = (noeud.className + ' ' + classe).trim(); } };
  return noeud;
}

/* Exécute le vrai renderResult() de la page, extrait du script, sur ce faux DOM. */
function rendreEpaisseurs() {
  const debut = epaisseur.indexOf('var resultatPrecedent = {};');
  const fin = epaisseur.indexOf('/* ═══════════ VUES 2D DES ÉPAISSEURS');
  assert.ok(debut !== -1 && fin > debut, 'renderResult introuvable');
  const noeuds = {};
  const el = id => (noeuds[id] ||= fauxNoeud('div'));
  const documentFactice = { createElement: fauxNoeud, createTextNode: texte => ({ textContent: String(texte) }) };
  const models = {};
  const fmt = mm => mm.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' mm';
  const fmt0 = mm => Math.ceil(mm) + ' mm';
  const rendre = new Function('el', 'document', 'models', 'fmt', 'fmt0', 'BLANK_MARGIN', 'toricMeridians', 'renderProfiles',
    epaisseur.slice(debut, fin) + '\nreturn renderResult;')(el, documentFactice, models, fmt, fmt0, 2, () => [], () => {});
  const lignes = () => el('res-body').children.map(tr => tr.children.map(cellule => ({
    texte: cellule.textContent, classe: cellule.className, balise: cellule.balise, entetes: cellule.attrs.headers || '',
  })));
  return { rendre, models, lignes, el };
}
const verre = (type, etMax, etMin, CT) => ({ type, etMax, etMin, CT, blank: 63, n: 1.67, cyl: 0, nasal: 0 });

test('épaisseur : le résultat se lit sous chaque verre, l’épaisseur la plus forte ressort', () => {
  const { rendre, models, lignes, el } = rendreEpaisseurs();
  models.od = verre('neg', 6.03, 3.42, 1.2);
  models.og = verre('pos', 1.1, 0.8, 4.6);
  rendre();
  const rendu = lignes();
  assert.deepEqual(rendu.map(ligne => ligne[1].texte), ['Bord maxi', 'Bord mini', 'Centre', 'Ø utile', 'Indice']);
  for (const ligne of rendu) {
    assert.deepEqual(ligne.map(cellule => cellule.balise), ['td', 'th', 'td'], 'libellé au centre, OD à gauche, OG à droite');
    assert.match(ligne[0].entetes, /^res-col-od res-row-/);
    assert.match(ligne[2].entetes, /^res-col-og res-row-/);
  }
  assert.deepEqual(rendu[0].map(cellule => cellule.texte), ['6,03 mm', 'Bord maxi', '1,10 mm']);
  assert.deepEqual(rendu[3].map(cellule => cellule.texte), ['61 mm', 'Ø utile', '61 mm']);
  assert.deepEqual(rendu[4].map(cellule => cellule.texte), ['1,67', 'Indice', '1,67']);
  // Verre négatif : l'accent va au bord. Verre positif : il va au centre.
  assert.equal(rendu[0][0].classe, 'big');
  assert.equal(rendu[2][0].classe, '');
  assert.equal(rendu[0][2].classe, '');
  assert.equal(rendu[2][2].classe, 'big');
  assert.equal(el('readout-od').textContent, 'OD 6,03 mm au bord');
  assert.equal(el('readout-og').textContent, 'OG 4,60 mm au centre');
  assert.equal(el('res-col-od').textContent, 'OD −');
  assert.equal(el('res-col-og').textContent, 'OG +');
});

test('épaisseur : seules les valeurs qui viennent de changer sont signalées', () => {
  const { rendre, models, lignes } = rendreEpaisseurs();
  models.od = verre('neg', 6.03, 3.42, 1.2);
  models.og = verre('neg', 4.02, 2.37, 1.2);
  rendre();
  assert.ok(lignes().flat().every(cellule => !/is-changed/.test(cellule.classe)), 'aucun signal au premier affichage');
  models.od = verre('neg', 5.1, 3.42, 1.2);
  rendre();
  const signalees = lignes().flatMap((ligne, i) => ligne.map((cellule, j) => /is-changed/.test(cellule.classe) ? i + ':' + j : null)).filter(Boolean);
  assert.deepEqual(signalees, ['0:0'], 'seul le bord maxi OD a changé');
  rendre();
  assert.ok(lignes().flat().every(cellule => !/is-changed/.test(cellule.classe)), 'plus de signal sans changement');
});

test('épaisseur : composition en écran seul, lecture en direct et repli du mouvement', () => {
  const debut = epaisseur.indexOf('/* UXER 04 : finition (2026-12)');
  const fin = epaisseur.indexOf('</style>');
  assert.ok(debut !== -1 && fin > debut, 'bloc UXER 04 introuvable');
  const bloc = epaisseur.slice(debut, fin);
  assert.doesNotMatch(bloc, /@media print/);
  assert.match(bloc, /@media screen and \(min-width:1121px\) and \(min-height:680px\) \{\s*\.layout-col--results \{ position:sticky;/);
  assert.match(bloc, /@media screen and \(prefers-reduced-motion:reduce\) \{[^}]*\.readout[^}]*transition:none;[^}]*\}\s*\.res-eyes td\.is-changed \{ animation:none; \}/);
  assert.match(epaisseur, /<a class="readout" id="readout" href="#view-3d" hidden>/);
  assert.match(epaisseur, /readout\.hidden = entries\[entries\.length - 1\]\.isIntersecting;/);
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
