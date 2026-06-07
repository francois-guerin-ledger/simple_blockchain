// test/harness.js : un petit outil de test maison, sans aucune dépendance.
// Rien à modifier ici.
//
//   - suite(nom, fn, cas) : teste une fonction sur une liste de cas
//         { args: [...], attendu: ... }, en comparant le résultat à l'attendu.
//   - verifier(description, fn) : un test plus libre ; fn doit renvoyer true
//         si tout va bien (ou lever une erreur sinon).
//   - titre(t) : affiche un titre de section.
//   - bilan() : affiche le total et termine (code 0 si tout passe).
//
// Les compteurs sont partagés, donc plusieurs fichiers de tests peuvent être
// chargés avant un seul bilan() final.

let total = 0;
let reussis = 0;

function suite(nom, fn, cas) {
  console.log('\n# ' + nom);
  for (const c of cas) {
    total++;
    let obtenu;
    let ok;
    try {
      obtenu = fn.apply(null, c.args);
      ok = JSON.stringify(obtenu) === JSON.stringify(c.attendu);
    } catch (e) {
      obtenu = 'erreur (' + e.message + ')';
      ok = false;
    }
    if (ok) reussis++;
    const appel = nom + '(' + c.args.map((a) => JSON.stringify(a)).join(', ') + ')';
    const detail = ok ? '' : '   -> attendu ' + JSON.stringify(c.attendu);
    console.log('  ' + (ok ? '[OK]' : '[KO]') + ' ' + appel + ' = ' + JSON.stringify(obtenu) + detail);
  }
}

function verifier(description, fn) {
  total++;
  let ok;
  let info = '';
  try {
    ok = fn() === true;
    if (!ok) info = '   -> le test a renvoyé faux';
  } catch (e) {
    ok = false;
    info = '   -> erreur (' + e.message + ')';
  }
  if (ok) reussis++;
  console.log('  ' + (ok ? '[OK]' : '[KO]') + ' ' + description + info);
}

function titre(t) {
  console.log('\n# ' + t);
}

function bilan() {
  console.log('\n----------------------------------------');
  console.log(reussis + ' / ' + total + ' tests réussis.');
  console.log('----------------------------------------');
  process.exit(reussis === total ? 0 : 1);
}

module.exports = { suite, verifier, titre, bilan };
