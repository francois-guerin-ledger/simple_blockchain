# Module G — Hash et faux minage

## Objectif

Comprendre la notion d'empreinte (hash) et le principe du minage, puis
implémenter les fonctions correspondantes.

## Notions

- **Fonction de hash** : une fonction qui transforme des données en une
  empreinte de taille fixe. La même entrée donne toujours la même empreinte, et
  la moindre modification de l'entrée change complètement l'empreinte.
- **SHA-256** : la fonction de hash utilisée ici. Elle produit une empreinte de
  64 caractères hexadécimaux.
- **Nonce** : un nombre que l'on fait varier pour modifier l'empreinte d'un bloc
  sans toucher à ses données utiles.
- **Difficulté** : le nombre de zéros attendus au début de l'empreinte. Plus
  elle est élevée, plus le minage est long.

## Principe du minage

Miner un bloc, c'est chercher un nonce qui donne une empreinte commençant par un
certain nombre de zéros. Le procédé est simple : essayer un nonce, calculer
l'empreinte, et recommencer en incrémentant le nonce jusqu'à obtenir le
résultat voulu.

```
nonce = 0 → hash = "8f3a..."   ✗
nonce = 1 → hash = "c01d..."   ✗
...
nonce = 10822 → hash = "000fc3..."   ✓  (commence par 000)
```

## Dans le code

Fichier `src/blockchain.js`, deux fonctions à implémenter (commentaire
`TODO Module G`) :

- `computeHash(block)` : concaténer les champs du bloc en une chaîne de
  caractères, puis en calculer l'empreinte SHA-256 avec le module `crypto` de
  Node.js.
- `mineBlock(block, difficulty)` : incrémenter le nonce et recalculer le hash
  tant qu'il ne commence pas par `difficulty` zéros.

Chaque fonction est accompagnée, dans le code, d'une aide qui décrit la démarche.

## Démarche

1. Implémenter `computeHash`, puis vérifier en appelant `GET /chain` (le serveur
   ne doit plus signaler de `TODO` à cet endroit).
2. Implémenter `mineBlock`.
3. Ajouter des transactions, démarrer le mineur (`POST /admin/start-miner`) et
   observer l'empreinte du nouveau bloc : elle commence par des zéros.
4. Augmenter `DIFFICULTY` (par exemple à 5) et constater l'allongement du minage.

## Tester

`npm test` : la section « blockchain : hash et minage (Module G) » passe au
`[OK]` lorsque `computeHash` et `mineBlock` sont correctes.

## À retenir

Une fonction de hash produit une empreinte : une petite modification des données
change entièrement cette empreinte. Le minage consiste à chercher un nonce
donnant une empreinte qui commence par plusieurs zéros.

## Vérification

1. Que devient l'empreinte si une seule lettre d'une transaction change ?
2. À quoi sert le nonce ?
3. Pourquoi une difficulté plus élevée rend-elle le minage plus long ?
