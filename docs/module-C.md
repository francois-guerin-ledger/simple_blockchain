# Module C — Bases de la programmation

## Objectif

Découvrir les concepts de base de la programmation sur de petits exemples
autonomes, puis les retrouver dans le code du projet.

## Premiers pas

Le fichier [`../exercices/bases.js`](../exercices/bases.js) est un terrain
d'essai indépendant du reste du projet. Il se lance depuis le dossier du
projet :

```bash
node exercices/bases.js
```

Le programme affiche du texte dans le terminal. Modifier les valeurs puis
relancer la commande permet d'observer ce qui change. Toutes les notions
ci-dessous y figurent, sur des exemples simples.

### Afficher du texte

`console.log(...)` affiche dans le terminal la valeur qu'on lui donne.

```js
console.log('Bonjour !');
```

### Variable

Une variable est une étiquette posée sur une valeur. `let` désigne une valeur
susceptible de changer, `const` une valeur fixe.

```js
let age = 15;
const prenom = 'Ada';
```

### Fonction

Une fonction est une recette réutilisable : elle reçoit des données (les
paramètres) et renvoie un résultat.

```js
function direBonjour(nom) {
  return 'Bonjour ' + nom + ' !';
}

direBonjour('Bob');   // renvoie "Bonjour Bob !"
```

### Condition

Une condition exécute des instructions selon qu'un test est vrai (`if`) ou non
(`else`).

```js
if (note >= 10) {
  console.log('reussi');
} else {
  console.log('a retravailler');
}
```

### Boucle

Une boucle répète des instructions. Ici, afficher les nombres de 1 à 5 :

```js
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
```

### Objet

Un objet regroupe plusieurs informations sous des noms (ses propriétés).

```js
const personne = { prenom: 'Ada', age: 15, ville: 'Paris' };
personne.ville;   // "Paris"
```

## Exercices guidés

Dans `exercices/bases.js`, en relançant `node exercices/bases.js` après chaque
modification :

- changer la valeur de `age` et observer les lignes affichées ;
- ajouter un appel à `direBonjour` avec un autre prénom ;
- modifier `note` pour afficher l'autre message de la condition ;
- faire compter la boucle de 1 à 10 au lieu de 1 à 5 ;
- ajouter une propriété à l'objet `personne` et l'afficher.

## Les mêmes notions dans le projet

Une fois ces bases acquises, les mêmes briques se retrouvent dans
`src/blockchain.js`, sur un cas réel :

- **variable** : `let mempool = [];`, `const DIFFICULTY = 3;`
- **fonction** : `addTransaction(transaction)` (un paramètre, une valeur de retour)
- **condition** : `if (mempool.length === 0) { ... }`
- **boucle** : la boucle `while` du minage, qui incrémente le nonce
- **objet** : un bloc et une transaction sont des objets

Exercices : repérer un exemple de chaque notion dans `src/blockchain.js`,
identifier les paramètres et la valeur de retour de `addTransaction`, et décrire
avec des mots simples ce que fait la boucle `while` du minage.

## Pour aller plus loin

Deux fichiers d'exercices à compléter, avec des tests déjà prêts :

- [`../exercices/fibonacci.js`](../exercices/fibonacci.js) : la suite de
  Fibonacci, qui introduit la récursivité (une fonction qui s'appelle
  elle-même) ;
- [`../exercices/defis.js`](../exercices/defis.js) : cinq défis classés du plus
  simple au plus avancé (`estPair`, `sommeJusqua`, `maximum`, `inverser`,
  `factorielle`).

Lancer les tests depuis le dossier du projet :

```bash
npm test
```

Chaque ligne affiche `[OK]` ou `[KO]`. Au départ, tout est en `[KO]` (les
fonctions ne sont pas encore écrites) ; il s'agit de les implémenter une par une
et de tout faire passer au `[OK]`. Un commentaire `Aide :` accompagne chaque
fonction.

## À retenir

Un programme se construit à partir de quelques règles simples (variables,
fonctions, conditions, boucles, objets) combinées entre elles.

## Vérification

1. Quelle est la différence entre `let` et `const` ?
2. À quoi sert `return` dans une fonction ?
3. Que représente l'objet `{ from: "Alice", to: "Bob", amount: 10 }` ?
