# Mentions des ressources tierces

Ce fichier recense les ressources extérieures reprises dans le dépôt, avec leur licence
et la date à laquelle celle-ci a été lue. Il est tenu à jour **au moment où la ressource
entre**, jamais après coup.

Le site ne charge qu'une seule ressource distante, le compteur de visites porté par
l'accueil et les outils (voir `CLAUDE.md`) : tout le reste, ce qui figure ici, a été
**copié** dans les fichiers du projet. C'est précisément ce cas qui demande une mention —
un tracé SVG collé dans une page ne porte plus rien qui le rattache à sa licence.

---

## Lucide

    Licence :         ISC
    Source :          https://lucide.dev — dépôt https://github.com/lucide-icons/lucide
    Vérifiée le :     2026-08-07 (fichier LICENSE du paquet lucide-static 1.30.0)
    Chemin d'entrée : copie de tracés dans index.html
    Portée :          tracés de 9 icônes — file-pen-line, banknote-check, mails, glasses,
                      chevron-right, circle-alert, clock, shield-check, refresh-cw, save.
                      L'icône « épaisseur de verre » n'est pas de Lucide : absente du jeu,
                      elle a été dessinée dans la même grille 24 × 24.
    Mention requise : oui

Texte de la licence, reproduit tel qu'il figure au dépôt :

```
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
```

---

## Instrument Sans

    Licence :         SIL Open Font License 1.1
    Source :          https://github.com/Instrument/instrument-sans, paquet @fontsource-variable/instrument-sans
    Vérifiée le :     2026-12-30 (fichier LICENSE du paquet)
    Chemin d'entrée : assets/fonts/instrument-sans-latin.woff2
    Portée :          police variable, sous-ensemble latin, graisses 400 à 700, fichier non modifié
    Mention requise : oui, texte complet dans assets/fonts/OFL-instrument-sans.txt

Copyright 2022 The Instrument Sans Project Authors. La police est servie par le site lui-même,
à l'écran seulement ; aucune requête ne part vers un service de polices.

---

## Données de tracés OMA (références de test)

    Source :          https://github.com/eeng/lens_protocol/tree/master/examples/oma
    Licence source :  MIT, copyright (c) 2019 Emmanuel Nicolau
    Vérifiée le :     2026-10-27 (LICENSE.txt du dépôt source)
    Chemin :          docs/formes-types/references-oma/
    Portée :          sept fichiers de tracés des yeux R/L, prescriptions retirées
    Réserve :         droits éventuels sur les dessins de montures tiers non établis

Les sept fichiers sont toujours utilisés comme géométries numériques dans le calculateur d'épaisseur (HF-024), avec les repères OD/OG corrigés suivant ISO 16284. Le relevé complémentaire GlassOn Teardrop (https://glasson.io/assets/rimless/glasson-rimless-shape-teardrop.oma) reste dans la bibliothèque de référence **mais n'est plus chargé dans le calculateur** : la silhouette Pilote historique a été restaurée. **Les droits de rediffusion du relevé GlassOn ne sont pas documentés.** Les calculs restent des estimations et ne certifient pas la géométrie d'un verre client. Le texte de la licence et les précautions
relatives aux fichiers fabricants figurent dans
[references-oma/NOTICE.md](docs/formes-types/references-oma/NOTICE.md).
