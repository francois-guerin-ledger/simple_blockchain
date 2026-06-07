// blockchain.js : le cœur du projet, la gestion de la chaîne et des blocs.
// Le serveur (index.js) et le mineur (miner.js) appellent les fonctions
// définies ici.
//
// Plusieurs fonctions sont volontairement laissées à implémenter : elles
// portent un commentaire « TODO » et lèvent une erreur tant qu'elles ne sont
// pas écrites. L'ordre conseillé suit la documentation (dossier docs/) :
//   - Module G : computeHash() puis mineBlock()
//   - Module H : createBlock()
//   - Module J : isChainValid()
//   - Module I : à implémenter dans src/storage.js
//
// Un bloc, comme une transaction, est un simple objet JavaScript.

const crypto = require('crypto');
const storage = require('./storage');

// Difficulté du faux minage : le nombre de zéros attendus au début du hash.
// À 3, le minage est très rapide. L'augmenter (4, 5, ...) le rend plus long.
const DIFFICULTY = 3;

// État de la blockchain, gardé en mémoire pendant que le serveur tourne.
let chain = [];      // la chaîne : un tableau de blocs
let mempool = [];    // les transactions qui attendent d'entrer dans un bloc

// Le bloc de genèse est le tout premier bloc de la chaîne. Il est particulier :
// il n'a aucun bloc avant lui, et on lui attribue un hash fixe (« GENESIS »)
// plutôt que de le calculer.
function createGenesisBlock() {
  return {
    index: 0,
    timestamp: '2024-01-01T00:00:00.000Z',
    transactions: [],
    previousHash: '0',
    nonce: 0,
    hash: 'GENESIS',
  };
}

// ===========================================================================
//  MODULE G : HASH ET FAUX MINAGE
// ===========================================================================

// Calcule le hash (l'empreinte) d'un bloc avec SHA-256. Toutes les informations
// du bloc sont concaténées en une seule chaîne de caractères, dont SHA-256
// calcule ensuite l'empreinte.
//
// Aide :
//   const data = block.index + block.timestamp
//     + JSON.stringify(block.transactions) + block.previousHash + block.nonce;
//   return crypto.createHash('sha256').update(data).digest('hex');
function computeHash(block) {
  // TODO (Module G) : calculer et renvoyer le hash du bloc.
  throw new Error('TODO Module G : implémenter computeHash() dans src/blockchain.js');
}

// Mine un bloc : on incrémente le nonce jusqu'à obtenir un hash qui commence
// par DIFFICULTY zéros.
//
// Aide :
//   const prefix = '0'.repeat(difficulty);   // par ex. "000"
//   block.nonce = 0;
//   block.hash = computeHash(block);
//   while (!block.hash.startsWith(prefix)) {
//     block.nonce = block.nonce + 1;
//     block.hash = computeHash(block);
//   }
//   return block;
function mineBlock(block, difficulty) {
  // TODO (Module G) : trouver un nonce dont le hash commence par « difficulty »
  // zéros, puis renvoyer le bloc.
  throw new Error('TODO Module G : implémenter mineBlock() dans src/blockchain.js');
}

// ===========================================================================
//  MODULE H : CRÉATION DES BLOCS
// ===========================================================================

// Fabrique un nouveau bloc (pas encore miné) à partir d'une liste de
// transactions. Le bloc doit être chaîné au dernier bloc de la chaîne : son
// previousHash reprend le hash de ce dernier.
//
// Aide :
//   const previousBlock = getLastBlock();
//   return {
//     index: previousBlock.index + 1,
//     timestamp: new Date().toISOString(),
//     transactions: transactions,
//     previousHash: previousBlock.hash,   // le chaînage
//     nonce: 0,
//     hash: null,                          // rempli ensuite par mineBlock()
//   };
function createBlock(transactions) {
  // TODO (Module H) : créer et renvoyer un bloc chaîné au précédent.
  throw new Error('TODO Module H : implémenter createBlock() dans src/blockchain.js');
}

// ===========================================================================
//  MODULE J : CORRUPTION ET VALIDATION
// ===========================================================================

// Vérifie que la chaîne n'a pas été modifiée. Pour chaque bloc (hors genèse),
// on contrôle deux points : que le hash enregistré correspond au hash recalculé,
// et que le previousHash correspond bien au hash du bloc précédent.
//
// Aide :
//   for (let i = 1; i < chainToCheck.length; i++) {
//     const bloc = chainToCheck[i];
//     const blocPrecedent = chainToCheck[i - 1];
//     if (bloc.hash !== computeHash(bloc)) return false;          // donnée modifiée
//     if (bloc.previousHash !== blocPrecedent.hash) return false; // chaînage cassé
//   }
//   return true;
function isChainValid(chainToCheck) {
  // TODO (Module J) : renvoyer true si la chaîne est valide, false sinon.
  throw new Error('TODO Module J : implémenter isChainValid() dans src/blockchain.js');
}

// ===========================================================================
//  Fonctions déjà fournies
// ===========================================================================

// Transactions et mempool

// Ajoute une transaction dans la mempool.
function addTransaction(transaction) {
  mempool.push(transaction);
  return transaction;
}

// Renvoie les transactions en attente.
function getMempool() {
  return mempool;
}

// Vide la mempool, une fois les transactions placées dans un bloc.
function clearMempool() {
  mempool = [];
}

// Chaîne

// Renvoie toute la blockchain.
function getChain() {
  return chain;
}

// Renvoie le dernier bloc.
function getLastBlock() {
  return chain[chain.length - 1];
}

// Renvoie le bloc à l'index demandé, ou undefined s'il n'existe pas.
function getBlock(index) {
  return chain[index];
}

// Ajoute un bloc déjà miné à la fin de la chaîne.
function addBlock(block) {
  chain.push(block);
}

// Au démarrage, on tente de recharger la chaîne depuis le fichier (Module I).
// En cas d'échec, on repart d'une chaîne neuve avec le seul bloc de genèse.
function initChain() {
  try {
    const loaded = storage.loadChain();
    chain = loaded && loaded.length > 0 ? loaded : [createGenesisBlock()];
  } catch (e) {
    // loadChain() n'est pas encore implémentée (Module I) : on démarre en
    // mémoire avec le seul bloc de genèse.
    chain = [createGenesisBlock()];
  }
}

module.exports = {
  DIFFICULTY,
  // à implémenter
  computeHash,
  mineBlock,
  createBlock,
  isChainValid,
  // fournies
  addTransaction,
  getMempool,
  clearMempool,
  getChain,
  getLastBlock,
  getBlock,
  addBlock,
  initChain,
  createGenesisBlock,
};
