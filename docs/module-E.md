# Module E — API et communication entre programmes

## Objectif

Comprendre comment les applications communiquent entre elles, et manipuler
concrètement l'API du projet.

## Notions

- **HTTP** : le protocole utilisé par les programmes (et les navigateurs) pour
  échanger des données sur un réseau.
- **Requête `GET`** : une demande de consultation (par exemple lire la
  blockchain).
- **Requête `POST`** : un envoi de données (par exemple ajouter une
  transaction).
- **JSON** : un format texte structuré, lisible et facile à exploiter par un
  programme.
- **Endpoint (route)** : une adresse exposée par le serveur pour une action
  précise.

## Démarche

Le serveur expose plusieurs routes, décrites dans [api.md](api.md). On les
teste :

- dans un navigateur pour les requêtes `GET` (il suffit d'ouvrir l'adresse) ;
- avec [Bruno](https://www.usebruno.com/) ou la commande `curl` pour les
  requêtes `POST`.

Une collection Bruno est fournie dans le dossier [`../bruno/`](../bruno/) :
l'ouvrir via « Open Collection » donne accès à toutes les routes du projet.

Exemples :

```bash
# Consultation (GET)
curl http://localhost:3000/health

# Envoi de données (POST)
curl -X POST http://localhost:3000/add-transaction \
  -H "Content-Type: application/json" \
  -d '{"from": "Alice", "to": "Bob", "amount": 10}'
```

Exercices : appeler `GET /health` puis `GET /mempool` ; ajouter une transaction
avec `POST /add-transaction`, puis vérifier qu'elle apparaît dans `GET /mempool` ;
repérer, dans `index.js`, la portion de code qui définit la route `/mempool`.

## Dans le code

Les routes sont définies dans `index.js`. Chacune associe une adresse à une
fonction qui produit la réponse.

## À retenir

Les applications échangent des informations via des interfaces appelées API, à
l'aide de requêtes `GET` (lire) et `POST` (envoyer), le plus souvent au format
JSON.

## Vérification

1. Quelle est la différence entre une requête `GET` et une requête `POST` ?
2. Qu'est-ce que le format JSON ?
3. Quelle route permet de consulter le dernier bloc ?
