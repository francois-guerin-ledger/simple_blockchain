// defis.js : quelques mini-défis à coder.
//
// Chaque fonction est à implémenter. Les tests sont déjà prêts ; depuis le
// dossier du projet :
//     npm test
//
// Au départ, tous les tests échouent (KO) : c'est normal. On implémente les
// fonctions une par une et on les voit passer au vert (OK).
//
// Les défis sont classés du plus simple au plus avancé. La suite de Fibonacci
// (récursivité) se trouve dans le fichier voisin, fibonacci.js.

// Défi 1 : est-ce un nombre pair ?
// Renvoie true si n est pair, false sinon.
// Aide : un nombre est pair quand le reste de sa division par 2 vaut 0.
//        L'opérateur « reste » s'écrit % :  (n % 2 === 0)
function estPair(n) {
  // TODO : renvoyer true si n est pair, false sinon.
  throw new Error('TODO : implémenter estPair(n) dans exercices/defis.js');
}

// Défi 2 : somme de 1 jusqu'à n.
// Renvoie 1 + 2 + ... + n. Par exemple sommeJusqua(5) vaut 15.
// Aide : une boucle for et un total qu'on additionne au fur et à mesure.
function sommeJusqua(n) {
  // TODO : renvoyer la somme des entiers de 1 à n.
  throw new Error('TODO : implémenter sommeJusqua(n) dans exercices/defis.js');
}

// Défi 3 : le plus grand d'une liste.
// Renvoie le plus grand nombre du tableau. Par exemple maximum([3, 7, 2]) vaut 7.
// Aide : parcourir le tableau en retenant le plus grand vu jusque-là.
function maximum(liste) {
  // TODO : renvoyer le plus grand élément de liste.
  throw new Error('TODO : implémenter maximum(liste) dans exercices/defis.js');
}

// Défi 4 : inverser un texte.
// Renvoie le texte à l'envers. Par exemple inverser("abc") vaut "cba".
// Aide : construire une nouvelle chaîne en parcourant le texte de la fin au début.
function inverser(texte) {
  // TODO : renvoyer le texte inversé.
  throw new Error('TODO : implémenter inverser(texte) dans exercices/defis.js');
}

// Défi 5 : factorielle (récursivité).
// Renvoie n! = n x (n-1) x ... x 1, avec factorielle(0) = 1.
// Par exemple factorielle(5) vaut 120.
// Aide (comme Fibonacci) :
//   if (n === 0) return 1;
//   return n * factorielle(n - 1);
function factorielle(n) {
  // TODO : renvoyer la factorielle de n (avec la récursivité).
  throw new Error('TODO : implémenter factorielle(n) dans exercices/defis.js');
}

module.exports = { estPair, sommeJusqua, maximum, inverser, factorielle };
