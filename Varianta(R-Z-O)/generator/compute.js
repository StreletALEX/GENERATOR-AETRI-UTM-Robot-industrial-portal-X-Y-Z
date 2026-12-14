// compute.js — calculation chain for the cylindrical robot (R-Z-θ)
// Mirrors the worked example "Varianta 0" formulas exactly.
// Usage: node compute.js 0   (self-test vs the exemplu values)

const g = 9.81;

function getInputs(v) {
  if (v == 0) return {
    varianta: 0, mp: 8, mg: 2.5,
    SR: 0.5, tR: 1.0, mR: 12, Rmax: 0.9, rR: 0.65, F0R: 20,
    hZ: 0.4, tZ: 0.8, mZ: 25, alpha: 0, F0Z: 40,
    dTheta_deg: 120, tO: 1.5, J0: 1.5, Mf0: 8,
    mu: 0.01, tp: 0.5, aadm: 4, ds: 0.1, Lh: 20000, Tamb: 25,
    U_retea: 400,
  };
  throw new Error('unknown variant');
}

function compute(inp) {
  const V = {}; V.inp = inp;
  const f2 = x => Math.round(x * 100) / 100;

  // ---------- §1.2 cycle ----------
  V.Tc = 4 * inp.tZ + 2 * Math.max(inp.tO, inp.tR) + 2 * inp.tp;   // 7,2 s
  V.N_cicluri = 3600 / V.Tc;                                       // 500 /h
  V.thold_p = inp.tO + inp.tp;                                     // 2,0 s
  V.thold_g = V.thold_p;

  // ---------- §1.4 kinematics ----------
  const kin = (S, t) => ({
    ta: t / 3,
    vmax: 3 * S / (2 * t),
    a: 9 * S / (2 * t * t),
    tmin: Math.sqrt(9 * S / (2 * inp.aadm)),   // radical, as in the exemplu
  });
  V.kinZ = kin(inp.hZ, inp.tZ);   // vmax 0,75; a 2,81; tmin 0,67
  V.kinR = kin(inp.SR, inp.tR);    // vmax 0,75; a 2,25; tmin 0,75
  // θ axis (angular)
  V.dTheta = inp.dTheta_deg * Math.PI / 180;             // 2,094 rad
  V.taO = inp.tO / 3;                                    // 0,5 s
  V.Omega_max = 3 * V.dTheta / (2 * inp.tO);            // 2,094 rad/s
  V.n_theta = 60 * V.Omega_max / (2 * Math.PI);         // 20 rot/min
  V.eps = 9 * V.dTheta / (2 * inp.tO * inp.tO);          // 4,19 rad/s²
  V.at_Rmax = V.eps * inp.Rmax;                          // 3,77 m/s²
  V.ac_Rmax = V.Omega_max ** 2 * inp.Rmax;               // 3,95 m/s²

  // ---------- §2.1 masses / inertia ----------
  V.mSR_gol = inp.mR + inp.mg;                          // 14,5
  V.mSR_piesa = inp.mR + inp.mg + inp.mp;               // 22,5
  V.mmort = inp.mZ + inp.mR + inp.mg;                   // 39,5
  V.mcw = inp.alpha * V.mmort;                          // 0
  V.mSZ_piesa = V.mmort + inp.mp + V.mcw;               // 47,5
  V.mSZ_gol = V.mmort + V.mcw;                          // 39,5
  // rotating structure: arm mass at its gyration radius rR; gripper(+piece) at Rmax
  V.Jout_piesa = inp.J0 + inp.mR * inp.rR ** 2 + (inp.mg + inp.mp) * inp.Rmax ** 2;  // 15,08
  V.Jout_gol = inp.J0 + inp.mR * inp.rR ** 2 + inp.mg * inp.Rmax ** 2;               // 8,60

  // ---------- §2.2 statics ----------
  V.FfR_gol = inp.mu * V.mSR_gol * g + inp.F0R;         // 21,4
  V.FfR_piesa = inp.mu * V.mSR_piesa * g + inp.F0R;     // 22,2
  V.FG_piesa = (V.mmort + inp.mp - V.mcw) * g;          // 466,0
  V.FG_gol = (V.mmort - V.mcw) * g;                     // 387,5
  V.FfZ = inp.F0Z;                                      // 40 (model: Ff = F0Z)

  // ---------- §2.3 dynamics ----------
  V.FdinZ_piesa = V.mSZ_piesa * V.kinZ.a;               // 133,6
  V.FdinZ_gol = V.mSZ_gol * V.kinZ.a;                  // 111,1
  V.FdinR_piesa = V.mSR_piesa * V.kinR.a;              // 50,6
  V.FdinR_gol = V.mSR_gol * V.kinR.a;                  // 32,6
  V.Mdin_piesa = V.Jout_piesa * V.eps;                 // 63,1
  V.Mdin_gol = V.Jout_gol * V.eps;                     // 36,0
  V.Mout_piesa = inp.Mf0 + V.Mdin_piesa;               // 71,1
  V.Mout_gol = inp.Mf0 + V.Mdin_gol;                   // 44,0

  // ---------- §2.4 phase loads (as in tables T249/T252/T266) ----------
  // Z: s·FG + Ff ± Fdin — 4 strokes;  R: Ff ± Fdin — 2 strokes;  θ: Mf0 ± Jout·ε — 2 strokes
  V.FZ = {
    cob_gol:   { sFG: -V.FG_gol,   Ff: V.FfZ, din: V.FdinZ_gol },
    rid_piesa: { sFG: +V.FG_piesa, Ff: V.FfZ, din: V.FdinZ_piesa },
    cob_piesa: { sFG: -V.FG_piesa, Ff: V.FfZ, din: V.FdinZ_piesa },
    rid_gol:   { sFG: +V.FG_gol,   Ff: V.FfZ, din: V.FdinZ_gol },
  };
  V.FR = {
    dus_piesa:  { Ff: V.FfR_piesa, din: V.FdinR_piesa },
    intors_gol: { Ff: V.FfR_gol,   din: V.FdinR_gol },
  };
  V.MO = {
    rotire_piesa:  { Mf0: inp.Mf0, din: V.Mdin_piesa },
    rotire_gol:    { Mf0: inp.Mf0, din: V.Mdin_gol },
  };

  // ---------- §2.4 ball screws (R and Z) ----------
  const CAT = require('./data/catalog.json');
  const nN = 3000;                                       // SM servomotor rated speed
  const nAdm = 0.95 * nN;                                // 2850 rot/min
  const screws = CAT.suruburi_SB;
  const fn = 18.9, fk = 20.4;                            // încastrat–rezemat (uzual)
  const screw = (S, vmax, strokesPerCycle, tA) => {
    // pitch candidates from the catalog (unique pitches, smallest first); choose the
    // smallest pitch whose ns <= 0.95 nN; prefer the d0=16 entry (as in the exemplu)
    const pitches = [...new Set(screws.map(s => s.P))].sort((a, b) => a - b);
    const idx = pitches.findIndex(P => 60 * vmax / (P / 1000) <= nAdm);
    const P_ales = pitches[idx];
    const P_prev = pitches[Math.max(0, idx - 1)];       // displayed rejected candidate (P=10 → 4500)
    const chosen = screws.find(s => s.P === P_ales && s.d0 === 16) || screws.find(s => s.P === P_ales);
    const P_m = chosen.P / 1000;
    const r = {
      tip: chosen.tip, P_m, d0: chosen.d0, dr: chosen.dr, Ca: chosen.Ca, C0a: chosen.C0a, eta: chosen.eta,
      ns: 60 * vmax / P_m,                    // 2812,5 for P=16
      ns_cand1: 60 * vmax / (P_prev / 1000),  // 4500 (P=10, rejected)
      rred: P_m / (2 * Math.PI),              // 2,546·10⁻³ m
      L: S + 0.15, Lc_mm: (S + 0.10) * 1000,
    };
    r.ns_rampa = r.ns / 2;                    // 1406
    r.d0ns = r.d0 * r.ns;                     // 45 000 mm·rot/min
    r.ncr = fn * r.dr / (r.Lc_mm ** 2) * 1e7; // 9450 (Z) / 6562 (R)
    r.ncr_adm = 0.8 * r.ncr;
    r.Fk = fk * r.dr ** 4 / (r.Lc_mm ** 2) * 1e4;   // 19 920 (Z) / 13 830 (R)
    r.Fk_adm = 0.5 * r.Fk;
    r.C0a_adm = r.C0a / 2;                   // 5400
    r.ti = tA / 3;
    r.nm = strokesPerCycle * r.ti * (2 * r.ns_rampa + r.ns) / V.Tc;  // 833 (Z) / 521 (R)
    r.ni_sum = strokesPerCycle * r.ti * (2 * r.ns_rampa + r.ns);     // Σ ni·ti (rot)
    return r;
  };
  V.surubZ = screw(inp.hZ, V.kinZ.vmax, 4, inp.tZ);
  V.surubR = screw(inp.SR, V.kinR.vmax, 2, inp.tR);

  // ---------- §2.4 θ reducer ----------
  // exemplu candidates: planetary, backlash in arcmin; pick smallest Δs_joc with nmot <= 0.95 nN
  V.i_max = Math.floor(0.95 * nN / V.n_theta);          // 142
  const redCand = [
    { i: 100, joc: 7 },
    { i: 120, joc: 1, Jred_1e4: 0.413, MN: 51, Mmax: 127 },
    { i: 160, joc: 5 },
  ];
  const nmotC = i => V.n_theta * i;
  const valid = redCand.filter(r => nmotC(r.i) <= nAdm); // 100 → 2000 ✓, 160 → 3200 ✗, 120 → 2400 ✓
  valid.sort((a, b) => a.joc - b.joc);
  V.red_ales = valid[0];                                 // i=120, joc 1'
  V.nmot_theta = nmotC(V.red_ales.i);                    // 2400
  V.ds_joc_mm = (V.red_ales.joc / 60) * Math.PI / 180 * inp.Rmax * 1000;   // 0,26 mm
  V.Jout_i2_piesa = V.Jout_piesa / V.red_ales.i ** 2;    // 10,47·10⁻⁴
  V.Jout_i2_gol = V.Jout_gol / V.red_ales.i ** 2;        // 5,97·10⁻⁴
  V.eps_mot_theta = V.eps * V.red_ales.i;                // 503 rad/s²
  V.Omega_mot_theta = V.Omega_max * V.red_ales.i;        // 251 rad/s
  V.Omega_mot_scr = 2 * Math.PI * V.surubZ.ns / 60;     // 294,5 rad/s

  return V;
}

module.exports = { compute, getInputs };

// ---------- self-test vs the exemplu (varianta 0) ----------
if (require.main === module) {
  const V = compute(getInputs(0));
  const exp = {
    Tc: 7.2, N_cicluri: 500, thold_p: 2.0,
    'kinZ.vmax': 0.75, 'kinZ.a': 2.81, 'kinZ.tmin': 0.67,
    'kinR.vmax': 0.75, 'kinR.a': 2.25, 'kinR.tmin': 0.75,
    dTheta: 2.094, taO: 0.5, Omega_max: 2.094, n_theta: 20, eps: 4.19,
    at_Rmax: 3.77, ac_Rmax: 3.95,
    mSR_gol: 14.5, mSR_piesa: 22.5, mmort: 39.5, mcw: 0, mSZ_piesa: 47.5, mSZ_gol: 39.5,
    Jout_piesa: 15.08, Jout_gol: 8.60,
    FfR_gol: 21.4, FfR_piesa: 22.2, FG_piesa: 466.0, FG_gol: 387.5, FfZ: 40,
    FdinZ_piesa: 133.6, FdinZ_gol: 111.1, FdinR_piesa: 50.6, FdinR_gol: 32.6,
    Mdin_piesa: 63.1, Mdin_gol: 36.0, Mout_piesa: 71.1, Mout_gol: 44.0,
    'surubZ.tip': 'ȘB 16×16', 'surubZ.ns': 2812.5, 'surubZ.ns_cand1': 4500,
    'surubZ.rred': 0.002546, 'surubZ.L': 0.55, 'surubZ.d0ns': 45000,
    'surubZ.ncr': 9450, 'surubZ.Fk': 19920, 'surubZ.nm': 833,
    'surubR.L': 0.65, 'surubR.ncr': 6562, 'surubR.Fk': 13830, 'surubR.nm': 521,
    i_max: 142, 'red_ales.i': 120, nmot_theta: 2400, ds_joc_mm: 0.26,
    Jout_i2_piesa: 10.47e-4, Jout_i2_gol: 5.97e-4,
    eps_mot_theta: 503, Omega_mot_theta: 251, Omega_mot_scr: 294.5,
  };
  const get = (o, p) => p.split('.').reduce((a, k) => a[k], o);
  let bad = 0;
  for (const [k, want] of Object.entries(exp)) {
    const got = get(V, k);
    const ok = typeof want === 'string' ? got === want : Math.abs(got - want) < Math.max(0.02, Math.abs(want) * 0.004);
    if (!ok) { bad++; console.log(`DIFF ${k}: got ${typeof got === 'number' ? got.toFixed(4) : got} want ${want}`); }
  }
  console.log(bad === 0 ? `CORE OK — all ${Object.keys(exp).length} exemplu values match (cycle, kinematics R/Z/θ, masses, Jout, statics, dynamics)` : `${bad} mismatches`);
}
