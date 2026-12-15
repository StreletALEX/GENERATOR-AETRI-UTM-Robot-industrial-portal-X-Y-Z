// test_tbl.js — canon parity of generated table cells vs the exemplu baseline
// usage: node test_tbl.js
const fs = require('fs');
const { canonMath } = require('./omml');
const c = require('./compute');
const tables = require('./tables');

const U = JSON.parse(fs.readFileSync('./data/units.json', 'utf8')).units;
const V = c.compute(c.getInputs(0));
const TB = tables.buildTables(V);
let ok = 0, bad = 0, missing = 0;
U.forEach((u) => {
  if (u.type !== 'table') return;
  const gen = TB[u.id];
  if (!gen) { missing++; console.log(`MISSING table id ${u.id}`); return; }
  if (gen.length !== u.rows.length) { bad++; console.log(`DIFF table ${u.id}: rows ${gen.length} != ${u.rows.length}`); return; }
  gen.forEach((row, ri) => {
    if (row.length !== u.rows[ri].length) { bad++; console.log(`DIFF table ${u.id} R${ri}: cols ${row.length} != ${u.rows[ri].length}`); return; }
    row.forEach((cell, ci) => {
      const want = canonMath(String(u.rows[ri][ci]));
      const got = canonMath(String(cell));
      if (want !== got) { bad++; console.log(`DIFF table ${u.id} R${ri}C${ci}: want "${want.slice(0,80)}" got "${got.slice(0,80)}"`); }
      else ok++;
    });
  });
});
console.log(`\ntables: OK ${ok} cells | DIFF ${bad} | MISSING ${missing}`);
