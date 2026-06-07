# Module J — Corruption et validation de la blockchain

## Objectif

Comprendre comment une blockchain détecte la modification de ses données. Puis
implémenter la fonction de validation.

## Notions

- **Intégrité** : la garantie que les données n'ont pas été modifiées.
- **Validation** : le contrôle qui vérifie cette intégrité.
- **Recalcul des hash** : pour chaque bloc, l'empreinte est recalculée à partir
  de ses données, puis comparée à l'empreinte enregistrée.

Modifier une donnée change le hash recalculé : il ne correspond plus au hash
enregistré, ni au `previousHash` du bloc suivant. Le chaînage rend donc toute
altération détectable.

## Dans le code

Fichier `src/blockchain.js`, fonction à implémenter (commentaire
`TODO Module J`) :

- `isChainValid(chainToCheck)` : parcourir la chaîne (hors bloc de genèse) et,
  pour chaque bloc, vérifier deux points : que le hash enregistré correspond au
  hash recalculé (`computeHash`), et que le `previousHash` correspond bien au
  hash du bloc précédent. Renvoyer `false` dès qu'un contrôle échoue, `true` si
  tout est cohérent.

La route `GET /validate` renvoie le résultat de cette vérification.

## Démarche

1. Implémenter `isChainValid`.
2. Construire une chaîne avec quelques blocs minés, puis appeler `GET /validate` :
   le résultat est `{ "valide": true }`.
3. Ouvrir `data/chain.json` et modifier à la main une donnée (par exemple le
   montant d'une transaction).
4. Redémarrer le serveur (pour recharger le fichier modifié), puis rappeler
   `GET /validate` : le résultat devient `{ "valide": false }`. La modification
   est détectée.

## Tester

`npm test` : la section « blockchain : corruption et validation (Module J) »
passe au `[OK]` lorsque `isChainValid` est correcte. À ce stade, tous les tests
du projet devraient être au vert.

## À retenir

La blockchain permet de détecter qu'une donnée a été modifiée : grâce au hash et
au chaînage, toute altération rend la chaîne invalide.

## Vérification

1. Pourquoi une modification de transaction est-elle détectable ?
2. Quels sont les deux contrôles effectués par `isChainValid` ?
3. Que renvoie `GET /validate` sur une chaîne intacte ? Sur une chaîne modifiée ?
