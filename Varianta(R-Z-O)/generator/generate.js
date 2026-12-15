// generate.js — one-command pipeline for the cylindrical robot (R-Z-θ)
// Usage:
//   node generate.js <variant>
//   node generate.js --data <file.json> [--variant N]
//
// Creates Lucrare/Varianta N/ with: varianta.csv, Varianta N.docx, ciclograma.png, diagrame_sarcina.png
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const BASE = process.env.LUCRARE_DIR || path.join(__dirname, '..', 'Lucrare');
const ROOT = __dirname;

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
  const map = { Mp:'mp', Mg:'mg', Sr:'SR', tr:'tR', mr:'mR', Rmax:'Rmax', rr:'rR', F0r:'F0R',
    hz:'hZ', tz:'tZ', Mz:'mZ', a:'alpha', F0z:'F0Z',
    'delta O':'dTheta_deg', to:'tO', j0:'J0', Mf0:'Mf0', u:'mu',
    Tp:'tp', Aadm:'aadm', 'delta S':'ds', Lh:'Lh', Tamb:'Tamb' };
  const norm = {};
  for (const [k, v] of Object.entries(out)) {
    if (k === '_variant') { norm._variant = v; continue; }
    const nk = map[k] || k;
    norm[nk] = v;
  }
  if (norm.mu === undefined) norm.mu = 0.01;
  if (norm.U_retea === undefined) norm.U_retea = 400;
  if (norm.varianta === undefined && norm._variant !== undefined) norm.varianta = Number(norm._variant);
  delete norm._variant;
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
  if (!data.varianta) data.varianta = variant || 0;
  if (variant) data.varianta = variant;
  variant = data.varianta;
  console.log(`Variant ${variant} data loaded.`);
}

if (!variant) { console.error('Usage: node generate.js <variant>'); process.exit(1); }

// ---------- create variant folder ----------
const variantDir = path.join(BASE, `Varianta ${variant}`);
fs.mkdirSync(variantDir, { recursive: true });

// copy CSV if exists
const srcCsv = path.join(BASE, 'varianta.csv');
if (fs.existsSync(srcCsv)) {
  let csvContent = fs.readFileSync(srcCsv, 'utf8');
  csvContent = csvContent.replace(/^varianta,\d+/m, `varianta,${variant}`);
  fs.writeFileSync(path.join(variantDir, 'varianta.csv'), csvContent, 'utf8');
  console.log(`CSV written to ${variantDir}/varianta.csv`);
}

const docxName = `Varianta ${variant}.docx`;
const docxPath = path.join(variantDir, docxName);
const unitsFile = path.join(ROOT, 'data', `units_${variant}.json`);

// ---------- generate images first (apply.js embeds them) ----------
console.log(`\n=== Generating variant ${variant} ===`);
const plotDataPath = path.join(variantDir, '_plot_data.json');
run('node', ['-e',
  `const c=require('./compute');const V=c.compute(c.getInputs(${variant}));` +
  `const d=Object.assign({},V.inp,{` +
  `z_motor:V.motO?V.motO.tip:'',r_motor:V.motR.tip:'',` +
  `i_red:V.red_ales.i,J0:V.inp.J0,Mf0:V.inp.Mf0,` +
  `Tc:V.Tc,tZ:V.inp.tZ,tO:V.inp.tO,tR:V.inp.tR,tp:V.inp.tp,` +
  `vZmax:V.kinZ.vmax,vRmax:V.kinR.vmax,Omega:V.Omega_max,` +
  `aZ:V.kinZ.a,aR:V.kinR.a,eps:V.eps,` +
  `FZmax:Math.abs(V.fz.rid_piesa[0]),FRmax:V.fr.dus[0],` +
  `Mout_piesa:V.Mout_piesa,Mout_gol:V.Mout_gol,` +
  `MechZ:V.Mech_Z,MechR:V.Mech_R,MechO:V.Mech_O,` +
  `MmaxZ:V.Mmax_Z,MmaxR:V.Mmax_R,MmaxO:V.Mmax_O` +
  `});require('fs').writeFileSync(${JSON.stringify(plotDataPath)}, JSON.stringify(d));`
]);
run('python', [path.join(ROOT, 'images', 'gen_images.py'), plotDataPath, variantDir]);
fs.unlinkSync(plotDataPath);

// ---------- build + verify docx ----------
run('node', ['apply.js', String(variant), docxPath]);
run('node', ['extract.js', docxPath, unitsFile]);
run('node', ['verify_final.js', String(variant), docxPath]);

console.log(`\nDONE. Output folder: ${variantDir}`);
console.log(`  - varianta.csv`);
console.log(`  - ${docxName}`);
console.log(`  - ciclograma.png`);
console.log(`  - diagrame_sarcina.png`);
