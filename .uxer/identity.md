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

## 10. Marque 2026-12-30
Décision du demandeur : abandonner la paire de lunettes et le monogramme HUB, repartir d'une feuille blanche, viser une marque qui tienne à plat comme en relief, dans la direction neumorphique. Une première marque, le verre concave en coupe (commit HF-151), a été remplacée le même jour sur indication du demandeur : il a désigné la mire du frontofocomètre manuel, ses degrés et sa déformation par un verre torique.

**Idée.** Ce que montre l'oculaire d'un frontofocomètre manuel quand on y pose un verre torique fort : sur le disque sombre du champ, gradué en degrés, la couronne de points ne se met plus au point en points. Chaque point s'étire en un trait, tous les traits sont parallèles, la couronne s'ovalise, et le fil qu'on aligne sur eux donne l'axe. La marque fige cet instant, axe à 30 degrés.

**Le flou fait le trait.** Aucun trait n'est dessiné. Chaque élément est un point rond, flouté dans une seule direction, celle de l'axe, et laissé net en travers : c'est ce que fait le verre torique au point de la mire. Le bout des traits s'éteint au lieu de s'arrêter, et les traits voisins se fondent là où ils se suivent. Retirer le filtre redonne la couronne de points d'un verre sphérique. Une première version à traits pleins (HF-152) a été jugée par le demandeur trop nette pour rendre cet effet.

**Matière.** Le geste est celui de l'atelier : mesurer un verre. Les trois éléments nommés par le demandeur sont dans le dessin : la mire (couronne), les degrés (graduation du rapporteur, sens TABO), la déformation (points devenus traits, couronne ovalisée). Reconstitution de principe, pas la copie d'un appareil : le nombre de points et la gravure du réticule varient selon les marques.

**Pistes écartées, sur spécimens rendus de 16 à 190 px.**
| Piste | Motif de rejet |
|---|---|
| Couronne de traits seule, sans disque | Juste, mais sans silhouette : un cercle pointillé à 16 px |
| Du point au trait (allongement progressif autour de la couronne) | Lu comme un indicateur de chargement |
| Graduation seule autour de la couronne, sans disque | Fragile, illisible sous 40 px |
| Verre concave en coupe (HF-151) | Tenait à 16 px, mais lu d'abord comme un H ; moins propre au métier que la mire |
| Anneau de Landolt, cadran de Parent, verre double foyer | Lus comme un C, un soleil levant, un visage souriant |

**Meilleure objection au choix retenu.** Un disque gradué peut évoquer un cadran de montre, et des traits en rond un indicateur de chargement. Réponse : les traits sont parallèles entre eux et non rayonnants, la couronne est ovale, le fil d'axe est oblique ; aucun de ces trois traits n'appartient à un cadran ni à un indicateur. Sous 64 px la graduation disparaît : c'est le disque plein qui porte alors la silhouette.

**Trois dessins. Le petit se conçoit, il ne se déduit pas par réduction.**
| Dessin | Taille | Construction (boîte de 100) | Où |
|---|---|---|---|
| Grand | 64 px et plus | Disque ; graduation tous les 10 degrés, trait long tous les 30 ; fil d'axe ; douze points de rayon 3,1, flou 5,2 le long de l'axe et 0,35 en travers | `assets/logo.svg`, icône d'application |
| Moyen | 24 à 63 px | Disque ; huit points de rayon 4,8, flou 5 et 0,5 ; ni graduation ni fil | Barre du hub (tracé en ligne dans `index.html`) |
| Petit | moins de 24 px | Disque ; six points de rayon 5,6, flou 4,6 et 0,6 | `assets/favicon.svg`, `assets/favicon.ico` |

Dans les trois, le flou suit l'axe à 30 degrés et la couronne est écrasée à 0,8 perpendiculairement à cet axe. Le flou est un filtre SVG à deux écarts (`feGaussianBlur`), suivi d'un renfort de l'opacité qui garde le cœur du trait plein.

**Fichiers.**
| Fichier | Rôle |
|---|---|
| `assets/logo.svg` | Référence en couleur, dessin grand, fond transparent |
| `assets/favicon.svg` | Onglet ; disque et traits échangent leurs tons sur thème sombre |
| `assets/favicon.ico` | Repli 16, 32 et 48 px, disque en ton moyen, lisible sur clair et sombre |
| `assets/apple-touch-icon.png` | Écran d'accueil, 180 px, opaque, marque en relief sur la matière |
| `assets/app-icon.svg` | Source de l'icône d'application ; n'est référencée par aucune page |

Chaque page porte les trois liens (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`) ; `tests/identite-marque.test.mjs` le garde, ainsi que le nombre de points de chaque dessin et le caractère directionnel du flou. Les deux fichiers matriciels sont rendus depuis les SVG avec Chromium, sans outil ajouté au dépôt : les régénérer si un SVG change.

**Couleurs de la marque.** Celles de l'interface neumorphique : disque encre `#1d2935` (`--ink`), points vert de mire pâle `#d3e6e1` (`--mire-pale`), graduation et fil `#4b8f84`. C'est l'oculaire : un champ sombre, une mire verte. La marque porte son propre fond et se pose telle quelle sur la matière. Dans la barre du hub, le disque et les points lisent les jetons ; dans les fichiers, les valeurs sont écrites. Onglet sur thème sombre : disque `#d3e6e1`, points `#1d2935`. Repli et Safari : disque `#4b8f84`, points blancs. Le vert plein `--mire` n'est pas employé en aplat : il reste réservé à ce qui engage. Contrastes mesurés : cœur des traits sur disque 11,4:1 (les bouts s'éteignent par nature) ; disque sur matière 12,4:1 ; graduation sur disque 3,9:1.

**Place dans la grammaire neumorphique.** La marque est à plat dans la barre du hub (L0) : elle se lit, elle ne s'actionne pas, elle ne porte donc ni paire de traits ni ombre. Son flou n'est pas un volume ni une lueur : c'est le dessin lui-même, l'image vue dans l'oculaire. La règle « le volume ne repose jamais sur le flou » et l'interdit de lueur portent sur les surfaces et les contrôles ; ils restent entiers. Aucun autre élément de l'interface ne reprend ce flou.

**En relief.** Une seule écriture, celle du verre d'essai : le disque posé sur la matière `#e8ebef`, avec son trait de lumière, son trait d'ombre et une ombre portée ample, lumière en haut à gauche. C'est l'icône d'application. Dans un écran, cette écriture compterait pour le relief ample (L5) : elle n'y est pas employée, l'accueil ayant déjà ses verres. Le relief ne remplace jamais le dessin petit.

**Interdits.** Aucune animation. Aucun trait à bords nets à la place du point flouté, aucun flou égal dans les deux directions. Aucun chiffre dans la graduation. Pas de graduation ni de fil sous 64 px. Pas de rotation de la marque : l'axe reste à 30 degrés. Ni étirement, ni recoloration hors des tons ci-dessus. Aucun retour d'une paire de lunettes, dans la marque comme en filigrane. Zone de protection : 15 % du diamètre, libre autour du disque.

**Limites.** Rendus vérifiés dans Chromium, de 16 à 512 px. Non vérifiés : l'onglet sous Safari, l'écran d'accueil d'un iPhone et d'un téléphone Android réels. La reconstitution de l'oculaire s'appuie sur le principe optique (tache elliptique calculée d'après l'écart du tambour à chaque méridien) et sur des descriptions écrites de la mire à points, pas sur l'observation d'un appareil. Le rendu du filtre dans une icône d'onglet n'est vérifié que sous Chromium. Aucune recherche d'antériorité de marque n'a été faite. La marque a été dessinée avant l'arrivée de la direction neumorphique, puis recolorée dans ses jetons à la fusion (HF-154) ; la barre du hub est vérifiée dans cette direction, à 1440 et 390 px.
