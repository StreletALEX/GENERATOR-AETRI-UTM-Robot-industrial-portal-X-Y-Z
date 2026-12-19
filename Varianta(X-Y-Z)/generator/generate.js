// generate.js — one-command pipeline: data -> docx -> verify -> images
// Usage:
//   node generate.js <variant>                       # existing variant (12/13/20)
//   node generate.js --data <file.json> [--variant N] # new variant from a JSON data file
//   node generate.js --data <file.csv>  [--variant N] # new variant from a CSV (key,value)
//
// Creates a separate folder per variant: <BASE>/Varianta N/
// Contents: varianta.csv, Varianta N.docx, ciclograma.png, diagrame_sarcina.png
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

// working folder: the repo's Lucrare/ by default; override with the LUCRARE_DIR env var
const BASE = process.env.LUCRARE_DIR || path.join(__dirname, '..', 'Lucrare');
const ROOT = __dirname;   // generator/ folder — scripts and data live here

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { cwd: ROOT, stdio: 'inherit', ...opts });
  if (r.status !== 0) { console.error(`FAILED: ${cmd} ${args.join(' ')}`); process.exit(r.status || 1); }
}

function parseCSV(text) {
  const out = {};
  for (const line of text.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const idx = t.indexOf(',');
    if (idx < 0) continue;
    const k = t.slice(0, idx).trim();
    const v = t.slice(idx + 1).trim();
    if (!k) continue;
    if (k.toLowerCase() === 'varianta') { out._variant = v; continue; }
    const num = Number(v);
    out[k] = isNaN(num) ? v : num;
  }
  const map = { Mp:'mp', Mg:'mg', sx:'SX', tx:'tX', Mx:'mX', F0x:'F0X', sy:'SY', ty:'tY', My:'mY', F0y:'F0Y', sz:'hZ', tz:'tZ', Mz:'mZ', a:'alpha', F0z:'F0Z', Tp:'tp', Aadm:'aadm', '????':'ds', '?':'mu', S:'ds', Lh:'Lh', Tamb:'Tamb' };
  const norm = {};
  for (const [k, v] of Object.entries(out)) {
    if (k === '_variant') { norm._variant = v; continue; }
    const nk = map[k] || k;
    norm[nk] = v;
  }
  if (norm.mu === undefined) norm.mu = 0.01;
  // alimentare row (e.g. "alimintarea,230" / "alimentare,1x230"); default 3×400 V
  const alimRaw = norm.alimintarea !== undefined ? norm.alimintarea : norm.alimentare;
  if (alimRaw !== undefined) {
    const s = String(alimRaw);
    norm.U_retea = s.includes('230') ? 230 : s.includes('400') ? 400 : Number(s.replace(/[^\d.]/g, ''));
    if (!norm.U_retea) norm.U_retea = 400;
  }
  delete norm.alimintarea; delete norm.alimentare;
  if (norm.U_retea === undefined) norm.U_retea = 400;
  norm.faze = norm.U_retea === 230 ? 1 : 3;
  norm.alim = norm.faze === 3 ? '3×400 V' : '1×230 V';
  if (norm.ds === undefined && norm['????'] !== undefined) norm.ds = norm['????'];
  if (norm.U_retea === undefined) norm.U_retea = 400;
  if (norm.trans_X === undefined) norm.trans_X = 'CD';
  if (norm.trans_Y === undefined) norm.trans_Y = 'CD';
  if (norm.trans_Z === undefined) norm.trans_Z = 'SB';
  if (norm.varianta === undefined && norm._variant !== undefined) norm.varianta = Number(norm._variant);
  delete norm._variant;
  delete norm['????'];
  return norm;
}

const args = process.argv.slice(2);
let variant = null;
let dataFile = null;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--data') { dataFile = args[++i]; }
  else if (args[i] === '--variant') { variant = parseInt(args[++i], 10); }
  else if (!variant && !dataFile) { variant = parseInt(args[i], 10); }
}

// ---------- new variant from data file ----------
if (dataFile) {
  const raw = fs.readFileSync(dataFile, 'utf8');
  const data = dataFile.toLowerCase().endsWith('.csv') ? parseCSV(raw) : JSON.parse(raw);
  if (!data.varianta) {
    const existing = Object.keys(JSON.parse(fs.readFileSync(ROOT + '/data/variants.json', 'utf8') || '{}'));
    const nums = existing.map(Number).filter(n => !isNaN(n));
    data.varianta = variant || (Math.max(12, 13, 20, ...nums) + 1);
  }
  if (variant) data.varianta = variant;
  let store = {};
  try { store = JSON.parse(fs.readFileSync(ROOT + '/data/variants.json', 'utf8')); } catch (e) {}
  store[data.varianta] = data;
  fs.writeFileSync(ROOT + '/data/variants.json', JSON.stringify(store, null, 2), 'utf8');
  const computeSrc = fs.readFileSync(ROOT + '/compute.js', 'utf8');
  if (!computeSrc.includes(`if (v == ${data.varianta})`)) {
    const branch = `  if (v == ${data.varianta}) return ${JSON.stringify(data)};\n`;
    const patched = computeSrc.replace("  throw new Error('unknown variant');", branch + "  throw new Error('unknown variant');");
    fs.writeFileSync(ROOT + '/compute.js', patched, 'utf8');
    console.log(`Registered variant ${data.varianta} in compute.js`);
  }
  variant = data.varianta;
  console.log(`Variant ${variant} data saved.`);
}

if (!variant) { console.error('Usage: node generate.js <variant>  OR  node generate.js --data <file> [--variant N]'); process.exit(1); }

// ---------- create variant folder ----------
const variantDir = path.join(BASE, `Varianta ${variant}`);
fs.mkdirSync(variantDir, { recursive: true });

// copy CSV if exists
const csvCandidates = [
  path.join(BASE, 'varianta.csv'),
];
let srcCsv = csvCandidates.find(p => fs.existsSync(p));
let csvContent = null;
if (dataFile && dataFile.toLowerCase().endsWith('.csv')) {
  csvContent = fs.readFileSync(dataFile, 'utf8');
} else if (srcCsv) {
  csvContent = fs.readFileSync(srcCsv, 'utf8');
  // update varianta number in CSV
  csvContent = csvContent.replace(/^varianta,\d+/m, `varianta,${variant}`);
}
if (csvContent) {
  fs.writeFileSync(path.join(variantDir, 'varianta.csv'), csvContent, 'utf8');
  console.log(`CSV written to ${variantDir}/varianta.csv`);
}

const docxName = (variant === 13) ? 'Varianta mea.docx' : `Varianta ${variant}.docx`;
const docxPath = path.join(variantDir, docxName);
const unitsFile = (variant === 13) ? path.join(ROOT, 'data', 'units_out.json') : path.join(ROOT, 'data', `units_${variant}.json`);

// ---------- generate images first (apply.js embeds them into the docx) ----------
console.log(`\n=== Generating variant ${variant} ===`);

// ---------- generate images ----------
// Write plot data JSON for Python (input data + transmission selection from compute;
// belt variants keep the historical fields, SB/CR variants pass screw/rack data)
const plotDataPath = path.join(variantDir, '_plot_data.json');
run('node', ['-e', `const c=require('./compute');const V=c.compute(c.getInputs(${variant}));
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
require('fs').writeFileSync(${JSON.stringify(plotDataPath)}, JSON.stringify(d));`]);
// Generate images
run('python', [path.join(ROOT, 'images', 'gen_images.py'), plotDataPath, variantDir]);
// Clean up plot data
fs.unlinkSync(plotDataPath);

// ---------- build + verify docx (embeds the freshly generated PNGs) ----------
run('node', ['apply.js', String(variant), docxPath]);
run('node', ['extract.js', docxPath, unitsFile]);
run('node', ['verify_final.js', String(variant), docxPath]);

console.log(`\nDONE. Output folder: ${variantDir}`);
console.log(`  - varianta.csv`);
console.log(`  - ${docxName}`);
console.log(`  - ciclograma.png`);
console.log(`  - diagrame_sarcina.png`);
