// test_ch.js — canon parity of generated templates vs the exemplu baseline, per unit range
// usage: node test_ch.js <fromUnitIndex> <toUnitIndex>
const fs = require('fs');
const { canonMath } = require('./omml');
const c = require('./compute');
const templates = require('./templates');

const U = JSON.parse(fs.readFileSync('./data/units.json', 'utf8')).units;
const lo = parseInt(process.argv[2] || '0', 10);
const hi = parseInt(process.argv[3] || String(U.length), 10);
const V = c.compute(c.getInputs(0));
const M = templates.build(V);
let ok = 0, bad = 0, missing = 0;
U.slice(lo, hi).forEach((u) => {
  if (u.type !== 'math') return;
  const gen = M[u.id];
  if (!gen) { missing++; console.log(`MISSING id ${u.id}`); return; }
  const want = canonMath(u.text), got = canonMath(gen());
  if (want === got) ok++;
  else { bad++; console.log(`DIFF id ${u.id}\n  base: ${want}\n  gen : ${got}`); }
});
console.log(`\nOK ${ok} | DIFF ${bad} | MISSING ${missing}  (units #${lo}..#${hi})`);
