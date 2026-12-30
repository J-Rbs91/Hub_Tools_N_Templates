# Identité UXER : neumorphisme minimal, la façade d'instrument
Mise à jour : 2026-12-30, seconde passe de direction artistique. Précise « la boîte d'essai » du même jour : la direction neumorphique est gardée, le minimalisme devient une exigence. Contrat : `docs/uxer/refonte-contract.md` ; valeurs et composants : `docs/uxer/design-system.md` ; constats : `docs/audits/ux/minimalisme-2026-12-30.md`.

## 1. Essence
Idée centrale : la façade d'un instrument d'optique. Une plaque d'une seule matière, où seuls dépassent les organes que la main actionne et où seules sont creusées les fenêtres où une valeur s'inscrit.
Personnalité : précis, sobre, tactile, calme.
Ressenti recherché : la maîtrise d'un appareil de mesure bien fini, qui ne montre rien de plus que ce qui sert.
À éviter : relief partout, cartes en volume, voyants lumineux, dégradés d'objet, tout effet qui se regarde au lieu de servir.

## 2. Grammaire
Une seule figure dessine tous les volumes : la **paire de traits**, un trait d'ombre (`--arete`, 3:1) et un trait de lumière.

| Figure | Sens | Construction |
|---|---|---|
| Paire, lumière en haut à gauche | Relief : on appuie | `--relief-0`, `--relief-1` |
| Paire, ombre en haut à gauche | Creux : on écrit, on mesure, ou c'est engagé | `--creux`, `--creux-profond` |
| Paire à l'horizontale | Gravure : on sépare | `--gravure-haut` |
| Aucune | Plat : on lit | Texte, tableaux, modules, avis à liseré |

Le volume ne repose jamais sur le flou : l'ombre portée s'ajoute à la paire, elle ne la remplace pas. La lumière vient toujours du haut à gauche.

## 3. Six rangs d'expression
La profondeur se dépense selon le rang de l'élément, jamais selon sa place dans la page.

| Rang | Ce qui s'y trouve | Dépense |
|---|---|---|
| L0 | Texte, tableaux, modules, documents, avis d'état | Aucune : l'espace et une gravure ; un avis porte un liseré de 3 px de sa couleur |
| L1 | Retour, râtelier, ancres, aide, « Mon magasin », dépliants, pied de page | À plat, signalé par l'encre : `--ink-2` en graisse 600, avec une icône, une flèche, un signe ou un soulignement. Le gris en graisse 400 est réservé à ce qui ne s'actionne pas. Seul l'élément courant est en creux |
| L2 | Champs, cases, choix, listes, formes, onglets, interrupteurs, actions d'appoint | La paire de traits, sans ombre portée |
| L3 | Actions d'accompagnement | La paire et une ombre courte |
| L4 | L'action principale et la fenêtre de lecture | La seule touche colorée ; le seul creux profond de l'écran |
| L5 | L'objet unique d'un écran | Le verre d'essai de l'accueil, seul relief ample du produit ; dans l'épaisseur, l'objet est le verre en 3D lui-même, posé dans un creux fin sans décor |

Un écran n'a pas à atteindre L5 : la caisse, l'ordonnance, les lentilles, la campagne et les documents s'arrêtent à L4, voire à L1.

## 4. Principes
1. Chaque effet mérite sa présence : retiré, il doit manquer à l'usage. Sinon il part.
2. Le résultat métier est la plus grande valeur de l'écran, dans la seule fenêtre profonde, et reste visible pendant la saisie.
3. Un seul accent, le vert de mire : action principale, élément engagé, lien dans un texte. Les couleurs de succès, d'erreur et d'avertissement restent distinctes et ne servent qu'à leur état.
4. Un état n'est jamais porté par la seule couleur : creux, coche, bille ou graisse l'accompagnent. Seuls l'avertissement et le blocage colorent un avis ; une information garde un liseré neutre.
5. Les modules ne sont pas des cartes : un titre, de l'espace, une gravure.

## 5. Signatures
| Signature | Surfaces | Absente si |
|---|---|---|
| Paire de traits | Tout contrôle de saisie ou d'action, toute gravure | Élément inerte, navigation |
| Verre d'essai : disque bombé en relief ample | Accueil seulement | Décor sans fonction |
| Fenêtre de lecture : creux profond, valeur en grands chiffres tabulaires | Écart de caisse, mesures d'épaisseur, résultat des lentilles | Valeur secondaire |
| Râtelier : passage direct entre outils, l'outil ouvert en creux | En-tête des quatre outils | Campagne e-mail, documents, impression |

Retirés à la seconde passe : plateaux de module, rails creux, voyants lumineux, logement gradué, repères d'axe et reflet animé du verre, pièces et billets en volume, avis en aplat de couleur, liserés verts d'information, numéros d'étape cerclés, cadres autour des dessins.

## 6. Application par surface
| Surface | Porte l'identité | Ajustement admis |
|---|---|---|
| Accueil | Quatre verres en ligne, alignés à gauche, deux par deux puis en rangées | Aucun détail expansible, aucune animation |
| Caisse | Trois colonnes à plat, pièces et billets en pastilles plates, écart dans la fenêtre de lecture, total et écart en direct dans le bandeau | Écart positif ou négatif : couleurs métier |
| Demande / Ordonnance | Prescription initiale et modification côte à côte, choix à fleur, barre d'actions flottante | Document A4, textes générés et exports conservés |
| Épaisseur des verres | Étapes à plat numérotées, formes à fleur, scène 3D dans un creux fin, mesures dans la fenêtre de lecture, seul creux profond | Contours OMA, moteur optique, panneau épinglé et vue 1:1 de 420 px inchangés |
| Lentilles souples | Une colonne par œil : saisie, puis fenêtre de résultat ; onglets en touches à fleur, module fermé à plat | Catalogue fermé inchangé |
| Campagne e-mail | Étapes à plat séparées par une gravure | Garde réglementaire et statut fermé préservés |
| Documents, CGU | Texte à fleur, numéros en chiffres, gravures entre sections | Contenu inchangé |

## 7. Règles tenues
- Lecture : 14 px au minimum à l'écran sauf graduations de dessin et mentions courtes (13 px, légendes de dessin 12 px), 16 px dans les champs, cibles de 44 px (48 px pour les champs de caisse).
- Mouvement : jetons `--dur-1`, `--dur-2`, `--ease-out`. Appui immédiat, relâchement bref, rien ne boucle. Un seul moment : le repère de mise à jour, joué une fois sur la valeur qui vient de changer ou d'être recalculée (caisse, épaisseur, lentilles). Aucune animation sur l'accueil.
- Rayons : 10 px (touches, fenêtres), 8 px (champs), 16 px (modale, barre flottante), disque. Petits éléments seulement : 6 px (case à cocher), 5 px (code), 2 à 4 px (pastilles et repères).
- Résultat : dans chaque outil, la valeur métier est la plus grande de l'écran après le titre (écart de caisse 30 à 38 px, total 26 px, sous-totaux 16 px).
- Destruction rattrapable sur place, avec « Rétablir », jamais par une notification fugace.
- Éléments fixes ou collants : place réservée au défilement ; les liens du bandeau collant en sont exemptés.
- Une saisie en cours survit au rechargement et au changement de date, et l'écran le dit.
- Contraste renforcé et couleurs forcées : de vrais contours remplacent les traits et les ombres.

## 8. Interdits
- Aucune ressource distante : la police est servie par le site (`assets/fonts/`).
- Aucune règle neumorphique hors de `@media screen` : la feuille A4 et l'export Gmail ne changent pas.
- Aucun lien actif vers Campagne e-mail.
- Aucun changement des algorithmes, identifiants métier ou contours OD/OG pour une raison visuelle.
- Aucun plateau autour d'un module, aucun relief dans un relief, aucun second creux profond dans un même module, aucune lueur.

## 9. Historique
Constats antérieurs toujours valables : `docs/audits/ux/excellence-ux-2026-12-29.md`, `docs/audits/ux/seconde-passe-ux-2026-12-29.md`, `docs/audits/ux/qualification-pr129-2026-12-29.md`, `docs/audits/ux/refonte-neumorphisme-2026-12-30.md`.
