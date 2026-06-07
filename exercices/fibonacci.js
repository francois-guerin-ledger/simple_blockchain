// fibonacci.js : la suite de Fibonacci, pour découvrir la récursivité.
//
// La suite commence par 0 et 1, puis chaque nombre est la somme des deux
// précédents :
//     0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, ...
//     n =  0  1  2  3  4  5  6   7   8   9  10
//
// À faire : écrire fibonacci(n), qui renvoie le n-ième nombre de la suite.
//
// La récursivité, c'est une fonction qui s'appelle elle-même. Pour Fibonacci :
//   - les cas connus d'avance : fibonacci(0) = 0, fibonacci(1) = 1 ;
//   - sinon : fibonacci(n) = fibonacci(n - 1) + fibonacci(n - 2).
//
// Les tests sont prêts. Depuis le dossier du projet : npm test
// Tant que la fonction n'est pas écrite, ils restent en KO.

function fibonacci(n) {
  // TODO : implémenter fibonacci(n) avec la récursivité.
  //
  // Aide :
  //   if (n === 0) return 0;
  //   if (n === 1) return 1;
  //   return fibonacci(n - 1) + fibonacci(n - 2);
  throw new Error('TODO : implémenter fibonacci(n) dans exercices/fibonacci.js');
}

module.exports = { fibonacci };
