# Contrat de refonte : neumorphisme

Mission UXER `refonte-neumorphisme`, 2026-12-30. Version de départ : `a55efbd` (main).
La direction neumorphique est imposée par le propriétaire ; les décisions de composition,
d'ergonomie et de design system lui ont été déléguées par écrit.

## Exploration du produit

Quatorze pages ouvertes au navigateur en 1440 x 900 et 390 x 844, plus les états obtenus par les
scénarios de l'inventaire fonctionnel (modales, saisie, erreurs, historique, comparaison, copie).

| Outil | Tâche réelle | Constat sur la version de départ |
|---|---|---|
| Accueil | Rejoindre un outil | Quatre lignes de texte, la moitié basse de l'écran vide, aucun repère visuel par outil |
| Tous les outils | Passer d'un outil à l'autre | Retour obligatoire par l'accueil |
| Clôture de caisse | Compter, puis lire l'écart | L'écart sort de l'écran pendant le comptage : page de 1281 px sur ordinateur, 2862 px sur mobile |
| Demande / Ordonnance | Rapporter une prescription et sa modification | Les deux prescriptions, à comparer, sont l'une sous l'autre ; page de 2830 px |
| Épaisseur des verres | Régler et regarder le verre | Panneau de résultat épinglé, acquis à conserver ; la scène sombre se détache du reste |
| Lentilles souples | Convertir deux yeux | Formulaire clair, sans hiérarchie entre saisie et résultat |
| Campagne e-mail, CGU, guides | Lire, suivre des étapes | Corrects, mais sans lien visuel fort avec les outils |

Acquis à conserver : résultat visible pendant le réglage (épaisseur), saisie reprise après
rechargement (caisse), suppression rattrapable sur place, geste retour qui ferme les couches,
cibles de 44 px, 16 px dans les champs, feuilles imprimées.

## Style retenu

**Neumorphism**, identifiant `neumorphism` du corpus UXER (alias Soft UI), fiche locale lue en entier
(`third-party/aesthetics-wiki/aesthetics/neumorphism.md`, Aesthetics Wiki, CC BY-SA 4.0) et entrée du
catalogue de synthèse « Relief extrudé via ombres douces et surfaces ton sur ton ». Il s'agit d'un
traitement d'interface apparu fin 2019, entre skeuomorphisme et flat design. Aucun site tiers n'a été
consulté : la suite est dérivée du corpus local et du produit.

## Description sensible et structurante

Une seule matière claire, éclairée depuis le haut à gauche. Les éléments n'y sont pas posés : ils en
sortent ou s'y enfoncent. La fiche décrit deux ombres, claire et foncée, inversées à l'appui, des
bords arrondis, une palette presque monochrome. Elle décrit aussi l'échec courant du style : contraste
trop faible, boutons indistincts du décor. Rythme calme, peu de niveaux, aucun aplat décoratif.

## Transposition

Un magasin d'optique manipule déjà cet objet : la **boîte d'essai**, un plateau creusé de logements où
chaque verre rond se pose et se reprend, et les **appareils** à molettes et voyants posés à côté. Le
langage neumorphique y trouve une raison d'être : relief et creux y sont des consignes d'usage.

Trois territoires, tous neumorphiques, ont été comparés sur les mêmes contenus (accueil, caisse,
ordonnance mobile), par description et non par maquettes rendues :

| Territoire | Force | Raison du choix |
|---|---|---|
| **Boîte d'essai et appareil** | Relief, creux et voyant ont chacun un sens | Retenu |
| Papier gaufré | Très doux, très lisible | Écarté : rien n'y dit ce qui s'actionne |
| Console à molettes | Spectaculaire | Écarté : saisir une sphère à la molette est plus lent qu'au clavier |

Meilleure objection au choix : à huit heures d'usage par jour, le relief fatigue s'il est partout.
Réponse : trois hauteurs seulement, et les zones de lecture restent planes.

Repris : matière unique, double ombre, inversion à l'appui. Adapté : une **arête** sombre à 3:1 borde tout
ce qui s'actionne. Écarté : pastel généralisé, texte gris clair, cartes en relief imbriquées.

## Signature et limites

1. **La grammaire relief / creux / plat.** Relief avec arête : on appuie. Creux : on écrit, ou on lit une
   mesure. Plat : on lit. Un relief sans arête est un support, il ne s'actionne pas.
2. **Le verre d'essai.** Sur l'accueil, chaque outil est un verre bombé dans son logement ; au survol, un
   reflet antireflet vert et violet le traverse une fois. Le même verre, réduit, sert de touche dans le
   râtelier commun aux outils.
3. **Le voyant de mire.** Le vert des mires du frontofocomètre signale ce qui est engagé : touche
   enfoncée, option choisie, étape courante. Il s'ajoute toujours à une forme (creux, coche, billette).

Interdits : arête sur un élément inerte, troisième ombre portée, couleur d'accent décorative, texte sous
4,5:1, relief dans un relief, animation en boucle, aide qui répète un libellé.
Expression : accueil, vue 3D, fenêtre de résultat. Retenue : tableaux, textes, guides.

## Contrat fonctionnel

L'inventaire gelé (`.uxer/runs/refonte-neumorphisme/inventaire.json`) enregistre, sur la version de départ,
le résultat mesuré de chaque scénario. La même suite est rejouée sur la version finale.

| Écran | À préserver | Départ, résultat observable |
|---|---|---|
| Accueil | Quatre outils, ordre, libellés, état « En mise au point », carte entière cliquable | Liste `#tools-grid`, ouverture de l'outil |
| Mon magasin | Champs, validation, URL Drive refusée si invalide, sauvegarde, restauration, Échap, geste retour, focus rendu | Bouton « Mon magasin », profil `profil-magasin-v1` |
| Contact | Champs, outils cochables, messages d'erreur, copie de secours | Pied de page |
| Caisse | Totaux, réserve, écart, remise, Entrée vers le champ suivant, reprise, historique, Rétablir, report | `cloture-caisse-v1` |
| Ordonnance | 54 champs, texte généré, objet du mail, copie Gmail, champs vides signalés, pas de 0,25, effacement | Barre d'actions |
| Épaisseur | Neuf formes, forme depuis photo, calculs, options de montage, biseau, 1:1 à 420 px, comparaison, quatre vues, lecture en direct | Tableau `#res-body` |
| Lentilles | Conversion, surréfraction, détails, onglets au clavier, catalogue fermé | Onglets |
| Campagne | Non proposée sur l'accueil, import, modèles, aperçu, envoi, statuts | URL directe |
| Documents | Textes et liens inchangés | URL et liens |
| Partout | Retour « ← Outils », bouton flottant iOS, CSP, aucune ressource distante ajoutée, impression identique | |

Ajouts, sans retrait : râtelier de passage direct entre outils ; lecture en direct du total et de
l'écart dans la caisse.

## Plan de migration

1. Feuille commune `assets/css/neumorphisme.css` (jetons et composants, écran seul), à la place de
   `theme-bleu-gris.css`.
2. Accueil : `hub.css` réécrit ; `repertoire.css` et les éléments masqués sont retirés.
3. Outils : les blocs d'écran de l'ancienne identité sont remplacés, le CSS d'impression reste tel quel.
4. Documents, puis tests, identité du projet et règles de contribution.

Risques : perte d'une règle d'impression (comparaison des PDF), lecture brouillée par le relief
(mesures de contraste), hauteur du panneau de l'épaisseur (mesures à plusieurs hauteurs de fenêtre).
Achevé quand tous les écrans portent la même grammaire, que l'inventaire est rejoué sans perte et que
les captures ont été regardées.

## Preuves attendues

- Captures avant et après, 1440 et 390 px, pour toutes les pages, et des états : modales, saisies,
  erreurs, historique, comparaison, menu clavier.
- Inventaire comparé, tests du dépôt, validation HTML.
- PDF avant et après des outils imprimables.
- Contrastes mesurés sur les pixels ou les couleurs calculées, cibles tactiles, zoom et 320 px,
  mouvement réduit, contraste renforcé, couleurs forcées.
- Absent par nature : essai sur un iPhone ou un Android réel, et test avec des opticiens.

## Avenant du 2026-12-30 : seconde passe, minimalisme

Retour du propriétaire après la première livraison (fusionnée, `bb82f26`) : la direction neumorphique
est validée, mais le minimalisme était une attente fondamentale non dite. Attendu : un neumorphisme
minimaliste, mature et subtil, sans impression de surdesign, de template ou de démonstration technique ;
les six rangs d'expression mobilisés ; des surfaces laissées neutres ; une identité neumorphique qui
reste reconnaissable ; les acquis fonctionnels et ergonomiques préservés.

Critique de la première passe, écran par écran : le relief y était un décor de page autant qu'une
consigne d'usage. Plateaux autour de chaque module, rails creux sous les navigations, voyants à lueur,
logement gradué et reflet animé des verres d'accueil, pièces et billets en volume, avis en aplat de
couleur : aucun ne portait d'information que le texte, l'espace ou un trait ne portaient déjà.

Trois territoires, tous neumorphiques et tous minimalistes, comparés par description sur l'accueil, la
caisse et l'ordonnance :

| Territoire | Force | Raison du choix |
|---|---|---|
| **Façade d'instrument** : une plaque plane, des organes en relief, des fenêtres en creux, tout dessiné par une paire de traits | Chaque volume a une fonction ; l'identité tient à la figure, pas à la quantité d'ombre | Retenu |
| Relief adouci : la première passe, ombres réduites de moitié | Continuité | Écarté : même encombrement, moins lisible ; il atténue le surdesign sans le retirer |
| Aplat à contours : plus aucune ombre, des filets | Très sobre | Écarté : ce n'est plus du neumorphisme, les contrôles deviennent ceux d'un formulaire quelconque |

Meilleure objection au choix : sans plateaux, les modules risquent de se confondre. Réponse : colonnes
séparées par 56 px, gravure entre modules empilés, titres de module de 17 px en graisse 600, libellés en
gris ; vérifié sur captures aux largeurs de l'inventaire.

Contrat fonctionnel : inchangé. L'inventaire de la première passe est rejoué entre `main` et la branche ;
les feuilles imprimées se comparent à `main`. Aucune fonction ajoutée ni retirée.

Preuves de cette passe : `docs/audits/ux/minimalisme-2026-12-30.md` et `docs/audits/ux/captures-2026-12-30-minimal/`.
