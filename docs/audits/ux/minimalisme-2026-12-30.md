# Seconde passe de direction artistique : neumorphisme minimal (2026-12-30)

Branche `uxer/neumorphisme-minimal-20261230`, depuis `main` (`bb82f26`, première passe fusionnée).
Référence de direction : `.uxer/identity.md`. Valeurs et composants : `docs/uxer/design-system.md`.
Décision et territoires comparés : avenant du 2026-12-30 dans `docs/uxer/refonte-contract.md`.

## Demande

La direction neumorphique est validée ; le minimalisme était une attente fondamentale non dite. Attendu :
un neumorphisme minimaliste, mature, subtil, sans surdesign, sans allure de template ni de démonstration
technique ; les six rangs d'expression mobilisés ; des surfaces laissées neutres ; chaque effet doit
mériter sa présence ; l'identité neumorphique reste reconnaissable ; les acquis fonctionnels et
ergonomiques sont préservés.

## Critique de la première passe

Le relief y servait de décor autant que de consigne. Relevé sur `main`, à 1440 px :

| Constat | Où | Pourquoi c'est de trop |
|---|---|---|
| Un plateau en relief autour de chaque module | Tous les outils, accueil | Le titre et l'espace séparent déjà ; le plateau ne s'actionne pas |
| Rail creux sous les navigations | Râtelier, ancres, onglets | Un creux annonce une saisie ou une mesure ; ici il n'encadre que des liens |
| Voyants à lueur verte | Râtelier, formes, choix | Double l'état déjà porté par le creux et la couleur |
| Logement gradué, reflet animé | Verres de l'accueil | Effet de démonstration, sans information |
| Pièces et billets en volume | Caisse | Dégradés d'objet sur des repères de lecture |
| Avis en aplat de couleur | Campagne, caisse, ordonnance | Une surface colorée pour une phrase |
| Numéros d'étape cerclés en relief | Épaisseur, campagne, CGU, guides | Un chiffre suffit |
| Six à huit rayons par écran | Partout | Signature de gabarit |

## Parti retenu : la façade d'instrument

Une seule matière plane. La profondeur ne se dépense que là où la main agit (relief) et là où une valeur
s'inscrit (creux) ; tout le reste est à plat, séparé par de l'espace et une gravure. Une seule figure
dessine tous les volumes, la paire de traits : un trait d'ombre `--arete` et un trait de lumière. Lumière
en haut à gauche = relief ; ombre en haut à gauche = creux ; à l'horizontale = gravure. C'est cette figure,
et non la quantité d'ombre, qui porte l'identité neumorphique.

## Les six rangs, tels qu'ils sont appliqués

| Rang | Ce qui l'occupe | Traitement |
|---|---|---|
| L0 | Texte, tableaux, modules, documents, avis | Rien. Un module = titre, espace, gravure. Un avis = liseré de 3 px, coloré seulement pour un avertissement ou un blocage |
| L1 | Retour, râtelier, ancres, aide, « Mon magasin », dépliants, pied de page | À plat, signalé par l'encre (`--ink-2`, graisse 600) et par une flèche, une icône, un signe ou un soulignement ; seul l'élément courant est en creux |
| L2 | Champs, cases, choix, listes, formes, onglets, interrupteurs, actions d'appoint | La paire de traits, sans ombre portée |
| L3 | Actions d'accompagnement | La paire et une ombre courte |
| L4 | L'action principale et la fenêtre de résultat | Une touche colorée et un creux profond par écran ou par module |
| L5 | L'objet d'un écran | Le verre d'essai de l'accueil, seul relief ample du produit |

Surfaces laissées entièrement neutres : en-têtes, modules, tableaux de comptage, étapes, historiques,
documents, CGU, guides, pieds de page. La CGU ne porte plus aucune ombre portée ni aucun fond.

## Mesures avant / après

Navigateur Chromium sans interface, 1440 x 900, état de démonstration, `main` servi à part.
« Ombres portées » = éléments visibles dont l'ombre a un flou ; « fonds » = éléments à fond propre.

| Écran | Ombres portées | Éléments ombrés | Fonds | Rayons distincts |
|---|---|---|---|---|
| Accueil | 6 -> 4 | 12 -> 4 | 8 -> 1 | 4 -> 2 |
| Clôture de caisse | 10 -> 1 | 38 -> 28 | 31 -> 24 | 6 -> 2 |
| Demande / Ordonnance | 29 -> 2 | 82 -> 78 | 72 -> 68 | 7 -> 4 |
| Épaisseur des verres | 25 -> 3 | 61 -> 46 | 49 -> 43 | 8 -> 5 |
| Lentilles souples | 7 -> 1 | 19 -> 13 | 17 -> 12 | 5 -> 2 |
| Campagne e-mail | 11 -> 2 | 45 -> 37 | 51 -> 37 | 8 -> 4 |
| CGU | 1 -> 0 | 7 -> 6 | 1 -> 0 | 2 -> 0 |
| Guide Drive | 5 -> 3 | 11 -> 11 | 26 -> 21 | 8 -> 6 |

Les « éléments ombrés » restants sont des contrôles : leur ombre est la paire de traits, sans flou.
L'ordonnance en compte 78 parce qu'elle compte 78 champs et choix. Sur l'accueil, les quatre ombres
portées sont les quatre verres. Dans le guide Drive, les trois ombres portées restantes sont celles des
captures d'écran de Google, laissées telles quelles pour rester des images.

## Comparatifs

Dans `docs/audits/ux/captures-2026-12-30-minimal/`, avant (`main`) à gauche, après à droite, mêmes données :

| Fichier | Écran |
|---|---|
| `accueil.jpg` | Accueil, 1440 px |
| `caisse.jpg` | Clôture de caisse, comptage saisi et écart négatif |
| `ordo.jpg` | Demande / Ordonnance, courrier en cours |
| `verres.jpg` | Épaisseur des verres, forme et résultat |
| `lentilles.jpg` | Lentilles souples, conversion calculée |
| `campagne.jpg` | Campagne e-mail |
| `cgu.jpg` | CGU |
| `mobile.jpg` | Accueil, caisse, épaisseur et lentilles à 390 px |

## Contre-revue indépendante

Une revue adverse, en lecture seule, a été demandée à un agent sans accès à mes conclusions, avec les deux
versions servies côte à côte. Verdict : direction juste, aucune régression mesurée (débordement, cibles,
tailles de texte, contrastes, erreurs de script), mais exigence « pas encore tenue » sur vingt points.
Traitement :

| N° | Gravité | Constat | Suite |
|---|---|---|---|
| 1 | Bloquant | Lentilles : l'onglet actif non ouvert était identique à l'onglet fermé | Corrigé : onglets en touches à fleur (L2), onglet ouvert en creux, module fermé à plat, gris, graisse 400 |
| 2 | Bloquant | Les commandes L1 ne se distinguaient pas d'un texte | Corrigé : règle d'encre (`--ink-2`, 600, flèche, icône, signe ou soulignement) ; le gris 400 est réservé à ce qui ne s'actionne pas |
| 3 | Important | Hiérarchie des titres inversée (campagne, laboratoire OMA) | Corrigé : intertitres à 16 px, jamais au-dessus du titre de module |
| 4 | Important | Caisse : l'écart n'était pas la plus grande valeur | Corrigé : écart 30 à 38 px, espèces comptées 26 px, totaux 16 px |
| 5 | Important | Liserés multicolores empilés, avis incohérent dans la campagne | Corrigé : liseré neutre pour l'information, ambre pour l'avertissement, rouge pour le blocage |
| 6 | Important | Pages secondaires hors grammaire (cartes OMA, en-tête CGU, retours, quatre tailles de titre) | Corrigé : cadres retirés, retour à gauche avec flèche, titre de page 26 à 34 px partout |
| 7 | Important | Ordonnance : « Régénérer » trop saillant | Corrigé : touche à fleur (L2) |
| 8 | Important | Épaisseur : deux grands creux (scène et résultats) | Corrigé : la scène 3D est un creux fin sans dégradé ; le tableau des mesures reste le seul creux profond |
| 9 | Mineur | Repères d'axe sur les verres de l'accueil | Retirés |
| 10 | Mineur | Halo blanc trop large autour des verres | Réduit (`--relief-expo`) |
| 11 | Mineur | Accueil vierge : « Configurer » loin du message | Corrigé : le bouton suit le message |
| 12 | Mineur | Animation de résultat propre aux lentilles | Retirée ; le repère de mise à jour commun la remplace |
| 13 | Mineur | Rayons hors règle | Ramenés aux jetons ; exceptions écrites (case 6 px, code 5 px, pastilles 2 à 4 px) |
| 14 | Mineur | Caisse : ancres sans `aria-current`, coupées à 320 px | Non traité : identique sur `main`, défilement horizontal voulu |
| 15 | Mineur | Épaisseur : vide sous la colonne de saisie à 1440 px | Non traité : préexistant (437 px sur `main`, 507 px ici, les plateaux retirés ne comblent plus) |
| 16 | Mineur | Ordonnance : barre flottante au-dessus des champs | Non traité : identique sur `main` ; `scroll-padding` réserve déjà la place |
| 17 | Mineur | Contrastes limites (arête, aides) | Corrigé : `--arete` #6e7a89, soit 3,65 / 3,93 / 3,48 sur les trois fonds ; texte indicatif des champs 4,75:1 |
| 18 | Mineur | Trous en couleurs forcées et en contraste renforcé | Corrigé : bordures sur les fenêtres et les onglets, navigation soulignée ; vérifié sur captures |
| 19 | Mineur | Couleurs d'état hors état (astérisque « obligatoire », « Sortie de caisse ») | Non traité : l'astérisque rouge est identique sur `main` (mesuré) ; « Sortie de caisse » est un avertissement métier, donc ambre |
| 20 | Mineur | Fenêtre photo : phrase en double, onglets d'étape coupés | Non traité : contenu préexistant, hors direction artistique |

## Vérifications rejouées sur l'état final

| Contrôle | Résultat |
|---|---|
| Dix fichiers de tests (`tests/*.mjs`) | Tous verts |
| `html-validate@11.5.6` sur toutes les pages | 0 erreur |
| Hygiène (espaces finaux, CRLF, saut final, tiret cadratin) | Rien |
| Dix scénarios fonctionnels, `main` contre branche | Résultats identiques ; seule différence : l'intitulé d'erreur des lentilles s'écrit « Erreur » et non plus « ERREUR » (capitales CSS retirées) |
| Neuf feuilles imprimées, `main` contre branche | Mêmes nombres de pages, texte identique, images identiques |
| Audit de 14 pages à 6 largeurs (320 à 1440) | Aucun débordement, aucune erreur de script ; restent le lien étiré des cartes d'accueil (la cible est la carte entière), l'aperçu d'e-mail et les captures Google du guide, tous préexistants |
| Caisse à 18 largeurs avec de grands montants | Aucune valeur coupée, aucun débordement de page |
| Contact, comparaison de verres, ordonnance de 320 à 390 px | Message d'erreur et repli visibles, aucun chevauchement |
| Mouvement réduit | Le repère de mise à jour ne joue pas |
| Couleurs forcées, contraste renforcé | Champs, onglets, fenêtres et navigation restent délimités |

Un test a changé : `tests/finition-uxer.test.mjs` exigeait que l'accueil annule ses animations en
mouvement réduit. L'accueil n'en déclare plus aucune ; l'assertion est remplacée par une plus forte
(aucune `@keyframes`, aucune `animation` dans `hub.css`, et le soulèvement au survol reste annulé en
mouvement réduit). Deux contrats que la réécriture avait cassés ont été rétablis dans le code, pas dans
les tests : champs de caisse à 48 px, teinte du repère de mise à jour.

## Limites

- Aucun essai sur un iPhone ou un Android réels, aucun lecteur d'écran, aucun essai par un opticien en
  magasin : tout est mesuré dans Chromium sans interface.
- Les points 14, 15, 16, 19 et 20 de la contre-revue restent ouverts ; ils existent à l'identique sur
  `main` et sortent de la direction artistique.
- Le laboratoire OMA garde le bouton natif du navigateur pour le choix de fichier ; le scanner de formes,
  page de maintenance, n'a pas de lien de retour.
- Le jugement « élégant, mature » est le mien et celui d'une contre-revue automatisée : il attend le
  regard du propriétaire.
