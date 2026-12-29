# Deux anomalies historiques, hors périmètre de la PR #129

Document séparé du rapport de qualification, établi le 2026-12-29. Les deux constats ci-dessous
existent à l'identique sur `main` avant la PR #129 (`8f39308`) et après elle : ils ne sont ni
introduits ni corrigés par elle. Aucune issue ouverte et aucun test du dépôt ne les couvrent à
cette date. Ils sont consignés ici pour décision du propriétaire ; rien n'a été modifié.

Preuves : Chromium piloté par Playwright sur un serveur local (127.0.0.1), données fictives.
Aucune impression papier n'a été faite : l'impression est jugée sur l'émulation du média
`print` au format A4, ce qui établit la mise en page, pas le rendu d'une imprimante.

## 1. Clôture de caisse : la page n'a pas de mise en page d'impression

**Constat.** `outils/cloture-caisse/index.html` ne prévoit pas de mise en page d'impression (à la
différence de la demande d'ordonnance et de l'épaisseur des verres) : sur `main`, sa seule règle
`@media print` retire un décor de fond. Imprimer la page ou l'enregistrer en PDF depuis le
navigateur donne l'écran tel quel :

- la navigation par sections sort comme une suite de liens bleus soulignés ;
- le lien « ← Retour », le bouton « Enregistrer le comptage » et un bouton « Supprimer » par
  ligne d'historique sont imprimés ;
- les fonds et couleurs d'écran sont conservés ;
- le tableau d'historique est plus large que la feuille : à la largeur A4 (794 px), il mesure
  922 px et la colonne « Écart » est coupée à droite.

**Reproduction.** Ouvrir la clôture de caisse avec au moins trois comptages enregistrés, puis
Fichier > Imprimer (ou émulation `print`, fenêtre de 794 px de large).

**Ce que la PR a touché, et pas plus.** Sa composition d'écran étant différente, elle porte une
règle `@media print` qui remet les cinq blocs dans la grille d'origine, et elle exclut de la
feuille les éléments d'écran qu'elle ajoute (bouton de remise à zéro, rappel des quantités
reportées, avertissement de changement de date, lignes supprimées avec « Rétablir »). Le second
relecteur indépendant a comparé l'émulation `print` à celle de `main` : même structure, deux
pages, et les mêmes défauts des deux côtés (boutons imprimés, historique coupé à droite).

**Portée.** L'outil n'annonce pas d'export PDF : l'historique se consulte à l'écran. Le défaut
ne touche donc que la personne qui imprime la page pour archiver une clôture. La colonne coupée
est une perte d'information sur papier (l'écart est la donnée que l'on archive).

**Pistes, à arbitrer.** (a) Feuille `@media print` dédiée : masquer navigation et boutons,
tableau en largeur de page, encre noire. (b) Ne rien faire et l'écrire dans l'aide de l'outil.
La piste (a) est un petit lot autonome, sans effet sur l'écran ni sur les données.

## 2. Lentilles souples : code interne affiché, et sphère hors du plausible acceptée

**Constat A, formulation.** Une sphère non numérique produit le message « ERREUR
SPHERE_INVALIDE la sphère doit être un nombre... » : l'identifiant interne de l'erreur est
affiché à côté de la phrase en français. Le code source indique que c'est un choix (« Chaque
code affiché ici est un code réel ») : le code sert à signaler un problème au mainteneur. Pour
l'opticien, c'est un mot technique en capitales dans un message qui se suffit sans lui.

**Constat B, bornes.** Une sphère de -45 D est acceptée sans avertissement et le moteur rend
« Correction normée : -26,75 D ». Le calcul est cohérent avec sa formule (distance verre-œil) ;
ce qui manque est un garde-fou de plausibilité : une faute de frappe (-45 pour -4,5) donne un
résultat présenté comme n'importe quel autre.

**Reproduction.** Outil Lentilles souples, saisir `abc` puis `-45` dans la sphère.

**Pourquoi la PR n'y touche pas.** Le module lentilles suit son propre cycle de livraison
(revue en cours, moteur couvert par 166 contrôles). Changer un message d'erreur ou ajouter une
borne modifie un comportement métier : c'est exclu par les invariants de la mission (« préserver
toutes les règles métier et tous les calculs ») et cela relève de ce cycle.

**Pistes, à arbitrer.** (A) Garder le code, mais après la phrase et en petit (« ... Référence :
SPHERE_INVALIDE »). (B) Avertissement non bloquant au-delà d'une borne de sphère choisie par le
propriétaire (la valeur est une décision métier, aucune n'est proposée ici), sans changer le
calcul.
