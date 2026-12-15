// dbg_para.js - first-difference locator for paragraph generators (helper for para_partA)
// usage: node dbg_para.js <fromUnitIndex> <toUnitIndex>
const fs = require('fs');
const { canonMath } = require('./omml');
const c = require('./compute');
const paraT = require('./para_templates');

const U = JSON.parse(fs.readFileSync('./data/units.json', 'utf8')).units;
const lo = parseInt(process.argv[2] || '0', 10);
const hi = parseInt(process.argv[3] || String(U.length), 10);
const V = c.compute(c.getInputs(0));
const P = paraT.build(V);
let bad = 0;
U.slice(lo, hi).forEach((u) => {
  if (u.type !== 'para' || u.text.startsWith('\u27E6')) return;
  const gen = P[u.id];
  if (!gen) return;
  const want = canonMath(u.text), got = canonMath(gen());
  if (want === got) return;
  bad++;
  let i = 0;
  while (i < want.length && i < got.length && want[i] === got[i]) i++;
  console.log(`DIFF id ${u.id} at char ${i} (len base ${want.length}, gen ${got.length})`);
  console.log('  base: ...' + want.slice(Math.max(0, i - 50), i + 70));
  console.log('  gen : ...' + got.slice(Math.max(0, i - 50), i + 70));
});
console.log(`\ndbg: ${bad} diff(s) in #${lo}..#${hi}`);
