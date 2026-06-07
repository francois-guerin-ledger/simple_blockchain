// Serveur HTTP du projet, et point d'entrée : « npm start » lance ce fichier.
// On y crée un serveur Express et on déclare les routes qui permettent
// d'interagir avec la blockchain (détail dans docs/api.md).
//
// Sa modification n'est pas nécessaire pour les modules G à J. Sa lecture montre
// comment chaque route appelle les fonctions de src/blockchain.js.

const express = require('express');
const bc = require('./src/blockchain');
const miner = require('./src/miner');

const app = express();
const PORT = 3000;

// Pour pouvoir lire le JSON envoyé dans le corps des requêtes POST.
app.use(express.json());

// Au démarrage, on recharge la blockchain depuis le fichier si elle existe.
bc.initChain();

// Renvoie le résultat de fn, ou une erreur 501 lisible si la fonction appelée
// n'est pas encore implémentée (elle lève alors une erreur « TODO »).
function handle(res, fn) {
  try {
    return res.json(fn());
  } catch (e) {
    return res.status(501).json({ erreur: e.message });
  }
}

// --- Les routes (voir docs/api.md pour les exemples) ---

// État du serveur. Disponible dès le démarrage, avant toute implémentation.
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Le serveur de la mini-blockchain fonctionne !',
    blocs: bc.getChain().length,
    minageEnCours: miner.isMining(),
  });
});

// Ajoute une transaction dans la mempool.
// Corps attendu (JSON) : { "from": "Alice", "to": "Bob", "amount": 10 }
app.post('/add-transaction', (req, res) => {
  const transaction = req.body;
  if (!transaction || Object.keys(transaction).length === 0) {
    return res.status(400).json({ erreur: 'Transaction JSON attendue dans le corps de la requête.' });
  }
  bc.addTransaction(transaction);
  res.json({ message: 'Transaction ajoutée à la mempool.', transaction });
});

// Les transactions en attente.
app.get('/mempool', (req, res) => {
  res.json(bc.getMempool());
});

// Toute la blockchain.
app.get('/chain', (req, res) => {
  res.json(bc.getChain());
});

// Un bloc par son index, par exemple /blocks/0.
app.get('/blocks/:index', (req, res) => {
  const index = Number(req.params.index);
  const block = bc.getBlock(index);
  if (!block) {
    return res.status(404).json({ erreur: 'Aucun bloc à cet index.' });
  }
  res.json(block);
});

// Le dernier bloc.
app.get('/last-block', (req, res) => {
  res.json(bc.getLastBlock());
});

// Vérifie que la chaîne n'a pas été modifiée (Module J).
app.get('/validate', (req, res) => {
  handle(res, () => ({ valide: bc.isChainValid(bc.getChain()) }));
});

// Démarre le faux mineur.
app.post('/admin/start-miner', (req, res) => {
  const demarre = miner.startMiner();
  res.json({ message: demarre ? 'Mineur démarré.' : 'Le mineur tournait déjà.' });
});

// Arrête le faux mineur.
app.post('/admin/stop-miner', (req, res) => {
  const arrete = miner.stopMiner();
  res.json({ message: arrete ? 'Mineur arrêté.' : 'Le mineur ne tournait pas.' });
});

app.listen(PORT, () => {
  console.log('============================================================');
  console.log('  simple_blockchain -- mini-blockchain');
  console.log('  Serveur démarré sur http://localhost:' + PORT);
  console.log('  Vérification : http://localhost:' + PORT + '/health');
  console.log('============================================================');
});
