# UXER : excellence UX/UI du hub et des outils

Date : 2026-12-29
Branche : `uxer/excellence-ux-20261229` (depuis `main` 8f39308)
Référentiel : UXER `ce6fca7`. Compétences réellement chargées : table de routage,
`ui-visual-direction` (niveaux d'expressivité, valeurs de mouvement, traces de
génération), `ui-review-qa` (treize axes, classement des constats).
Profil : audit en navigateur réel (Chromium, données fictives), implémentation, contre-audit.

## Méthode et limites des preuves
- Rendu inspecté sur les 11 pages, à 320, 390, 768, 1024, 1440 et 1920 px, plus 720 x 450 px (équivalent d'un zoom à 200 % sur 1440).
- Toute requête hors `127.0.0.1` était bloquée pendant les essais : seule `gc.zgo.at/count.js` a été tentée. Aucun envoi EmailJS, Drive ni Gmail n'a été déclenché.
- Données d'essai fictives uniquement (« Optique Fictive du Test », « DUPONT Alice (fictive) »).
- Non mesuré : usage par de vrais opticiens, appareils réels (iOS, Android), lecteur d'écran, performance de terrain. Rien dans ce document n'est un résultat de test utilisateur.

## Constats et corrections

| Écran | Observation | Cause | Conséquence | Correction | Risque de régression | Validation |
|---|---|---|---|---|---|---|
| Accueil | Fonction de chaque outil en 11 px, état d'accès en 10 px | Échelle réduite posée par la couche `repertoire.css` | Lecture difficile au comptoir et sur mobile | 13 px et 12 px, intitulé à 17 px, rangées de 84 px | Faible, CSS seul | Captures 320 à 1920, audit de taille |
| Accueil | Boutons « Enregistrer » des modales sous la ligne de flottaison | Formulaire plus haut que l'écran, actions en fin de flux | Action principale invisible sans défiler | Barre d'actions collante en bas de modale | Faible | Captures 390 et 1440, focus rendu au déclencheur |
| Accueil | Pastilles « obligatoire / facultatif », glyphe emoji d'engrenage, jetons verts périmés | Couches successives | Bruit visuel, rendu emoji variable selon l'appareil | Texte simple, pictogramme SVG d'origine, couleurs lues dans le thème | Faible | Captures |
| Caisse | Tous les montants au même poids, en-têtes teintés, zébrures et filets cumulés | Trois générations de styles empilées | L'écart et les totaux ne ressortent pas | Poids hiérarchisés, lignes à zéro atténuées, un seul type de séparation | Moyen : spécificité face au thème | Captures 390, 1024, 1440 |
| Caisse | Total espèces et écart loin des champs qui les produisent | Grille en deux rangées | Va-et-vient vertical pendant la saisie | Trois colonnes : pièces, billets puis espèces, paiements puis écart | Moyen : ordre de tabulation et impression | Ordre de la touche Entrée contrôlé, impression comparée |
| Caisse | Suppression d'une ligne d'historique définitive | Aucun retour arrière | Perte d'un comptage sur un clic | Message avec « Annuler » pendant 7 s, rétablissement à sa place | Faible | Suppression puis annulation, ordre et valeurs relus dans le stockage |
| Caisse | Saisie perdue si l'onglet est fermé avant l'enregistrement | Aucune garde | Recomptage complet | Confirmation du navigateur tant que la saisie n'est pas enregistrée | Faible, aucune donnée nouvelle | Événement `beforeunload` : inactif, actif après saisie, inactif après enregistrement |
| Caisse | Historique vide invisible sur mobile, titre différent de l'accueil | Tableau large masquant le message | Écran muet | Message lisible, titre « Clôture de caisse » | Faible | Capture 390 sans historique |
| Outils | Cinq en-têtes différents (sur-titres, lien de retour à droite ou à gauche, trois libellés) | Refontes indépendantes | Repère de sortie à chercher à chaque outil | Un lien « ← Outils » en haut à gauche, un gabarit de titre, sur-titres retirés | Faible | Test `navigation-retour`, captures |
| Ordonnance | Une case par ligne, colonne de libellés teintée, OD / OG au même poids que les libellés | Tableau d'impression habillé pour l'écran | Les valeurs par œil se repèrent mal | Une feuille et des filets, OD / OG en repères forts, motif retenu surligné | Moyen : la même structure sert au PDF | Styles limités à `@media screen`, impression identique au pixel, sorties Gmail identiques |
| Ordonnance | « Add » répété sous « Addition », « Vision de loin » écrit trois fois | Libellés d'écran ajoutés par-dessus ceux du courrier | Lecture redondante | Dit une seule fois à l'écran | Faible | Captures |
| Ordonnance | Champs à 14 px, hauteur 38 px | Échelle d'origine | Zoom automatique sur iOS, cibles courtes | 16 px, 44 px | Faible | Audit de taille et de cible |
| Ordonnance | Fenêtre « champs vides » ouverte sans y placer le focus | Aucun déplacement du focus | Au clavier, on agit derrière le voile | Focus sur « Compléter », Tab limité aux deux boutons | Faible | Séquence Tab, Maj+Tab, Entrée rejouée |
| Épaisseur | Résultats par œil coupés à droite sur mobile | Six colonnes non réductibles | L'épaisseur au centre demande un défilement latéral | Bloc par œil, libellé au-dessus de chaque valeur | Moyen : dépend de l'ordre des colonnes | Largeur de page à 320 et 390, test de contrat sur l'ordre |
| Épaisseur | Signe « + » à gauche et libellé à droite des réglages repliés, bouton de comparaison occupant deux rangées | Alignement en bout de ligne | Lien entre signe et libellé perdu, action secondaire dominante | Signe et libellé ensemble, bouton à hauteur de ligne | Faible | Captures |
| Épaisseur | Numéros d'étape à 3,3:1, textes à 10 et 11 px, caissons teintés par œil | Opacité réduite, jetons d'échelle bas | Sous le seuil AA, lecture pénible | Gris de texte plein, 12 px minimum, filet et repère OD / OG | Faible | Audit de contraste et de taille |
| Lentilles | « OEIL », libellés à 11 px | Saisie d'origine | Orthographe, lisibilité | « œil », 13 px, champs à 16 px | Faible, aucun moteur touché | 166 contrôles du moteur, sortie comparée |
| Campagne e-mail | Tirets cadratins visibles, emojis dans les boutons | Règle de rédaction non appliquée | Écart à la convention du dépôt | Retirés | Faible | Recherche, test de contrat |
| CGU, documents | Sur-titre redondant, lien de retour de 22 px, verdicts à 4,1:1 et 3,97:1 | Styles d'origine | Sous le seuil AA | Sur-titre retiré, cible de 44 px, teintes assombries | Faible | Audit de contraste |

## Niveaux d'expressivité appliqués
Aucun écran n'emploie le niveau Expo : ce sont des outils de travail.
- Primaire : le titre de page, puis le résultat métier (total espèces et écart, épaisseurs calculées, correction normée).
- Secondaire : intitulés d'outil et de section, action principale de l'écran (un seul bouton plein par zone).
- Tertiaire : libellés de champ, repères OD / OG, fonction courte.
- Quaternaire : aides, unités, numéros de section.
- Minimal : pied de page, lien CGU, verrouillage.

## Mouvement
Jetons partagés `--dur-1` (120 ms), `--dur-2` (180 ms) et `--ease-out` dans le thème.
Seuls mouvements ajoutés : ouverture et fermeture des modales (fondu du voile, appui de 6 px depuis le centre, fermeture plus brève), retours de survol et d'appui.
Transitions CSS interruptibles, aucune dépendance, aucune boucle, rien ne retarde une saisie. Sous `prefers-reduced-motion`, affichage immédiat (vérifié).

## Feuilles de style
`repertoire.css` ne redéclare plus de couleur : la palette vient du seul `theme-bleu-gris.css`.
Le thème porte désormais ce qui est commun aux outils : lien de retour, gabarit de titre, lien CGU, jetons de mouvement.
Les CSS d'origine des outils ne sont pas supprimés : ils pilotent l'impression. Les finitions sont ajoutées en blocs « UXER 04 » limités à l'écran.

## Contre-audit (`ui-review-qa`)

### Bloquants
Aucun restant. Un bloquant introduit puis corrigé pendant la mission : le regroupement en colonnes de la caisse défaisait la grille imprimée (une colonne, deux pages). Rétabli par une règle d'impression dédiée, comparé à l'état d'origine.

### Problèmes importants
Aucun restant. Corrigés pendant le contre-audit : focus absent dans la fenêtre « champs vides », numéros d'étape sous le seuil de contraste, résultats d'épaisseur coupés sur mobile.

### Améliorations
- Épaisseur : les résultats chiffrés restent sous la vue 3D ; les remonter demande de renuméroter les étapes 05 et 06, décision produit non prise ici.
- Caisse : les champs `type=number` affichent le point décimal selon la langue du navigateur ; passer en saisie texte toucherait à la lecture des montants.
- Caisse : « Effacer les saisies » utilise encore la confirmation native du navigateur.
- Lentilles : les codes techniques (« SPHERE_MANQUANTE ») s'affichent devant le message d'erreur.
- Documents : quelques extraits de code restent entre 11 et 12 px.

### Préférences visuelles
- Le bouton « Enregistrer pour comparer » pourrait être un bouton à contour plutôt que plein.
- La date de la caisse pourrait rejoindre la ligne du titre.

### Éléments validés
- 82 tests `node --test`, 25 contrôles de navigation, 166 contrôles du moteur lentilles, `html-validate` 11.5.6 sans erreur, hygiène de fichiers.
- 77 rendus (11 pages x 7 largeurs) : aucun débordement horizontal, aucune erreur JavaScript.
- Sorties Gmail de l'ordonnance (HTML et texte) identiques avant et après sur un même jeu d'essai ; impression identique au pixel.
- Épaisseurs calculées identiques avant et après sur un même jeu d'essai ; conversion lentilles identique à la graphie près.
- Caisse : ordre de la touche Entrée inchangé, enregistrement, rechargement et pré-remplissage relus dans le stockage, impression conforme à la grille d'origine.
- Clés `localStorage` inchangées ; aucune requête externe nouvelle ; CSP non modifiées ; campagne e-mail toujours absente de l'accueil ; onglet catalogue des lentilles toujours fermé.
- Clavier : focus visible sur les 22 premiers arrêts de chaque écran contrôlé.

### Tests restants
- Recette sur iPhone et Android réels (bouton retour flottant, geste retour, clavier numérique).
- Lecteur d'écran (annonces du message d'annulation et des résultats).
- Aperçu avant impression réel de la caisse et de l'ordonnance sur l'imprimante du magasin.
- Performance de terrain : non mesurée ; aucune image, police ni script ajouté.

## Points laissés à l'appréciation du propriétaire
- Titre de la caisse renommé « Clôture de caisse » et phrase d'introduction retirée.
- Sections de la caisse : Espèces devient 03, Paiements 04 ; libellé « Sans contact ».
- Confirmation du navigateur à la fermeture d'une caisse non enregistrée.
- Lien de retour « ← Outils » à la place de « ← Retour » et « ← Retour aux outils ».
- Teintes des verdicts du rappel RGPD assombries (elles s'impriment aussi plus sombres).

## Captures
`captures-2026-12-29/` : accueil 390, caisse 1440, ordonnance 1440, épaisseur 390, avant et après.
