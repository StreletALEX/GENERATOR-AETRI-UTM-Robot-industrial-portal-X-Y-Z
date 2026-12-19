// regen_images.js — regenerate ciclograma.png + diagrame_sarcina.png for delivered variants
// (same plot-data + gen_images.py step as generate.js, without touching the docx)
// usage: node regen_images.js 12 13 16 18
const path = require('path');
const fs = require('fs');
const { spawnSync } = require('child_process');

// working folder: the repo's Lucrare/ by default; override with the LUCRARE_DIR env var
const BASE = process.env.LUCRARE_DIR || path.join(__dirname, '..', 'Lucrare');
const ROOT = __dirname;   // generator/ folder — scripts and data live here
const variants = process.argv.slice(2).map(Number);
if (!variants.length) { console.error('usage: node regen_images.js <v> [<v> ...]'); process.exit(1); }

for (const v of variants) {
  const variantDir = path.join(BASE, `Varianta ${v}`);
  const plotDataPath = path.join(variantDir, '_plot_data.json');
  const expr = `const c=require('./compute');const V=c.compute(c.getInputs(${v}));
const d=Object.assign({},V.inp);
d.P_Z=V.surub.P/1000; d.eta_Z=V.surub.eta; d.Jp_Z=V.surub['Jp_1e-4']*1e-4; d.Jc_Z=0.2e-4;
d.Jr_Z=V.motZ['Jr_1e-4']*1e-4; d.Jfr_Z=V.motZ['Jfr_1e-4']*1e-4; d.MN_Z=V.motZ.MN;
d.Jr_Y=V.motY['Jr_1e-4']*1e-4; d.MN_Y=V.motY.MN;
d.Jc_X=0.2e-4; d.Jr_X=V.motX['Jr_1e-4']*1e-4; d.MN_X=V.motX.MN;
if (V.axY.tip==='SB') {
  d.trans_Y='SB'; d.P_Y=V.axY.P/1000; d.eta_Y=V.axY.eta; d.Jp_Y=V.axY.surub['Jp_1e-4']*1e-4; d.Jc_Y=0.2e-4;
} else {
  d.trans_Y='CD'; d.z_Y=V.axY.z_ales; d.p_belt_Y=V.axY.dp_m; d.i_red_Y=V.axY.i;
  d.eta_c_Y=0.96; d.eta_red_Y=0.94; d.P_Y=V.axY.i>0?(Math.PI*V.axY.dp_m/V.axY.i):0.025; d.eta_Y=0.96*0.94;
  d.Jp_Y=0; d.Jc_Y=0.6e-4; d.b_belt_Y=V.axY.bw; d.m_belt_pm_Y=V.axY.mp_belt;
}
if (V.axX.tip==='CR') {
  d.trans_X='CR'; d.m_mod=V.axX.m_num; d.z_pin=V.axX.z_ales; d.i_red=V.axX.i;
  d.eta_c=0.95; d.eta_red=V.axX.eta_red; d.Jtr_X=V.axX.Jpinion; d.Jred=V.axX.Jred_input;
} else {
  d.trans_X='CD'; d.z=V.axX.z_ales; d.i_red=V.axX.i; d.eta_c=0.96; d.eta_red=0.94;
  d.p_belt=V.axX.dp_m; d.b_belt=V.axX.bw; d.m_belt_pm=V.axX.mp_belt; d.Jred=V.axX.Jred_input;
}
require('fs').writeFileSync(${JSON.stringify(plotDataPath)}, JSON.stringify(d));`;
  const r1 = spawnSync('node', ['-e', expr], { cwd: ROOT, stdio: 'inherit' });
  if (r1.status !== 0) { console.error(`FAILED: plot data v${v}`); process.exit(r1.status || 1); }
  const r2 = spawnSync('python', [path.join(ROOT, 'images', 'gen_images.py'), plotDataPath, variantDir], { cwd: ROOT, stdio: 'inherit' });
  if (r2.status !== 0) { console.error(`FAILED: gen_images v${v}`); process.exit(r2.status || 1); }
  fs.unlinkSync(plotDataPath);
  console.log(`v${v}: images regenerated -> ${variantDir}`);
}
