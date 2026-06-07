# Module H — Création des blocs

## Objectif

Comprendre comment des transactions sont regroupées dans un bloc, et comment
chaque bloc est chaîné au précédent. Puis implémenter la fonction de création de
bloc.

## Notions

- **Regroupement** : les transactions en attente dans la mempool sont
  rassemblées dans un nouveau bloc.
- **Chaînage** : chaque bloc contient un champ `previousHash`, qui reprend
  l'empreinte du bloc précédent. C'est ce lien qui forme la chaîne.

## Schéma du chaînage

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│ Bloc 0 (genèse) │     │ Bloc 1          │     │ Bloc 2          │
│ hash: GENESIS   │◀────│ previousHash:   │◀────│ previousHash:   │
│                 │     │   GENESIS       │     │   <hash bloc 1> │
│                 │     │ hash: 000fc3... │     │ hash: 000a38... │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

Le `previousHash` d'un bloc est toujours égal au `hash` du bloc qui le précède.

## Dans le code

Fichier `src/blockchain.js`, fonction à implémenter (commentaire
`TODO Module H`) :

- `createBlock(transactions)` : fabriquer un nouveau bloc à partir des
  transactions fournies. Le bloc reçoit un `index` (le numéro suivant), une
  date, les transactions, un `nonce` initial, et surtout un `previousHash` égal
  au hash du dernier bloc de la chaîne (obtenu via `getLastBlock()`). Le hash,
  lui, sera calculé lors du minage (Module G).

Une aide décrivant les champs attendus figure dans le code.

## Démarche

1. Implémenter `createBlock`.
2. Ajouter des transactions, puis démarrer le mineur.
3. Appeler `GET /chain` et vérifier que le `previousHash` de chaque bloc
   correspond bien au `hash` du bloc précédent.

## Tester

`npm test` : la section « blockchain : creation des blocs (Module H) » passe au
`[OK]` lorsque `createBlock` est correcte.

## À retenir

Chaque bloc référence le précédent via son hash (`previousHash`). C'est ce
chaînage qui transforme une simple liste de blocs en blockchain.

## Vérification

1. Que contient le champ `previousHash` d'un bloc ?
2. Pourquoi le bloc de genèse n'a-t-il pas de bloc précédent ?
3. Comment vérifier, à l'œil, que deux blocs successifs sont bien chaînés ?
