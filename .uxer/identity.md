# Identité UXER : neumorphisme, la boîte d'essai
Mise à jour : 2026-12-30 · Remplace entièrement « Répertoire professionnel » (2026-10-29). Direction neumorphique demandée par le propriétaire, conception déléguée. Contrat : `docs/uxer/refonte-contract.md` ; valeurs et composants : `docs/uxer/design-system.md`.

## 1. Essence
Idée centrale : une boîte d'essai et un instrument de mesure, en une seule matière claire.
Personnalité : précis, lumineux, tactile, calme.
Ressenti recherché : un instrument professionnel que l'on prend en main sans réfléchir.
À éviter : gadget en relief, pastel illisible, tableau de bord surchargé.

## 2. Grammaire
| Volume | Sens | Construction |
|---|---|---|
| Relief avec arête | On appuie | `--relief-1`, arête `--arete` à 3:1 |
| Creux avec arête | On écrit, on mesure, ou c'est engagé | `--creux` |
| Plat | On lit | Texte, tableaux, encadrés à liseré |
| Plateau sans arête | Support d'un module, ne s'actionne pas | `--relief-2` |

Un relief n'en contient pas un autre de même niveau. La lumière vient toujours du haut à gauche.

## 3. Principes
1. L'ombre donne la matière, l'arête et le texte donnent le sens. Coût : des bords plus nets que le neumorphisme d'origine.
2. Le résultat métier est la plus grande valeur de l'écran et reste visible pendant la saisie.
3. Un seul accent, le vert de mire : action principale, liens, élément engagé. Les couleurs de succès, d'erreur et d'avertissement restent distinctes.
4. Un état n'est jamais porté par la seule couleur : creux, coche ou voyant l'accompagnent.
5. Un outil s'annonce par un nom et une fonction courte. Pas de texte d'explication qui répète un libellé, pas d'avis de suivi dans les écrans métier.

## 4. Signatures
| Signature | Surfaces | Absente si |
|---|---|---|
| Verre d'essai dans son logement gradué | Accueil seulement | Décor sans fonction |
| Râtelier : passage direct entre outils, l'outil ouvert reste enfoncé | En-tête des quatre outils | Campagne e-mail, documents, impression |
| Voyant de mire | Choix engagés | Élément inerte |
| Reflet antireflet, une fois au survol ou au focus | Accueil | Mouvement réduit |

## 5. Application par surface
| Surface | Porte l'identité | Ajustement admis |
|---|---|---|
| Accueil | Quatre verres en ligne, deux par deux, puis en rangées | Aucun détail expansible |
| Caisse | Pièces rondes et billets reconnaissables, total et écart en direct dans le bandeau | Écart positif ou négatif : couleurs métier |
| Demande / Ordonnance | Prescription initiale et modification côte à côte ; choix en touches | Document A4, textes générés et exports conservés |
| Épaisseur des verres | Scène 3D claire en creux, mesures dans une fenêtre de lecture, interrupteurs | Contours OMA, moteur optique, panneau épinglé et vue 1:1 de 420 px inchangés |
| Lentilles souples | Un plateau par œil : saisie, puis résultat | Onglets et catalogue fermé inchangés |
| Campagne e-mail | Étapes en plateaux | Garde réglementaire et statut fermé préservés |
| Documents, CGU | Texte à fleur, repères en verre | Contenu inchangé |

## 6. Règles tenues
- Lecture : 14 px au minimum à l'écran sauf graduations de dessin et mentions courtes (13 px, légendes de dessin 12 px), 16 px dans les champs, cibles de 44 px.
- Mouvement : jetons `--dur-1`, `--dur-2`, `--ease-out`. Appui immédiat, relâchement bref, rien ne boucle. Un seul repère de mise à jour, joué une fois sur ce qui vient de changer.
- Destruction rattrapable sur place, avec « Rétablir », jamais par une notification fugace.
- Éléments fixes ou collants : place réservée au défilement ; les liens du bandeau collant en sont exemptés.
- Une saisie en cours survit au rechargement et au changement de date, et l'écran le dit.
- Contraste renforcé et couleurs forcées : de vrais contours remplacent les ombres.

## 7. Interdits
- Aucune ressource distante : la police est servie par le site (`assets/fonts/`).
- Aucune règle neumorphique hors de `@media screen` : la feuille A4 et l'export Gmail ne changent pas.
- Aucun lien actif vers Campagne e-mail.
- Aucun changement des algorithmes, identifiants métier ou contours OD/OG pour une raison visuelle.

## 8. Historique
Constats antérieurs toujours valables : `docs/audits/ux/excellence-ux-2026-12-29.md`, `docs/audits/ux/seconde-passe-ux-2026-12-29.md`, `docs/audits/ux/qualification-pr129-2026-12-29.md`.
