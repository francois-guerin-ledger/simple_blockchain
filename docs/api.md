# API du projet

Une API (Application Programming Interface) désigne l'ensemble des adresses
exposées par un programme pour interagir avec lui. Le serveur en fournit
plusieurs, testables avec un navigateur (pour les requêtes `GET`), avec
[Bruno](https://www.usebruno.com/) ou avec `curl` (pour les requêtes `POST`).
Ce point est développé dans le [Module E](module-E.md).

Le serveur écoute sur `http://localhost:3000`. Les réponses sont au format JSON.

Une collection Bruno prête à l'emploi est fournie dans le dossier
[`../bruno/`](../bruno/) : dans Bruno, « Open Collection » puis sélectionner ce
dossier. Toutes les routes ci-dessous y figurent, et l'environnement « Local »
définit `baseUrl` sur `http://localhost:3000`.

Les mêmes requêtes peuvent être enchaînées en ligne de commande, serveur lancé :

```bash
npm run api:test
```

## GET /health

État du serveur. Cette route est disponible dès le démarrage, avant toute
implémentation.

```bash
curl http://localhost:3000/health
```

Réponse :

```json
{
  "status": "ok",
  "message": "Le serveur de la mini-blockchain fonctionne !",
  "blocs": 1,
  "minageEnCours": false
}
```

## POST /add-transaction

Ajoute une transaction dans la mempool. La transaction est transmise en JSON
dans le corps de la requête.

```bash
curl -X POST http://localhost:3000/add-transaction \
  -H "Content-Type: application/json" \
  -d '{"from": "Alice", "to": "Bob", "amount": 10}'
```

Réponse :

```json
{
  "message": "Transaction ajoutée à la mempool.",
  "transaction": { "from": "Alice", "to": "Bob", "amount": 10 }
}
```

## GET /mempool

Les transactions en attente de placement dans un bloc.

```bash
curl http://localhost:3000/mempool
```

## GET /chain

L'intégralité de la blockchain (tous les blocs).

```bash
curl http://localhost:3000/chain
```

## GET /blocks/:index

Un bloc précis, identifié par son numéro (`index`). Le bloc de genèse porte le
numéro `0`. Renvoie une erreur `404` si aucun bloc ne porte ce numéro.

```bash
curl http://localhost:3000/blocks/0
```

## GET /last-block

Le dernier bloc de la chaîne.

```bash
curl http://localhost:3000/last-block
```

## GET /validate

Vérifie l'intégrité de la blockchain (Module J). Renvoie `{ "valide": true }` ou
`{ "valide": false }`.

```bash
curl http://localhost:3000/validate
```

Tant que `isChainValid` n'est pas implémentée (Module J), cette route renvoie un
message `TODO Module J ...` avec un code `501`.

## POST /admin/start-miner

Démarre le faux mineur. Toutes les 5 secondes, s'il existe des transactions en
attente, il fabrique un bloc, le mine, l'ajoute à la chaîne et déclenche la
sauvegarde.

```bash
curl -X POST http://localhost:3000/admin/start-miner
```

## POST /admin/stop-miner

Arrête le faux mineur.

```bash
curl -X POST http://localhost:3000/admin/stop-miner
```

## Scénario complet (une fois les modules G à I implémentés)

```bash
# 1. Ajouter deux transactions
curl -X POST http://localhost:3000/add-transaction -H "Content-Type: application/json" -d '{"from":"Alice","to":"Bob","amount":10}'
curl -X POST http://localhost:3000/add-transaction -H "Content-Type: application/json" -d '{"from":"Bob","to":"Charlie","amount":3}'

# 2. Consulter la mempool (elle contient les 2 transactions)
curl http://localhost:3000/mempool

# 3. Démarrer le mineur, patienter ~5 secondes, puis consulter la chaîne
curl -X POST http://localhost:3000/admin/start-miner
# (attendre quelques secondes)
curl http://localhost:3000/chain

# 4. Arrêter le mineur
curl -X POST http://localhost:3000/admin/stop-miner
```
