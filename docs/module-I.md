# Module I — Sauvegarde dans un fichier JSON

## Objectif

Comprendre la persistance des données : conserver la blockchain même après
l'arrêt du serveur. Puis implémenter la sauvegarde et le rechargement.

## Notions

- Les données gardées en mémoire disparaissent à l'arrêt du programme.
- Pour les conserver, on les écrit dans un fichier. Ici, `data/chain.json`.
- **Écriture de fichier** : enregistrer du texte dans un fichier.
- **Lecture de fichier** : relire ce texte au démarrage.
- **JSON** : le format texte utilisé pour représenter la chaîne.

## Dans le code

Fichier `src/storage.js`, deux fonctions à implémenter (commentaire
`TODO Module I`) :

- `saveChain(chain)` : transformer la chaîne en texte JSON et l'écrire dans le
  fichier `CHAIN_FILE` (avec `fs.writeFileSync`).
- `loadChain()` : lire le fichier s'il existe et reconstruire la chaîne (avec
  `fs.readFileSync` puis `JSON.parse`) ; renvoyer `null` si le fichier n'existe
  pas encore.

Au démarrage, `index.js` appelle `initChain()`, qui s'appuie sur `loadChain()`
pour recharger la chaîne. Après chaque bloc miné, le mineur appelle
`saveChain()`.

## Démarche

1. Implémenter `saveChain` et `loadChain`.
2. Ajouter des transactions, miner un bloc, puis ouvrir `data/chain.json` : la
   chaîne y est enregistrée.
3. Arrêter le serveur (`Ctrl + C`), le relancer, puis appeler `GET /chain` : la
   chaîne est rechargée depuis le fichier, elle n'a pas été perdue.

## Tester

`npm test` : la section « blockchain : sauvegarde JSON (Module I) » passe au
`[OK]` lorsque `saveChain` et `loadChain` sont correctes.

## À retenir

Un programme peut conserver ses données au-delà de son arrêt en les écrivant
dans un fichier, puis en les rechargeant au démarrage.

## Vérification

1. Pourquoi les données en mémoire sont-elles perdues à l'arrêt du serveur ?
2. Que fait `JSON.stringify` ? Et `JSON.parse` ?
3. Que doit renvoyer `loadChain()` lorsque le fichier n'existe pas encore ?
