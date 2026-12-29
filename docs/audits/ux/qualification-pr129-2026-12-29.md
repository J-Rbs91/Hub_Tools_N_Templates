# UXER : qualification finale de la PR #129

Établi le 2026-12-29, lots HF-147 à HF-150. Ce document ne rouvre pas la conception : il rend
compte des vérifications demandées avant fusion, des défauts qu'elles ont confirmés et de ce qui
reste hors de portée.

**État de fusion.** La PR #129 a été fusionnée par le propriétaire à l'état HF-148 (`ec49b8f`
sur `main`, 2026-12-29 à 18 h 16 UTC), avant le rapport de la seconde relecture. Les lots HF-149
et HF-150, qui corrigent les deux régressions qu'elle a démontrées, sont portés par une PR de
suite (branche `uxer/qualification-suite-20261229`). Tant que celle-ci n'est pas fusionnée, le
site publié contient ces deux régressions : impression A4 portrait de l'épaisseur coupée à
droite, taille réelle en échelle 1:1 dépendante de la hauteur de fenêtre.

Dans tout le document, « `main` » désigne la référence de comparaison, c'est-à-dire l'état
d'avant la PR #129 (`8f39308`).

## Portée et limites des preuves

- Navigateur réel : Chromium piloté par Playwright sur un serveur local (127.0.0.1), vue 3D
  rendue par logiciel (SwiftShader). **Aucun appareil physique, aucun autre navigateur.**
- Mobile : **émulation** Chromium (écran tactile, densité, agent iPhone ou Android, clavier
  simulé par réduction de la fenêtre). Ce n'est pas une recette sur téléphone.
- Temps : horloge simulée du navigateur uniquement. L'horloge de la machine n'a pas été touchée.
- Données fictives. Aucune impression papier : l'impression est jugée sur l'émulation `print`.
- Non vérifié : lecteur d'écran, Safari et Firefox, mise à l'échelle Windows 125 %, presse-papiers
  réel vers Gmail, WebGL sur un vrai processeur graphique, performance en longue session.
- Deux relectures `ui-review-qa` ont été confiées à des relecteurs indépendants, sans accès aux
  conclusions de l'auteur. Les corrections faites **après** la seconde relecture (HF-149) ont été
  vérifiées par l'auteur avec la méthode de mesure du relecteur, pas relues une troisième fois.

## 1. Relectures indépendantes

### Première relecture (corrections HF-144) : « non en l'état »

| Régression signalée à la seconde passe | Constat du relecteur |
|---|---|
| Caisse : réserve de monnaie perdue au rechargement | corrigée |
| Épaisseur : haut du panneau et bouton de comparaison sous la navigation | corrigée |
| Épaisseur : lecture en direct par-dessus le premier titre et les champs | corrigée, deux restes à 320 px |
| Épaisseur : la vue 3D quitte l'écran à l'étape 05 | **partielle** : tenue à partir de 650 px de haut seulement |

Aucun bloquant. Quatre problèmes importants : résultat invisible pendant la saisie entre 560 et
649 px de haut (une fenêtre de navigateur ordinaire sur un portable 1366 x 768 fait 600 à 650 px) ;
verres rognés en échelle 1:1 ; focus clavier perdu à 320 px de large ; bandeau « pas encore
enregistrée » encore affiché après l'enregistrement de la caisse. Plus : erreur ResizeObserver à
chaque changement du panneau, saut de page en tabulant dans la navigation collante (0 px sur
`main`), notification de l'ordonnance qui glisse en mouvement réduit. Tous traités dans HF-148.

### Seconde relecture (corrections HF-147 et HF-148) : « NO GO en l'état », deux régressions

| Affirmation mise à l'épreuve | Verdict du relecteur |
|---|---|
| A. Résultat visible pendant la saisie dès 520 px de haut | partielle : étapes 02 à 04 sans échec sur 16 tailles et 6 scénarios ; limites à l'étape 01 en haut de page et en fin d'étape 05 (voir limites) |
| B. Échelle 1:1, verres entiers | verres entiers sur 36 combinaisons ; **taille réelle dérivant de 2,6 %** |
| C. Focus jamais perdu de 320 à 412 px | focus jamais perdu, 0 élément focalisé invisible (58 sur `main`) |
| D. Tabuler dans la navigation collante ne déplace pas la page | confirmée, avec témoin : la règle retirée, la page saute de 394 à 3249 px |
| E. Caisse et changement de journée | confirmée sur 13 scénarios ; réserve sur la place de l'avertissement (voir limites) |
| F. Téléphone en paysage (émulation) | confirmée : vue 3D à 53-60 % de la hauteur, 100 à 119 % sur `main` |
| G. Notification de l'ordonnance en mouvement réduit | confirmée |
| Effets de bord | calculs identiques (épaisseur 8 jeux sur 8, caisse 7 sur 7), aucune clé `localStorage` nouvelle, console et réseau identiques ; **impression de l'épaisseur en régression** |

Les deux régressions ont été reproduites, expliquées et corrigées dans HF-149 :

- **Impression de l'épaisseur (bloquant).** Une règle `@media print` de la seconde passe replaçait
  saisies à gauche et résultats à droite sur toute feuille. En A4 portrait, où `main` imprime
  en une colonne, les dessins « Vue de face » étaient coupés à droite (valeurs à 60°, 30°, 0°,
  330° et 300° absentes). La règle ne vaut plus que pour une feuille large. Mesuré après
  correction : A4 portrait en une colonne de 762 px comme `main`, quatre dessins entiers ; A4
  paysage en 380 px + 693 px comme `main`. Cette régression datait de la seconde passe : les
  contrôles d'impression précédents comparaient la branche à elle-même, pas à `main`.
- **Échelle 1:1.** Ce mode est une perspective calée sur la hauteur de la vue. HF-148 faisait
  varier cette hauteur avec la fenêtre (300 à 460 px) : la largeur affichée d'un verre de 52 mm
  passait de 189,9 à 197,0 px selon la taille, contre 194,9 à 195,1 px sur `main`. La vue 1:1
  reprend les 420 px d'origine. Mesuré après correction, avec la méthode du relecteur : 194,9 px
  à 1366x600 et 1366x768, 195,1 px à 1440x900, 195,0 px à 1920x1080, valeurs identiques à `main`.

## 2. Brouillon de caisse et changement de journée

Scénarios rejoués à l'horloge simulée, sur la branche et sur `main` :

| Situation | `main` | Branche avant HF-147 | Branche |
|---|---|---|---|
| Saisie à 23 h 50, page rechargée à 0 h 10 | saisie perdue, sans message | saisie écartée, sans message | saisie rétablie, réserve comprise, et l'écran dit : « Saisie commencée le 29/12/2026 et pas encore enregistrée. Enregistrée maintenant, elle sera datée du 30/12/2026. » |
| Saisie le soir, page rechargée le lendemain matin | perdue | écartée | rétablie, même avertissement |
| Onglet resté ouvert à minuit | en-tête resté sur la veille | idem | en-tête à jour, avertissement, puis « Comptage enregistré à la date du 30/12/2026 » |
| Frappe avant et après minuit | sans objet | brouillon repris selon le dernier jour frappé | le jour de début est gardé, la saisie est rétablie |
| Suppression à 23 h 50, « Rétablir » à 0 h 10 | sans objet | stockage identique au départ | idem |
| Enregistrements à 23 h 50 puis 0 h 10 | deux lignes, 29/12 et 30/12 | idem | idem |

Le fond de caisse cible et la réserve de monnaie sont conservés dans tous les cas. Aucune erreur
de script. **Règle de l'outil inchangée :** un comptage est daté du moment où il est enregistré,
une ligne par jour. Un comptage fait le soir et enregistré après minuit est donc daté du
lendemain ; ce qui change, c'est que l'écran le dit avant et après.

## 3. Vue 3D aux petites hauteurs

Hauteur de la vue 3D pendant la saisie (ordinateur, largeur 1121 px et plus) :

| Fenêtre | `main` | Avant HF-148 | Branche, cas simple | Branche, pire cas (torique, légende des dépassements) |
|---|---|---|---|---|
| 1366 x 520 | 420, tableau hors écran | panneau non épinglé | 393 x 307 | 393 x 200 |
| 1366 x 600 | 420, tableau hors écran | panneau non épinglé | 393 x 320 | 393 x 254 |
| 1366 x 641 | 420, tableau hors écran | panneau non épinglé | 393 x 320 | 393 x 295 |
| 1280 x 720 | 420, tableau hors écran | 259 à 320 de haut | 367 x 320 | 367 x 320 |
| 1366 x 768 | 420, tableau hors écran | 255 à 316 de haut | 720 x 368 | 720 x 233 |
| 1440 x 900 | 420, tableau hors écran | 387 à 448 de haut | 760 x 448 | 760 x 313 |
| 1920 x 1080 | 420 | non mesurée | 802 x 460 | 802 x 460 |

Sous 760 px de haut, la vue 3D et le tableau des épaisseurs se placent côte à côte : c'est ce qui
permet de garder les deux à l'écran dans une fenêtre de 520 à 759 px. Sur 25 champs des étapes
01 à 05 parcourus au clavier depuis une page déjà défilée, vue 3D et tableau restent entiers à
chacune des 14 tailles mesurées par l'auteur (voir les deux limites relevées par le relecteur).

Lisibilité et manipulation, vérifiées à 1366x650, 1280x720, 1366x768 et 1440x900 : la paire de
verres occupe 379 x 128 px, 353 x 119 px, 451 x 152 px et 568 x 191 px ; glisser fait tourner,
la molette zoome sans faire défiler la page, le clic droit déplace, « Recentrer la vue » rend la
même image au pixel près (sauf à 1366x520, écart de 5,4 % relevé par le relecteur), un réglage
met à jour la 3D et le tableau, la molette au-dessus du formulaire fait défiler la page. Boutons
de 44 px, libellés de 12 px. Aucune erreur de script.

En échelle 1:1 la vue fait 420 px de haut comme sur `main` : sous 800 px de fenêtre environ, le
tableau passe sous la vue et n'est plus entier à l'écran. C'est un mode de démonstration que l'on
quitte en décochant la case.

### Proposition distincte, non réalisée : agrandir temporairement la vue 3D

**Besoin.** À 1366 x 768, un verre fait environ 200 px de large à l'écran, soit à peu près sa
taille réelle sur un portable de 14 pouces. C'est suffisant pour l'opticien qui règle, c'est
petit pour un client qui regarde de l'autre côté du comptoir.

**Proposition.** Un bouton « Agrandir la vue » dans la barre de la 3D : le panneau occupe toute
la fenêtre, garde les libellés OD et OG, les deux épaisseurs de bord maxi et les commandes de vue ;
« Réduire », la touche Échap et le retour Android (pile `Couches`) ramènent à l'écran de saisie,
focus rendu au bouton. À 1366 x 768 la vue passerait d'environ 720 x 368 à 1366 x 640, soit des
verres à peu près deux fois plus grands. Affichage seul : aucune donnée, aucun stockage, aucun
calcul. L'API plein écran du navigateur ne serait qu'un complément, Safari sur iPhone ne
l'offrant pas pour un élément quelconque.

**Coût et risques.** Une soixantaine de lignes de CSS et de script, le câblage `Couches`, des
tests. Points d'attention : recadrage de la 3D au changement de taille, interaction avec
l'échelle 1:1 (qui doit garder sa hauteur de 420 px), gestion du focus.

**Avis.** Utile, mais à traiter dans une PR à part, après fusion, et à juger sur une vraie
démonstration en magasin plutôt que sur des mesures. Rien n'est implémenté ici.

## 4. Mobile (émulation, pas appareil)

Accueil, caisse, ordonnance, épaisseur et lentilles, en gabarit iPhone 390 x 844 et Android
412 x 915, portrait et paysage :

- aucun débordement horizontal dans l'état par défaut, aucune erreur de script, valeurs
  conservées à la rotation, défilement au doigt partout hors de la vue 3D ;
- clavier simulé : aucun champ focalisé masqué sur la branche, en portrait comme en paysage (sur
  `main`, des champs de l'ordonnance passent sous sa barre fixe) ; les éléments fixes ou collants
  occupent 10 à 14 % de la hauteur en portrait avec clavier, 29 à 36 % en paysage avec clavier ;
- champs à 16 px sur la branche (13 à 14 px sur `main`), sauf deux curseurs à 14 px ;
- vue 3D : le doigt posé dessus la fait tourner et ne fait pas défiler la page, par conception ;
  en paysage elle occupait 87 à 89 % de la hauteur visible (100 % et plus sur `main`), elle en
  occupe 53 à 60 % depuis HF-148, sauf en échelle 1:1 où elle garde la hauteur de `main`.

Ce que seule une recette sur téléphone dira : comportement réel du clavier virtuel (iOS ne
redimensionne pas la fenêtre comme Android), barres du navigateur, inertie du défilement, zones
sûres, bouton « ← Retour » flottant d'iOS par-dessus le contenu qu'il surplombe.

## 5. Défauts confirmés et corrections

| Lot | Défaut confirmé | Origine | Correction |
|---|---|---|---|
| HF-147 | Saisie de caisse de la veille écartée sans message ; en-tête de date figé | première et seconde passes ; en-tête : `main` | brouillon gardé avec son jour de début, date annoncée, en-tête rafraîchi |
| HF-148 | Résultat invisible entre 520 et 649 px de haut | HF-144 | épinglage dès 520 px, disposition côte à côte sous 760 px |
| HF-148 | Verres rognés en 1:1 | seconde passe | la vue 1:1 garde sa hauteur et toute la largeur |
| HF-148 | Focus perdu à 320 px | seconde passe | la lecture en direct n'est jamais masquée tant qu'elle porte le focus |
| HF-148 | Saut de page en tabulant dans la navigation collante (épaisseur et caisse) | seconde passe | liens du bandeau exemptés de la réserve de défilement |
| HF-148 | Bandeau « pas encore enregistrée » après enregistrement | seconde passe | bandeau masqué à l'enregistrement |
| HF-148 | Erreur ResizeObserver ; notification glissante en mouvement réduit ; vue 3D plein écran en paysage | seconde passe ; `main` pour les deux derniers | mesures différées d'une image ; règle de mouvement réduit ; plafond de hauteur |
| HF-149 | Impression A4 de l'épaisseur coupée | seconde passe | deux colonnes sur feuille large seulement |
| HF-149 | Taille réelle en 1:1 dépendante de la fenêtre | HF-148 | hauteur d'origine de 420 px |

## 6. Limites résiduelles, connues et non corrigées

Relevées par le second relecteur, non bloquantes, laissées en l'état :

1. **Étape 01, page non défilée.** Tant que la navigation n'est pas collée en haut, le panneau
   commence plus bas : le tableau est coupé de 113 px sur 185 à 1366x760 et 1366x768 (et jusqu'à
   l'étape 02 à 1440x900), la vue 3D de 23 à 56 px à 520 et 560 px de haut. Sur `main`, à
   1366x768, le tableau n'est pas visible du tout pendant la saisie de la correction.
2. **Fin de l'étape 05, « Personnaliser le biseau » ouvert.** Le panneau remonte avec la fin de la
   colonne : la navigation recouvre 5 à 36 px du haut du résultat en tabulant vers l'avant,
   jusqu'à 121 px en remontant par Maj+Tab, de 1366x520 à 1440x900.
3. **Caisse, avertissement de changement de date.** Il est en haut de page, donc hors écran au
   moment de cliquer « Enregistrer » sur un écran de 768 px ou sur téléphone. La notification qui
   suit le clic donne la date. `main` n'avertit pas du tout.
4. **Saut transitoire du panneau** (20 à 90 ms) quand une note apparaît, la mesure étant différée
   d'une image pour éviter l'erreur ResizeObserver.
5. **Redimensionnement de fenêtre en cours d'usage :** le cadrage 3D n'est recalculé qu'à
   « Recentrer la vue » ou au rechargement ; les verres peuvent toucher les bords entre-temps.
6. **Préexistant, légèrement aggravé :** le bouton « Supprimer » d'une comparaison déborde de
   27 px à 360 px de large (22 px sur `main`), 1 px à 412 px (0 sur `main`).
7. **Préexistant :** liens de la barre d'étapes focalisés en partie hors écran sur téléphone ;
   en 1:1 à 390 px de large, les verres touchent les bords sur les deux versions.
8. Bande vide sous l'étape 05 sur grand écran, lecture en direct absente du premier écran mobile
   (contreparties des corrections HF-144, déjà notées à la seconde passe).

Les points 1 à 3 sont de bons candidats pour un lot suivant ; aucun ne fait perdre de donnée ni
ne change un calcul.

## 7. Contrôles du dépôt

`tests/finition-uxer.test.mjs` n'était exécuté par aucun job de CI : il est ajouté au job
existant dans HF-150, sans runner supplémentaire. `tests/ordonnance-format.test.mjs`, déjà présent
sur `main`, n'y figure pas non plus ; il passe en local et n'a pas été ajouté.

**CLAUDE.md.** À la seconde passe, une écriture de `CLAUDE.md` avait été refusée par le contrôle
automatique des actions de l'agent : elle modifiait, sans demande, le fichier d'instructions des
agents, au milieu d'un script qui touchait aussi le code et lançait les contrôles. Rien n'a été
contourné. Le contenu proposé a été relu : la règle de persistance et les seuils qu'il citait
étaient devenus inexacts (650 px, plus de mention du brouillon qui survit au changement de date).
La puce, corrigée et complétée des deux leçons de la qualification (hauteur de la vue 1:1,
règles d'impression à comparer à `main`), a été appliquée par une édition isolée, acceptée par
les autorisations existantes.

Les deux anomalies historiques (impression de la caisse, messages et bornes du module lentilles)
sont décrites à part dans `anomalies-historiques-2026-12-29.md`.
