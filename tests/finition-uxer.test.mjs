import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

/* Contrats de la finition UX de décembre 2026 (HF-130 à HF-136).
   Chaque assertion garde un comportement vérifié en navigateur : elle se
   répare dans la page, jamais en l'affaiblissant ici. */
const lire = chemin => readFileSync(chemin, 'utf8');
const theme = lire('assets/css/neumorphisme.css');
const feuilleAccueil = lire('assets/css/hub.css');
const caisse = lire('outils/cloture-caisse/index.html');
const ordonnance = lire('outils/demande-ordonnance/index.html');
const epaisseur = lire('outils/epaisseur-verres/index.html');
const lentilles = lire('outils/lentilles-souples/index.html');
const campagne = lire('outils/campagne-email/index.html');
const accueil = lire('index.html');

/* Texte hors des blocs délimités (commentaires, scripts) : on découpe sur
   l'ouverture et on ne garde que ce qui suit chaque fermeture. Ce n'est pas
   un nettoyage de HTML, seulement une lecture ciblée pour les contrats. */
const horsBlocs = (texte, ouvre, ferme) => texte.split(ouvre).map((morceau, i) => {
  if (i === 0) return morceau;
  const finBloc = morceau.indexOf(ferme);
  return finBloc === -1 ? '' : morceau.slice(finBloc + ferme.length);
}).join('');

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
  assert.match(feuilleAccueil, /@starting-style/);
  // Repli commun : toute transition s'annule d'un coup, modales de l'accueil comprises.
  assert.match(theme, /@media \(prefers-reduced-motion:reduce\) \{[\s\S]*?\*, \*::before, \*::after \{ transition-duration:0s !important; \}/);
  // L'accueil n'anime plus rien (le reflet du verre est retiré) : il n'a donc plus d'animation à
  // annuler. Le contrat se durcit : aucune animation n'y est déclarée, seules des transitions,
  // que le repli commun ci-dessus annule, et un déplacement au survol annulé ici.
  assert.doesNotMatch(feuilleAccueil, /@keyframes|animation\s*:/, "l'accueil ne déclare aucune animation");
  assert.match(feuilleAccueil, /prefers-reduced-motion:reduce\) \{[^@]*\.tool-card:hover \.verre \{ transform:none; \}/);
  assert.match(ordonnance, /prefers-reduced-motion:reduce\)\{\s*\.ov \.ov-box/);
});

test('accueil : actions de modale toujours visibles, outils fermés toujours absents', () => {
  assert.match(feuilleAccueil, /\.modal__actions \{\s*position:sticky; bottom:0/);
  assert.doesNotMatch(accueil, /outils\/campagne-email\//, 'la campagne e-mail ne doit pas être proposée');
});

/* Exécute le vrai code de retrait et de rétablissement de la caisse, extrait du
   script de la page, avec un historique en mémoire à la place de localStorage. */
function historiqueDeCaisse(entrees) {
  const bloc = (debut, fin) => {
    const a = caisse.indexOf(debut);
    const b = caisse.indexOf(fin, a);
    assert.ok(a !== -1 && b > a, 'bloc introuvable : ' + debut);
    return caisse.slice(a, b);
  };
  const source = 'var HISTORY_DAYS = 15;\n'
    + bloc('    function capHistory(data) {', '    /* ── HISTORIQUE : retrait et rétablissement ──')
    + bloc('    var retirees = [];', '    /* ── fin retrait et rétablissement ── */')
    + '\nreturn { retirerEntree, retablirEntree, oublierRetireesDu, capHistory, retirees: () => retirees };';
  const etat = { stock: entrees.slice(), messages: [], annonces: [], focus: [] };
  const api = new Function('loadHistory', 'saveHistoryData', 'renderHistory', 'focusHistorique', 'annoncerHistorique', 'showToast', source)(
    () => etat.stock.slice(),
    suite => { etat.stock = suite.slice(); },
    () => {},
    (selecteur, entree) => etat.focus.push(selecteur + ' ' + entree.date),
    message => etat.annonces.push(message),
    message => etat.messages.push(message),
  );
  return { ...api, etat, dates: () => etat.stock.map(entree => entree.date) };
}
const cloture = (jour, ts) => ({ date: jour + '/12/2026', ts, comptage: 100 + ts });

test('caisse : deux suppressions successives restent toutes deux rattrapables', () => {
  const [a, b, c] = [cloture('28', 3), cloture('27', 2), cloture('26', 1)];
  const h = historiqueDeCaisse([a, b, c]);
  h.retirerEntree(a);
  h.retirerEntree(b);
  assert.deepEqual(h.dates(), ['26/12/2026']);
  assert.deepEqual(h.retirees().map(entree => entree.date), ['28/12/2026', '27/12/2026']);
  assert.deepEqual(h.etat.focus, ['.btn-undo 28/12/2026', '.btn-undo 27/12/2026'], 'le focus suit la ligne retirée');
  // La première suppression se rattrape encore après la seconde, et dans n'importe quel ordre.
  assert.equal(h.retablirEntree(a), true);
  assert.equal(h.retablirEntree(b), true);
  assert.deepEqual(h.dates(), ['28/12/2026', '27/12/2026', '26/12/2026'], 'ordre chronologique retrouvé');
  assert.equal(h.retirees().length, 0);
  assert.deepEqual(h.etat.messages, [], 'aucune notification ne porte l’annulation');
});

test('caisse : un nouveau comptage du même jour remplace la ligne à rétablir', () => {
  const [a, b] = [cloture('29', 5), cloture('28', 3)];
  const h = historiqueDeCaisse([a, b]);
  h.retirerEntree(a);
  const nouveau = cloture('29', 9);
  h.etat.stock = h.capHistory([nouveau, ...h.etat.stock]);
  h.oublierRetireesDu(nouveau.date);
  assert.equal(h.retirees().length, 0);
  assert.deepEqual(h.etat.stock.map(entree => entree.ts), [9, 3]);
});

test('caisse : un rétablissement impossible le dit et ne perd rien de plus', () => {
  const [a, b] = [cloture('29', 5), cloture('28', 3)];
  const h = historiqueDeCaisse([a, b]);
  h.retirerEntree(a);
  // Un autre onglet a enregistré entre-temps un comptage plus récent pour ce jour.
  h.etat.stock = [cloture('29', 9), b];
  assert.equal(h.retablirEntree(a), false);
  assert.deepEqual(h.etat.stock.map(entree => entree.ts), [9, 3], 'historique intact');
  assert.equal(h.retirees().length, 1, 'la ligne reste proposée');
  assert.match(h.etat.messages[0], /non rétablie/);
});

test('caisse : la garde de sortie ignore une saisie revenue à son point de départ', () => {
  const debut = caisse.indexOf('    function normaliserValeur(valeur) {');
  const fin = caisse.indexOf('    var saisieDeReference');
  assert.ok(debut !== -1 && fin > debut, 'normaliserValeur introuvable');
  const normaliser = new Function(caisse.slice(debut, fin) + '\nreturn normaliserValeur;')();
  assert.deepEqual(['', '0', '0,00', '0.0', ' '].map(normaliser), ['', '', '', '', '']);
  assert.deepEqual(['5', '05', '12,50', '12.5'].map(normaliser), ['5', '5', '12.5', '12.5']);
  assert.match(caisse, /addEventListener\('beforeunload', function\(event\) \{\s*if \(!saisieModifiee\(\)\) \{ return; \}/);
  assert.match(caisse, /sessionStorage\.setItem\(SS_SAISIE/);
  assert.doesNotMatch(caisse, /localStorage\.setItem\(SS_SAISIE/, 'la saisie en cours ne rejoint pas le stockage durable');
});

test('caisse : la saisie reprise après rechargement comprend la réserve de monnaie', () => {
  const stock = new Map();
  const { api, champs } = atelierSaisie(stock, { maintenant: new Date(2026, 11, 29, 18, 30) });
  const reserve = champs[4];
  reserve.value = '53.80';              // report de la dernière clôture
  api.fixerReference();
  assert.equal(api.saisieModifiee(), false);
  reserve.value = '60';                 // seule la réserve change
  assert.equal(api.saisieModifiee(), true, 'une réserve modifiée est une saisie à protéger');
  api.memoriserSaisie();
  assert.ok(stock.has('cloture-saisie-v1'), 'brouillon absent');
  reserve.value = '53.80';              // rechargement : le report revient
  api.fixerReference();
  assert.equal(api.reprendreSaisie(), true);
  assert.equal(reserve.value, '60', 'la réserve saisie doit revenir avec le reste');
  assert.match(caisse, /\['coins-tbody', 'bills-tbody', 'elec-tbody', 'ref', 'reserve-monnaie'\]\.forEach\(function\(id\) \{\s*document\.getElementById\(id\)\.addEventListener\('input', memoriserSaisie\);/);
});

/* Changement de journée : le vrai bloc de saisie est exécuté avec une horloge
   simulée (aucune horloge réelle n'est touchée). */
function atelierSaisie(stock, horloge) {
  const debut = caisse.indexOf("    var SS_SAISIE = 'cloture-saisie-v1';");
  const fin = caisse.indexOf('    fixerReference();   // état de départ');
  assert.ok(debut !== -1 && fin > debut, 'bloc de reprise introuvable');
  const champs = ['#coins-tbody input', '#bills-tbody input', '#elec-tbody input', '#ref', '#reserve-monnaie']
    .map(cle => ({ cle, value: '', classList: { remove() {} } }));
  const elements = {};
  class DateSimulee extends Date {
    constructor(...args) { if (args.length) { super(...args); } else { super(horloge.maintenant.getTime()); } }
  }
  const api = new Function('document', 'sessionStorage', 'Date', caisse.slice(debut, fin) +
    '\nreturn { fixerReference, saisieModifiee, memoriserSaisie, reprendreSaisie, avertirJour };')(
    {
      querySelectorAll: selecteur => champs.filter(champ => selecteur.split(', ').includes(champ.cle)),
      getElementById: id => (elements[id] = elements[id] || { textContent: '', hidden: true }),
    },
    { getItem: cle => (stock.has(cle) ? stock.get(cle) : null), setItem: (cle, valeur) => stock.set(cle, valeur), removeItem: cle => stock.delete(cle) },
    DateSimulee,
  );
  return { api, champs, elements };
}

test('caisse : une saisie de la veille est reprise après minuit, et son décalage de date est dit', () => {
  const stock = new Map();
  const horloge = { maintenant: new Date(2026, 11, 29, 23, 50) };
  const soir = atelierSaisie(stock, horloge);
  soir.champs[0].value = '3';           // report de la dernière clôture
  soir.api.fixerReference();
  soir.champs[0].value = '7';           // saisie à 23 h 50
  soir.api.memoriserSaisie();
  assert.equal(JSON.parse(stock.get('cloture-saisie-v1')).jour, '29/12/2026');
  assert.equal(soir.elements['jour-banner'].hidden, true, 'aucun avertissement le jour même');

  horloge.maintenant = new Date(2026, 11, 30, 0, 10);   // rechargement à 0 h 10
  const matin = atelierSaisie(stock, horloge);
  matin.champs[0].value = '3';          // le report revient au chargement
  matin.api.fixerReference();
  assert.equal(matin.api.reprendreSaisie(), true, 'la saisie de la veille ne doit pas être écartée sans rien dire');
  assert.equal(matin.champs[0].value, '7');
  assert.equal(matin.api.avertirJour(), true);
  const note = matin.elements['jour-banner'];
  assert.equal(note.hidden, false);
  assert.match(note.textContent, /29\/12\/2026/, 'le jour de la saisie est nommé');
  assert.match(note.textContent, /30\/12\/2026/, 'la date qui sera enregistrée est nommée');
  assert.match(matin.elements['js-date'].textContent, /30 décembre 2026/);
});

test('caisse : onglet resté ouvert au changement de date, en-tête à jour et avertissement jusqu’à l’enregistrement', () => {
  const stock = new Map();
  const horloge = { maintenant: new Date(2026, 11, 29, 19, 0) };
  const { api, champs, elements } = atelierSaisie(stock, horloge);
  api.fixerReference();
  champs[0].value = '7';
  api.memoriserSaisie();
  assert.match(elements['js-date'].textContent, /29 décembre 2026/);
  horloge.maintenant = new Date(2026, 11, 30, 9, 0);    // le lendemain matin, sans rechargement
  assert.equal(api.avertirJour(), true);
  assert.match(elements['js-date'].textContent, /30 décembre 2026/, 'l’en-tête ne reste pas à la veille');
  assert.equal(elements['jour-banner'].hidden, false);
  champs[1].value = '4';                // une frappe de plus ne change pas le jour de la saisie
  api.memoriserSaisie();
  assert.equal(JSON.parse(stock.get('cloture-saisie-v1')).jour, '29/12/2026');
  api.fixerReference();                 // enregistrement : la saisie devient l'état de référence
  api.memoriserSaisie();
  assert.equal(stock.has('cloture-saisie-v1'), false);
  assert.equal(elements['jour-banner'].hidden, true, 'plus d’avertissement une fois enregistré');
  // La date enregistrée reste celle du moment de l'enregistrement, et la notification la nomme.
  assert.match(caisse, /var dateStr = now\.toLocaleDateString\('fr-FR', \{ day: '2-digit', month: '2-digit', year: 'numeric' \}\);/);
  assert.match(caisse, /var jourChange = !!jourDeSaisie && jourDeSaisie !== dateStr;/);
  assert.match(caisse, /'Comptage enregistré à la date du ' \+ dateStr/);
  assert.match(caisse, /document\.addEventListener\('visibilitychange', function\(\) \{ if \(!document\.hidden\) \{ avertirJour\(\); \} \}\);/);
  assert.match(caisse, /#btn-reset, #prefill-reste, #jour-banner, \.history-removed \{ display:none; \}/, 'l’avertissement ne s’imprime pas');
});

test('caisse : après enregistrement, plus de bandeau périmé ; la navigation collante ne déplace pas la page', () => {
  const debut = caisse.indexOf('    function saveEntry() {');
  const fin = caisse.indexOf('    /* ── REPORT DU COMPTAGE DE LA VEILLE ── */');
  assert.ok(debut !== -1 && fin > debut, 'saveEntry introuvable');
  // Le vrai saveEntry est exécuté sur une page simulée.
  const elements = {};
  const el = id => (elements[id] = elements[id] || { value: '', style: {}, textContent: '', classList: { add() {}, remove() {} } });
  el('prefill-banner').style.display = 'block';
  el('reserve-monnaie').value = '53.80';
  el('fond-cible').value = '150';
  el('ref').value = '';
  let historique = [];
  const notifications = [];
  const enregistrer = new Function('document', 'COINS', 'BILLS', 'normalizeQtyField', 'qtyValue', 'r2', 'loadHistory', 'capHistory', 'saveHistoryData',
    'oublierRetireesDu', 'renderHistory', 'fixerReference', 'memoriserSaisie', 'marquerReportsVus', 'showToast', 'jourDeSaisie',
    caisse.slice(debut, fin) + '\nreturn saveEntry;')(
    { getElementById: el }, [{ value: 2 }], [{ value: 10 }], () => {}, champ => Number(champ.value) || 0, n => Math.round(n * 100) / 100,
    () => historique, liste => liste, liste => { historique = liste; }, () => {}, () => {}, () => {}, () => {}, () => {}, message => notifications.push(message), null);
  el('coin-qty-0').value = '3';
  enregistrer();
  assert.equal(historique.length, 1, 'le comptage est enregistré');
  assert.equal(historique[0].comptage, 6);
  assert.equal(el('prefill-banner').style.display, 'none', 'le bandeau ne doit pas rester après enregistrement');
  assert.deepEqual(notifications, ['Comptage enregistré ✔']);
  assert.match(caisse, /\.cash-nav a\{scroll-margin-top:-240px\}/);
});

test('caisse : historique en fiches tant que le tableau ne tient pas dans la largeur', () => {
  assert.match(caisse, /@media screen and \(max-width:1099px\)\{\s*main \.history-table\{display:block;min-width:0\}/);
  assert.match(caisse, /@media screen and \(min-width:641px\) and \(max-width:1099px\)\{\s*main \.history-table tbody tr\{grid-template-columns:repeat\(4,minmax\(0,1fr\)\)\}/);
});

test('caisse : impression conservée, ordre des sections inchangé', () => {
  assert.match(caisse, /@media print \{\s*\.cash-layout \{ display:grid;grid-template-columns:repeat\(6,1fr\)/);
  assert.match(caisse, /"pieces pieces billets billets paiements paiements" "especes especes especes ecart ecart ecart"/);
  assert.match(caisse, /#btn-reset, #prefill-reste, #jour-banner, \.history-removed \{ display:none; \}/);
  const ordre = ['id="pieces"', 'id="billets"', 'id="especes"', 'id="paiements"', 'id="ecart"', 'id="historique"'].map(id => caisse.indexOf(id));
  assert.ok(ordre.every((position, i) => position > 0 && (i === 0 || position > ordre[i - 1])), 'ordre des sections de caisse modifié');
});

test('ordonnance : finition limitée à l’écran, fenêtre « champs vides » au clavier', () => {
  const debut = ordonnance.indexOf('/* Neumorphisme : écran de saisie du courrier.');
  const fin = ordonnance.lastIndexOf('</style>');
  assert.ok(debut !== -1 && fin > debut, 'bloc d’écran introuvable');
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
  const debut = epaisseur.indexOf('/* Composition et résultat épinglé (UXER 04, 2026-12)');
  const fin = epaisseur.indexOf('</style>');
  assert.ok(debut !== -1 && fin > debut, 'bloc d’écran introuvable');
  const bloc = epaisseur.slice(debut, fin);
  assert.doesNotMatch(bloc, /@media print/);
  // Le panneau est épinglé dans sa colonne (et non la colonne dans la grille) : il ne peut pas recouvrir les analyses.
  // Épinglage dès 520 px de haut : une fenêtre de navigateur ordinaire sur un portable 1366 x 768 fait 600 à 650 px.
  const epingle = bloc.slice(bloc.indexOf('@media screen and (min-width:1121px) and (min-height:520px) {'));
  assert.ok(epingle.length > 100, 'règle d’épinglage introuvable');
  assert.match(epingle, /\.layout-col--results \{ align-self:stretch;display:block; \}/);
  assert.match(epingle, /\.layout-col--results > #view-3d \{ position:sticky;top:min\(78px,calc\(100vh - var\(--panneau-h,0px\) - 12px\)\); \}/);
  // La vue 3D prend la hauteur restante : le panneau entier tient dans une fenêtre basse.
  assert.match(epingle, /#viewport \{ height:clamp\(120px,calc\(100vh - 90px - var\(--panneau-reste,424px\)\),460px\); \}/);
  // La colonne de saisie se prolonge : le panneau reste épinglé jusqu'à la dernière étape, qui règle la vue 3D.
  assert.match(epingle, /\.layout-col--form::after \{ content:"";display:block;height:max\(0px,calc\(var\(--panneau-h,0px\) - var\(--derniere-h,100vh\)\)\); \}/);
  assert.match(epingle, /\.steps-nav a\[href="#view-3d"\] \{ display:none; \}/);
  for (const variable of ['--panneau-h', '--panneau-reste', '--derniere-h']) {
    assert.ok(epaisseur.includes("cadre.style.setProperty('" + variable + "'"), variable + ' non mesurée');
  }
  // Le rendu 3D est prévenu quand sa hauteur change sans redimensionnement de fenêtre.
  assert.match(epaisseur, /if \(vue3d\.clientHeight !== hauteurVue \|\| vue3d\.clientWidth !== largeurVue\) \{\s*hauteurVue = vue3d\.clientHeight;\s*largeurVue = vue3d\.clientWidth;\s*window\.dispatchEvent\(new Event\('resize'\)\);/);
  // Les mesures sont écrites à l'image suivante, jamais dans l'observateur lui-même (boucle d'observation).
  assert.match(epaisseur, /new ResizeObserver\(function \(\) \{\s*if \(mesurePrevue\) \{ return; \}\s*mesurePrevue = true;\s*requestAnimationFrame\(mesurerPanneau\);\s*\}\);/);
  // Sous 760 px de haut, vue 3D et tableau côte à côte ; l'échelle 1:1 garde l'empilement et sa hauteur.
  const bas = bloc.slice(bloc.indexOf('@media screen and (min-width:1121px) and (min-height:520px) and (max-height:759px) {'));
  assert.ok(bas.length > 100, 'disposition des fenêtres basses introuvable');
  assert.match(bas, /\.layout-col--results > #view-3d:not\(\.is-echelle-11\) \{ display:grid;grid-template-columns:minmax\(0,1\.2fr\) minmax\(270px,1fr\);[^}]*top:78px; \}/);
  assert.match(bas, /min-height:clamp\(200px,calc\(100vh - 90px - var\(--panneau-reste,130px\)\),320px\); \}/);
  assert.match(bas, /#view-3d:not\(\.is-echelle-11\) > #viewport canvas \{ position:absolute;top:0;left:0; \}/);
  // Échelle 1:1 : la perspective est calée sur la hauteur de la vue ; elle garde les 420 px d'origine
  // dans toutes les dispositions d'ordinateur, et n'est jamais soumise aux hauteurs variables.
  assert.match(epingle, /#view-3d\.is-echelle-11 > #viewport \{ height:420px; \}/);
  assert.match(bloc, /@media screen and \(min-width:1121px\) \{[^@]*?#view-3d\.is-echelle-11 > #viewport \{ height:420px; \}/);
  assert.doesNotMatch(bloc, /is-echelle-11 > #viewport \{ height:(?!420px)/, 'la vue 1:1 ne prend aucune autre hauteur');
  assert.match(epingle, /\.layout-col--results > #view-3d\.is-echelle-11 \{ top:78px; \}/);
  assert.match(epaisseur, /panneau\.classList\.toggle\('is-echelle-11', caseEchelle\.checked\);/);
  assert.match(bas, /#view-3d:not\(\.is-echelle-11\) > \.thickness-summary \{ display:contents; \}/);
  // La lecture en direct observe le tableau lui-même, qui garde une boîte dans les deux dispositions.
  assert.match(epaisseur, /var tableau = document\.querySelector\('#view-3d \.res-eyes'\);/);
  assert.doesNotMatch(bloc, /:has\(#btn-11/, 'l’état 1:1 passe par une classe, pas par :has()');
  // Téléphone en paysage : la vue 3D ne remplit pas l'écran, une bande de page reste libre pour défiler.
  assert.match(bloc, /@media screen and \(max-width:1120px\) and \(max-height:520px\) and \(orientation:landscape\) \{[^@]*?#view-3d:not\(\.is-echelle-11\) > #viewport \{ height:clamp\(180px,calc\(100vh - 170px\),430px\);min-height:0; \}/);
  assert.doesNotMatch(bloc, /\.layout-col--results \{ position:sticky/);
  assert.match(bloc, /@media screen and \(prefers-reduced-motion:reduce\) \{[^}]*\.readout[^}]*transition:none;[^}]*\}\s*\.res-eyes td\.is-changed \{ animation:none; \}/);
  assert.match(epaisseur, /<a class="readout" id="readout" href="#view-3d" hidden>/);
  // La lecture en direct attend que le bandeau soit épinglé : en haut de page elle recouvrirait le premier titre.
  // Elle n'est jamais masquée pendant qu'elle porte le focus.
  assert.match(epaisseur, /readout\.hidden = \(tableauVu \|\| dock\.getBoundingClientRect\(\)\.top > 0\.5\) && !readout\.contains\(document\.activeElement\);/);
  assert.match(epaisseur, /tableauVu = entries\[entries\.length - 1\]\.isIntersecting;/);
  // La place du bandeau et de la lecture est réservée au défilement (champ atteint au clavier, ancre).
  assert.match(bloc, /html \{ scroll-padding-top:128px; \}/);
  assert.match(bloc, /@media screen and \(max-width:680px\) \{[^@]*?html \{ scroll-padding-top:144px; \}/);
  // Cette réserve ne vaut pas pour les liens du bandeau collant : y tabuler ne déplace pas la page.
  assert.match(bloc, /\.steps-dock a \{ scroll-margin-top:-240px; \}/);
  // Une règle d'affichage en flex ne doit pas défaire l'attribut hidden posé quand la monture est masquée.
  assert.match(bloc, /#frame-options\[hidden\] \{ display:none!important; \}/);
});

test('lentilles : « œil » écrit correctement dans les textes visibles', () => {
  assert.doesNotMatch(lentilles, /<h3>[^<]*oeil/);
  assert.doesNotMatch(lentilles, /aria-label="[^"]*oeil/);
  assert.match(lentilles, /catalogue \(prochainement\)/);
});

test('aucun tiret cadratin dans les textes visibles des pages retouchées', () => {
  for (const [nom, source] of Object.entries({ caisse, campagne })) {
    /* Lecture hors commentaires HTML, CSS et JS (voir horsBlocs en tête de fichier). */
    const sansCommentaires = horsBlocs(horsBlocs(source, '<!--', '-->'), '/*', '*/')
      .split('\n').filter(ligne => !/^\s*\/\//.test(ligne)).join('\n');
    assert.doesNotMatch(sansCommentaires, /—|&#8212;|&mdash;/, 'tiret cadratin visible : ' + nom);
  }
});

/* Ordonnance : l'objet du mail dépend du motif ET de la suite à donner. Le vrai
   code de la page est exécuté sur un formulaire simulé. */
function courrier(coches) {
  const bloc = (debut, fin) => {
    const a = ordonnance.indexOf(debut);
    const b = ordonnance.indexOf(fin, a);
    assert.ok(a !== -1 && b > a, 'bloc introuvable : ' + debut);
    return ordonnance.slice(a, b);
  };
  const source = bloc('  function mailSubject(){', '  let objetCopie')
    + bloc('  let objetCopie', '  async function copyMailSubject(){')
    + bloc('  function messageCopie(){', '  /* Copie effective')
    + '\nreturn { mailSubject, etatObjetCopie, messageCopie, copier: () => { objetCopie = mailSubject(); } };';
  const etat = { coches: new Set(coches) };
  const motifs = ['o_modif', 'o_lentilles', 'o_modif_lentilles', 'o_adapt', 'o_nouvelle'];
  const api = new Function('objetActif', 'suiteSelected', 'syncCourrier', source)(
    () => motifs.find(motif => etat.coches.has(motif)) || '',
    cle => etat.coches.has(cle),
    () => {},
  );
  return { ...api, etat };
}

test('ordonnance : la suite à donner change l’objet du mail, la page le signale', () => {
  const c = courrier(['o_lentilles']);
  assert.equal(c.mailSubject(), "Compte rendu d'adaptation de lentilles de contact");
  assert.equal(c.etatObjetCopie(c.mailSubject()), 'jamais');
  assert.match(c.messageCopie(), /L’objet du mail reste à copier/);
  c.copier();
  assert.equal(c.etatObjetCopie(c.mailSubject()), 'copie');
  assert.doesNotMatch(c.messageCopie(), /reste à copier/);
  // La suite est choisie en fin de formulaire : l'objet copié plus tôt n'est plus le bon.
  c.etat.coches.add('s_rdv');
  assert.equal(c.mailSubject(), 'Demande de consultation ophtalmologique');
  assert.equal(c.etatObjetCopie(c.mailSubject()), 'change');
  assert.match(c.messageCopie(), /reste à copier/);
});

test('ordonnance : la notification ne glisse pas en mouvement réduit', () => {
  assert.match(ordonnance, /@media screen and \(prefers-reduced-motion:reduce\)\{[^@]*?\.toast,\.toast\.show\{transform:none;transition:none\}/);
});

test('ordonnance : notification centrée dans la largeur, bouton copié encore bouton', () => {
  assert.match(ordonnance, /\.toast\{left:16px;right:16px;margin:0 auto;width:fit-content;max-width:min\(560px,calc\(100% - 32px\)\)/);
  assert.match(ordonnance, /#copy-subject\.is-done\{color:var\(--blue-d\);background:var\(--fond-creux\)\}/);
  assert.doesNotMatch(ordonnance, /#copy-subject\.is-done\{border-color:transparent/);
});

test('ordonnance : l’objet du mail se lit après la suite à donner, hors impression', () => {
  const suite = ordonnance.indexOf('<tr class="sect" id="suite">');
  const objet = ordonnance.indexOf('<tr id="mail-subject-row">');
  const fin = ordonnance.indexOf('</table>', suite);
  assert.ok(suite !== -1 && objet > suite && objet < fin, 'la ligne « Objet du mail » doit suivre la suite à donner');
  assert.equal(ordonnance.split('id="copy-subject"').length - 1, 1, 'un seul bouton « Copier l’objet »');
  assert.match(ordonnance, /#suite-placeholder,#mail-subject-row\{display:none!important\}/, 'ligne absente de la feuille imprimée');
  assert.match(ordonnance, /clearTimeout\(toastTimer\);/, 'un message ne doit pas disparaître avec l’échéance du précédent');
});

test('lentilles : le bilan rappelle les cibles calculées à côté du bouton', () => {
  const debut = lentilles.indexOf('  function lireCibles(yeux, ecrire) {');
  const fin = lentilles.indexOf('  /* Origine des cibles recopiees', debut);
  assert.ok(debut !== -1 && fin > debut, 'lireCibles introuvable');
  const lireCibles = new Function('dernieresCibles', lentilles.slice(debut, fin) + '\nreturn lireCibles;')(
    { od: { sph: -3.5 }, og: { sph: -2.5 } },
  );
  const ecrire = cible => 'sph ' + cible.sph;
  assert.equal(lireCibles(['od', 'og'], ecrire), 'OD sph -3.5\xa0; OG sph -2.5');
  assert.equal(lireCibles(['og'], ecrire), 'OG sph -2.5', 'un œil non calculé ne figure pas dans le rappel');
  // Le bilan vient à l'écran après le calcul, et une suite indisponible n'y est pas proposée.
  assert.match(lentilles, /suite\.scrollIntoView\(\{ block: 'nearest' \}\)/);
  assert.match(lentilles, /actionSucces && !actionSucces\.disabled/);
});

test('système : aucune animation en boucle, un seul repère de mise à jour', () => {
  for (const [nom, source] of Object.entries({ theme, caisse, ordonnance, epaisseur, lentilles, campagne, accueil })) {
    // Une animation est bornée : jamais « infinite » dans une feuille du hub.
    const css = horsBlocs(source, '<script', '</script>');
    assert.doesNotMatch(css, /animation[^;{}]*\binfinite\b/, 'animation en boucle dans : ' + nom);
  }
  assert.match(theme, /@keyframes repere-maj \{ from \{ background-color:var\(--blue-100\); \} \}/);
  assert.match(theme, /\.vient-de-changer, tr\.vient-de-changer > td \{ animation:repere-maj \.7s var\(--ease-out\) 1; \}/);
  assert.match(theme, /@media \(prefers-reduced-motion:reduce\) \{\s*\.vient-de-changer, tr\.vient-de-changer > td \{ animation:none; \}/);
});

test('système : les teintes de la couche verte ne reviennent pas dans les règles d’écran', () => {
  const residus = ['#bdc7bd', '#e7eae4', '#ecede7', '#fdfefa', '#f5f7f3', '#eff1ed', '#b7c6b8', '#eaf0e7', '#edf0e9'];
  for (const [nom, source] of Object.entries({ caisse, ordonnance, epaisseur })) {
    const regles = source.slice(0, source.lastIndexOf('</style>')).split('\n')
      .filter(ligne => !/^\s*--[\w-]+\s*:/.test(ligne));   // les déclarations de jetons d'origine restent
    for (const teinte of residus) {
      assert.ok(!regles.some(ligne => ligne.toLowerCase().includes(teinte)), teinte + ' encore employée dans : ' + nom);
    }
  }
  assert.match(theme, /--danger-ink:#[\da-f]{6}; --danger-bg:#[\da-f]{6}; --danger-line:#[\da-f]{6};/);
});

test('épaisseur : la feuille imprimée garde la disposition d’origine', () => {
  // Deux colonnes sur une feuille large seulement : en A4 portrait, une colonne comme à l'origine
  // (deux colonnes forcées coupaient les dessins d'analyse à droite).
  assert.doesNotMatch(epaisseur, /@media print \{\s*\.layout \{ grid-template-rows/, 'les deux colonnes ne sont pas forcées sur toute feuille');
  assert.match(epaisseur, /@media \(max-width: 860px\) \{\s*\.layout \{ grid-template-columns: 1fr; \}/);
  assert.match(epaisseur, /@media print and \(min-width:861px\) \{\s*\.layout \{ grid-template-rows:auto 1fr; \}\s*\.layout > \.layout-col--form \{ grid-column:1;grid-row:1 \/ span 2; \}\s*\.layout > \.layout-col--results \{ grid-column:2;grid-row:1; \}\s*\.layout > \.layout-wide \{ grid-column:2;grid-row:2; \}/);
});
