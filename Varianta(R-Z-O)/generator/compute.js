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
  // θ tmin: binding of the tangential (ε·Rmax ≤ aadm) and centripetal (Ω²·Rmax ≤ aadm) constraints
  V.tminO_t = Math.sqrt(9 * V.dTheta * inp.Rmax / (2 * inp.aadm));          // 1,456 s
  V.tminO_c = (3 * V.dTheta / 2) * Math.sqrt(inp.Rmax / inp.aadm);          // 1,490 s
  V.tminO = Math.max(V.tminO_t, V.tminO_c);                                 // 1,49 s

  // ---------- §2.1 supply ----------
  V.faze = inp.U_retea === 230 ? 1 : 3;
  V.alim_cat = V.faze === 3 ? '3×400 V' : '1×230 V';      // catalog family key
  V.alim_txt = V.faze === 3 ? '3 × 400 V' : '1 × 230 V';   // display text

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
  const screw = (S, vmax, strokesPerCycle, tA) => {    // pitch candidates from the catalog (unique pitches, smallest first); choose the
    // smallest pitch whose ns <= 0.95 nN; prefer the d0=16 entry (as in the exemplu)
    const pitches = [...new Set(screws.map(s => s.P))].sort((a, b) => a - b);
    const idx = pitches.findIndex(P => 60 * vmax / (P / 1000) <= nAdm);
    const P_ales = pitches[idx];
    const P_prev = pitches[Math.max(0, idx - 1)];       // displayed rejected candidate (P=10 → 4500)
    const chosen = screws.find(s => s.P === P_ales && s.d0 === 16) || screws.find(s => s.P === P_ales);
    const P_m = chosen.P / 1000;
    const r = {
      tip: chosen.tip, P_m, d0: chosen.d0, dr: chosen.dr, Ca: chosen.Ca, C0a: chosen.C0a, eta: chosen.eta,
      Jp_1e4: chosen['Jp_1e-4'],
      ns: 60 * vmax / P_m,                    // 2812,5 for P=16
      ns_cand1: 60 * vmax / (P_prev / 1000),  // 4500 (P=10, rejected)
      rred: P_m / (2 * Math.PI),              // 2,546·10⁻³ m
      L: S + 0.15, Lc_mm: (S + 0.10) * 1000,
    };
    r.ns_rampa = r.ns / 2;                    // 1406
    r.d0ns = r.d0 * r.ns;                     // 45 000 mm·rot/min
    r.ncr = fn * r.dr / (r.Lc_mm ** 2) * 1e7; // 9450 (Z) / 6562 (R)
    r.ncr_adm = 0.8 * r.ncr;
    r.Fk = fk * r.dr ** 4 / (r.Lc_mm ** 2) * 1e4;
    r.Fk = Math.round(r.Fk / 10) * 10;             // exemplu rounds to nearest 10 N
    r.Fk_adm = 0.5 * r.Fk;
    r.C0a_adm = r.C0a / 2;                   // 5400
    r.ti = tA / 3;
    r.nm = strokesPerCycle * r.ti * (2 * r.ns_rampa + r.ns) / V.Tc;  // 833 (Z) / 521 (R)
    r.ni_sum = strokesPerCycle * r.ti * (2 * r.ns_rampa + r.ns);     // Σ ni·ti (rot)
    return r;
  };
  V.surubZ = screw(inp.hZ, V.kinZ.vmax, 4, inp.tZ);
  V.surubR = screw(inp.SR, V.kinR.vmax, 2, inp.tR);

  // ---------- §2.4 equivalent load and life (display conventions as in the exemplu) ----------
  // F values per stroke segment (acc, uniform, braking), as in T249/T252
  V.fz = {
    cob_gol:   [V.FZ.cob_gol.sFG + V.FZ.cob_gol.Ff + V.FZ.cob_gol.din, V.FZ.cob_gol.sFG + V.FZ.cob_gol.Ff, V.FZ.cob_gol.sFG + V.FZ.cob_gol.Ff - V.FZ.cob_gol.din],
    rid_piesa: [V.FZ.rid_piesa.sFG + V.FZ.rid_piesa.Ff + V.FZ.rid_piesa.din, V.FZ.rid_piesa.sFG + V.FZ.rid_piesa.Ff, V.FZ.rid_piesa.sFG + V.FZ.rid_piesa.Ff - V.FZ.rid_piesa.din],
    cob_piesa: [V.FZ.cob_piesa.sFG + V.FZ.cob_piesa.Ff + V.FZ.cob_piesa.din, V.FZ.cob_piesa.sFG + V.FZ.cob_piesa.Ff, V.FZ.cob_piesa.sFG + V.FZ.cob_piesa.Ff - V.FZ.cob_piesa.din],
    rid_gol:   [V.FZ.rid_gol.sFG + V.FZ.rid_gol.Ff + V.FZ.rid_gol.din, V.FZ.rid_gol.sFG + V.FZ.rid_gol.Ff, V.FZ.rid_gol.sFG + V.FZ.rid_gol.Ff - V.FZ.rid_gol.din],
  };
  V.fr = {
    dus:     [V.FR.dus_piesa.Ff + V.FR.dus_piesa.din, V.FR.dus_piesa.Ff, V.FR.dus_piesa.Ff - V.FR.dus_piesa.din],
    intors:  [V.FR.intors_gol.Ff + V.FR.intors_gol.din, V.FR.intors_gol.Ff, V.FR.intors_gol.Ff - V.FR.intors_gol.din],
  };
  // cubic-mean equivalent load over the cycle: cbrt(Σ|F|³·n·ti / Σn·ti)
  const fmean = (strokes, scr) => {
    let sum = 0, nsum = 0;
    const ns = [scr.ns_rampa, scr.ns, scr.ns_rampa];
    for (const st of strokes) st.forEach((Fv, i) => {
      sum += Math.abs(Fv) ** 3 * ns[i] * scr.ti;
      nsum += ns[i] * scr.ti;
    });
    return { Fm: Math.cbrt(sum / nsum), nsum };
  };
  // life with the exemplu's display-rounded intermediates: L10 from the rounded Fm,
  // L10h from the 2-decimal L10 and the floored nm, rounded up to 100 h
  const life = (scr, Fm, FmDec) => {
    const Fm_d = Number(Fm.toFixed(FmDec));
    const L10 = (scr.Ca / Fm_d) ** 3 * 1e6;
    const L10_d = Math.round(L10 / 1e9 * 100) / 100 * 1e9;
    const nm_d = Math.floor(scr.nm);
    const L10h = Math.ceil(L10_d / (60 * nm_d) / 100) * 100;
    return { Fm_d, L10, L10_d, nm_d, L10h };
  };
  const fmZ = fmean([V.fz.cob_gol, V.fz.rid_piesa, V.fz.cob_piesa, V.fz.rid_gol], V.surubZ);
  V.FmZ = fmZ.Fm; V.lifeZ = life(V.surubZ, V.FmZ, 0);      // Fm 451 N, L10h 57 300 h
  V.surubZ.lifeL10 = V.lifeZ.L10_d;
  const fmR = fmean([V.fr.dus, V.fr.intors], V.surubR);
  V.FmR = fmR.Fm; V.lifeR = life(V.surubR, V.FmR, 1);      // Fm 42,4 N, L10h 1,1·10^8 h
  V.surubR.lifeL10 = V.lifeR.L10_d;

  // ---------- §2.4 θ reducer ----------
  // exemplu candidates: planetary, backlash in arcmin; pick smallest Δs_joc with nmot <= 0.95 nN
  V.i_max = Math.floor(0.95 * nN / V.n_theta);          // 142
  const redCand = [
    { i: 100, joc: 7 },
    { i: 120, joc: 1, tip: 'RA-25', Jred_1e4: 0.413, MN: 51, Mmax: 127 },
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

  // ---------- §3 motors (selection + per-segment motor moments) ----------
  const MOT = CAT.motoare_SM;                 // ordered by MN ascending
  const kamb = inp.Tamb >= 40 ? 0.9 : 1.0;     // ambient derating
  const Jc = 0.212e-4;                        // coupling inertia (exemplu)
  const Js_Z = V.surubZ.Jp_1e4 * 1e-4 * V.surubZ.L;   // screw inertia: J'·L  (0,275·10⁻⁴)
  const Js_R = V.surubR.Jp_1e4 * 1e-4 * V.surubR.L;   // 0,325·10⁻⁴
  const eta_red = 0.75;                       // θ multi-stage planetary efficiency (exemplu)
  V.Js_Z = Js_Z; V.Js_R = Js_R; V.Jc = Jc;

  // external inertias (motor-independent): JΣ - Jr - Jfr
  V.JextZ_p = Js_Z + Jc + V.mSZ_piesa * V.surubZ.rred ** 2;    // 3,56·10⁻⁴
  V.JextZ_g = Js_Z + Jc + V.mSZ_gol * V.surubZ.rred ** 2;      // 3,04·10⁻⁴
  V.JextR_p = Js_R + Jc + V.mSR_piesa * V.surubR.rred ** 2;   // 1,98·10⁻⁴
  V.JextR_g = Js_R + Jc + V.mSR_gol * V.surubR.rred ** 2;     // 1,47·10⁻⁴
  V.JextO_p = V.red_ales.Jred_1e4 * 1e-4 + V.Jout_i2_piesa;   // 10,88·10⁻⁴
  V.JextO_g = V.red_ales.Jred_1e4 * 1e-4 + V.Jout_i2_gol;     // 6,38·10⁻⁴

  // motor-side static moments per segment (MF); dynamics added per candidate (MJ)
  const mfScr = (F, scr) => F > 0 ? F * scr.rred / scr.eta : F * scr.rred * scr.eta;
  const mfTheta = Mo => Mo > 0 ? Mo / (V.red_ales.i * eta_red) : Mo * eta_red / V.red_ales.i;
  const epsScrZ = V.kinZ.a / V.surubZ.rred;   // 1104 rad/s²
  const epsScrR = V.kinR.a / V.surubR.rred;   // 884 rad/s²
  // M = MF ± MJ: +MJ on acceleration segments, −MJ on braking (holds for both directions)
  const segsZ = (F1, F2, F3) => [
    { MF: mfScr(F1, V.surubZ), acc: 1 }, { MF: mfScr(F2, V.surubZ), acc: 0 }, { MF: mfScr(F3, V.surubZ), acc: -1 },
  ];
  const mss = (f) => f.sFG + f.Ff;
  V.segsZ = [
    ...segsZ(mss(V.FZ.cob_gol) + V.FZ.cob_gol.din, mss(V.FZ.cob_gol), mss(V.FZ.cob_gol) - V.FZ.cob_gol.din),
    ...segsZ(mss(V.FZ.rid_piesa) + V.FZ.rid_piesa.din, mss(V.FZ.rid_piesa), mss(V.FZ.rid_piesa) - V.FZ.rid_piesa.din),
    ...segsZ(mss(V.FZ.cob_piesa) + V.FZ.cob_piesa.din, mss(V.FZ.cob_piesa), mss(V.FZ.cob_piesa) - V.FZ.cob_piesa.din),
    ...segsZ(mss(V.FZ.rid_gol) + V.FZ.rid_gol.din, mss(V.FZ.rid_gol), mss(V.FZ.rid_gol) - V.FZ.rid_gol.din),
  ];
  const segs1 = (a, u, f) => [
    { MF: mfTheta(a), acc: 1 }, { MF: mfTheta(u), acc: 0 }, { MF: mfTheta(f), acc: -1 },
  ];
  V.segsO = [
    ...segs1(V.MO.rotire_piesa.Mf0 + V.MO.rotire_piesa.din, V.MO.rotire_piesa.Mf0, V.MO.rotire_piesa.Mf0 - V.MO.rotire_piesa.din),
    ...segs1(V.MO.rotire_gol.Mf0 + V.MO.rotire_gol.din, V.MO.rotire_gol.Mf0, V.MO.rotire_gol.Mf0 - V.MO.rotire_gol.din),
  ];
  const segsR = (F1, F2, F3) => [
    { MF: mfScr(F1, V.surubR), acc: 1 }, { MF: mfScr(F2, V.surubR), acc: 0 }, { MF: mfScr(F3, V.surubR), acc: -1 },
  ];
  V.segsR = [
    ...segsR(V.FR.dus_piesa.Ff + V.FR.dus_piesa.din, V.FR.dus_piesa.Ff, V.FR.dus_piesa.Ff - V.FR.dus_piesa.din),
    ...segsR(V.FR.intors_gol.Ff + V.FR.intors_gol.din, V.FR.intors_gol.Ff, V.FR.intors_gol.Ff - V.FR.intors_gol.din),
  ];

  // holding moments (Z, vertical): Mho = FG·rred/η
  V.Mho_p = V.FG_piesa * V.surubZ.rred / V.surubZ.eta;   // 1,276 N·m
  V.Mho_g = V.FG_gol * V.surubZ.rred / V.surubZ.eta;     // 1,061 N·m

  // per-axis motor selection: Mech/Mmax recalculated with each candidate's rotor inertia
  const JredO = V.red_ales.Jred_1e4 * 1e-4;   // 0,413·10⁻⁴
  const pickMotor = (axis) => {
    const cfg = {
      Z: { segs: V.segsZ, ti: inp.tZ / 3, eps: epsScrZ, Jext: V.JextZ_p,
           Jrot: m => (m['Jr_1e-4'] + (m['Jfr_1e-4'] || 0)) * 1e-4 + Js_Z + Jc,
           hold: true, brake: true, nmot: V.surubZ.ns, Omega: V.Omega_mot_scr },
      R: { segs: V.segsR, ti: inp.tR / 3, eps: epsScrR, Jext: V.JextR_p,
           Jrot: m => m['Jr_1e-4'] * 1e-4 + Js_R + Jc,
           hold: false, brake: false, nmot: V.surubR.ns, Omega: V.Omega_mot_scr },
      O: { segs: V.segsO, ti: inp.tO / 3, eps: V.eps_mot_theta, Jext: V.JextO_p,
           Jrot: m => m['Jr_1e-4'] * 1e-4 + JredO,
           hold: false, brake: false, nmot: V.nmot_theta, Omega: V.Omega_mot_theta },
    }[axis];
    const out = [];
    for (const m of MOT) {
      if (cfg.nmot > (m.nN || 3000)) { out.push({ m, verdict: false, why: 'nN' }); continue; }
      const MJ = cfg.Jrot(m) * cfg.eps;
      const Mseg = cfg.segs.map(s => ({ M: s.MF + s.acc * MJ, acc: s.acc }));
      const Mmax = Math.max(...Mseg.map(s => Math.abs(s.M)));
      let sum = Mseg.reduce((a, s) => a + s.M * s.M, 0) * cfg.ti;
      if (cfg.hold) sum += V.thold_p * V.Mho_p ** 2 + V.thold_g * V.Mho_g ** 2;
      const Mech = Math.sqrt(sum / V.Tc);                      // RMS over the cycle
      const jextRatio = cfg.Jext / (m['Jr_1e-4'] * 1e-4);
      const checks = {
        jext: jextRatio <= 10,
        mech: Mech <= kamb * m.MN,
        mmax: 1.2 * Mmax <= m.Mmax,
        brake: !cfg.brake || (m.Mfr || 0) >= 1.5 * V.Mho_p,
      };
      out.push({ m, MJ, Mmax, Mech, jextRatio, checks, verdict: Object.values(checks).every(Boolean) });
      if (out[out.length - 1].verdict) break;
    }
    return out;
  };
  V.motCandZ = pickMotor('Z');
  V.motCandR = pickMotor('R');
  V.motCandO = pickMotor('O');
  V.motZ = V.motCandZ.find(c => c.verdict).m;   // SM-08-075 (with brake)
  V.motR = V.motCandR.find(c => c.verdict).m;   // SM-06-040
  V.motO = V.motCandO.find(c => c.verdict).m;   // SM-08-075
  V.Mmax_Z = V.motCandZ.find(c => c.verdict).Mmax;   // 1,94
  V.Mech_Z = V.motCandZ.find(c => c.verdict).Mech;   // 1,18
  V.Mmax_R = V.motCandR.find(c => c.verdict).Mmax;   // 0,27
  V.Mech_R = V.motCandR.find(c => c.verdict).Mech;   // 0,085
  V.Mmax_O = V.motCandO.find(c => c.verdict).Mmax;    // 0,868
  V.Mech_O = V.motCandO.find(c => c.verdict).Mech;    // 0,30
  // JΣ with the chosen motors (for T568)
  const mZ = V.motZ, mR = V.motR, mO = V.motO;
  V.Jfr_Z = (mZ['Jfr_1e-4'] || 0) * 1e-4;               // brake rotor inertia (0,09·10⁻⁴)
  V.JSZ_p = mZ['Jr_1e-4'] * 1e-4 + V.Jfr_Z + Js_Z + Jc + V.mSZ_piesa * V.surubZ.rred ** 2;   // 4,78·10⁻⁴
  V.JSZ_g = mZ['Jr_1e-4'] * 1e-4 + V.Jfr_Z + Js_Z + Jc + V.mSZ_gol * V.surubZ.rred ** 2;     // 4,26·10⁻⁴
  V.JSR_p = mR['Jr_1e-4'] * 1e-4 + Js_R + Jc + V.mSR_piesa * V.surubR.rred ** 2;            // 2,26·10⁻⁴
  V.JSR_g = mR['Jr_1e-4'] * 1e-4 + Js_R + Jc + V.mSR_gol * V.surubR.rred ** 2;              // 1,76·10⁻⁴
  V.JSO_p = mO['Jr_1e-4'] * 1e-4 + JredO + V.Jout_i2_piesa;                                  // 12,01·10⁻⁴
  V.JSO_g = mO['Jr_1e-4'] * 1e-4 + JredO + V.Jout_i2_gol;                                    // 7,51·10⁻⁴
  // Mout,ech at the reducer output (thermal check of the θ reducer)
  V.Mout_ech = Math.sqrt((inp.tO / 3) * [V.Mout_piesa, inp.Mf0, inp.Mf0 - V.Mdin_piesa,
    V.Mout_gol, inp.Mf0, inp.Mf0 - V.Mdin_gol].reduce((a, M) => a + M * M, 0) / V.Tc);      // 27,6 N·m

  // ---------- §3 energies / power ----------
  const energy = (segs, ti, Omega) => segs.reduce((a, s) =>
    s.M > 0 ? a + s.M * (s.acc ? Omega / 2 : Omega) * ti : a, 0);
  const MJz = V.motCandZ.find(c => c.verdict).MJ;
  const MJr = V.motCandR.find(c => c.verdict).MJ;
  const MJo = V.motCandO.find(c => c.verdict).MJ;
  const segsMZ = V.segsZ.map(s => ({ M: s.MF + s.acc * MJz, acc: s.acc }));
  const segsMR = V.segsR.map(s => ({ M: s.MF + s.acc * MJr, acc: s.acc }));
  const segsMO = V.segsO.map(s => ({ M: s.MF + s.acc * MJo, acc: s.acc }));
  V.Pvrf_Z = V.Mmax_Z * V.Omega_mot_scr;    // 571 W
  V.Pvrf_O = V.Mmax_O * V.Omega_mot_theta;   // 218 W
  V.Pvrf_R = V.Mmax_R * V.Omega_mot_scr;     // 80 W
  V.EZ = energy(segsMZ.slice(3, 6), inp.tZ / 3, V.Omega_mot_scr)      // rid_piesa 218
       + energy(segsMZ.slice(9, 12), inp.tZ / 3, V.Omega_mot_scr);     // rid_gol 184
  V.EO = energy(segsMO.slice(0, 3), inp.tO / 3, V.Omega_mot_theta)     // rotire piesă
       + energy(segsMO.slice(3, 6), inp.tO / 3, V.Omega_mot_theta);    // rotire gol  → 113
  V.ER = energy(segsMR.slice(0, 3), inp.tR / 3, V.Omega_mot_scr)
       + energy(segsMR.slice(3, 6), inp.tR / 3, V.Omega_mot_scr);      // 36
  V.PmedZ = V.EZ / V.Tc;   // 56 W
  V.PmedO = V.EO / V.Tc;   // 16 W
  V.PmedR = V.ER / V.Tc;   // 5 W
  V.Pmed_tot = V.PmedZ + V.PmedO + V.PmedR;   // 77 W
  V.Pinst = mZ.PN_kW + mR.PN_kW + mO.PN_kW;   // 1,90 kW
  V.Pinst_W = V.Pinst * 1000;
  V.rap_Pinst_Pmed = V.Pinst_W / V.Pmed_tot; // 25
  V.I_hold_Z = V.Mho_p / mZ.kM;              // 2,7 A

  // ---------- §4 servoconverter ----------
  V.IechZ = V.Mech_Z / mZ.kM;   // 2,51 A
  V.IechO = V.Mech_O / mO.kM;   // 0,64 A
  V.IechR = V.Mech_R / mR.kM;   // 0,17 A
  V.IvZ = V.Mmax_Z / mZ.kM;     // 4,12 A
  V.IvO = V.Mmax_O / mO.kM;     // 1,85 A
  V.IvR = V.Mmax_R / mR.kM;     // 0,55 A
  const maxPN = Math.max(mZ.PN_kW, mR.PN_kW, mO.PN_kW);
  V.conv_ales = CAT.servoconvertoare_SC.find(c => c.alim === V.alim_cat &&
    Math.max(V.IechZ, V.IechO, V.IechR) <= c.IN &&
    1.2 * Math.max(V.IvZ, V.IvO, V.IvR) <= c.Imax &&
    maxPN <= c.Pmotor_max_kW);
  V.modul_retea_kW = Math.ceil(V.Pinst);     // 2 kW network module
  V.kM_Imax_O = mO.kM * V.conv_ales.Imax;
  V.kM_Imax_R = mR.kM * V.conv_ales.Imax;
  V.kM_Imax_Z = mZ.kM * V.conv_ales.Imax;

  // ---------- §4.5 supply ----------
  V.S_aparent = V.Pinst_W / (0.85 * 0.9) * 0.7;      // 1739 VA
  V.I_linie = V.S_aparent / ((V.faze === 3 ? Math.sqrt(3) : 1) * inp.U_retea);   // 2,51 A
  V.breaker_poles = V.faze === 3 ? '3P' : '1P';
  V.breaker_A = [10, 13, 16, 20, 25].find(a => a >= 1.25 * V.I_linie) || 32;      // 10 A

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
    Mho_p: 1.276, Mho_g: 1.061,
    'motZ.tip': 'SM-08-075', 'motR.tip': 'SM-06-040', 'motO.tip': 'SM-08-075',
    Mmax_Z: 1.94, Mech_Z: 1.18, Mmax_R: 0.27, Mech_R: 0.085, Mmax_O: 0.868, Mech_O: 0.30,
    JextZ_p: 3.56e-4, JextZ_g: 3.04e-4, JextR_p: 1.98e-4, JextR_g: 1.47e-4,
    JextO_p: 10.88e-4, JextO_g: 6.38e-4,
    JSZ_p: 4.78e-4, JSZ_g: 4.26e-4, JSR_p: 2.26e-4, JSO_p: 12.01e-4,
    Mout_ech: 27.6,
    Pvrf_Z: 571, Pvrf_O: 218, Pvrf_R: 80,
    EZ: 402, EO: 113, ER: 36,
    PmedZ: 56, PmedO: 15.7, PmedR: 5, Pmed_tot: 76.7,
    Pinst: 1.9, rap_Pinst_Pmed: 24.8,
    I_hold_Z: 2.7, IechZ: 2.51, IechO: 0.64, IechR: 0.17,
    IvZ: 4.12, IvO: 1.85, IvR: 0.55,
    'conv_ales.tip': 'SC-400-3', modul_retea_kW: 2, 'red_ales.tip': 'RA-25',
    S_aparent: 1739, I_linie: 2.51, breaker_A: 10,
  };
  const get = (o, p) => p.split('.').reduce((a, k) => a[k], o);
  let bad = 0;
  for (const [k, want] of Object.entries(exp)) {
    const got = get(V, k);
    const ok = typeof want === 'string' ? got === want : Math.abs(got - want) < Math.max(0.02, Math.abs(want) * 0.011);
    if (!ok) { bad++; console.log(`DIFF ${k}: got ${typeof got === 'number' ? got.toFixed(4) : got} want ${want}`); }
  }
  console.log(bad === 0 ? `CORE OK — all ${Object.keys(exp).length} exemplu values match (cycle, kinematics R/Z/θ, masses, Jout, statics, dynamics)` : `${bad} mismatches`);
}
