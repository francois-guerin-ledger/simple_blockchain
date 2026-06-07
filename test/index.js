// test/index.js : lance tous les tests. C'est ce que fait « npm test ».
// Rien à modifier ici.
//
// On charge les deux fichiers de tests (exercices puis blockchain), puis on
// affiche le bilan. Au départ presque tout est en [KO], c'est normal : les
// fonctions ne sont pas encore écrites. Le but est de tout passer au [OK].

require('./exercices.test');
require('./blockchain.test');
require('./harness').bilan();
