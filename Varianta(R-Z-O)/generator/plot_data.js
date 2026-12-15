// plot_data.js — generates the plot data JSON for gen_images.py
// usage: node plot_data.js <variant> <output.json>
const c = require('./compute');
const fs = require('fs');
const v = parseInt(process.argv[2] || '0', 10);
const outPath = process.argv[3];
if (!outPath) { console.error('usage: node plot_data.js <variant> <output.json>'); process.exit(1); }
const V = c.compute(c.getInputs(v));
const inp = V.inp;
const d = Object.assign({}, inp, {
  z_motor: V.motO ? V.motO.tip : '',
  r_motor: V.motR ? V.motR.tip : '',
  i_red: V.red_ales ? V.red_ales.i : 0,
  Tc: V.Tc,
  vZmax: V.kinZ.vmax, vRmax: V.kinR.vmax, Omega: V.Omega_max,
  aZ: V.kinZ.a, aR: V.kinR.a, eps: V.eps,
  FZmax: Math.abs(V.fz.rid_piesa[0]),
  FRmax: V.fr.dus[0],
  Mout_piesa: V.Mout_piesa, Mout_gol: V.Mout_gol,
  MechZ: V.Mech_Z, MechR: V.Mech_R, MechO: V.Mech_O,
  MmaxZ: V.Mmax_Z, MmaxR: V.Mmax_R, MmaxO: V.Mmax_O,
  Jout_piesa: V.Jout_piesa, Jout_gol: V.Jout_gol,
  mSZ_piesa: V.mSZ_piesa, mSZ_gol: V.mSZ_gol,
  mSR_piesa: V.mSR_piesa, mSR_gol: V.mSR_gol,
  FfZ: V.FfZ, FfR_piesa: V.FfR_piesa, FfR_gol: V.FfR_gol,
  FG_piesa: V.FG_piesa, FG_gol: V.FG_gol,
  FdinZ_piesa: V.FdinZ_piesa, FdinZ_gol: V.FdinZ_gol,
  FdinR_piesa: V.FdinR_piesa, FdinR_gol: V.FdinR_gol,
  rred: V.surubZ ? V.surubZ.rred : 0.002546,
});
fs.writeFileSync(outPath, JSON.stringify(d));
console.log(`plot data written: ${outPath}`);
