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
  const expr = `const c=require('./compute');const V=c.compute(c.getInputs(${v}));const d=Object.assign({},V.inp,{z:V.axX.z_ales,i_red:V.axX.i,b_belt:V.axX.bw,m_belt_pm:V.axX.mp_belt,p_belt:V.axX.dp_m,eta_c:0.96,eta_red:0.94,Jred:0.08e-4,Jc_X:0.2e-4,Jr_X:V.motX['Jr_1e-4']*1e-4,MN_X:V.motX.MN,Jp_Y:V.axY.Jp||3.0e-4,Jc_Y:0.6e-4,Jr_Y:V.motY['Jr_1e-4']*1e-4,MN_Y:V.motY.MN,Jp_Z:0.5e-4,Jc_Z:0.2e-4,Jr_Z:V.motZ['Jr_1e-4']*1e-4,Jfr_Z:V.motZ['Jfr_1e-4']*1e-4,MN_Z:V.motZ.MN,P_Z:0.016,eta_Z:0.93,P_Y:0.025,eta_Y:0.93});require('fs').writeFileSync(${JSON.stringify(plotDataPath)}, JSON.stringify(d));`;
  const r1 = spawnSync('node', ['-e', expr], { cwd: ROOT, stdio: 'inherit' });
  if (r1.status !== 0) { console.error(`FAILED: plot data v${v}`); process.exit(r1.status || 1); }
  const r2 = spawnSync('python', [path.join(ROOT, 'images', 'gen_images.py'), plotDataPath, variantDir], { cwd: ROOT, stdio: 'inherit' });
  if (r2.status !== 0) { console.error(`FAILED: gen_images v${v}`); process.exit(r2.status || 1); }
  fs.unlinkSync(plotDataPath);
  console.log(`v${v}: images regenerated -> ${variantDir}`);
}
