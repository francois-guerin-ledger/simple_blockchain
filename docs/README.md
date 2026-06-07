# Documentation (modules A à K)

Cette documentation accompagne le projet `simple_blockchain`. Elle est découpée
en modules indépendants, de A à K, couvrant l'environnement de travail, les
bases de la programmation, puis la construction d'une mini-blockchain.

L'ordre proposé est conseillé mais reste flexible : les modules peuvent être
déplacés, raccourcis ou étendus.

## Les modules

| Module | Titre | Lien avec le code |
|--------|-------|-------------------|
| [A](module-A.md) | Découverte de l'entreprise | — |
| [B](module-B.md) | Le métier de développeur | — |
| [C](module-C.md) | Bases de la programmation | lecture du code |
| [D](module-D.md) | Git et travail en équipe | l'ensemble du dépôt |
| [E](module-E.md) | API et communication entre programmes | `index.js`, [api.md](api.md) |
| [F](module-F.md) | Introduction à la blockchain | `src/blockchain.js` |
| [G](module-G.md) | Hash et faux minage | `computeHash`, `mineBlock` |
| [H](module-H.md) | Création des blocs | `createBlock` |
| [I](module-I.md) | Sauvegarde dans un fichier JSON | `src/storage.js` |
| [J](module-J.md) | Corruption et validation | `isChainValid` |
| [K](module-K.md) | Restitution finale | — |

Les modules C à J sont liés au code. À partir de G, ils comportent des fonctions
à implémenter dans le projet.

## Avancement

À partir du module F, le travail porte sur la mini-blockchain. Les fonctions à
implémenter s'enchaînent dans cet ordre :

1. **G** : calcul d'un hash, puis minage (`src/blockchain.js`).
2. **H** : création d'un bloc et chaînage au précédent (`src/blockchain.js`).
3. **I** : sauvegarde et rechargement dans un fichier (`src/storage.js`).
4. **J** : vérification de l'intégrité de la chaîne (`src/blockchain.js`).

Une fois ces quatre fonctions implémentées, le projet fonctionne de bout en
bout : ajout de transactions, création de blocs par le mineur, sauvegarde, et
détection de toute modification frauduleuse des données.

## Tests

`npm test` vérifie automatiquement les fonctions à implémenter, côté exercices
(`exercices/`) comme côté blockchain (modules G à J). Chaque ligne affiche `[OK]`
ou `[KO]` ; l'objectif est de tout faire passer au `[OK]`. Les tests se trouvent
dans le dossier `test/`.

## Structure d'un module

Chaque module suit à peu près le même plan : l'objectif visé, le vocabulaire
utile, les activités concrètes, les fichiers concernés le cas échéant, l'idée à
retenir, et quelques questions de contrôle.

## Exemple de référence

Le fichier [`../data/chain.example.json`](../data/chain.example.json) présente
une blockchain remplie : un bloc de genèse suivi de deux blocs minés. On y
observe les hash commençant par `000` (résultat du minage) et le champ
`previousHash` qui relie chaque bloc au précédent. Ce fichier devient nettement
plus parlant après les modules F à H.
