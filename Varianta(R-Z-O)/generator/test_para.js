// test_para.js — canon parity of generated paragraphs vs the exemplu baseline
// usage: node test_para.js <fromUnitIndex> <toUnitIndex>
// Only checks units that have a registered generator (t[id]); skips ⟦-wrapped and static.
const fs = require('fs');
const { canonMath } = require('./omml');  // reuse the whitespace/markup stripper
const c = require('./compute');
const paraT = require('./para_templates');

const U = JSON.parse(fs.readFileSync('./data/units.json', 'utf8')).units;
const lo = parseInt(process.argv[2] || '0', 10);
const hi = parseInt(process.argv[3] || String(U.length), 10);
const V = c.compute(c.getInputs(0));
const P = paraT.build(V);
let ok = 0, bad = 0, missing = 0, skipped = 0;
U.slice(lo, hi).forEach((u) => {
  if (u.type !== 'para') return;
  const text = u.text;
  if (text.startsWith('⟦')) { skipped++; return; }   // ⟦-wrapped: paired with math
  const gen = P[u.id];
  if (!gen) { skipped++; return; }                    // static paragraph: no generator
  const want = canonMath(text);
  const got = canonMath(gen());
  if (want === got) ok++;
  else { bad++; console.log(`DIFF id ${u.id}\n  base: ${want.slice(0,120)}\n  gen : ${got.slice(0,120)}`); }
});
console.log(`\npara: OK ${ok} | DIFF ${bad} | skipped (⟦/static) ${skipped}  (units #${lo}..#${hi})`);
