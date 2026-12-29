# UXER : seconde passe UX/UI du hub et des outils

Date : 2026-12-29. Branche `uxer/excellence-ux-20261229`, PR #129, lots HF-138 à HF-145.
Trois états comparés : `main` (8f39308), première passe (HF-130 à HF-137, 6ee7c76), seconde passe (tête de branche).
La première passe est décrite dans `excellence-ux-2026-12-29.md` ; ce document ne la répète pas, il dit ce que la seconde a remis en cause, pourquoi, et avec quelles preuves.
Suite : la qualification avant fusion (lots HF-147 à HF-150, deux relectures indépendantes, seuils revus) est dans `qualification-pr129-2026-12-29.md`.

## Méthode et limites des preuves

Compétences UXER relues et appliquées : orchestrateur et table de routage, `ux-navigation-audit`, `ui-visual-direction` (politique de mouvement), `design-system-builder` (inventaire d'abord, matrice des états), `component-implementation`, `responsive-accessibility` (clavier et focus, contrôles adaptatifs, niveaux de vérification), `ui-review-qa` (grille des treize axes, règles de gravité, inspection du mouvement). Références transversales : protocole d'encombrement d'écran, affordance et signifiants, hiérarchie d'expressivité à six niveaux, calibrage d'expressivité, valeurs d'exécution du mouvement.

Calibrage retenu pour un outil de travail répétitif : composition 2/5, mouvement 2/5, densité 3 à 4/5. L'identité « Répertoire professionnel » et la palette bleu gris sont conservées.

Trois natures de preuve, distinguées dans tout le document :

- **mesuré** : rejoué dans Chromium sans tête (Playwright), données fictives, requêtes externes bloquées, sur `main`, la première passe et la seconde ;
- **code** : lu dans les sources ou gardé par un test ;
- **expert** : appréciation de conception, donnée comme telle.

Non vérifié : appareils réels (tactile, clavier virtuel, iOS et Android), lecteur d'écran, Safari et Firefox, impression papier, presse-papiers vers Gmail, performance 3D sur machine modeste, usage par des opticiens. **Aucun gain cognitif n'est revendiqué** : les mesures portent sur ce qui est à l'écran, pas sur ce que les personnes comprennent ou retiennent.

## Parcours et décisions

### Épaisseur des verres

Tâche réelle : régler une valeur (cote, correction, mesure, montage) et lire son effet sur l'épaisseur au bord et sur la vue 3D. Sur `main` comme en première passe, le résultat défile hors de l'écran pendant la saisie.

| Fenêtre | `main` | Première passe | Seconde passe |
|---|---|---|---|
| 1440 x 900, tableau des épaisseurs entier pendant la saisie | 13 champs sur 19 | 13 sur 19 | 25 sur 25 |
| 1366 x 768 | 13 sur 19 | 9 sur 19 | 25 sur 25 |
| 1280 x 720 | 10 sur 19 | 6 sur 19 | 25 sur 25 |
| 1366 x 650 | 6 sur 19 | 6 sur 19 | 25 sur 25 |
| Vue 3D entière pendant la saisie (mêmes fenêtres) | 0 | 0 | 25 sur 25 |

(mesuré ; la seconde passe compte 25 champs car les réglages de montage font désormais partie de la saisie.) La première passe avait donc dégradé le cas du portable (13 puis 9 champs à 1366 x 768) : c'est une régression de mon fait, corrigée ici.

Alternatives comparées avant de décider :

1. renuméroter ou réordonner les étapes : écartée, cela ne change rien à ce qui est visible pendant la saisie ;
2. un bandeau de lecture seul (épaisseur maxi par œil) : retenu pour le téléphone, la tablette et les fenêtres basses, insuffisant sur ordinateur où la place existe pour le tableau et la vue ;
3. deux colonnes, saisies à gauche (01 à 05), résultat à droite épinglé : retenu à partir de 1121 x 650 ;
4. panneau épinglé dans la grille entière : abandonné, il recouvrait la section « Vues et analyse » en bas de page (mesuré, HF-143) ;
5. borne de défilement en script pour garder le panneau à l'écran : abandonnée après essai, elle ne tenait pas quand on défile librement (mesuré, HF-144) ;
6. colonne de saisie prolongée de la hauteur qui lui manque : retenue, la dernière étape et le panneau tiennent ensemble à l'écran.

Autres décisions : la vue 3D prend la hauteur qui reste dans la fenêtre (120 px au moins) au lieu d'une hauteur fixe ; cadrage par défaut de la caméra ajusté pour que les deux verres tiennent dans le cadre (le téléphone les rognait sur `main`) ; tableau des épaisseurs à libellé central, OD à gauche et OG à droite, du côté du verre correspondant ; seule la valeur qui vient de changer est signalée (une fois, 0,7 s, rien en mouvement réduit) ; sur téléphone, bandeau « Épaisseur maxi » sous la navigation dès que le tableau n'est plus à l'écran.

Coûts acceptés et dits : la vue 3D est plus petite sur portable (420 px sur `main`, 254 px à 1366 x 768, 120 à 141 px à 1366 x 650) ; la page est plus longue et les vues de profil plus loin (section à 1138 px sur `main`, 2230 px maintenant) ; un espace vide suit la dernière étape, à gauche, le temps que le panneau finisse sa course. L'impression, qui n'est pas une fonction de l'outil, retrouve la disposition de `main` par une règle dédiée.

### Clôture de caisse

Contre-audit des protections de la première passe (mesuré sur la première passe) : seule la dernière de deux suppressions était rattrapable ; l'annulation disparaissait si une autre notification arrivait, et de toute façon après 7 s ; l'alerte de sortie se déclenchait sur une saisie revenue à son point de départ ; le focus partait sur `BODY` après suppression ; un rechargement remplaçait les valeurs saisies par le report de la veille.

Alternatives : une notification avec pile d'annulations (écartée : elle garde le défaut d'être fugace et interruptible) ; une corbeille durable dans `localStorage` (écartée : elle change le périmètre des données conservées) ; **une ligne « supprimée » à la place de la clôture, avec « Rétablir »**, tant que la page reste ouverte (retenue).

Résultat (mesuré) : deux suppressions puis un enregistrement puis 8 s d'attente, les deux restent rétablissables, dans n'importe quel ordre, et le stockage revient à l'identique ; un nouvel enregistrement du même jour remplace la ligne à rétablir ; un rétablissement devenu impossible le dit sans rien perdre de plus ; au clavier, le focus passe sur « Rétablir » puis revient sur « Supprimer ». L'alerte de sortie ne se déclenche que si la saisie diffère de l'état de départ (vide, 0 et 0,00 équivalents). La saisie en cours, **réserve de monnaie comprise**, est reprise après un rechargement le même jour, avec un bandeau qui dit qu'elle n'est pas enregistrée ; elle vit dans `sessionStorage` (clé `cloture-saisie-v1`, durée de l'onglet), jamais dans le stockage durable. Les quantités reportées de la veille sont marquées jusqu'à ce qu'on les ait vues (compteur « N quantités reportées restent à voir »).

Composition : « Effacer la saisie » quitte le bas de page et rejoint « Enregistrer », en action discrète. L'historique passe en fiches tant que le tableau ne tient pas dans la largeur (jusqu'à 1099 px) : sur tablette, l'écart et « Supprimer » étaient hors de l'écran (tableau de 1047 px dans 730, 1100 px sur `main`).

### Demande / Ordonnance

Constat (mesuré) : pour 4 motifs sur 5, cocher une « Suite à donner » change l'objet du mail. Or l'objet se copiait en haut du formulaire (vers 900 px), la suite se choisit en bas (vers 2400 px) : on pouvait copier un objet que la suite du formulaire allait rendre faux, sans que rien le signale.

Décision : l'objet se lit et se copie **après** la suite à donner, en fin de formulaire. Le bouton dit son état (« Copier l'objet », « Objet copié »), une ligne signale que l'objet a changé depuis la dernière copie, et la confirmation de copie du corps rappelle que l'objet reste à copier quand c'est le cas. Les rubriques à champ unique ne répètent plus leur titre ; « Effacer » quitte le rang des sorties.

Clavier (mesuré) : sur `main` et en première passe, le champ en focus se retrouvait entièrement caché sous la barre d'actions fixe à de nombreuses étapes de la tabulation ; plus aucun arrêt masqué à 1440 x 900, 720 x 450 et 390 x 844. Sorties : `buildEmailHTML()` et l'objet identiques sur les trois états ; impression A4 identique au pixel à `main`.

### Lentilles souples

Constat (mesuré, première passe) : dans l'onglet Surréfraction, le bilan du calcul s'affichait sous la ligne de flottaison aux six tailles testées, et le résultat OD sortait de l'écran sur téléphone. Décision : le bilan rappelle les deux cibles calculées et vient à l'écran ; l'action de catalogue désactivée n'y est plus proposée. Moteur, onglet catalogue et garde d'accès inchangés (166 contrôles du moteur, 0 échec).

### Accueil et Campagne e-mail

Accueil : relu comme lanceur, jugé adéquat, pas de changement de structure (expert). Campagne e-mail : outil volontairement fermé, seulement mis en cohérence (cibles, CSS morte).

## Système de design

Inventaire avant décision (mesuré sur six écrans) : 63 éléments interactifs pour 23 signatures visuelles ; hauteurs de 36 à 96 px ; sept teintes verdâtres héritées encore calculées (58 occurrences) dans la caisse, l'ordonnance et l'épaisseur. Consolidation plutôt que refonte : aucun second fichier de jetons, les rôles avant les valeurs.

| Niveau | Rôle | Exemples |
|---|---|---|
| Expo | aucun, outil de travail | |
| Primaire | le résultat métier, et une seule action dominante par outil | épaisseur au bord, écart de caisse, « Enregistrer le comptage », « Copier pour Gmail » |
| Secondaire | les sorties alternatives | « Imprimer / PDF », « Enregistrer pour comparer » |
| Tertiaire | options locales | cases de montage, « Échelle 1:1 » |
| Quaternaire | utilitaires | « Recentrer la vue », « Copier l'objet », navigation d'étapes |
| Minimal | rare ou destructif | « Supprimer », « Effacer », en texte discret, teinte d'alerte au survol |

Importance fonctionnelle, expressivité et qualité d'exécution sont tenues séparées : une action destructive reste discrète (expressivité minimale) et soignée (cible de 44 px, focus, confirmation ou rétablissement).

États : état pressé commun dans le thème ; cibles de 44 px là où des boutons de 36 à 39 px contredisaient la consigne de la première passe ; jetons d'alerte `--danger-ink`, `--danger-bg`, `--danger-line`.

Mouvement : rien ne boucle (`main` animait en continu les flèches des vues d'épaisseur ; un fond animé de 38 s, déclaré dans quatre outils, ne s'affichait jamais et a été retiré avec sa preuve) ; un seul repère de mise à jour, `repere-maj`, joué une fois sur ce qui vient de changer ; transitions déclenchées et interruptibles, sans attente imposée ; tout est neutralisé en mouvement réduit. Jugement perceptif du rythme : non vérifié (pas d'observation humaine à vitesse réelle).

Dette CSS : les teintes vertes des couches d'écran sont ramenées aux jetons (aucune autre couleur calculée ne change, mesuré), les règles mortes retirées avec preuve. Le CSS d'origine des outils, qui pilote l'impression, n'est pas touché ; les déclarations de jetons verts restent comme repli.

## Accessibilité et adaptatif

**Méthode de vérification.** Exécution instrumentée : tabulation réelle (62 à 72 arrêts par outil) à 1440 x 900, 720 x 450 (équivalent d'un zoom de 200 %) et 390 x 844 ; reflow de 320 à 1920 px sur six pages ; espacement de texte du critère 1.4.12 ; contraste calculé de tous les textes visibles ; mouvement réduit émulé ; part d'écran des éléments fixes. Analyse statique : libellés, rôles, régions d'annonce. Vérification humaine : aucune. Non vérifié : lecteur d'écran, tactile réel, clavier virtuel.

**Constats.**

- Focus masqué (WCAG 2.4.11), important, corrigé : ordonnance sous la barre fixe (existait sur `main`), épaisseur sous le bandeau de lecture et sous la navigation (introduit par la seconde passe), caisse sous la navigation collante. Après correction : aucun arrêt entièrement masqué sur les neuf combinaisons.
- Reflow : aucun défilement horizontal de page, aucune erreur JavaScript (42 rendus).
- Espacement de texte : aucun texte tronqué ; seul le nom du magasin de l'accueil reste abrégé par des points de suspension à 320 px (existant).
- Contraste : aucun texte des éléments ajoutés sous 4,5:1. Deux limites : les libellés posés sur le canevas 3D ne sont pas calculables par l'outil (blanc sur fond sombre, lus à l'œil sur capture) ; l'aperçu de courriel de la campagne contient un texte à 2,83:1, dans un outil fermé non retouché.
- Tailles : 12 px au moins, sauf les graduations de la règle à l'échelle 1:1 (9 px, existant, gardé : c'est une règle graduée).
- Éléments fixes : 14 à 15 % de la hauteur à 720 x 450, 16 à 18 % en paysage 844 x 390.
- Annonces : régions `role="status"` pour l'historique de caisse, l'objet du mail et le bilan des lentilles ; leur lecture réelle par un lecteur d'écran reste à faire.

## Contre-audit indépendant (`ui-review-qa`)

Mené par un relecteur distinct, sans accès à mes conclusions, avec le navigateur et les trois versions. Sa restitution, puis ce qui en a été fait.

### Bloquants

Aucun.

### Problèmes importants (quatre, tous issus de la seconde passe, tous corrigés dans HF-144)

1. Épaisseur, étape 05 Montage : la vue 3D sortait de l'écran quand on réglait le montage (43 px visibles). Corrigé par le prolongement de la colonne : 3D et tableau entiers aux cinq fenêtres testées.
2. Caisse : la reprise après rechargement oubliait la réserve de monnaie alors que le bandeau annonçait la saisie rétablie. Corrigé et gardé par un test de comportement.
3. Épaisseur, fenêtres de 560 à 650 px de haut : le haut du panneau et « Enregistrer pour comparer » passaient sous la navigation. Corrigé : hauteur de vue adaptative, épinglage à partir de 650 px, lecture en direct en dessous.
4. Épaisseur, téléphone et tablette : le bandeau « Épaisseur maxi » recouvrait le premier titre au chargement et des champs atteints en remontant au clavier. Corrigé.

### Améliorations

- Coût de la composition (vue 3D plus petite, vues de profil plus loin) : accepté, décrit plus haut.
- Notification de l'ordonnance limitée à la moitié de la largeur : corrigé (160 px sur 9 lignes à 320 px, 288 px sur 3 lignes maintenant).
- Champ du nom rétréci par la première passe : corrigé (91 px à 720 px de large, 170 px maintenant).
- « Objet copié » d'allure inerte : corrigé, il garde son allure de bouton et sa cible de 44 px.
- Libellé du bouton et question de confirmation de la caisse désaccordés : corrigé.
- Navigation d'épaisseur à sept entrées dont une sans numéro : le raccourci « Résultat » ne s'affiche plus quand le résultat est épinglé.
- Halo de focus vert : corrigé. Impression de la caisse aux couleurs d'origine, avec ses liens et ses boutons « Supprimer » : laissée telle quelle (les impressions sont préservées), signalée au propriétaire.
- Lentilles : le code interne `SPHERE_INVALIDE` s'affiche et une sphère de -45 est acceptée sans avertissement. Existant sur `main`, hors périmètre de cette passe (le module a son propre cycle de livraison), signalé au propriétaire.

### Préférences visuelles

- Accueil : le cadre de focus d'une rangée rogne le numéro « 01 ».
- Épaisseur : les libellés centraux du tableau sont discrets face aux valeurs (choix voulu : la valeur est primaire).

### Éléments validés par le relecteur

Calculs d'épaisseur identiques à `main` sur cinq jeux de valeurs ; suppressions et rétablissements de caisse dans le désordre sans perte ; aucune fausse alerte de sortie ; sortie Gmail et impression A4 de l'ordonnance identiques à `main` ; bilan des lentilles visible après calcul ; aucune animation infinie ; clés `localStorage` identiques, une seule clé nouvelle en `sessionStorage` ; aucune adresse externe ajoutée.

### Tests restants

Appareil réel et clavier virtuel ; lecteur d'écran ; Safari et Firefox ; presse-papiers réel vers Gmail ; impression papier ; brouillon de caisse au passage de minuit (lu dans le code seulement) ; performance 3D sur machine modeste. Contre-expertise Impeccable : non exécutée, la compétence n'est pas disponible dans cet environnement. Les corrections de HF-144 ont été rejouées par leur auteur, pas par le relecteur indépendant.

## Choix de la première passe remis en cause

| Choix de la première passe | Ce que la mesure a montré | Décision |
|---|---|---|
| Épaisseur : résultats laissés sous la vue 3D, argument de la renumérotation | Résultat hors écran pendant la saisie, pire qu'avant à 1366 x 768 | Recomposition en deux colonnes |
| Épaisseur : blocs de résultat par œil sur mobile | Hors écran pendant la saisie | Lecture en direct épinglée |
| Épaisseur : bouton « Enregistrer pour comparer » plein | Concurrence le résultat, qui est le seul élément primaire | Action secondaire |
| Caisse : annulation portée par une notification de 7 s | Une seule suppression rattrapable, annulation perdue à la notification suivante | Ligne « supprimée » avec « Rétablir » |
| Caisse : alerte de sortie seule | Fausse alerte, et saisie perdue au rechargement | Comparaison à l'état de départ, reprise en `sessionStorage` |
| Ordonnance : objet du mail laissé en tête | Objet copié avant le choix qui le modifie | Objet en fin de formulaire, état dit |
| Mouvement « borné » | Une animation infinie était restée sur les flèches d'épaisseur | Retirée, test qui interdit toute boucle |
| Cibles de 44 px annoncées | Boutons de 36 à 39 px mesurés | Corrigés |

## Points laissés à l'appréciation du propriétaire

- Épaisseur : nouvelle composition en deux colonnes, vue 3D plus petite sur portable, espace vide sous la dernière étape. Le contrat d'ordre de `tests/epaisseur-verres-formes.test.mjs` a été réécrit pour elle : c'est un changement de contrat assumé, à valider.
- Épaisseur : cadrage par défaut de la caméra modifié (affichage seul).
- Caisse : saisie en cours gardée dans `sessionStorage` (`cloture-saisie-v1`, durée de l'onglet, même jour). Aucune donnée nouvelle dans le stockage durable.
- Ordonnance : l'objet du mail a changé de place à l'écran.
- Lentilles : le bouton de catalogue désactivé n'apparaît plus dans le bilan.
- Impression de la caisse et messages du moteur lentilles : constats du contre-audit non traités, décrits ci-dessus.

## Captures

Dans `captures-2026-12-29/`, planches comparatives : `p2-epaisseur-1366.png` et `p2-epaisseur-390.png` (saisie des hauteurs, trois états), `p2-epaisseur-montage.png` (réglage du montage, trois états), `p2-caisse-historique.png`, `p2-ordonnance-objet.png`, `p2-lentilles-surrefraction.png` (première et seconde passe).
