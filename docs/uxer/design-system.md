# Design system : façade d'instrument

Source exécutable : `assets/css/neumorphisme.css` (commun), `assets/css/hub.css` (accueil), bloc
« Neumorphisme » de chaque outil (disposition propre). Le contrat est dans `refonte-contract.md`,
l'identité dans `.uxer/identity.md`.

## Tokens de couleur

| Jeton | Valeur | Usage | Contraste |
|---|---|---|---|
| `--matiere` | #e8ebef | Fond de toutes les surfaces | |
| `--matiere-haute` | #f1f3f6 | Fond d'une touche | |
| `--fond-creux` | #e2e6eb | Fond des champs et fenêtres de lecture | |
| `--lumiere` / `--ombre` / `--ombre-fine` | blanc / bleu gris à 36 % / à 24 % | Trait de lumière et ombres | décor |
| `--arete` | #6e7a89 | Trait d'ombre de ce qui s'actionne ou se remplit | 3,65 / 3,93 / 3,48 sur les trois fonds |
| `--gravure` | #cfd5dd | Séparation entre modules, avec son trait de lumière | décor |
| `--ink` | #1d2935 | Texte principal, valeurs | plus de 12:1 |
| `--ink-2` | #3b4957 | Texte courant secondaire | plus de 7:1 |
| `--grey` | #526070 | Libellés, aides, unités : ce qui ne s'actionne pas | au moins 4,5:1, creux compris ; texte indicatif des champs #586574, 4,75:1 |
| `--mire` | #0a6557 | Action principale, élément engagé, lien dans un texte | au moins 4,5:1, et avec le blanc |
| `--mire-pale` | #d3e6e1 | Repère de mise à jour, forme choisie | décor |
| `--danger-ink`, `--ambre`, `--succes` | #a02c27, #7a4a00, #1c6a43 | États métier, en texte et en liseré | au moins 4,5:1 |

Un seul thème, clair. Désactivé : paire de traits retirée, filet `--gravure`, texte `--grey`, curseur interdit.

## Typographie

**Instrument Sans** variable (OFL 1.1), un fichier de 29 Kio servi par le site, 400 à 700, puis la pile
système. À l'écran seulement : l'impression garde sa police d'origine. Chiffres tabulaires partout où
une valeur se compare. Échelle : 14 (libellés, aides, unités), 14 à 15 (navigation), 16 (champs, texte,
intertitres), 17 (titres de module), 26 à 34 (titre de page, partout), 30 à 44 (titre de l'accueil),
26 à 38 (résultat). Graisses 400 (libellés), 500, 600 (titres, valeurs, navigation). Un intertitre n'est
jamais plus grand que le titre de son module. Exceptions : 13 px pour une mention courte, 12 px
pour les cotes écrites dans un dessin.

## Layout

Largeur 1180 px (accueil), 1240 à 1280 px (outils), 1500 px (épaisseur), 820 à 1000 px (lecture, campagne).
Colonnes séparées par 56 px, modules empilés séparés par une gravure et 26 à 40 px. Points de rupture
propres à chaque page, avec deux seuils communs : 900 px (libellés du râtelier) et 640 px.
Zones sûres iOS respectées. Aucune largeur fixe sous 320 px.

## Volumes

Lumière en haut à gauche, toujours. Une seule figure, la paire de traits, déclinée par rang :

| Rang | Jeton | Emploi |
|---|---|---|
| L0, L1 | aucun, ou `--gravure-haut` | Lecture, modules, utilitaires |
| L2 | `--relief-0` (touche à fleur), `--creux` (champ, choix engagé) | Paire de traits, sans ombre portée |
| L3 | `--relief-1`, survol `--relief-survol` | Paire et ombre courte |
| L4 | touche `--mire` ; `--creux-profond` | Action principale ; fenêtre de lecture, une par module |
| L5 | `--relief-expo` | Verre d'essai de l'accueil, seul emploi ; la scène 3D de l'épaisseur est un creux fin `--creux` |
| Hors matière | `--flottant` | Modale, barre d'actions de l'ordonnance, bouton retour iOS |

Rayons : `--r-touche` 10 px, `--r-creux` 8 px, `--r-plateau` 16 px (ce qui flotte), disque ; 6 px pour une
case à cocher, 5 px pour du code, 2 à 4 px pour une pastille. Un module n'a ni fond, ni rayon, ni ombre. `--relief-2` reste défini pour les feuilles d'outil qui le nomment encore.

## Composants

| Composant | Rang | Construction | États |
|---|---|---|---|
| Bouton d'accompagnement | L3 | Touche `--relief-1`, 44 px | survol plus haut, appui en creux, focus à anneau, désactivé plat |
| Action d'appoint (« Régénérer », « Copier » d'un bloc de code) | L2 | Touche à fleur `--relief-0` | survol : texte `--mire` ; appui en creux |
| Bouton principal | L4 | Touche pleine `--mire`, ombre neutre | un seul par écran ou par modale |
| Discret | L1 | Texte souligné | survol en teinte d'alerte s'il efface |
| Champ | L2 | `--creux`, 44 px (48 px en caisse), 16 px | focus : anneau et trait `--mire` ; erreur : trait rouge et message |
| Liste déroulante | L2 | Touche à fleur `--relief-0`, chevron | comme le champ |
| Case à cocher, bouton radio | L2 | Anneau uniforme de 24 px ; coche ou bille sur fond `--mire` | |
| Interrupteur (réglages de la 3D) | L2 | Rail de 44 x 26 px, curseur plat | position, puis couleur |
| Choix en touches | L2 | Touche à fleur ; choisi : creux, pastille et texte `--mire` | |
| Curseur | L2 | Rail creux de 8 px, capuchon `--relief-1` | |
| Retour, râtelier, ancres, « Mon magasin » | L1 | À plat, `--ink-2` en graisse 600, avec flèche ou icône ; l'élément courant en creux, `aria-current` | survol : `--mire` ; libellés du râtelier au-delà de 900 px ; soulignés en contraste renforcé |
| Lien de pied de page | L1 | Texte souligné | survol : `--mire` |
| Onglets (lentilles) | L2 | Touches à fleur ; l'onglet ouvert en creux, `aria-selected` | module fermé : à plat, gris, graisse 400 |
| Numéro d'étape | L0 | Chiffre gris, tabulaire | inerte |
| Avis | L0 | Liseré de 3 px : neutre pour une information, ambre pour un avertissement, rouge pour un blocage ; intitulé en gras | jamais d'aplat, jamais de vert d'information |
| Aide, dépliant | L1 | Résumé à plat en graisse 600, précédé d'un signe (triangle, « + » vert, « ? ») | ouvert : texte `--mire` |
| Fenêtre de lecture | L4 | `--creux-profond`, valeur la plus grande du module | repère unique quand la valeur change |
| Modale | hors matière | `--flottant`, rayon 16 px, actions toujours visibles | focus retenu, Échap, geste retour |
| Notification | hors matière | Barrette encre, texte blanc | |

## Mouvement

Le mouvement est celui d'une touche. Appui immédiat (0 s), relâchement 180 ms ; survol 120 ms ; courbe
`cubic-bezier(.2,.7,.2,1)`. Propriétés : ombre, couleur, transformation. Un seul moment, joué une fois :
le repère de mise à jour (`repere-maj`, 700 ms), sur la valeur qui vient de changer (`.vient-de-changer`,
cellules de l'épaisseur) ou d'être recalculée (résultat des lentilles, à chaque calcul). L'accueil ne
déclare aucune animation : le verre monte de 2 px au survol, par transition. Rien ne bouge au défilement, rien ne boucle, aucune valeur métier n'est
animée de façon à retarder sa lecture. Mouvement réduit : états finaux, sans transition ni repère.
Sans JavaScript, la mise en page est inchangée.

## Contrats par écran

- **Accueil** : quatre verres en ligne, alignés à gauche ; sous 900 px, deux par deux ; sous 560 px, rangées.
- **Caisse** : pièces, billets, puis colonne de clôture, à plat. Pastilles plates pour les pièces et les
  coupures. Lecture en direct du total et de l'écart, collée en haut ; écart dans la fenêtre de lecture.
- **Ordonnance** : dès 1000 px, prescription initiale et modification côte à côte, lignes alignées.
- **Épaisseur** : scène claire en creux, panneau épinglé inchangé dans son comportement.
- **Lentilles** : une colonne par œil, résultat en fenêtre de lecture sous la saisie qu'il traduit.
- **Campagne, CGU, guides** : étapes et sections à plat, séparées par une gravure, numéros en chiffres.

## Règles d'implémentation et d'acceptation

- Toute couleur et toute ombre passe par un jeton ; un outil ne redéfinit que sa disposition.
- La feuille commune est limitée à l'écran ; l'impression n'est jamais touchée. Dans `interface.css` des
  lentilles, commune à l'écran et au papier, la direction d'écran vit dans un bloc `@media screen` final.
- Trait d'ombre à 3:1 au moins, texte à 4,5:1 au moins, mesurés dans `tests/neumorphisme.test.mjs`.
- Contraste renforcé et couleurs forcées : contours pleins à la place des traits et des ombres.
- Aucune ressource distante : police et feuilles viennent du site.
- Avant d'ajouter un volume : nommer son rang. S'il n'en a pas, il n'entre pas.
