# Module F — Introduction à la blockchain

## Objectif

Découvrir les concepts de base d'une blockchain et la façon dont ils s'articulent
dans le projet.

## Notions

- **Transaction** : une opération à enregistrer (par exemple « Alice envoie 10 à
  Bob »).
- **Mempool** : la file d'attente des transactions pas encore placées dans un
  bloc.
- **Bloc** : un regroupement de transactions, avec quelques informations
  techniques (numéro, date, hash, lien vers le bloc précédent).
- **Blockchain** : une suite de blocs chaînés les uns aux autres.

## Schéma

```
   mempool                         blockchain
 ┌───────────┐
 │ tx  tx  tx│  ──(minage)──▶   ┌────────┐   ┌────────┐   ┌────────┐
 └───────────┘                  │ Bloc 0 │◀──│ Bloc 1 │◀──│ Bloc 2 │
                                │ genèse │   │  txs   │   │  txs   │
                                └────────┘   └────────┘   └────────┘
                                  chaque bloc pointe vers le précédent
```

Les transactions attendent dans la mempool. Le minage les regroupe dans un
nouveau bloc, ajouté à la fin de la chaîne. Chaque bloc référence le précédent.

## Démarche

- Lire `src/blockchain.js` et y repérer la chaîne (`chain`) et la mempool
  (`mempool`).
- Observer la structure d'un bloc dans `data/chain.example.json`.
- Lancer le serveur et appeler `GET /chain` : au départ, la chaîne ne contient
  que le bloc de genèse.

## Dans le code

`src/blockchain.js` conserve la chaîne et la mempool, et fournit les fonctions
pour les manipuler. Le bloc de genèse est créé par `createGenesisBlock()`.

## À retenir

Une blockchain est une suite de blocs contenant des données et liés les uns aux
autres. Les transactions passent par une mempool avant d'être regroupées dans un
bloc.

## Vérification

1. Qu'est-ce que la mempool ?
2. Que contient un bloc ?
3. Pourquoi dit-on que les blocs sont « chaînés » ?
