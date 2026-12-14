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
  };
  const get = (o, p) => p.split('.').reduce((a, k) => a[k], o);
  let bad = 0;
  for (const [k, want] of Object.entries(exp)) {
    const got = get(V, k);
    const ok = Math.abs(got - want) < Math.max(0.02, Math.abs(want) * 0.004);
    if (!ok) { bad++; console.log(`DIFF ${k}: got ${got.toFixed(3)} want ${want}`); }
  }
  console.log(bad === 0 ? `CORE OK — all ${Object.keys(exp).length} exemplu values match (cycle, kinematics R/Z/θ, masses, Jout, statics, dynamics)` : `${bad} mismatches`);
}
