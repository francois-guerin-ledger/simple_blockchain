// bases.js : premiers pas en JavaScript.
//
// Un terrain d'essai, indépendant du reste du projet, pour découvrir les briques
// de base : afficher du texte, les variables, les fonctions, les conditions, les
// boucles et les objets.
//
// Pour le lancer, depuis le dossier du projet :
//     node exercices/bases.js
//
// Le programme affiche du texte dans le terminal. Modifier les valeurs puis
// relancer la commande permet d'observer ce qui change.

// 1. Afficher du texte
// console.log(...) affiche dans le terminal la valeur qu'on lui donne.
console.log('1. Bonjour !');

// 2. Les variables : une étiquette posée sur une valeur.
// « let » : une valeur qui peut changer. « const » : une valeur fixe.
let age = 15;
const prenom = 'Ada';

console.log('2. ' + prenom + ' a ' + age + ' ans.');

// Une variable « let » peut être modifiée :
age = age + 1;
console.log("   L'année suivante, " + prenom + ' a ' + age + ' ans.');

// 3. Les fonctions : une recette réutilisable.
// Elle reçoit des données (les paramètres) et renvoie un résultat.
function direBonjour(nom) {
  return 'Bonjour ' + nom + ' !';
}

// On l'appelle avec des valeurs différentes :
console.log('3. ' + direBonjour('Bob'));
console.log('   ' + direBonjour('Alice'));

// Autre exemple, un petit calcul :
function additionner(a, b) {
  return a + b;
}
console.log('   2 + 3 = ' + additionner(2, 3));

// 4. Les conditions : choisir selon la situation.
// « if » si le test est vrai, « else » sinon.
const note = 12;
if (note >= 10) {
  console.log('4. Note de ' + note + '/20 : réussi.');
} else {
  console.log('4. Note de ' + note + '/20 : à retravailler.');
}

// 5. Les boucles : répéter.
// « for » répète un bloc un certain nombre de fois.
console.log('5. Compter de 1 à 5 :');
for (let i = 1; i <= 5; i++) {
  console.log('   ' + i);
}

// 6. Les objets : regrouper des informations qui vont ensemble.
// Plusieurs valeurs rangées sous des noms (les propriétés).
const personne = {
  prenom: 'Ada',
  age: 15,
  ville: 'Paris',
};

console.log('6. ' + personne.prenom + ' habite à ' + personne.ville + '.');

// Exercices (modifier ce fichier puis relancer : node exercices/bases.js) :
//   a) changer « age » et observer les lignes affichées ;
//   b) ajouter un appel à direBonjour avec un autre prénom ;
//   c) modifier « note » pour afficher l'autre message de la condition ;
//   d) faire compter la boucle de 1 à 10 au lieu de 1 à 5 ;
//   e) ajouter une propriété (par exemple « passion ») à « personne » et
//      l'afficher.
