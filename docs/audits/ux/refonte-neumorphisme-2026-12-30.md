# Refonte neumorphique : contre-audit et vérifications (2026-12-30)

Référence avant : `a55efbd`. Direction et règles : `.uxer/identity.md` et `docs/uxer/design-system.md`.
Captures avant et après, données fictives : `captures-2026-12-30/`.

## Contre-audit indépendant

Un relecteur distinct a comparé les deux versions servies. Verdict : livrable avec corrections.

| Constat | Correction | Remesuré |
|---|---|---|
| Caisse : montants coupés à 320-360, 641-740 et 1121-1140 px | Tableaux réglés sur leur place, une colonne sous 760 px | 18 largeurs de 320 à 1440, 0 px masqué avec 12 000,00 € |
| Contact : erreur et adresse de secours sous la barre d'actions | Erreur sous son champ, secours amené à l'écran | Visibles à 320, 390, 1366 x 650 et 1440 |
| Épaisseur : comparaison qui déborde sous 360 px, cotes du dessin coupées | Colonne unique, dessin réduit | 0 px de débordement, toutes les cotes dans le cadre |
| Ordonnance : acuités superposées à 320 px | Deux par ligne | 0 chevauchement de 320 à 390 |
| Forme personnelle active hors du système | Même creux que les autres formes | Vu sur capture, avec une forme enregistrée fictive |
| Numéros d'étape en relief, état engagé tantôt creux tantôt soulevé | Numéros à plat, état engagé toujours enfoncé | Vu sur captures |
| Impression des lentilles sans cadres | Champs et action encadrés | Texte identique, mise en page proche mais différente |

## Vérifications

- Dix scénarios fonctionnels (calculs, stockage, modales, copie, retour) : relevés identiques avant et après.
- Dix fichiers de tests et `html-validate` : aucun échec.
- Impression : même nombre de pages et même texte pour neuf documents ; ordonnance et épaisseur identiques au pixel.
- Quatorze pages à six largeurs : aucun débordement ; contraste d'au moins 4,5:1 pour les textes mesurés, hors contenu de l'e-mail de campagne (inchangé) et textes posés sur un dégradé (non mesurés).

## Limites

- Aucun iPhone, Safari ni Android réel ; aucun lecteur d'écran ; aucun essai avec un opticien.
- Envoi réel du formulaire Contact et synchronisation Drive non exercés.
- Restent, déjà présents avant : colonne « Action » de la campagne hors cadre sur mobile, message de confirmation qui peut couvrir « Enregistrer le comptage » sur mobile, code technique affiché avec les erreurs de Lentilles.
- La barre collante de la caisse occupe environ 100 px sur mobile (environ 60 avant), car elle porte désormais le total et l'écart.
