// templates.js — regenerates every OMML math text for the cylindrical robot (R-Z-θ).
// Markup (rebuilt as real OMML via omml.js): {num/den} fraction, _{sub}, ^{sup},
// √{{...}} radical, \left(...\right) delimiter. Canon-validated against "Varianta 0".
const TH = '\u2009';   // thin space — thousands separator
const NB = '\u00A0';   // no-break space — separator before units

// fixed decimals, Romanian comma
const f = (x, d) => Number(x).toFixed(d).replace('.', ',');
// natural: up to d decimals, trailing zeros trimmed
const fN = (x, d = 2) => {
  let s = Number(x).toFixed(d).replace('.', ',');
  if (s.includes(',')) s = s.replace(/0+$/, '').replace(/,$/, '');
  return s;
};
// integer with thin-space grouping (>= 5 digits)
const fi = (x) => {
  let s = Math.round(x).toString();
  if (s.startsWith('-')) return '-' + fi(-x);
  if (s.length >= 5) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, TH);
  return s;
};
// post-process: unit separator -> NBSP; symbol spaces -> thin space
const UNITS = ['m/s2', 'm/s', 'N⋅m', 'N/m', 'kg⋅m2', 'rot/min', 'rad/s2', 'cicluri/h', 'kW', 'kVA',
  'rotații', 'arcmin', 'mm⋅rot/min', 'rad/s', 'kg', 'mm', 'Hz', 'W', 'J', 'A', 'V', 'N', 'm', 's', 'h', 'Ω', 'ori', 'rad'];
const pp = (s) => {
  let suffix = '';
  let m = s.match(/ \(în gol\)$/);
  if (m) { suffix = '\u00A0(în gol)'; s = s.slice(0, -suffix.length); }
  else if ((m = s.match(/ \((X|Y|R|Z|θ)\)$/))) { suffix = NB + '(' + m[1] + ')'; s = s.slice(0, -m[0].length); }
  for (const u of UNITS) if (s.endsWith(' ' + u)) { s = s.slice(0, -u.length - 1) + NB + u; break; }
  return s.replace(/ /g, TH) + suffix;
};

function build(V) {
  const inp = V.inp;
  const t = {};
  const T = (id, fn) => { t[id] = () => pp(fn()); };

  // ---------- pre-chapter symbols (notă explicativă) ----------
  T(20, () => `M_{s}`);
  T(21, () => `J_{Σ}`);
  T(22, () => `r_{red}`);

  // ---------- §1.1 R range ----------
  T(26, () => `R_{min}`);
  T(27, () => `R_{max}`);
  T(30, () => `R_{max}`);
  T(31, () => `R_{min}`);

  // ---------- §1.2 cycle ----------
  T(41, () => `T_{c} = 4 t_{Z}+2max t_{θ}, t_{R}+2 t_{p} = 4⋅${f(inp.tZ,1)}+2max${f(inp.tO,1)};${f(inp.tR,1)}+2⋅${f(inp.tp,1)} = ${f(V.Tc,1)} s`);
  T(43, () => `t_{Z}`);
  T(44, () => `t_{θ}`);
  T(45, () => `t_{R}`);
  T(46, () => `t_{p}`);
  T(49, () => `N = {3600/T_{c}} = {3600/${f(V.Tc,1)}} = ${fi(V.N_cicluri)} cicluri/h`);
  T(51, () => `T_{c}`);
  T(54, () => `t_{hold,p} = t_{θ}+t_{p} = ${fN(inp.tO)}+${fN(inp.tp)} = ${f(V.thold_p,1)} s`);
  T(57, () => `t_{hold,g} = t_{θ}+t_{p} = ${fN(inp.tO)}+${fN(inp.tp)} = ${f(V.thold_g,1)} s`);
  T(59, () => `t_{θ}`);
  T(60, () => `t_{p}`);

  // ---------- §1.4 kinematics (trapezoid, equal thirds) ----------
  const kin = (ids, k, S, tA) => {
    T(ids.ta, () => `t_{a} = {t/3} = {${f(tA,1)}/3} = ${f(k.ta,3)} s`);
    T(ids.v, () => `v_{max} = {3S/2t} = {3⋅${fN(S)}/2⋅${f(tA,1)}} = ${f(k.vmax,2)} m/s`);
    T(ids.a, () => `a = {9S/2t^2} = {9⋅${fN(S)}/2⋅${f(tA,1)}^2} = ${f(k.a,2)} m/s²`);
    T(ids.tmin, () => `t_{min} = √{{9S/2a_{adm}}} = √{{9⋅${fN(S)}/2⋅${fN(inp.aadm)}}} = ${f(k.tmin,2)} s`);
  };
  // Z axis
  T(65, () => `t_{a}=t_{c}=t_{d}=t/3`);
  kin({ ta: 68, v: 71, a: 74, tmin: 81 }, V.kinZ, inp.hZ, inp.tZ);
  T(76, () => `S=h_{Z}`);
  T(77, () => `t=t_{Z}`);
  T(78, () => `a`);
  T(79, () => `a_{adm}`);
  T(83, () => `S`);
  T(84, () => `a_{adm}`);
  T(85, () => `t_{min}`);
  // R axis
  kin({ ta: 88, v: 90, a: 92, tmin: 94 }, V.kinR, inp.SR, inp.tR);
  T(96, () => `S=S_{R}`);
  T(97, () => `t=t_{R}`);
  T(98, () => `a_{adm}`);
  T(99, () => `a`);
  T(100, () => `t_{min}`);
  // θ axis (angular)
  T(103, () => `Δθ = ${fN(inp.dTheta_deg)}°⋅{π rad/180°} = ${f(V.dTheta,3)} rad`);
  T(106, () => `t_{a} = {t_{θ}/3} = {${f(inp.tO,1)}/3} = ${fN(V.taO)} s`);
  T(108, () => `Ω_{max} = {3 Δθ/2 t_{θ}} = {3⋅${f(V.dTheta,3)}/2⋅${fN(inp.tO)}} = ${f(V.Omega_max,3)} rad/s`);
  T(110, () => `n_{θ} = {60 Ω_{max}/2π} = {60⋅${f(V.Omega_max,3)}/2π} = ${f(V.n_theta,0)} rot/min`);
  T(112, () => `ε = {9 Δθ/2 t_{θ}^2} = {9⋅${f(V.dTheta,3)}/2⋅${fN(inp.tO)}^2} = ${f(V.eps,2)} rad/s²`);
  T(114, () => `t_{θ}`);
  T(115, () => `n_{θ}`);
  T(118, () => `a_{t} = ε R_{max} = ${f(V.eps,2)}⋅${fN(inp.Rmax)} = ${f(V.at_Rmax,2)} m/s²`);
  T(121, () => `a_{c} = Ω_{max}^2 R_{max} = ${f(V.Omega_max,3)}^2⋅${fN(inp.Rmax)} = ${f(V.ac_Rmax,2)} m/s²`);
  T(123, () => `Ω_{max}`);
  T(124, () => `R_{max}`);
  T(125, () => `a_{t}`);
  T(126, () => `a_{c}`);
  // θ tmin: tangential and centripetal constraints at Rmax — the binding one wins
  T(128, () => `t_{min} = max √{{9 Δθ R_{max}/2 a_{adm}}}, {3 Δθ/2}√{{R_{max}/a_{adm}}} = max √{{9⋅${f(V.dTheta,3)}⋅${fN(inp.Rmax)}/2⋅${fN(inp.aadm)}}}, {3⋅${f(V.dTheta,3)}/2}√{{${fN(inp.Rmax)}/${fN(inp.aadm)}}} = ${f(V.tminO,2)} s`);
  T(130, () => `R_{max}`);
  T(131, () => `a_{adm}`);
  T(132, () => `t_{min}`);

  return t;
}

module.exports = { build, f, fN, fi, TH, NB, pp };
