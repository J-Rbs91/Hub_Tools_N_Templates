# Identité UXER : Répertoire professionnel
Mise à jour : 2026-10-29 · Palette « Bleu gris atténué » validée par le demandeur ; recette visuelle sur les pages réelles requise

## 1. Essence
Idée centrale : répertoire de travail quotidien pour les équipes de magasins d'optique.
Personnalité : précis, discret, stable, éditorial.
Ressenti recherché : retrouver un outil immédiatement, sans parcourir de discours.
À éviter : page marketing, tableau de bord surchargé, animations décoratives.

## 2. Matière retenue
- Outils récurrents du magasin : accès direct et navigation courte.
- Documents, chiffres et paramètres : titrage exact, descriptions limitées aux fonctions.
- Usage sur poste et mobile : alignements robustes, cibles tactiles suffisantes.
- États d'accès différents : disponibles, accès par code, ouverture différée.

## 3. Territoire
Retenu : Répertoire professionnel. Fond très clair neutre, écriture sombre, lignes séparatrices, numérotation. Accent bleu gris atténué (au lieu du vert grisé initial).
Écartés : Blanc clinique, plus conventionnel ; Console graphite, contraste et densité inadaptés à certains usages de magasin.
Le choix a été validé par le demandeur après comparaison des trois pistes.

## 4. Principes
1. La typographie hiérarchise, les séparateurs structurent. Coût accepté : interface moins illustrée.
2. Un outil = un intitulé et une fonction très courte sur l'accueil. Coût : détails dans les pages internes.
3. Une seule couleur d'accent bleu gris atténué pour les actions et le focus. Les couleurs de statut métier (succès, erreur, avertissement) restent distinctes.
4. Pas d'animation décorative persistante. Coût : moins de mouvement.
5. Les informations relatives à la mesure de fréquentation figurent dans les CGU, accessibles depuis le hub et les outils. Aucun avis de suivi n'est affiché dans les écrans métier.

## 5. Signatures
| Signature | Nature | Surfaces | Absente si |
|---|---|---|---|
| Répertoire numéroté | Composition | Accueil | Outils en grandes tuiles colorées |
| Titrage condensé | Rythme | Accueil, en-têtes | Slogans et paragraphes d'accueil |
| Fond papier et lignes | Surfaces | Hub, outils autorisés, docs | Dégradés de décoration et ombres nombreuses |

## 6. Application par surface
| Surface | Porte l'identité | Ajustement admis |
|---|---|---|
| Accueil | Rangées numérotées, texte court | Aucun détail expansible |
| Navigation | Libellés explicites et états d'accès | Navigation propre à chaque outil |
| Calculateur épaisseur | Saisies 01 à 05 (Forme, Cotes, Type de verre, Mesures, Montage) à gauche, résultat (vue 3D et épaisseurs) à droite, 06 Vues en pleine largeur | Contours OMA, moteur optique et rendu 3D inchangés |
| Demande / Ordonnance | Saisie structurée, navigation de section, labels courts | Document A4, textes médicaux générés et exports conservés |
| Comptage de caisse | Sections 01 à 06, tables sobres, champs lisibles | Écart positif/négatif et avertissements conservent leurs couleurs métier |
| Lentilles souples | Neutralité et lisibilité | Garde et onglets fonctionnels inchangés |
| Campagne e-mail | Habillage sobre | Garde réglementaire et statut fermé préservés |
| Documentation | Corps lisible, titres sobres | Contenu légal, technique et procédure conservés |
| Formulaire et modale | Coins modestes, contraste du focus | Labels et règles de validation inchangés |
| Mobile | Rangées tactiles lisibles | Empilements propres aux outils |

## 7. Interdits
- Aucun changement fonctionnel, aucune dépendance externe ni police distante dans cette phase.
- Les styles de saisie ne doivent pas modifier la mise en page A4, ni les scripts de génération PDF et Gmail.
- Le calculateur d'épaisseur peut réorganiser la saisie sans changer les identifiants métier, les algorithmes et les contours OD/OG.
- Aucun lien actif ajouté pour Campagne e-mail.
- Éviter les catalogues de composants ou animations génériques sans rôle métier.

## 8. Finition 2026-12
- En-tête d'outil commun : lien « ← Outils » en haut à gauche, titre sans sur-titre ; règle partagée dans `assets/css/theme-bleu-gris.css`.
- Niveaux d'expressivité : aucun niveau Expo. Primaire pour le titre de page et le résultat métier ; un seul bouton plein par zone ; aides, unités et numéros restent en retrait.
- Lecture : 12 px au minimum, 16 px dans les champs de saisie, cibles de 44 px.
- Mouvement : jetons `--dur-1`, `--dur-2`, `--ease-out` ; transitions CSS déclenchées, interruptibles, neutralisées sous `prefers-reduced-motion`.
- Les finitions d'écran des outils vivent dans des blocs « UXER 04 » limités à l'écran ; toute réorganisation du HTML d'un outil imprimable s'accompagne d'une règle d'impression et d'une comparaison avant/après.
- Constats et preuves : `docs/audits/ux/excellence-ux-2026-12-29.md`.

## 9. Seconde passe 2026-12
- Relation entre ce que l'on règle et ce que l'on obtient : le résultat métier reste à l'écran pendant la saisie (panneau épinglé sur ordinateur à partir de 1121 x 520, vue 3D et tableau côte à côte sous 760 px de haut, lecture en direct ailleurs). Une action qui dépend d'un choix se place après ce choix (objet du mail après la suite à donner).
- Six niveaux d'expressivité : aucun Expo ; Primaire pour le résultat et une seule action dominante par outil ; Secondaire pour les sorties alternatives ; Tertiaire pour les options locales ; Quaternaire pour les utilitaires ; Minimal pour le rare et le destructif (texte discret, teinte d'alerte au survol).
- Destruction : rattrapable sur place, par une ligne « supprimée » avec « Rétablir », jamais par une notification fugace.
- Mouvement : rien ne boucle ; un seul repère de mise à jour, joué une fois sur ce qui vient de changer ; état pressé commun dans le thème.
- Éléments fixes ou collants : la page leur réserve leur place au défilement, pour qu'un champ atteint au clavier ne soit jamais masqué. Les liens portés par le bandeau collant lui-même sont exemptés de cette réserve : y tabuler ne déplace pas la page.
- Temps : une saisie en cours survit au rechargement et au changement de date ; l'écran dit quel jour elle a commencé et à quelle date elle sera enregistrée. Un message d'état disparaît dès qu'il n'est plus vrai.
- Constats, mesures et contre-audit : `docs/audits/ux/seconde-passe-ux-2026-12-29.md` ; qualification finale : `docs/audits/ux/qualification-pr129-2026-12-29.md`.

## 10. Marque 2026-12-30
Décision du demandeur : abandonner la paire de lunettes et le monogramme HUB, repartir d'une feuille blanche, viser une marque qui tienne à plat comme en relief (direction neumorphique annoncée). Une première marque, le verre concave en coupe (commit HF-151), a été remplacée le même jour sur indication du demandeur : il a désigné la mire du frontofocomètre manuel, ses degrés et sa déformation par un verre torique.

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
| Moyen | 24 à 63 px | Disque ; huit points de rayon 4,8, flou 5 et 0,5 ; ni graduation ni fil | Barre du hub (tracé en ligne dans `index.html`), bannière du README |
| Petit | moins de 24 px | Disque ; six points de rayon 5,6, flou 4,6 et 0,6 | `assets/favicon.svg`, `assets/favicon.ico` |

Dans les trois, le flou suit l'axe à 30 degrés et la couronne est écrasée à 0,8 perpendiculairement à cet axe. Le flou est un filtre SVG à deux écarts (`feGaussianBlur`), suivi d'un renfort de l'opacité qui garde le cœur du trait plein.

**Fichiers.**
| Fichier | Rôle |
|---|---|
| `assets/logo.svg` | Référence en couleur, dessin grand, fond transparent |
| `assets/favicon.svg` | Onglet ; disque et traits échangent leurs tons sur thème sombre |
| `assets/favicon.ico` | Repli 16, 32 et 48 px, disque en ton moyen, lisible sur clair et sombre |
| `assets/apple-touch-icon.png` | Écran d'accueil, 180 px, opaque, version en relief |
| `assets/app-icon.svg` | Source de l'icône d'application ; n'est référencée par aucune page |

Chaque page porte les trois liens (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`) ; `tests/identite-marque.test.mjs` le garde, ainsi que le nombre de points de chaque dessin et le caractère directionnel du flou. Les deux fichiers matriciels sont rendus depuis les SVG avec Chromium, sans outil ajouté au dépôt : les régénérer si un SVG change.

**Couleurs de la marque.** Disque `#213c49`, points `#dcebf0`, graduation et fil `#7499a6`. La marque porte son propre fond : elle se pose telle quelle sur clair comme sur sombre, où la couronne reste lumineuse comme dans l'oculaire. Onglet sur thème sombre : disque `#dcebf0`, points `#213c49`. Repli et Safari : disque `#6b8f9d`, points blancs. Ce sont les tons de la marque, pris dans la palette ; ils ne suivent pas un changement de jeton d'interface. Le vert de l'éclairage des appareils n'est pas repris : l'interface n'a qu'une couleur d'accent. Contrastes mesurés : cœur des traits sur disque 9,5:1 (les bouts s'éteignent par nature) ; disque sur papier 11,2:1 ; disque sur surface en relief 9,6:1 ; graduation sur disque 3,8:1.

**En relief.** Deux écritures, selon la taille.
- L'oculaire en creux : une cuvette creusée dans la surface reçoit le disque sombre, lui-même en creux, avec sa couronne claire. C'est l'icône d'application, et la forme à employer partout où la marque doit rester lisible, parce que le contraste y reste celui du dessin à plat.
- Relief pur : sans disque, les points étalés prennent la couleur de la surface et sortent par leurs deux ombres, au fond d'une cuvette. Le flou de la marque et les ombres floues du relief sont alors la même matière. Réservé aux grandes tailles (96 px et plus) et à un rôle décoratif : les traits n'y atteignent pas 3:1.
La lumière vient d'en haut à gauche, comme pour le reste d'une surface en relief. Le relief ne remplace jamais le dessin petit.

**Interdits.** Aucune animation. Aucun trait à bords nets à la place du point flouté, aucun flou égal dans les deux directions. Aucun chiffre dans la graduation. Pas de graduation ni de fil sous 64 px. Pas de rotation de la marque : l'axe reste à 30 degrés. Ni étirement, ni recoloration hors des tons ci-dessus. Aucun retour d'une paire de lunettes, dans la marque comme en filigrane. Zone de protection : 15 % du diamètre, libre autour du disque.

**Limites.** Rendus vérifiés dans Chromium, de 16 à 512 px. Non vérifiés : l'onglet sous Safari, l'écran d'accueil d'un iPhone et d'un téléphone Android réels. La reconstitution de l'oculaire s'appuie sur le principe optique (tache elliptique calculée d'après l'écart du tambour à chaque méridien) et sur des descriptions écrites de la mire à points, pas sur l'observation d'un appareil. Le rendu du filtre dans une icône d'onglet n'est vérifié que sous Chromium. Aucune recherche d'antériorité de marque n'a été faite. La direction neumorphique n'était pas dans le dépôt au moment de ce travail : la version en relief est éprouvée sur l'icône d'application et sur spécimen, pas dans les écrans.
