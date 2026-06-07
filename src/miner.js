// miner.js : le faux mineur. Déjà implémenté, rien à modifier ici. À lire pour
// comprendre comment s'enchaîne le minage.
//
// Le mineur tourne en boucle (toutes les 5 secondes). À chaque tour :
//   1. il regarde s'il y a des transactions en attente dans la mempool ;
//   2. si oui, il en fait un bloc (createBlock) ;
//   3. il mine ce bloc (mineBlock) ;
//   4. il l'ajoute à la chaîne et vide la mempool ;
//   5. il sauvegarde la chaîne dans le fichier.
//
// Tant que les modules G et H ne sont pas implémentés, le mineur se contente
// d'afficher un message dans la console et n'ajoute aucun bloc.

const blockchain = require('./blockchain');
const storage = require('./storage');

// Le mineur tente de fabriquer un bloc toutes les 5 secondes.
const TICK_MS = 5000;

let timer = null;

function mineOnce() {
  const mempool = blockchain.getMempool();

  // Rien à faire s'il n'y a aucune transaction en attente.
  if (mempool.length === 0) {
    return;
  }

  try {
    // 1 & 2 : on fabrique un bloc avec les transactions en attente.
    const transactions = mempool.slice();
    const block = blockchain.createBlock(transactions);

    // 3 : minage (recherche du nonce).
    blockchain.mineBlock(block, blockchain.DIFFICULTY);

    // 4 : ajout à la chaîne et vidage de la mempool.
    blockchain.addBlock(block);
    blockchain.clearMempool();

    console.log(
      `[mineur] Nouveau bloc #${block.index} miné : hash=${block.hash} (nonce=${block.nonce})`
    );

    // 5 : sauvegarde (si le Module I est implémenté).
    try {
      storage.saveChain(blockchain.getChain());
    } catch (e) {
      console.log('[mineur] (sauvegarde indisponible pour le moment : ' + e.message + ')');
    }
  } catch (e) {
    // Une des fonctions des modules G ou H n'est pas encore implémentée.
    console.log('[mineur] Minage impossible : ' + e.message);
  }
}

// Démarre le mineur. Renvoie false s'il tournait déjà.
function startMiner() {
  if (timer !== null) {
    return false;
  }
  console.log('[mineur] Démarrage du faux minage (toutes les ' + TICK_MS / 1000 + 's).');
  timer = setInterval(mineOnce, TICK_MS);
  return true;
}

// Arrête le mineur. Renvoie false s'il ne tournait pas.
function stopMiner() {
  if (timer === null) {
    return false;
  }
  clearInterval(timer);
  timer = null;
  console.log('[mineur] Faux minage arrêté.');
  return true;
}

// Indique si le mineur tourne.
function isMining() {
  return timer !== null;
}

module.exports = {
  startMiner,
  stopMiner,
  isMining,
};
