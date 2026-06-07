// test/exercices.test.js : tests des exercices (Fibonacci + mini-défis).
// On vérifie les fonctions de exercices/fibonacci.js et exercices/defis.js.
// Rien à modifier ici ; on lance tout avec : npm test

const { suite } = require('./harness');
const { fibonacci } = require('../exercices/fibonacci');
const { estPair, sommeJusqua, maximum, inverser, factorielle } = require('../exercices/defis');

suite('fibonacci', fibonacci, [
  { args: [0], attendu: 0 },
  { args: [1], attendu: 1 },
  { args: [2], attendu: 1 },
  { args: [3], attendu: 2 },
  { args: [7], attendu: 13 },
  { args: [10], attendu: 55 },
]);

suite('estPair', estPair, [
  { args: [4], attendu: true },
  { args: [7], attendu: false },
  { args: [0], attendu: true },
]);

suite('sommeJusqua', sommeJusqua, [
  { args: [1], attendu: 1 },
  { args: [5], attendu: 15 },
  { args: [10], attendu: 55 },
]);

suite('maximum', maximum, [
  { args: [[3, 7, 2]], attendu: 7 },
  { args: [[5]], attendu: 5 },
  { args: [[-1, -9, -3]], attendu: -1 },
]);

suite('inverser', inverser, [
  { args: ['abc'], attendu: 'cba' },
  { args: ['Ledger'], attendu: 'regdeL' },
  { args: [''], attendu: '' },
]);

suite('factorielle', factorielle, [
  { args: [0], attendu: 1 },
  { args: [1], attendu: 1 },
  { args: [5], attendu: 120 },
  { args: [6], attendu: 720 },
]);
