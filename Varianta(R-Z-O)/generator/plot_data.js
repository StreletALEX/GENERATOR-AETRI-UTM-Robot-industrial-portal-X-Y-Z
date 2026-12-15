// plot_data.js — generates the plot data JSON for gen_images.py
// usage: node plot_data.js <variant> <output.json>
const c = require('./compute');
const fs = require('fs');
const v = parseInt(process.argv[2] || '0', 10);
const outPath = process.argv[3];
if (!outPath) { console.error('usage: node plot_data.js <variant> <output.json>'); process.exit(1); }
const V = c.compute(c.getInputs(v));
const inp = V.inp;

// chosen motor candidates (for MJ)
const candZ = V.motCandZ.find(x => x.verdict);
const candR = V.motCandR.find(x => x.verdict);
const candO = V.motCandO.find(x => x.verdict);

// per-segment motor moments: M = MF ± MJ (acc: +, unif: 0, frân: -)
const seg3 = (segs, MJ) => segs.map(s => s.MF + s.acc * MJ);
const f3 = a => a.map(x => Number(x.toFixed(3)));

const d = Object.assign({}, inp, {
  tZ: inp.tZ, tO: inp.tO, tR: inp.tR, tp: inp.tp,
  // Z axis: 4 strokes × 3 portions (cob_gol, rid_piesa, cob_piesa, rid_gol)
  Z_cob_gol:   f3(seg3(V.segsZ.slice(0, 3),  candZ.MJ)),
  Z_rid_piesa: f3(seg3(V.segsZ.slice(3, 6),  candZ.MJ)),
  Z_cob_piesa: f3(seg3(V.segsZ.slice(6, 9),  candZ.MJ)),
  Z_rid_gol:   f3(seg3(V.segsZ.slice(9, 12), candZ.MJ)),
  Mho_p: V.Mho_p, Mho_g: V.Mho_g,
  // θ axis: 2 strokes × 3 portions
  TH_cu_piesa: f3(seg3(V.segsO.slice(0, 3), candO.MJ)),
  TH_gol:      f3(seg3(V.segsO.slice(3, 6), candO.MJ)),
  // R axis: 2 strokes × 3 portions
  R_cu_piesa:  f3(seg3(V.segsR.slice(0, 3), candR.MJ)),
  R_gol:       f3(seg3(V.segsR.slice(3, 6), candR.MJ)),
  // motor info
  MN_Z: V.motZ.MN, motZ_tip: V.motZ.tip,
  MN_O: V.motO.MN, motO_tip: V.motO.tip,
  MN_R: V.motR.MN, motR_tip: V.motR.tip,
  // summary (for reference lines / debug)
  MechZ: V.Mech_Z, MechR: V.Mech_R, MechO: V.Mech_O,
  MmaxZ: V.Mmax_Z, MmaxR: V.Mmax_R, MmaxO: V.Mmax_O,
  Tc: V.Tc,
});
fs.writeFileSync(outPath, JSON.stringify(d));
console.log(`plot data written: ${outPath}`);
