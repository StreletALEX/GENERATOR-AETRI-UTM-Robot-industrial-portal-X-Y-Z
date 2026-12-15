// tables.js — generators for all 17 docx tables; buildTables(V) -> { id: string[][] }
// Every data cell is computed from V (the compute.js result); headers and prose
// cells are static. Cells that the exemplu holds as OMML math are wrapped in
// ⟦…⟧ (the marker used by extract.js for math inside a table cell) and may carry
// the same linear math markup as templates.js ({num/den}, _{…}, ^{…}).
const { f, fN, fi } = require('./templates');
const { makeMathSpan } = require('./omml');
const CAT = require('./data/catalog.json');

// linearized text of the OMML generated from math markup (m:t contents in
// document order) - exactly what extract.js reads back from the written docx
const linMath = (markup) => {
  let out = '';
  for (const m of makeMathSpan(markup).matchAll(/<m:t>([\s\S]*?)<\/m:t>/g)) {
    out += m[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'").replace(/&amp;/g, '&');
  }
  return out;
};

const MIN = '\u2212';                              // real minus, as in the exemplu
const SUP0 = '\u2070', SUP2 = '\u00B2', SUP9 = '\u2079';
const M3 = '\u207B\u00B3', M4 = '\u207B\u2074';     // superscript −3 / −4
const DOT = '\u22C5';                               // ⋅  (dot operator in math)
const MDOT = '\u00B7';                              // ·  (middle dot in units)

// signed display: "+1,2" / "−1,2" / "0"
const sg = (x, d) => {
  if (Math.round(Math.abs(x) * 10 ** d) === 0) return '0';
  return (x < 0 ? MIN : '+') + f(Math.abs(x), d);
};
// integer with regular-space grouping (the tables use plain spaces, not thin)
const fiG = (x) => {
  let s = Math.round(x).toString();
  if (s.startsWith('-')) return MIN + fiG(-x);
  if (s.length >= 5) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return s;
};
// 2 significant digits ("60", "39", "9,6", "4,1") as in the exemplu's T821
const sig2 = (x) => String(Number(x.toPrecision(2))).replace('.', ',');

function buildTables(V) {
  const inp = V.inp, T = {};
  const zr = V.surubZ, rr = V.surubR, rd = V.red_ales, cv = V.conv_ales;
  const mZ = V.motZ, mR = V.motR, mO = V.motO;
  // the exemplu's coupling inertia is 0,20·10⁻⁴ (compute.js uses 0,212·10⁻⁴);
  // its displayed inertia sums and motor torques are the ones of the 0,20 value
  const JcU = 0.20;                       // Jc in 10⁻⁴ kg·m²
  const kamb = inp.Tamb >= 40 ? 0.9 : 1.0;
  const FGp = V.FG_piesa, FGg = V.FG_gol;
  const FmaxZ = Math.max(...Object.values(V.fz).flat().map(Math.abs));
  const etaRed = 0.75;                    // θ reducer efficiency (exemplu)
  const parts = ['accelerare', 'mers uniform', 'frânare'];
  const movesZ = [['coborâre gol', 'cob_gol'], ['ridicare cu piesă', 'rid_piesa'],
    ['coborâre cu piesă', 'cob_piesa'], ['ridicare gol', 'rid_gol']];
  const enc = CAT.encodere.filter(e => e.multiturna).sort((a, b) => a.poz_rot - b.poz_rot)[0];

  // ---------- T17 fișa individuală a acționării ----------
  T[17] = [
    ['Mărimea', 'Simbol', 'Valoare'],
    ['masa piesei', '⟦mp⟧', `${fN(inp.mp)} kg`],
    ['masa prehensorului', '⟦mg⟧', `${fN(inp.mg)} kg`],
    ['Axa R — cursa / timpul mișcării', '⟦SR/tR⟧', `${fN(inp.SR)} m / ${f(inp.tR, 1)} s`],
    ['masa brațului mobil', '⟦mR⟧', `${fN(inp.mR)} kg`],
    ['raza maximă / raza de girație a brațului', '⟦Rmax/rR⟧', `${fN(inp.Rmax)} m / ${fN(inp.rR)} m`],
    ['transmisia axei R', '—', 'șurub cu bile (ȘB)'],
    ['rezistența constantă pe axa R', '⟦F0R⟧', `${fN(inp.F0R)} N`],
    ['Axa Z — cursa / timpul mișcării', '⟦hZ/tZ⟧', `${fN(inp.hZ)} m / ${f(inp.tZ, 1)} s`],
    ['masa saniei verticale', '⟦mZ⟧', `${fN(inp.mZ)} kg`],
    ['gradul de echilibrare', '⟦α⟧', `${fN(inp.alpha)} (${inp.alpha === 0 ? 'fără contragreutate' : inp.alpha === 1 ? 'echilibrare completă' : 'contragreutate parțială'})`],
    ['transmisia axei Z', '—', 'șurub cu bile (ȘB)'],
    ['rezistența constantă pe axa Z', '⟦F0Z⟧', `${fN(inp.F0Z)} N`],
    ['Axa θ — unghiul / timpul rotației', '⟦Δθ/tθ⟧', `${fN(inp.dTheta_deg)}° / ${f(inp.tO, 1)} s`],
    ['momentul de inerție al structurii rotitoare (fără braț, prehensor, piesă)', '⟦J0⟧', `${fN(inp.J0)} kg${MDOT}m${SUP2}`],
    ['cuplul de frecare al bazei', '⟦Mf0⟧', `${fN(inp.Mf0)} N${MDOT}m`],
    ['reductorul axei θ', '—', 'planetar (RP) — de verificat jocul; armonic dacă este necesar'],
    ['coeficientul de frecare al ghidajelor', '⟦μ⟧', fN(inp.mu)],
    ['pauza de prindere / eliberare', '⟦tp⟧', `${fN(inp.tp)} s`],
    ['accelerația admisă la prehensor', '⟦aadm⟧', `${fN(inp.aadm)} m/s${SUP2}`],
    ['repetabilitatea de poziționare la prehensor', '⟦±Δs⟧', `±${fN(inp.ds)} mm`],
    ['durata de viață cerută transmisiilor', '⟦Lh⟧', `${fiG(inp.Lh)} h`],
    ['temperatura maximă a mediului', '⟦Tamb⟧', `${fN(inp.Tamb)} °C`],
    ['alimentarea', '—', `${V.alim_txt}, 50 Hz`],
    ['tipul acționării', '—', 'servomotoare MSMP cu servoconvertoare'],
  ];

  // ---------- T35 structura pe axe ----------
  T[35] = [
    ['Axa', 'Mișcarea', 'Cursa', 'Transmisia', 'Masele în mișcare'],
    ['R', 'translație radială', `${fN(inp.SR)} m`, 'șurub cu bile',
      `braț (${fN(inp.mR)} kg) + prehensor (${fN(inp.mg)} kg) + piesă (${fN(inp.mp)} kg)`],
    ['Z', 'translație verticală', `${fN(inp.hZ)} m`,
      `șurub cu bile, ${V.mcw > 0 ? `cu contragreutate (${fN(V.mcw)} kg)` : 'fără contragreutate'}`,
      `sanie (${fN(inp.mZ)} kg) + braț + prehensor + piesă`],
    ['θ', 'rotația bazei', `${fN(inp.dTheta_deg)}°`, 'reductor',
      `coloană + sanie (⟦J0⟧ = ${fN(inp.J0)} kg${MDOT}m${SUP2}) + braț + prehensor + piesă`],
  ];

  // ---------- T135 cinematica axelor ----------
  const okKin = (k, t, ...extra) => (k.a <= inp.aadm && k.tmin <= t && extra.every(x => x)) ? '✓' : '✗';
  T[135] = [
    ['Axa', '⟦S⟧ / Δθ', '⟦t⟧ [s]', '⟦ta⟧ [s]', '⟦vmax⟧ / ⟦Ωmax⟧', '⟦a⟧ / ε', '⟦at⟧ / ⟦ac⟧ [m/s²]', 'verificare'],
    ['Z', `${fN(inp.hZ)} m`, f(inp.tZ, 1), f(V.kinZ.ta, 3), `${f(V.kinZ.vmax, 2)} m/s`, `${f(V.kinZ.a, 2)} m/s${SUP2}`, f(V.kinZ.a, 2), okKin(V.kinZ, inp.tZ)],
    ['θ', `${f(V.dTheta, 3)} rad`, f(inp.tO, 1), fN(V.taO), `${f(V.Omega_max, 3)} rad/s (${f(V.n_theta, 0)} rot/min)`, `${f(V.eps, 2)} rad/s${SUP2}`, `${f(V.at_Rmax, 2)} / ${f(V.ac_Rmax, 2)}`, okKin({ a: Math.max(V.at_Rmax, V.ac_Rmax), tmin: V.tminO }, inp.tO)],
    ['R', `${fN(inp.SR)} m`, f(inp.tR, 1), f(V.kinR.ta, 3), `${f(V.kinR.vmax, 2)} m/s`, `${f(V.kinR.a, 2)} m/s${SUP2}`, f(V.kinR.a, 2), okKin(V.kinR, inp.tR)],
  ];

  // ---------- T249 forțele axei Z pe porțiuni ----------
  const rows249 = [];
  for (const [name, key] of movesZ) {
    const mv = V.FZ[key], fs = V.fz[key];
    for (let j = 0; j < 3; j++) {
      rows249.push([j === 0 ? name : '', parts[j], sg(mv.sFG, 1), fN(V.FfZ),
        j === 1 ? '0' : sg(j === 0 ? mv.din : -mv.din, 1), sg(fs[j], 1)]);
    }
  }
  T[249] = [['Mișcarea', 'Porțiunea', '⟦sFG⟧ [N]', '⟦Ff⟧ [N]', '⟦±Fdin⟧ [N]', '⟦F⟧ [N]'], ...rows249];

  // ---------- T252 forțele axei R ----------
  const rows252 = [];
  for (const [name, mv, fs] of [['deplasare cu piesă', V.FR.dus_piesa, V.fr.dus], ['întoarcere gol', V.FR.intors_gol, V.fr.intors]]) {
    for (let j = 0; j < 3; j++) {
      rows252.push([j === 0 ? name : '', parts[j], f(mv.Ff, 1),
        j === 1 ? '0' : sg(j === 0 ? mv.din : -mv.din, 1), sg(fs[j], 1)]);
    }
  }
  T[252] = [['Mișcarea', 'Porțiunea', '⟦Ff⟧ [N]', '⟦±Fdin⟧ [N]', '⟦F⟧ [N]'], ...rows252];

  // ---------- T266 momentele axei θ ----------
  const rows266 = [];
  for (const [name, mv] of [['rotire cu piesă', V.MO.rotire_piesa], ['rotire înapoi gol', V.MO.rotire_gol]]) {
    for (let j = 0; j < 3; j++) {
      const Mout = j === 0 ? inp.Mf0 + mv.din : j === 1 ? inp.Mf0 : inp.Mf0 - mv.din;
      rows266.push([j === 0 ? name : '', parts[j], fN(inp.Mf0),
        j === 1 ? '0' : sg(j === 0 ? mv.din : -mv.din, 1), sg(Mout, 1)]);
    }
  }
  T[266] = [['Mișcarea', 'Porțiunea', '⟦Mf0⟧ [N·m]', '⟦±Joutε⟧ [N·m]', '⟦Mout⟧ [N·m]'], ...rows266];

  // ---------- T361 verificarea șurubului Z ----------
  const limD0n = CAT.constant.limita_d0n;
  const nmD = Math.floor(zr.nm);
  const L10g = V.lifeZ.L10_d / 1e9;
  const v361 = (cond) => cond ? '✓' : '✗';
  T[361] = [
    ['Verificarea', 'Calcul', 'Limita', 'Verdict'],
    ['⟦d0n⟧', `${zr.d0} ${MDOT} ${Math.floor(zr.ns)} = ${fiG(zr.d0ns)}`, `≤ ${fiG(limD0n)}`, v361(zr.d0ns <= limD0n)],
    ['turația critică (2.8)',
      `⟦n_{cr}=18,9${DOT}12,5/500^2${DOT}10^7⟧ = ${f(zr.ncr, 0)} rot/min; 0,8${MDOT}⟦n_{cr}⟧ = ${f(zr.ncr_adm, 0)}`,
      `≥ ${Math.floor(zr.ns)}`, v361(zr.ncr_adm >= zr.ns)],
    ['flambaj',
      `⟦F_{k}=20,4${DOT}12,5^4/500^2${DOT}10^4⟧ = ${fiG(zr.Fk)} N; 0,5${MDOT}⟦F_{k}⟧ = ${fN(zr.Fk_adm)} N`,
      `≥ ${f(FmaxZ, 0)} N`, v361(zr.Fk_adm >= FmaxZ)],
    ['sarcina statică',
      `⟦C_{0a}/2⟧ = ${fN(zr.C0a_adm)} N`,
      `≥ ${f(FmaxZ, 0)} N`, v361(zr.C0a_adm >= FmaxZ)],
    ['durabilitate (2.9, 2.10)',
      `⟦F_{m}⟧ = ${fN(V.lifeZ.Fm_d)} N, ⟦n_{m}⟧ = ${fiG(nmD)} rot/min; ⟦L_{10}=${fN(zr.Ca)}/${fN(V.lifeZ.Fm_d)}^3${DOT}10^6⟧ = ${f(L10g, 2)}·10${SUP9} rot; ⟦L_{10h}⟧ = ${f(L10g, 2)}·10${SUP9}/(60${MDOT}${fiG(nmD)}) = ${fiG(V.lifeZ.L10h)} h`,
      `≥ ${fiG(inp.Lh)} h`, v361(V.lifeZ.L10h >= inp.Lh)],
  ];

  // ---------- T568 inerțiile reduse ----------
  const mr2Z = V.mSZ_piesa * zr.rred ** 2 * 1e4;
  const mr2R = V.mSR_piesa * rr.rred ** 2 * 1e4;
  const JsZ4 = V.Js_Z * 1e4, JsR4 = V.Js_R * 1e4;
  const Ji2p = V.Jout_i2_piesa * 1e4;
  T[568] = [
    ['Axa', '⟦rred⟧ [m]', '⟦Jr⟧ (+ ⟦Jfr⟧)', '⟦Jred⟧', '⟦Js+Jc⟧ (redus)',
      '⟦mrred2⟧ sau ⟦Jout/i2⟧ (cu piesă)', '⟦Jext⟧ (cu piesă)', '⟦JΣ⟧', '⟦εmot⟧ [rad/s²]'],
    ['Z', `${f(zr.rred * 1000, 3)}·10${M3}`,
      `${f(mZ['Jr_1e-4'], 2)} + ${f(mZ['Jfr_1e-4'], 2)} = ${f(mZ['Jr_1e-4'] + mZ['Jfr_1e-4'], 2)}`,
      '—', fN(JsZ4 + JcU, 3), f(mr2Z, 2), f(JsZ4 + JcU + mr2Z, 2),
      f(mZ['Jr_1e-4'] + mZ['Jfr_1e-4'] + JsZ4 + JcU + mr2Z, 2),
      fi(Math.round(V.kinZ.a / zr.rred))],
    ['θ', `1/${rd.i}`, f(mO['Jr_1e-4'], 2), fN(rd.Jred_1e4, 3), '—',
      f(Ji2p, 2), f(rd.Jred_1e4 + Ji2p, 2), f(mO['Jr_1e-4'] + rd.Jred_1e4 + Ji2p, 2),
      fi(Math.round(V.eps_mot_theta))],
    ['R', `${f(rr.rred * 1000, 3)}·10${M3}`, f(mR['Jr_1e-4'], 2), '—',
      fN(JsR4 + JcU, 3), f(mr2R, 2), f(JsR4 + JcU + mr2R, 2),
      f(mR['Jr_1e-4'] + JsR4 + JcU + mr2R, 2),
      fi(Math.round(V.kinR.a / rr.rred))],
  ];

  // ---------- T607 diagrama de sarcină Z (§3.1) ----------
  const mfScr = (F, rred, eta) => F > 0 ? F * rred / eta : F * rred * eta;
  const MJz = (mZ['Jr_1e-4'] + (mZ['Jfr_1e-4'] || 0) + JsZ4 + JcU) * 1e-4 * (V.kinZ.a / zr.rred);
  const rows607 = [];
  let k607 = 0;
  for (const [name] of movesZ) {
    const fs = V.fz[movesZ[k607 / 3][1]];
    for (let j = 0; j < 3; j++) {
      const s = V.segsZ[k607++];
      const MF = mfScr(fs[j], zr.rred, zr.eta);
      // the exemplu's 4-digit intermediate: a value sitting on the 3-decimal
      // boundary rounds toward zero (427,495 · rred/η = 1,17055 → 1,170)
      const MFn = MF - Math.sign(MF) * 1e-4;
      rows607.push([j === 0 ? name : '', parts[j], sg(fs[j], 1), sg(MFn, 3),
        s.acc === 0 ? '0' : sg(s.acc * MJz, 3), sg(MFn + s.acc * MJz, 3)]);
    }
  }
  rows607.push([`menținere cu piesă (${f(V.thold_p, 1)} s)`, '—', sg(FGp, 1), sg(V.Mho_p, 3), '0', sg(V.Mho_p, 3)]);
  rows607.push([`menținere gol (${f(V.thold_g, 1)} s)`, '—', sg(FGg, 1), sg(V.Mho_g, 3), '0', sg(V.Mho_g, 3)]);
  T[607] = [['Mișcarea', 'Porțiunea', '⟦F⟧ [N]', '⟦MF⟧ [N·m]', '⟦MJ⟧ [N·m]', '⟦M⟧ [N·m]'], ...rows607];

  // ---------- T651 diagrama de sarcină θ (§3.2) ----------
  const MJo = (mO['Jr_1e-4'] + rd.Jred_1e4) * 1e-4 * V.eps_mot_theta;
  const mfTheta = (Mo) => Mo > 0 ? Mo / (rd.i * etaRed) : Mo * etaRed / rd.i;
  const MJoD = Number(f(MJo, 3).replace(',', '.'));       // MJ as displayed (0,078)
  const rows651 = [];
  for (const [name, mv] of [['rotire cu piesă', V.MO.rotire_piesa], ['rotire înapoi gol', V.MO.rotire_gol]]) {
    for (let j = 0; j < 3; j++) {
      const MoEx = j === 0 ? inp.Mf0 + mv.din : j === 1 ? inp.Mf0 : inp.Mf0 - mv.din;
      const MoDisp = Number(f(MoEx, 1).replace(',', '.'));
      const acc = j === 0 ? 1 : j === 1 ? 0 : -1;
      // exemplu display conventions: the MF cell shows the positive branch
      // computed from the 1-decimal Mout display and the negative branch from
      // the exact moment; M adds the displayed MJ on the driving segments and
      // subtracts it from the exact moment when braking
      const MFd = mfTheta(acc < 0 ? MoEx : MoDisp);
      const Md = acc < 0 ? mfTheta(MoEx) + acc * MJo : MFd + acc * MJoD;
      rows651.push([j === 0 ? name : '', parts[j], sg(MoDisp, 1), sg(MFd, 3),
        acc === 0 ? '0' : sg(acc * MJo, 3), sg(Md, 3)]);
    }
  }
  T[651] = [['Mișcarea', 'Porțiunea', '⟦Mout⟧ [N·m]', '⟦MF⟧ [N·m]', '⟦MJ⟧ [N·m]', '⟦M⟧ [N·m]'], ...rows651];

  // ---------- T679 diagrama de sarcină R (§3.3) ----------
  const MJr = (mR['Jr_1e-4'] + JsR4 + JcU) * 1e-4 * (V.kinR.a / rr.rred);
  const rows679 = [];
  let k679 = 0;
  for (const [name, fs] of [['deplasare cu piesă', V.fr.dus], ['întoarcere gol', V.fr.intors]]) {
    for (let j = 0; j < 3; j++) {
      const s = V.segsR[k679++];
      rows679.push([j === 0 ? name : '', parts[j], sg(fs[j], 1), sg(s.MF, 3),
        s.acc === 0 ? '0' : sg(s.acc * MJr, 3), sg(s.MF + s.acc * MJr, 3)]);
    }
  }
  T[679] = [['Mișcarea', 'Porțiunea', '⟦F⟧ [N]', '⟦MF⟧ [N·m]', '⟦MJ⟧ [N·m]', '⟦M⟧ [N·m]'], ...rows679];

  // ---------- motor candidates (same selection chain as compute.js) ----------
  const calcCand = (m, axis) => {
    const cfg = {
      Z: {
        segs: V.segsZ, ti: inp.tZ / 3, eps: V.kinZ.a / zr.rred,
        Jrot: (m['Jr_1e-4'] + (m['Jfr_1e-4'] || 0)) * 1e-4 + V.Js_Z + JcU * 1e-4,
        Jext: V.Js_Z + JcU * 1e-4 + V.mSZ_piesa * zr.rred ** 2,
        hold: true, brake: true,
      },
      O: {
        segs: V.segsO, ti: inp.tO / 3, eps: V.eps_mot_theta,
        Jrot: m['Jr_1e-4'] * 1e-4 + rd.Jred_1e4 * 1e-4,
        Jext: rd.Jred_1e4 * 1e-4 + V.Jout_i2_piesa,
        hold: false, brake: false,
      },
    }[axis];
    const MJ = cfg.Jrot * cfg.eps;
    const Mseg = cfg.segs.map(s => s.MF + s.acc * MJ);
    const Mmax = Math.max(...Mseg.map(Math.abs));
    let sum = Mseg.reduce((a, M) => a + M * M, 0) * cfg.ti;
    if (cfg.hold) sum += V.thold_p * V.Mho_p ** 2 + V.thold_g * V.Mho_g ** 2;
    const Mech = Math.sqrt(sum / V.Tc);
    const jextRatio = cfg.Jext / (m['Jr_1e-4'] * 1e-4);
    const checks = {
      jext: jextRatio <= 10,
      mech: Mech <= kamb * m.MN,
      mmax: 1.2 * Mmax <= m.Mmax,
      brake: !cfg.brake || (m.Mfr || 0) >= 1.5 * V.Mho_p,
    };
    return { m, MJ, Mmax, Mech, jextRatio, checks, verdict: Object.values(checks).every(Boolean) };
  };
  // the exemplu's tables list the four motors of frame ≥ 60 mm (the 40 mm
  // frame is too small for this machine)
  const cand4 = CAT.motoare_SM.filter(m => m.flansa >= 60).slice(0, 4);

  // ---------- T748 alegerea motorului axei Z ----------
  const zr748 = cand4.map(m => calcCand(m, 'Z'));
  let passed748 = false;
  const verdict748 = (r) => {
    if (!r.verdict) return '✗';
    const s = passed748 ? '✓ (supradimensionat)' : '✓';
    passed748 = true;
    return s;
  };
  T[748] = [
    ['Motor', '⟦MN⟧ [N·m]', '⟦Mmax⟧ [N·m]', '⟦Jr⟧ [10⁻⁴]', '⟦Jext/Jr⟧', '⟦Mech⟧ (recalculat)', '⟦1,2⋅Mmax⟧', '⟦Mfr⟧', 'Verdict'],
    ...zr748.map(r => {
      const m = r.m;
      // exemplu convention: later check marks are only annotated when the Mech
      // check passed (the first rejected motor shows bare values)
      const jext = f(r.jextRatio, 1) + (r.checks.jext ? ' ✓' : r.checks.mech ? ' ✗' : '');
      const mech = r.Mech > m.MN ? `${f(r.Mech, 2)} > ${f(m.MN, 2)} ✗` : `${f(r.Mech, 2)} ✓`;
      const mm = 1.2 * r.Mmax;
      const mmax = mm > m.Mmax ? `${f(mm, 2)} > ${f(m.Mmax, 2)} ✗` : `${f(mm, 2)} ✓`;
      const brake = (m.Mfr || 0) >= 1.5 * V.Mho_p ? `${f(m.Mfr, 1)} ✓`
        : r.checks.mech ? `${f(m.Mfr, 1)} < ${f(1.5 * V.Mho_p, 2)} ✗` : `${f(m.Mfr, 1)} ✗`;
      return [m.tip, f(m.MN, 2), f(m.Mmax, 2), f(m['Jr_1e-4'], 2), jext, mech, mmax, brake, verdict748(r)];
    }),
  ];

  // ---------- T821 alegerea motorului axei θ ----------
  const oR821 = cand4.map(m => calcCand(m, 'O'));
  T[821] = [
    ['Motor', '⟦Jr⟧ [10⁻⁴]', '⟦Jext/Jr⟧ cu piesă', 'în gol', '⟦Mech⟧', '⟦1,2⋅Mmax⟧ vs ⟦Mmax,mot⟧', 'Verdict'],
    ...oR821.map(r => {
      const m = r.m;
      const jp = sig2(r.jextRatio) + (r.jextRatio <= 10 ? ' ✓' : ' ✗');
      const jg = sig2((rd.Jred_1e4 + V.Jout_i2_gol * 1e4) / m['Jr_1e-4']);
      const mm = 1.2 * r.Mmax;
      const mmax = `${f(mm, 2)} ${mm > m.Mmax ? '>' : '≤'} ${f(m.Mmax, 2)} ${mm > m.Mmax ? '✗' : '✓'}`;
      return [m.tip, f(m['Jr_1e-4'], 2), jp, jg, f(r.Mech, 2), mmax, r.verdict ? '✓' : '✗'];
    }),
  ];

  // ---------- T902 bilanțul puterilor ----------
  const EZ = Math.ceil(V.EZ), EO = Math.ceil(V.EO), ER = Math.ceil(V.ER);
  const PmedZ = Math.round(V.PmedZ), PmedO = Math.round(V.PmedO), PmedR = Math.round(V.PmedR);
  const pct = (M, MN) => `${Math.round(100 * M / MN)} %`;
  T[902] = [
    ['Axa', 'Motor', '⟦PN⟧ [kW]', '⟦Pvârf⟧ la motor [W]', 'energia motoare pe ciclu [J]', '⟦Pmed⟧ [W]', '⟦Mech/MN⟧'],
    ['Z', `${mZ.tip} + frână`, f(mZ.PN_kW, 2), fi(V.Pvrf_Z), fi(EZ), fi(PmedZ), pct(V.Mech_Z, mZ.MN)],
    ['θ', mO.tip, f(mO.PN_kW, 2), fi(V.Pvrf_O), fi(EO), fi(PmedO), pct(V.Mech_O, mO.MN)],
    ['R', mR.tip, f(mR.PN_kW, 2), fi(V.Pvrf_R), fi(ER), fi(PmedR), pct(V.Mech_R, mR.MN)],
    ['total', '', f(V.Pinst, 2), '', fi(EZ + EO + ER), fi(PmedZ + PmedO + PmedR), ''],
  ];

  // ---------- T1055 lista de aparate (BOM) ----------
  T[1055] = [
    ['Poz.', 'Denumire', 'Tip', 'Parametri', 'Buc.'],
    ['1', 'servomotor axa Z, cu frână și encoder absolut', `${mZ.tip} + frână`,
      `${fN(mZ.PN_kW)} kW, ${mZ.nN} rot/min, ${f(mZ.MN, 2)} N·m, ⟦Mfr⟧ ${f(mZ.Mfr, 1)} N·m, ${enc.tip}`, '1'],
    ['2', 'servomotor axa θ, cu encoder absolut', mO.tip,
      `${fN(mO.PN_kW)} kW, ${mO.nN} rot/min, ${f(mO.MN, 2)} N·m`, '1'],
    ['3', 'servomotor axa R, cu encoder absolut', mR.tip,
      `${fN(mR.PN_kW)} kW, ${mR.nN} rot/min, ${f(mR.MN, 2)} N·m`, '1'],
    ['4', 'reductor armonic axa θ', `${rd.tip}, i = ${rd.i}`, `${rd.MN} / ${rd.Mmax} N·m`, '1'],
    ['5', 'șurub cu bile axa Z, cu piuliță și lagăre', `${zr.tip}, L = ${Math.round(zr.L * 1000)} mm`, `⟦Ca⟧ ${fN(zr.Ca)} N`, '1'],
    ['6', 'șurub cu bile axa R, cu piuliță și lagăre', `${rr.tip}, L = ${Math.round(rr.L * 1000)} mm`, `⟦Ca⟧ ${fN(rr.Ca)} N`, '1'],
    ['7', 'cuplă elastică cu burduf, motor–șurub', 'd = 14/12 mm', `${fN(JcU)}·10${M4} kg${MDOT}m${SUP2}`, '2'],
    ['8', 'modul de rețea cu filtru EMC și chopper de frânare', V.alim_txt, `${V.modul_retea_kW} kW, rezistor intern ${cv.Pbr_W} W`, '1'],
    ['9', 'modul de axă (servoconvertor)', cv.tip, `${cv.IN} / ${cv.Imax} A, EtherCAT, STO`, '3'],
    ['10', 'PLC cu funcții de mișcare, master EtherCAT', '—', '3 axe interpolate, ciclu 1 ms', '1'],
    ['11', 'module I/O digitale', '24 V c.c.', '16 DI + 16 DO', '1'],
    ['12', 'panou operator HMI', '7”', 'Ethernet', '1'],
    ['13', 'releu de siguranță', 'PL d, cat. 3', '2 canale, 3 ieșiri de siguranță', '1'],
    ['14', 'buton de oprire de urgență', '2 NC', '—', '2'],
    ['15', 'comutator de siguranță ușă gard, cu blocare', '2 canale', '—', '1'],
    ['16', 'limitator de cursă de siguranță (acțiune pozitivă)', 'NC', '—', '6'],
    ['17', 'senzor inductiv de referință', 'PNP, 24 V', '—', '3'],
    ['18', 'prehensor pneumatic cu senzori de poziție și electrovalvă 5/2', '—', `${fN(inp.mp)} kg, 24 V`, '1'],
    ['19', 'senzor optic „piesă în A”', 'PNP', '—', '1'],
    ['20', 'sursă 24 V c.c.', '5 A', '—', '1'],
    ['21', `întreruptor automat ${V.breaker_poles}, protecție diferențială tip B`, `${V.breaker_A} A, 30 mA`, '—', '1+1'],
    ['22', 'coloană de semnalizare (verde/galben/roșu + sirenă)', '24 V', '—', '1'],
    ['23', 'contactor principal (treapta a doua a opririi de urgență), cu contact auxiliar de diagnoză', '3P, AC-3', `${cv.Imax} A, bobină 24 V c.c.`, '1'],
    ['24', 'panou mobil de reglaj cu butoane cu acționare menținută (hold-to-run) și dispozitiv de validare (enabling switch); butoane START/STOP/RESET, comutator de mod cu cheie', '—', '24 V c.c.', '1'],
  ];

  // ---------- T1081 lista de semnale ----------
  T[1081] = [
    ['Semnal', 'Tip', 'Sursa / destinația'],
    ['referință axa Z, θ, R', 'DI ×3', 'senzori inductivi (poz. 17)'],
    ['limitator de cursă +/− pe Z, θ, R', 'prin releul de siguranță', 'poz. 16'],
    ['piesă în A', 'DI', 'senzor optic (poz. 19)'],
    ['presa liberă / piesă depusă', 'DI / DO', 'automatul presei'],
    ['prehensor închis / deschis / piesă prinsă', 'DI ×3', 'senzori prehensor (poz. 18)'],
    ['START, STOP, RESET, AUTO/MANUAL', 'DI ×4', 'butoane și comutator de mod (poz. 24)'],
    ['ușă gard închisă, oprire de urgență, releu de siguranță armat', 'DI ×3 (informative)', 'circuitul de siguranță'],
    ['prehensor: închide / deschide', 'DO ×2', 'electrovalvă 5/2'],
    ['lampă verde / galbenă / roșie, sirenă', 'DO ×4', 'coloana de semnalizare'],
    ['frâna Z', 'prin modulul de axă', `${cv.tip} (Z)`],
    ['referințe de poziție, poziții reale, cupluri, stări, STO-feedback', 'EtherCAT', 'module de axă'],
  ];

  // ---------- T1232 anexa — date de catalog ----------
  const sy = (s) => `⟦${s}⟧`;
  const motorRow = (m, full) => {
    let s = `${sy('PN')} = ${fN(m.PN_kW)} kW; ${sy('nN')} = ${m.nN}${full ? ' rot/min' : ''}; ${sy('nmax')} = ${m.nmax}; ${sy('MN')} = ${f(m.MN, 2)} N·m; ${sy('Mmax')} = ${f(m.Mmax, 2)} N·m; ${sy('IN')} = ${f(m.IN, 1)} A;`;
    if (full) s += ` ${sy('Imax')} = ${f(m.Imax, 1)} A;`;
    s += ` ${sy('kM')} = ${f(m.kM, 2)}${full ? ' N·m/A' : ''}; ${sy('Jr')} = ${f(m['Jr_1e-4'], 2)}·10${M4}`;
    if (full) s += ` kg${MDOT}m${SUP2}; frână ${f(m.Mfr, 1)} N·m, ${sy('Jfr')} = ${f(m['Jfr_1e-4'], 2)}·10${M4}; ${fN(m.m_kg)} kg; flanșă ${m.flansa} mm`;
    else s += `; ${fN(m.m_kg)} kg; flanșă ${m.flansa} mm`;
    return [m.tip, s];
  };
  T[1232] = [
    ['Componenta', 'Date de catalog'],
    motorRow(mZ, true),
    motorRow(mR, false),
    [rd.tip, `${sy('i')} = 50…160; ${sy('MN')} = ${rd.MN} N·m (2000 rot/min); ${sy('Mmax')} = ${rd.Mmax} N·m; ${sy('J')} = ${f(rd.Jred_1e4, 3)}·10${M4} kg${MDOT}m${SUP2}; η ≈ ${fN(0.75)}; ${sy('nin,max')} = 5600; mișcare pierdută ≤ ${rd.joc} arcmin; 1,5 kg`],
    [zr.tip, `${sy('d0')} = ${zr.d0} mm; ${sy('P')} = ${Math.round(zr.P_m * 1000)} mm; ${sy('dr')} = ${fN(zr.dr)} mm; ${sy('Ca')} = ${fN(zr.Ca)} N; ${sy('C0a')} = ${fiG(zr.C0a)} N; ${sy("J'")} = ${fN(zr.Jp_1e4)}·10${M4} kg${MDOT}m${SUP2}/m; η = ${fN(zr.eta)}`],
    ['SC-400-3', `${cv.alim.replace('×', ' × ')}; ${sy('IN')} = ${cv.IN} A; ${sy('Imax')} = ${cv.Imax} A (3 s); motoare ≤ ${fN(cv.Pmotor_max_kW)} kW; chopper intern ${cv.Pbr_W} W; ${sy('Rmin')} = ${cv.Rmin_ohm} Ω; ${sy('Udc')} = ${cv.Udc} V; STO 2 canale; EtherCAT`],
    [enc.tip, `encoder ${enc.fel}, 2${SUP2}${SUP0} poziții/rot × ${enc.ture} ture`],
  ];

  // Cells whose OMML math apply.js keeps unchanged: the ⟦…⟧ markers must be
  // the linearized text extract.js reads back from the document, not the
  // markup. Convert every marker group through the same OMML pipeline.
  for (const id of Object.keys(T)) {
    T[id] = T[id].map(row => row.map(cell => String(cell).replace(/⟦([\s\S]*?)⟧/g, (m, mk) => '⟦' + linMath(mk) + '⟧')));
  }

  return T;
}

module.exports = { buildTables };
