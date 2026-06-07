// test/blockchain.test.js : tests des fonctions de la blockchain.
// Rien à modifier ici, on lance tout avec : npm test
//
// On vérifie les fonctions des modules G à J :
//   - computeHash, mineBlock      (Module G)
//   - createBlock                 (Module H)
//   - saveChain, loadChain        (Module I)
//   - isChainValid                (Module J)
//
// Tant qu'elles ne sont pas écrites, ces tests sont en [KO] ; ils passent au
// [OK] au fur et à mesure.

const fs = require('fs');
const { verifier, titre } = require('./harness');
const bc = require('../src/blockchain');
const storage = require('../src/storage');

// Les tests de sauvegarde écrivent dans data/chain.json. On met son contenu de
// côté au début et on le remet à l'identique à la fin, pour ne pas écraser une
// blockchain en cours.
const FICHIER = storage.CHAIN_FILE;
let sauvegarde = null;
if (fs.existsSync(FICHIER)) {
  sauvegarde = fs.readFileSync(FICHIER, 'utf8');
  fs.unlinkSync(FICHIER);
}

titre('blockchain : hash et minage (Module G)');

verifier('computeHash renvoie une empreinte de 64 caractères', () => {
  const bloc = { index: 1, timestamp: 't', transactions: [], previousHash: '0', nonce: 0 };
  const h = bc.computeHash(bloc);
  return typeof h === 'string' && h.length === 64;
});

verifier('computeHash est déterministe (même bloc -> même hash)', () => {
  const bloc = { index: 1, timestamp: 't', transactions: [{ a: 1 }], previousHash: '0', nonce: 7 };
  return bc.computeHash(bloc) === bc.computeHash(bloc);
});

verifier('computeHash change si une donnée change', () => {
  const bloc1 = { index: 1, timestamp: 't', transactions: [{ montant: 10 }], previousHash: '0', nonce: 0 };
  const bloc2 = { index: 1, timestamp: 't', transactions: [{ montant: 11 }], previousHash: '0', nonce: 0 };
  return bc.computeHash(bloc1) !== bc.computeHash(bloc2);
});

verifier('mineBlock produit un hash commençant par DIFFICULTY zéros', () => {
  bc.initChain();
  const bloc = bc.createBlock([{ from: 'A', to: 'B', amount: 1 }]);
  bc.mineBlock(bloc, bc.DIFFICULTY);
  const prefixe = '0'.repeat(bc.DIFFICULTY);
  return bloc.hash.startsWith(prefixe) && bc.computeHash(bloc) === bloc.hash;
});

titre('blockchain : création des blocs (Module H)');

verifier('createBlock chaîne le nouveau bloc au précédent', () => {
  bc.initChain(); // chaîne = [genèse]
  const dernier = bc.getLastBlock();
  const bloc = bc.createBlock([{ from: 'A', to: 'B', amount: 5 }]);
  return (
    bloc.index === dernier.index + 1 &&
    bloc.previousHash === dernier.hash &&
    bloc.nonce === 0 &&
    bloc.transactions.length === 1
  );
});

titre('blockchain : sauvegarde JSON (Module I)');

verifier('saveChain puis loadChain redonnent la même chaîne', () => {
  const exemple = [bc.createGenesisBlock()];
  storage.saveChain(exemple);
  const recharge = storage.loadChain();
  return JSON.stringify(recharge) === JSON.stringify(exemple);
});

titre('blockchain : corruption et validation (Module J)');

verifier('isChainValid renvoie true sur une chaîne intacte', () => {
  const genese = bc.createGenesisBlock();
  const bloc = {
    index: 1,
    timestamp: '2024-01-01T10:00:00.000Z',
    transactions: [{ from: 'A', to: 'B', amount: 1 }],
    previousHash: genese.hash,
    nonce: 0,
    hash: null,
  };
  bc.mineBlock(bloc, bc.DIFFICULTY);
  return bc.isChainValid([genese, bloc]) === true;
});

verifier('isChainValid renvoie false si une transaction est modifiée', () => {
  const genese = bc.createGenesisBlock();
  const bloc = {
    index: 1,
    timestamp: '2024-01-01T10:00:00.000Z',
    transactions: [{ from: 'A', to: 'B', amount: 1 }],
    previousHash: genese.hash,
    nonce: 0,
    hash: null,
  };
  bc.mineBlock(bloc, bc.DIFFICULTY);
  // on modifie une donnée après le minage : le hash ne correspond plus
  const falsifie = JSON.parse(JSON.stringify(bloc));
  falsifie.transactions[0].amount = 999;
  return bc.isChainValid([genese, falsifie]) === false;
});

// On remet le fichier de travail comme on l'avait trouvé.
if (sauvegarde !== null) {
  fs.writeFileSync(FICHIER, sauvegarde);
} else if (fs.existsSync(FICHIER)) {
  fs.unlinkSync(FICHIER);
}
