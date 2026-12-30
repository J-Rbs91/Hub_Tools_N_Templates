# Design system : boîte d'essai

Source exécutable : `assets/css/neumorphisme.css` (commun), `assets/css/hub.css` (accueil), bloc
« Neumorphisme » de chaque outil (disposition propre). Le contrat est dans `refonte-contract.md`.

## Tokens de couleur

| Jeton | Valeur | Usage | Contraste sur la matière |
|---|---|---|---|
| `--matiere` | #e7ebf0 | Fond de toutes les surfaces | |
| `--fond-creux` | #dfe4eb | Fond des champs et fenêtres de lecture | |
| `--lumiere` / `--ombre` | blanc / bleu gris à 55 % | Les deux ombres | décor |
| `--arete` | #74808f | Bord de ce qui s'actionne ou se remplit | au moins 3:1 |
| `--ink` | #1d2935 | Texte principal, valeurs | plus de 12:1 |
| `--ink-2` | #3b4957 | Texte courant secondaire | plus de 7:1 |
| `--grey` | #526070 | Aides, unités | au moins 4,5:1, creux compris |
| `--mire` | #0a6557 | Action principale, liens, sélection | au moins 4,5:1, et avec le blanc |
| `--voyant` | #13a583 | Voyant allumé, toujours doublé d'une forme | |
| `--danger-ink`, `--ambre`, `--succes` | #a02c27, #7a4a00, #1c6a43 | États métier | au moins 4,5:1 |

Un seul thème, clair. Désactivé : relief retiré, texte `--grey`, curseur interdit.

## Typographie

**Instrument Sans** variable (OFL 1.1), un fichier de 29 Kio servi par le site, 400 à 700, puis la pile
système. À l'écran seulement : l'impression garde sa police d'origine. Chiffres tabulaires partout où
une valeur se compare. Échelle : 14 (aides, unités), 15 (libellés), 16 (champs, texte), 17 à 20 (titres de
module), 28 à 48 (titre de page), 20 à 32 (résultat). Graisses 400, 500, 600, 700. Exceptions : 13 px pour une
mention courte, 12 px pour les cotes écrites dans un dessin.

## Layout

Largeur 1240 à 1280 px (outils et accueil), 1500 px (épaisseur), 820 à 1000 px (lecture, campagne).
Points de rupture propres à chaque page, avec deux seuils communs : 900 px (libellés du râtelier) et
640 px (plateaux resserrés).
Zones sûres iOS respectées. Aucune largeur fixe sous 320 px.

## Surfaces

Lumière en haut à gauche, toujours. Trois hauteurs :

| Niveau | Jeton | Emploi |
|---|---|---|
| Plateau | `--relief-2` | Module qui regroupe, sans arête, rayon 26 px |
| Touche | `--relief-1` et arête | Bouton, liste déroulante, choix, rayon 14 px ou disque |
| Creux | `--creux` et arête en haut à gauche | Champ, fenêtre de lecture, rail |

Les séparations internes sont des **gravures** : un trait sombre doublé d'un trait blanc. Un plateau n'en
contient jamais un autre. Seules les modales et la barre d'actions flottent, avec une ombre portée.

## Composants

| Composant | Construction | États |
|---|---|---|
| Bouton | Touche en relief ; principal plein `--mire` | survol plus clair, appui inversé, focus à anneau, désactivé plat |
| Discret | Texte souligné | survol en teinte d'alerte s'il efface |
| Champ | Creux de 48 px, arête, 16 px | focus : anneau et arête `--mire` ; erreur : arête rouge et message |
| Liste déroulante | Touche avec chevron | comme le bouton |
| Case à cocher | Petit creux carré ; coche sur voyant une fois engagée | |
| Bouton radio | Creux rond ; bille | |
| Interrupteur (réglages de la 3D) | Rail creux et curseur en relief | position, puis couleur |
| Choix en touches | Touche qui reste enfoncée, coche et voyant | |
| Curseur | Rail creux, capuchon en relief de 30 px | |
| Râtelier | Rail creux, quatre verres ; l'outil courant est enfoncé, `aria-current` | libellés au-delà de 900 px |
| Étape ou module courant | Creux, voyant allumé, comme l'outil courant du râtelier | un état engagé est toujours enfoncé, jamais soulevé |
| Numéro d'étape | À plat, un filet rond | inerte : aucun relief |
| Fenêtre de lecture | Creux, valeur la plus grande du module | repère unique quand la valeur change |
| Modale | Plateau flottant, actions toujours visibles | focus retenu, Échap, geste retour |
| Notification | Barrette encre, texte blanc | |

## Grammaire d'animation propre au style

Le mouvement est celui d'une touche. Appui immédiat (0 s), relâchement 180 ms ; survol 120 ms ; courbe
`cubic-bezier(.2,.7,.2,1)`. Propriétés : ombre, couleur, transformation. Une seule expression : le reflet
antireflet du verre d'accueil, 700 ms, une fois par survol ou focus. Rien ne bouge au défilement, rien ne
boucle, aucune valeur métier n'est animée de façon à retarder sa lecture. Mouvement réduit : états finaux,
sans transition ni reflet. Sans JavaScript, la mise en page est inchangée.

## Contrats par écran

- **Accueil** : plateau, quatre verres en ligne ; sous 900 px, deux par deux ; sous 560 px, rangées.
- **Caisse** : pièces, billets, puis colonne de clôture. Pièces rondes et coupures rectangulaires. Lecture en
  direct du total et de l'écart, collée en haut.
- **Ordonnance** : dès 1000 px, prescription initiale et modification côte à côte, lignes alignées.
- **Épaisseur** : scène claire en creux, panneau épinglé inchangé dans son comportement.
- **Lentilles** : un plateau par œil, résultat en creux sous la saisie qu'il traduit.
- **Campagne, CGU, guides** : campagne en plateaux, guides et CGU en texte à fleur, numéros d'étape à plat, encadrés d'état conservés.

## Règles d'implémentation et d'acceptation

- Toute couleur et toute ombre passe par un jeton ; un outil ne redéfinit que sa disposition.
- La feuille commune est limitée à l'écran ; l'impression n'est jamais touchée.
- Arête à 3:1 au moins, texte à 4,5:1 au moins, mesurés dans `tests/neumorphisme.test.mjs`.
- Contraste renforcé et couleurs forcées : arêtes pleines à la place des ombres.
- Aucune ressource distante : police et feuilles viennent du site.
