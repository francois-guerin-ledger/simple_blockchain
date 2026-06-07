// storage.js : persistance de la blockchain dans un fichier.
//
// À l'arrêt du serveur, les données gardées en mémoire sont perdues. Pour les
// conserver, la chaîne est écrite dans un fichier JSON (data/chain.json), puis
// relue au démarrage.
//
// C'est l'objet du Module I. Les deux fonctions ci-dessous sont à implémenter.

const fs = require('fs');
const path = require('path');

// Fichier où la blockchain est sauvegardée.
const CHAIN_FILE = path.join(__dirname, '..', 'data', 'chain.json');

// ===========================================================================
//  MODULE I : SAUVEGARDE DANS UN FICHIER JSON
// ===========================================================================

// Écrit la chaîne (un tableau de blocs) dans data/chain.json.
//
// Aide :
//   const texte = JSON.stringify(chain, null, 2);  // JSON indenté, lisible
//   fs.writeFileSync(CHAIN_FILE, texte);
function saveChain(chain) {
  // TODO (Module I) : écrire la chaîne dans le fichier CHAIN_FILE.
  throw new Error('TODO Module I : implémenter saveChain() dans src/storage.js');
}

// Relit la chaîne depuis data/chain.json. Si le fichier n'existe pas encore,
// renvoie null : le serveur démarrera alors une chaîne neuve avec le seul bloc
// de genèse.
//
// Aide :
//   if (!fs.existsSync(CHAIN_FILE)) return null;
//   const texte = fs.readFileSync(CHAIN_FILE, 'utf8');
//   return JSON.parse(texte);
function loadChain() {
  // TODO (Module I) : lire le fichier CHAIN_FILE et renvoyer la chaîne.
  throw new Error('TODO Module I : implémenter loadChain() dans src/storage.js');
}

module.exports = {
  CHAIN_FILE,
  saveChain,
  loadChain,
};
