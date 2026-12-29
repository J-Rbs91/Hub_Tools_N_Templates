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
