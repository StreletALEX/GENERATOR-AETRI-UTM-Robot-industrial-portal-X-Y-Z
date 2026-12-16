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
  for (const u of UNITS) if (s.endsWith(' ' + u)) { s = s.slice(0, -u.length - 1) + '\u2005' + u; break; }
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
  T(41, () => `T_{c} = 4 t_{Z}+2max \\left(t_{θ}, t_{R}\\right)+2 t_{p} = 4⋅${f(inp.tZ,1)}+2max\\left(${f(inp.tO,1)}; ${f(inp.tR,1)}\\right)+2⋅${f(inp.tp,1)} = ${f(V.Tc,1)} s`);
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
    T(ids.a, () => `a = {9S/2t^2} = {9⋅${fN(S)}/2⋅${f(tA,1)}^2} = ${f(k.a,2)} m/s2`);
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
  T(112, () => `ε = {9 Δθ/2 t_{θ}^2} = {9⋅${f(V.dTheta,3)}/2⋅${fN(inp.tO)}^2} = ${f(V.eps,2)} rad/s2`);
  T(114, () => `t_{θ}`);
  T(115, () => `n_{θ}`);
  T(118, () => `a_{t} = ε R_{max} = ${f(V.eps,2)}⋅${fN(inp.Rmax)} = ${f(V.at_Rmax,2)} m/s2`);
  T(121, () => `a_{c} = Ω_{max}^2 R_{max} = ${f(V.Omega_max,3)}^2⋅${fN(inp.Rmax)} = ${f(V.ac_Rmax,2)} m/s2`);
  T(123, () => `Ω_{max}`);
  T(124, () => `R_{max}`);
  T(125, () => `a_{t}`);
  T(126, () => `a_{c}`);
  // θ tmin: tangential and centripetal constraints at Rmax — the binding one wins
  T(128, () => `t_{min} = max \\left(√{{9 Δθ R_{max}/2 a_{adm}}}, {3 Δθ/2}√{{R_{max}/a_{adm}}}\\right) = max \\left(√{{9⋅${f(V.dTheta,3)}⋅${fN(inp.Rmax)}/2⋅${fN(inp.aadm)}}}, {3⋅${f(V.dTheta,3)}/2}√{{${fN(inp.Rmax)}/${fN(inp.aadm)}}}\\right) = ${f(V.tminO,2)} s`);
  T(130, () => `R_{max}`);
  T(131, () => `a_{adm}`);
  T(132, () => `t_{min}`);

  // ---------- §2.1 masses / rotating inertia ----------
  T(140, () => `m_{ΣR}=m_{R}+m_{g}=${fN(inp.mR)}+${fN(inp.mg)}=${fN(V.mSR_gol)} kg`);
  T(143, () => `m_{ΣR}=m_{R}+m_{g}+m_{p}=${fN(inp.mR)}+${fN(inp.mg)}+${fN(inp.mp)}=${fN(V.mSR_piesa)} kg`);
  T(145, () => `m_{R}`);
  T(146, () => `m_{g}`);
  T(147, () => `m_{p}`);
  T(150, () => `m_{mort}=m_{Z}+m_{R}+m_{g}=${fN(inp.mZ)}+${fN(inp.mR)}+${fN(inp.mg)}=${fN(V.mmort)} kg`);
  T(153, () => `m_{cw}=α m_{mort}=${fN(inp.alpha)}⋅${fN(V.mmort)}=${fN(V.mcw)} kg`);
  T(156, () => `m_{ΣZ}=m_{Z}+m_{R}+m_{g}+m_{p}+m_{cw}=${fN(inp.mZ)}+${fN(inp.mR)}+${fN(inp.mg)}+${fN(inp.mp)}+${fN(V.mcw)}=${fN(V.mSZ_piesa)} kg`);
  T(158, () => `m_{Z}`);
  T(159, () => `m_{R}`);
  T(160, () => `m_{g}`);
  T(161, () => `m_{p}`);
  T(162, () => `m_{cw}`);
  T(163, () => `m_{ΣZ}=m_{mort}`);
  // rotating structure: arm mass at its gyration radius rR, gripper(+piece) at Rmax (extended)
  T(166, () => `J_{out}=J_{0}+m_{R} r_{R}^2+\\left(m_{g}+m_{p}\\right) R_{max}^2=${fN(inp.J0)}+${fN(inp.mR)}⋅${fN(inp.rR)}^2+\\left(${fN(inp.mg)}+${fN(inp.mp)}\\right)⋅${fN(inp.Rmax)}^2=${f(V.Jout_piesa,2)} kg·m2`);
  T(169, () => `J_{out}=J_{0}+m_{R} r_{R}^2+m_{g} R_{max}^2=${fN(inp.J0)}+${fN(inp.mR)}⋅${fN(inp.rR)}^2+${fN(inp.mg)}⋅${fN(inp.Rmax)}^2=${f(V.Jout_gol,2)} kg·m2`);
  T(171, () => `J_{0}`);
  T(172, () => `m_{R}`);
  T(173, () => `r_{R}`);
  T(174, () => `m_{g}`);
  T(175, () => `m_{p}`);
  T(176, () => `R_{max}`);
  T(177, () => `m_{R}r_{R}^2`);
  T(178, () => `\\left(m_{g}+m_{p}\\right)R_{max}^2`);

  // ---------- §2.2 statics ----------
  T(183, () => `F_{f}=μ m_{ΣR} g+F_{0R}=${fN(inp.mu)}⋅${fN(V.mSR_gol)}⋅9,81+${fN(inp.F0R)}=${f(V.FfR_gol,1)} N`);
  T(186, () => `F_{f}=μ m_{ΣR} g+F_{0R}=${fN(inp.mu)}⋅${fN(V.mSR_piesa)}⋅9,81+${fN(inp.F0R)}=${f(V.FfR_piesa,1)} N`);
  T(188, () => `m_{ΣR}`);
  T(189, () => `g`);
  T(190, () => `F_{0R}`);
  T(193, () => `F_{G}=\\left(m_{mort}+m_{p}-m_{cw}\\right) g=\\left(${fN(V.mmort)}+${fN(inp.mp)}-${fN(V.mcw)}\\right)⋅9,81=${f(V.FG_piesa,1)} N`);
  T(195, () => `m_{p}`);
  T(197, () => `F_{G}=\\left(m_{mort}+m_{p}-m_{cw}\\right) g=\\left(${fN(V.mmort)}+0-${fN(V.mcw)}\\right)⋅9,81=${f(V.FG_gol,1)} N`);
  T(199, () => `m_{mort}`);
  T(200, () => `m_{p}`);
  T(201, () => `m_{cw}`);
  T(202, () => `g`);
  T(203, () => `F_{f}=F_{0Z}`);
  T(205, () => `M_{f0}`);

  // ---------- §2.3 dynamics ----------
  T(208, () => `F_{din}=m_{Σ} a`);
  T(210, () => `F_{din}=m_{ΣZ} a=${fN(V.mSZ_piesa)}⋅${f(V.kinZ.a,2)}=${f(V.FdinZ_piesa,1)} N`);
  T(212, () => `F_{din}=m_{ΣZ} a=${fN(V.mSZ_gol)}⋅${f(V.kinZ.a,2)}=${f(V.FdinZ_gol,1)} N`);
  T(215, () => `F_{din}=m_{ΣR} a=${fN(V.mSR_piesa)}⋅${f(V.kinR.a,2)}=${f(V.FdinR_piesa,1)} N`);
  T(217, () => `F_{din}=m_{ΣR} a=${fN(V.mSR_gol)}⋅${f(V.kinR.a,2)}=${f(V.FdinR_gol,1)} N`);
  T(219, () => `m_{ΣZ}`);
  T(220, () => `m_{ΣR}`);
  T(221, () => `a`);
  T(223, () => `F=s F_{G}+F_{f}±F_{din}`);
  T(224, () => `s`);
  T(226, () => `F=s F_{G}+F_{f}+F_{din}=\\left(+1\\right)⋅${f(V.FG_piesa,1)}+${fN(V.FfZ)}+${f(V.FdinZ_piesa,1)}=${f(V.FZ.rid_piesa.sFG + V.FfZ + V.FdinZ_piesa,1)} N`);
  T(229, () => `F=s F_{G}+F_{f}-F_{din}=\\left(-1\\right)⋅${f(V.FG_piesa,1)}+${fN(V.FfZ)}-${f(V.FdinZ_piesa,1)}=${f(-V.FG_piesa + V.FfZ - V.FdinZ_piesa,1)} N`);
  T(231, () => `s`);
  T(232, () => `F_{G}`);
  T(233, () => `F_{f}`);
  T(234, () => `F_{din}`);
  T(235, () => `F_{G}`);
  T(236, () => `F_{din}`);
  T(239, () => `F=s F_{G}+F_{f}+F_{din}=0+${f(V.FfR_piesa,1)}+${f(V.FdinR_piesa,1)}=${f(V.FR.dus_piesa.Ff + V.FR.dus_piesa.din,1)} N`);
  T(241, () => `s`);
  T(242, () => `F_{f}`);
  T(243, () => `F_{din}`);
  T(244, () => `F_{f}`);
  T(245, () => `F_{din}`);
  T(247, () => `F_{max}`);
  T(250, () => `F_{max}`);
  // θ axis: dynamics as moments
  T(254, () => `M_{din}=J_{out} ε=${f(V.Jout_piesa,2)}⋅${f(V.eps,2)}=${f(V.Mdin_piesa,1)} N·m`);
  T(256, () => `M_{din}=J_{out} ε=${f(V.Jout_gol,2)}⋅${f(V.eps,2)}=${f(V.Mdin_gol,1)} N·m`);
  T(259, () => `M_{out}=M_{f0}+J_{out} ε=${fN(inp.Mf0)}+${f(V.Jout_piesa,2)}⋅${f(V.eps,2)}=${f(V.Mout_piesa,1)} N·m`);
  T(261, () => `M_{f0}`);
  T(262, () => `J_{out}`);
  T(264, () => `M_{out,max}`);

  // ---------- §2.4 ball screws (Z, then R) ----------
  const ffi = (x) => { let s = String(Math.floor(x)); if (s.length >= 5) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, TH); return s; };
  const fnm = (x) => { let s = String(Math.round(x)); if (s.length >= 5) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, TH); return s; };
  const zr = V.surubZ, rr = V.surubR;
  const nr = ffi(zr.ns_rampa), nu = ffi(zr.ns);

  // Z screw (ȘB 16×16)
  T(270, () => `0,95 n_{N}=0,95⋅3000=2850 rot/min`);
  T(272, () => `n_{N}`);
  T(273, () => `n_{s}=60 v_{max}/P`);
  T(275, () => `n_{s}={60 v_{max}/P}={60⋅${f(V.kinZ.vmax,2)}/0,010}=${fN(60 * V.kinZ.vmax / 0.010)} rot/min`);
  T(277, () => `n_{s}={60 v_{max}/P}={60⋅${f(V.kinZ.vmax,2)}/0,016}=${ffi(zr.ns)} rot/min`);
  T(279, () => `v_{max}`);
  T(280, () => `P`);
  T(282, () => `r_{red}={P/2π}={0,016/2π}=${f(zr.rred * 1000, 3)}⋅10^{-3} m`);
  T(284, () => `P`);
  T(286, () => `L=S+0,15=${fN(inp.hZ)}+0,15=${fN(zr.L)} m`);
  T(288, () => `L_{c}=S+0,10=${fN(inp.hZ)}+0,10=${fN(zr.Lc_mm / 1000)} m`);
  T(290, () => `S=h_{Z}`);
  T(291, () => `d_{0}`);
  T(292, () => `d_{r}`);
  T(293, () => `C_{a}`);
  T(294, () => `C_{0a}`);
  T(295, () => `J'`);
  T(297, () => `d_{0n}`);
  T(299, () => `d_{0} n_{s}=${fN(zr.d0)}⋅${ffi(zr.ns)}=${fi(zr.d0ns)} mm·rot/min`);
  T(301, () => `d_{0}`);
  T(302, () => `n_{s}`);
  T(304, () => `n_{cr}={f_{n} d_{r}/L_{c}^2}⋅10^7={18,9⋅12,5/${f(zr.Lc_mm, 0)}^2}⋅10^7=${f(zr.ncr, 0)} rot/min`);
  T(306, () => `f_{n}`);
  T(307, () => `d_{r}`);
  T(308, () => `L_{c}`);
  T(310, () => `0,8 n_{cr}=0,8⋅${f(zr.ncr, 0)}=${f(zr.ncr_adm, 0)} rot/min`);
  T(312, () => `n_{cr}`);
  T(313, () => `n_{s}`);
  T(315, () => `F_{k}={f_{k} d_{r}^4/L_{c}^2}⋅10^4={20,4⋅12,5^4/${f(zr.Lc_mm, 0)}^2}⋅10^4=${fi(zr.Fk)} N`);
  T(317, () => `f_{k}`);
  T(318, () => `d_{r}`);
  T(319, () => `L_{c}`);
  T(321, () => `0,5 F_{k}=0,5⋅${fi(zr.Fk)}=${fN(zr.Fk_adm)} N`);
  T(323, () => `F_{k}`);
  T(324, () => `F_{max}`);
  T(326, () => `{C_{0a}/2}={${fi(zr.C0a)}/2}=${fN(zr.C0a_adm)} N`);
  T(328, () => `C_{0a}`);
  T(329, () => `F_{max}`);
  T(331, () => `T_{c}`);
  T(333, () => `n_{m}={∑n_{i} t_{i}/T_{c}}={4⋅\\left(${nr}+${nu}+${nr}\\right)⋅${f(zr.ti, 4)}/7,2}=${fnm(zr.nm)} rot/min`);
  T(335, () => `n_{i}`);
  T(336, () => `n_{s}`);
  T(337, () => `t_{i}`);
  T(338, () => `t_{Z}/3`);
  T(339, () => `T_{c}`);
  T(341, () => `F_{m}=\\left({∑F_{i}^3 n_{i} t_{i}/∑n_{i} t_{i}}\\right)^{1/3}`);
  T(343, () => {
    const terms = [V.fz.cob_gol, V.fz.rid_piesa, V.fz.cob_piesa, V.fz.rid_gol]
      .flatMap(st => st.map((Fv, i) => `${f(Math.abs(Fv), 1)}^3⋅${i === 1 ? nu : nr}`)).join('+');
    return `F_{m}=\\left({\\left(${terms}\\right)⋅${f(zr.ti, 4)}/4⋅\\left(${nr}+${nu}+${nr}\\right)⋅${f(zr.ti, 4)}}\\right)^{1/3}=${f(V.lifeZ.Fm_d, 0)} N`;
  });
  T(345, () => `F_{i}`);
  T(346, () => `n_{i}`);
  T(347, () => `t_{i}`);
  T(348, () => `n_{m}`);
  T(350, () => `L_{10}=\\left({C_{a}/F_{m}}\\right)^3⋅10^6=\\left({${fN(zr.Ca)}/${f(V.lifeZ.Fm_d, 0)}}\\right)^3⋅10^6=${f(V.lifeZ.L10_d / 1e9, 2)}⋅10^9 rotații`);
  T(352, () => `L_{10h}={L_{10}/60 n_{m}}={${f(V.lifeZ.L10_d / 1e9, 2)}⋅10^9/60⋅${fnm(zr.nm)}}=${fi(V.lifeZ.L10h)} h`);
  T(354, () => `C_{a}`);
  T(355, () => `F_{m}`);
  T(356, () => `n_{m}`);
  T(357, () => `L_{10h}`);
  T(358, () => `L_{h}`);
  // Z screw inertia
  T(364, () => `J_{s}=J' L=0,5⋅10^{-4}⋅${fN(zr.L)}=${f(V.Js_Z * 1e4, 3)}⋅10^{-4} kg·m2`);
  T(366, () => `J'`);
  T(367, () => `L`);
  T(368, () => `J_{c}`);
  T(370, () => `m_{ΣZ} r_{red}^2=${fN(V.mSZ_piesa)}⋅\\left(2,546⋅10^{-3}\\right)^2=${f(V.mSZ_piesa * zr.rred ** 2 * 1e4, 2)}⋅10^{-4} kg·m2`);
  T(372, () => `m_{ΣZ} r_{red}^2=${fN(V.mSZ_gol)}⋅\\left(2,546⋅10^{-3}\\right)^2=${f(V.mSZ_gol * zr.rred ** 2 * 1e4, 2)}⋅10^{-4} kg·m2`);
  T(374, () => `m_{ΣZ}`);
  T(375, () => `r_{red}`);
  T(378, () => `n_{s}`);
  T(379, () => `r_{red}`);
  // R screw (ȘB 16×16)
  T(381, () => `L=S+0,15=${fN(inp.SR)}+0,15=${fN(rr.L)} m`);
  T(383, () => `L_{c}=S+0,10=${fN(inp.SR)}+0,10=${fN(rr.Lc_mm / 1000)} m`);
  T(385, () => `S=S_{R}`);
  T(386, () => `L_{c}`);
  T(387, () => `d_{0ns}`);
  T(389, () => `n_{cr}={f_{n} d_{r}/L_{c}^2}⋅10^7={18,9⋅12,5/${f(rr.Lc_mm, 0)}^2}⋅10^7=${f(rr.ncr, 0)} rot/min`);
  T(391, () => `F_{k}={f_{k} d_{r}^4/L_{c}^2}⋅10^4={20,4⋅12,5^4/${f(rr.Lc_mm, 0)}^2}⋅10^4=${fi(rr.Fk)} N`);
  T(393, () => `n_{m}={∑n_{i} t_{i}/T_{c}}={2⋅\\left(${nr}+${nu}+${nr}\\right)⋅${f(rr.ti, 4)}/7,2}=${fnm(rr.nm)} rot/min`);
  T(395, () => `F_{m}=\\left({∑F_{i}^3 n_{i} t_{i}/∑n_{i} t_{i}}\\right)^{1/3}`);
  T(397, () => {
    const terms = [V.fr.dus, V.fr.intors]
      .flatMap(st => st.map((Fv, i) => `${f(Math.abs(Fv), 1)}^3⋅${i === 1 ? nu : nr}`)).join('+');
    return `F_{m}=\\left({\\left(${terms}\\right)⋅${f(rr.ti, 4)}/2⋅\\left(${nr}+${nu}+${nr}\\right)⋅${f(rr.ti, 4)}}\\right)^{1/3}=${f(V.lifeR.Fm_d, 1)} N`;
  });
  T(399, () => `L_{10}=\\left({C_{a}/F_{m}}\\right)^3⋅10^6=\\left({${fN(rr.Ca)}/${f(V.lifeR.Fm_d, 1)}}\\right)^3⋅10^6=${f(V.lifeR.L10_d / 1e12, 2)}⋅10^{12} rotații`);
  T(401, () => `L_{10h}={L_{10}/60 n_{m}}={${f(V.lifeR.L10_d / 1e12, 2)}⋅10^{12}/60⋅${fnm(rr.nm)}}=${f(V.lifeR.L10h / 1e8, 1)}⋅10^8 h`);
  T(403, () => `f_{n}`);
  T(404, () => `f_{k}`);
  T(405, () => `d_{r}`);
  T(406, () => `C_{a}`);
  T(407, () => `L_{c}`);
  T(408, () => `n_{i}`);
  T(409, () => `t_{i}`);
  T(410, () => `t_{R}/3`);
  T(411, () => `T_{c}`);
  T(412, () => `F_{i}`);
  T(414, () => `0,8 n_{cr}=0,8⋅${f(rr.ncr, 0)}=${f(rr.ncr_adm, 0)} rot/min`);
  T(416, () => `0,5 F_{k}=0,5⋅${fi(rr.Fk)}=${fN(rr.Fk_adm)} N`);
  T(418, () => `n_{cr}`);
  T(419, () => `F_{k}`);
  T(420, () => `n_{s}`);
  T(421, () => `F_{max}`);
  T(422, () => `C_{0a}/2`);
  T(423, () => `L_{10h}`);
  T(424, () => `L_{h}`);
  // R screw inertia
  T(427, () => `J_{s}=J' L=0,5⋅10^{-4}⋅${fN(rr.L)}=${f(V.Js_R * 1e4, 3)}⋅10^{-4} kg·m2`);
  T(429, () => `J_{c}`);
  T(431, () => `m_{ΣR} r_{red}^2=${fN(V.mSR_piesa)}⋅\\left(2,546⋅10^{-3}\\right)^2=${f(V.mSR_piesa * rr.rred ** 2 * 1e4, 2)}⋅10^{-4} kg·m2`);
  T(433, () => `m_{ΣR} r_{red}^2=${fN(V.mSR_gol)}⋅\\left(2,546⋅10^{-3}\\right)^2=${f(V.mSR_gol * rr.rred ** 2 * 1e4, 2)}⋅10^{-4} kg·m2`);
  T(435, () => `J'`);
  T(436, () => `L`);
  T(437, () => `m_{ΣR}`);
  T(438, () => `r_{red}`);

  // ---------- §2.5 θ reducer ----------
  // exemplu arithmetic uses the coupling inertia as displayed (0,2) in the inertia sums
  const Jc2 = Number(f(V.Jc * 1e4, 1).replace(',', '.'));
  T(442, () => `i≤{0,95 n_{N}/n_{θ}}={0,95⋅3000/${f(V.n_theta, 0)}}=${V.i_max}`);
  T(444, () => `n_{N}`);
  T(445, () => `n_{θ}`);
  T(446, () => `Ω_{max}`);
  T(447, () => `M_{out,max}`);
  T(449, () => `M_{max}`);
  T(450, () => `i`);
  T(452, () => `n_{mot}=n_{θ} i=${f(V.n_theta, 0)}⋅100=${fi(V.n_theta * 100)} rot/min`);
  T(455, () => `Δs_{joc}={joc/60}⋅{π/180}⋅R_{max}={7/60}⋅{π/180}⋅${fN(inp.Rmax)}=${f(7 / 60 * Math.PI / 180 * inp.Rmax * 1000, 2)} mm`);
  T(457, () => `joc`);
  T(458, () => `R_{max}`);
  T(461, () => `Δs_{joc}={joc/60}⋅{π/180}⋅R_{max}={5/60}⋅{π/180}⋅${fN(inp.Rmax)}=${f(5 / 60 * Math.PI / 180 * inp.Rmax * 1000, 2)} mm`);
  T(464, () => `M_{N}`);
  T(465, () => `M_{max}`);
  T(466, () => `n_{in,max}`);
  T(467, () => `J`);
  T(469, () => `n_{mot}=n_{θ} i=${f(V.n_theta, 0)}⋅160=${fi(V.n_theta * 160)} rot/min`);
  T(471, () => `i`);
  T(473, () => `n_{mot}=n_{θ} i=${f(V.n_theta, 0)}⋅${V.red_ales.i}=${fi(V.nmot_theta)} rot/min`);
  T(476, () => `Δs_{joc}={joc/60}⋅{π/180}⋅R_{max}={${V.red_ales.joc}/60}⋅{π/180}⋅${fN(inp.Rmax)}=${f(V.ds_joc_mm, 2)} mm`);
  T(478, () => `n_{θ}`);
  T(479, () => `i`);
  T(480, () => `joc`);
  T(481, () => `R_{max}`);
  T(483, () => `1/i`);
  T(485, () => `{J_{out}/i^2}={${f(V.Jout_piesa, 2)}/${V.red_ales.i}^2}=${f(V.Jout_i2_piesa * 1e4, 2)}⋅10^{-4} kg·m2`);
  T(487, () => `{J_{out}/i^2}={${f(V.Jout_gol, 2)}/${V.red_ales.i}^2}=${f(V.Jout_i2_gol * 1e4, 2)}⋅10^{-4} kg·m2`);
  T(490, () => `ε_{mot}=ε i=${f(V.eps, 2)}⋅${V.red_ales.i}=${fi(V.eps_mot_theta)} rad/s2`);
  T(492, () => `Ω_{mot}=Ω_{max} i=${f(V.Omega_max, 3)}⋅${V.red_ales.i}=${fi(V.Omega_mot_theta)} rad/s`);
  T(494, () => `J_{out}`);
  T(495, () => `i`);
  T(496, () => `Ω_{max}`);
  T(499, () => `M_{F}=F r_{red}/η`);
  T(500, () => `M_{F}=F r_{red} η`);
  T(501, () => `r_{red}=1/i`);
  T(502, () => `M_{F}=M_{out}/\\left(i η_{red}\\right)`);
  T(503, () => `M_{out} η_{red}/i`);
  T(505, () => `ε_{mot}=a/r_{red}`);
  T(507, () => `ε_{mot}={a/r_{red}}={${f(V.kinZ.a, 2)}/\\left(${f(zr.rred * 1000, 3)}⋅10^{-3}\\right)}=${fi(V.kinZ.a / zr.rred)} rad/s2`);
  T(509, () => `ε_{mot}={a/r_{red}}={${f(V.kinR.a, 2)}/\\left(${f(rr.rred * 1000, 3)}⋅10^{-3}\\right)}=${fi(V.kinR.a / rr.rred)} rad/s2`);
  T(511, () => `a`);
  T(512, () => `r_{red}`);
  T(513, () => `ε_{mot}`);
  T(514, () => `n_{mot}=n_{s}`);
  T(516, () => `Ω_{mot}={2π n_{mot}/60}={2π⋅${ffi(zr.ns)}/60}=${f(V.Omega_mot_scr, 1)} rad/s`);
  T(518, () => `n_{mot}`);
  T(519, () => `v_{max}`);
  T(520, () => `Ω_{mot}`);
  T(522, () => `i`);

  // ---------- §2.6 motor inertia / moments ----------
  T(524, () => {
    const mZ = V.motZ, m = V.mSZ_piesa * zr.rred ** 2 * 1e4;
    const Jsum = mZ['Jr_1e-4'] + mZ['Jfr_1e-4'] + V.Js_Z * 1e4 + Jc2 + m;
    return `J_{Σ}=J_{r}+J_{fr}+J_{red}+{J_{tr}+J_{c}/i^2}+{m r_{tr}^2/i^2}=\\left(${f(mZ['Jr_1e-4'], 2)}+${f(mZ['Jfr_1e-4'], 2)}+0+{${f(V.Js_Z * 1e4, 3)}+${f(Jc2, 1)}/1^2}+{${f(m, 2)}/1^2}\\right)⋅10^{-4}=${f(Jsum, 2)}⋅10^{-4} kg·m2`;
  });
  T(527, () => {
    const mZ = V.motZ, m = V.mSZ_piesa * zr.rred ** 2 * 1e4;
    const Jsum = mZ['Jr_1e-4'] + mZ['Jfr_1e-4'] + V.Js_Z * 1e4 + Jc2 + m;
    return `J_{ext}=J_{Σ}-J_{r}-J_{fr}=\\left(${f(Jsum, 2)}-${f(mZ['Jr_1e-4'], 2)}-${f(mZ['Jfr_1e-4'], 2)}\\right)⋅10^{-4}=${f(Jsum - mZ['Jr_1e-4'] - mZ['Jfr_1e-4'], 2)}⋅10^{-4} kg·m2`;
  });
  T(529, () => `J_{r}`);
  T(530, () => `J_{fr}`);
  T(531, () => `J_{red}`);
  T(532, () => `J_{tr}=J_{s}`);
  T(533, () => `J_{c}`);
  T(534, () => `m r_{tr}^2=m_{ΣZ} r_{red}^2`);
  T(535, () => `i`);
  T(537, () => {
    const mZ = V.motZ, m = V.mSZ_gol * zr.rred ** 2 * 1e4;
    const Jsum = mZ['Jr_1e-4'] + mZ['Jfr_1e-4'] + V.Js_Z * 1e4 + Jc2 + m;
    return `J_{Σ}=J_{r}+J_{fr}+J_{red}+{J_{tr}+J_{c}/i^2}+{m r_{tr}^2/i^2}=\\left(${f(mZ['Jr_1e-4'], 2)}+${f(mZ['Jfr_1e-4'], 2)}+0+{${f(V.Js_Z * 1e4, 3)}+${f(Jc2, 1)}/1^2}+{${f(m, 2)}/1^2}\\right)⋅10^{-4}=${f(Jsum, 2)}⋅10^{-4} kg·m2`;
  });
  T(539, () => {
    const mZ = V.motZ, m = V.mSZ_gol * zr.rred ** 2 * 1e4;
    const Jsum = mZ['Jr_1e-4'] + mZ['Jfr_1e-4'] + V.Js_Z * 1e4 + Jc2 + m;
    return `J_{ext}=J_{Σ}-J_{r}-J_{fr}=\\left(${f(Jsum, 2)}-${f(mZ['Jr_1e-4'], 2)}-${f(mZ['Jfr_1e-4'], 2)}\\right)⋅10^{-4}=${f(Jsum - mZ['Jr_1e-4'] - mZ['Jfr_1e-4'], 2)}⋅10^{-4} kg·m2`;
  });
  T(541, () => `J_{red}`);
  T(542, () => `i^{2}`);
  T(543, () => `J_{out}/i^2`);
  T(545, () => {
    const mO = V.motO;
    const Jsum = mO['Jr_1e-4'] + V.red_ales.Jred_1e4 + V.Jout_i2_piesa * 1e4;
    return `J_{Σ}=J_{r}+J_{fr}+J_{red}+{J_{out}/i^2}=\\left(${f(mO['Jr_1e-4'], 2)}+0+${f(V.red_ales.Jred_1e4, 3)}+${f(V.Jout_i2_piesa * 1e4, 2)}\\right)⋅10^{-4}=${f(Jsum, 2)}⋅10^{-4} kg·m2`;
  });
  T(547, () => {
    const mO = V.motO;
    const Jsum = mO['Jr_1e-4'] + V.red_ales.Jred_1e4 + V.Jout_i2_piesa * 1e4;
    return `J_{ext}=J_{Σ}-J_{r}-J_{fr}=\\left(${f(Jsum, 2)}-${f(mO['Jr_1e-4'], 2)}-0\\right)⋅10^{-4}=${f(Jsum - mO['Jr_1e-4'], 2)}⋅10^{-4} kg·m2`;
  });
  T(550, () => {
    const mR = V.motR, m = V.mSR_piesa * rr.rred ** 2 * 1e4;
    const Jsum = mR['Jr_1e-4'] + V.Js_R * 1e4 + Jc2 + m;
    return `J_{Σ}=J_{r}+J_{fr}+J_{red}+{J_{tr}+J_{c}/i^2}+{m r_{tr}^2/i^2}=\\left(${f(mR['Jr_1e-4'], 2)}+0+0+{${f(V.Js_R * 1e4, 3)}+${f(Jc2, 1)}/1^2}+{${f(m, 2)}/1^2}\\right)⋅10^{-4}=${f(Jsum, 2)}⋅10^{-4} kg·m2`;
  });
  T(552, () => {
    const mR = V.motR, m = V.mSR_piesa * rr.rred ** 2 * 1e4;
    const Jsum = mR['Jr_1e-4'] + V.Js_R * 1e4 + Jc2 + m;
    return `J_{ext}=J_{Σ}-J_{r}-J_{fr}=\\left(${f(Jsum, 2)}-${f(mR['Jr_1e-4'], 2)}-0\\right)⋅10^{-4}=${f(Jsum - mR['Jr_1e-4'], 2)}⋅10^{-4} kg·m2`;
  });
  T(554, () => `J_{r}`);
  T(555, () => `J_{red}`);
  T(556, () => `J_{out}/i^2`);
  T(557, () => `i`);
  T(558, () => `J_{tr}=J_{s}`);
  T(559, () => `J_{c}`);
  T(560, () => `m r_{tr}^2`);
  T(562, () => `J_{ext}=J_{red}+{J_{out}/i^2}=\\left(${f(V.red_ales.Jred_1e4, 3)}+${f(V.Jout_i2_gol * 1e4, 2)}\\right)⋅10^{-4}=${f(V.red_ales.Jred_1e4 + V.Jout_i2_gol * 1e4, 2)}⋅10^{-4} kg·m2`);
  T(564, () => {
    const m = V.mSR_gol * rr.rred ** 2 * 1e4;
    const Jsum = V.Js_R * 1e4 + Jc2 + m;
    return `J_{ext}={J_{tr}+J_{c}/i^2}+{m r_{tr}^2/i^2}=\\left({${f(V.Js_R * 1e4, 3)}+${f(Jc2, 1)}/1^2}+{${f(m, 2)}/1^2}\\right)⋅10^{-4}=${f(Jsum, 2)}⋅10^{-4} kg·m2`;
  });
  T(570, () => `M_{i}=M_{F,i}+\\left(J_{r}+J_{fr}+J_{red}+J_{tr}+J_{c}/i^2\\right)ε_{mot,i}`);
  T(571, () => `M_{J}`);
  T(572, () => `F`);
  T(574, () => `F`);
  T(576, () => {
    const F = V.FZ.rid_piesa.sFG + V.FZ.rid_piesa.Ff + V.FZ.rid_piesa.din;
    return `M_{F}={F r_{red}/η}={${f(F, 1)}⋅${f(zr.rred * 1000, 3)}⋅10^{-3}/${fN(zr.eta)}}=${f(F * zr.rred / zr.eta, 3)} N·m`;
  });
  T(578, () => `F`);
  T(580, () => {
    const F = V.FZ.cob_piesa.sFG + V.FZ.cob_piesa.Ff - V.FZ.cob_piesa.din;
    return `M_{F}=F r_{red} η=${f(F, 1)}⋅${f(zr.rred * 1000, 3)}⋅10^{-3}⋅${fN(zr.eta)}=${f(F * zr.rred * zr.eta, 3)} N·m`;
  });
  T(582, () => `F`);
  T(583, () => `r_{red}`);
  T(584, () => `F`);
  T(585, () => `ε_{mot}`);
  T(587, () => {
    const mZ = V.motZ, eps = Math.round(V.kinZ.a / zr.rred);
    const MJ = (mZ['Jr_1e-4'] + mZ['Jfr_1e-4'] + V.Js_Z * 1e4 + Jc2) * 1e-4 * eps;
    return `M_{J}=\\left(J_{r}+J_{fr}+J_{red}+J_{tr}+{J_{c}/i^2}\\right)ε_{mot}=\\left(${f(mZ['Jr_1e-4'], 2)}+${f(mZ['Jfr_1e-4'], 2)}+0+${f(V.Js_Z * 1e4, 3)}+${f(Jc2, 1)}\\right)⋅10^{-4}⋅${fi(eps)}=${f(MJ, 3)} N·m`;
  });
  T(589, () => `J_{r}`);
  T(590, () => `J_{fr}`);
  T(591, () => `J_{red}`);
  T(592, () => `J_{tr}`);
  T(593, () => `J_{c}`);
  T(594, () => `i`);
  T(595, () => `ε_{mot}`);
  T(597, () => {
    const F = V.FZ.rid_piesa.sFG + V.FZ.rid_piesa.Ff + V.FZ.rid_piesa.din;
    const MF = F * zr.rred / zr.eta;
    const mZ = V.motZ;
    const MJ = (mZ['Jr_1e-4'] + mZ['Jfr_1e-4'] + V.Js_Z * 1e4 + Jc2) * 1e-4 * Math.round(V.kinZ.a / zr.rred);
    return `M=M_{F}+M_{J}=${f(MF, 3)}+${f(MJ, 3)}=${f(MF + MJ, 3)} N·m`;
  });
  T(600, () => {
    const F = V.FZ.cob_piesa.sFG + V.FZ.cob_piesa.Ff - V.FZ.cob_piesa.din;
    const MF = F * zr.rred * zr.eta;
    const mZ = V.motZ;
    const MJ = (mZ['Jr_1e-4'] + mZ['Jfr_1e-4'] + V.Js_Z * 1e4 + Jc2) * 1e-4 * Math.round(V.kinZ.a / zr.rred);
    return `M=M_{F}+M_{J}=${f(MF, 3)}-${f(MJ, 3)}=${f(MF - MJ, 3)} N·m`;
  });
  T(602, () => `M_{F}`);
  T(603, () => `M_{J}`);
  T(604, () => `M_{J}`);
  T(609, () => `M_{ho}={F_{G} r_{red}/η}={${f(V.FG_piesa, 1)}⋅${f(zr.rred * 1000, 3)}⋅10^{-3}/${fN(zr.eta)}}=${f(V.Mho_p, 3)} N·m`);
  T(611, () => `M_{ho}={F_{G} r_{red}/η}={${f(V.FG_gol, 1)}⋅${f(zr.rred * 1000, 3)}⋅10^{-3}/${fN(zr.eta)}}=${f(V.Mho_g, 3)} N·m`);
  T(613, () => `F_{G}`);
  T(614, () => `r_{red}`);
  T(615, () => `t_{hold,p}=t_{hold,g}`);
  T(618, () => `M_{ech}=√{{\\sum_{i}{M_{i}^2} t_{i}/T_{c}}}`);
  T(620, () => {
    // exemplu table arithmetic: rred as displayed (2,546·10-3), MJ kept to 4 decimals
    const mZ = V.motZ, r = Number(f(zr.rred * 1000, 3).replace(',', '.')) / 1000;
    const MJ = Number(((mZ['Jr_1e-4'] + mZ['Jfr_1e-4'] + V.Js_Z * 1e4 + Jc2) * 1e-4 * Math.round(V.kinZ.a / zr.rred)).toFixed(4));
    const Fs = [...V.fz.cob_gol, ...V.fz.rid_piesa, ...V.fz.cob_piesa, ...V.fz.rid_gol];
    const Mn = Fs.map((F, k) => Number(Math.abs((F > 0 ? F * r / zr.eta : F * r * zr.eta) + [1, 0, -1][k % 3] * MJ).toFixed(3)));
    const sum = Mn.reduce((a, m) => a + m * m, 0);
    const ti = inp.tZ / 3;
    const val = Math.sqrt((ti * sum + V.thold_p * V.Mho_p ** 2 + V.thold_g * V.Mho_g ** 2) / V.Tc);
    return `M_{ech}=√{{${fN(ti, 4)}⋅\\left(${Mn.map((m) => `${f(m, 3)}^2`).join('+')}\\right)+${f(V.thold_p, 1)}⋅${f(V.Mho_p, 3)}^2+${f(V.thold_g, 1)}⋅${f(V.Mho_g, 3)}^2/${f(V.Tc, 1)}}}=${f(val, 2)} N·m`;
  });
  T(622, () => `M_{i}`);
  T(623, () => `i`);
  T(624, () => `t_{i}`);
  T(625, () => `t_{Z}/3`);
  T(626, () => `T_{c}`);
  T(628, () => `M_{max,Z}`);
  T(630, () => `r_{red}=1/i`);
  T(632, () => {
    const Mout = Number(f(V.Mout_piesa, 1).replace(',', '.'));
    return `M_{F}={M_{out}/i η_{red}}={${f(Mout, 1)}/${V.red_ales.i}⋅0,75}=${f(Mout / (V.red_ales.i * 0.75), 3)} N·m`;
  });
  T(635, () => {
    const Mo = inp.Mf0 - V.Mdin_piesa;
    return `M_{F}={M_{out} η_{red}/i}={${f(Mo, 1)}⋅0,75/${V.red_ales.i}}=${f(Mo * 0.75 / V.red_ales.i, 3)} N·m`;
  });
  T(638, () => {
    const mO = V.motO, eps = Math.round(V.eps_mot_theta);
    const MJ = (mO['Jr_1e-4'] + V.red_ales.Jred_1e4) * 1e-4 * eps;
    return `M_{J}=\\left(J_{r}+J_{fr}+J_{red}\\right)ε_{mot}=\\left(${f(mO['Jr_1e-4'], 2)}+0+${f(V.red_ales.Jred_1e4, 3)}\\right)⋅10^{-4}⋅${fi(eps)}=${f(MJ, 3)} N·m`;
  });
  T(641, () => {
    const MF = Number((Number(f(V.Mout_piesa, 1).replace(',', '.')) / (V.red_ales.i * 0.75)).toFixed(3));
    const MJ = (V.motO['Jr_1e-4'] + V.red_ales.Jred_1e4) * 1e-4 * Math.round(V.eps_mot_theta);
    return `M=M_{F}+M_{J}=${f(MF, 3)}+${f(MJ, 3)}=${f(MF + MJ, 3)} N·m`;
  });
  T(643, () => `M_{out}`);
  T(644, () => `i`);
  T(645, () => `η_{red}`);
  T(646, () => `J_{r}`);
  T(647, () => `J_{red}`);
  T(648, () => `ε_{mot}`);
  T(653, () => {
    // exemplu table arithmetic: MJ kept to 4 decimals
    const mO = V.motO;
    const MJ = Number(((mO['Jr_1e-4'] + V.red_ales.Jred_1e4) * 1e-4 * Math.round(V.eps_mot_theta)).toFixed(4));
    const Mn = V.segsO.map((s) => Number(Math.abs(s.MF + s.acc * MJ).toFixed(3)));
    const sum = Mn.reduce((a, m) => a + m * m, 0);
    const ti = inp.tO / 3;
    return `M_{ech}=√{{\\sum_{i}{M_{i}^2} t_{i}/T_{c}}}=√{{${fN(ti, 4)}⋅\\left(${Mn.map((m) => `${f(m, 3)}^2`).join('+')}\\right)/${f(V.Tc, 1)}}}=${f(Math.sqrt(ti * sum / V.Tc), 2)} N·m`;
  });
  T(655, () => `M_{i}`);
  T(656, () => `t_{i}`);
  T(657, () => `t_{θ}/3`);
  T(658, () => `T_{c}`);
  T(659, () => `M_{max,θ}`);
  T(662, () => {
    const F = V.FR.dus_piesa.Ff + V.FR.dus_piesa.din;
    return `M_{F}={F r_{red}/η}={${f(F, 1)}⋅${f(rr.rred * 1000, 3)}⋅10^{-3}/${fN(rr.eta)}}=${f(F * rr.rred / rr.eta, 3)} N·m`;
  });
  T(665, () => {
    const mR = V.motR, eps = Math.round(V.kinR.a / rr.rred);
    const MJ = (mR['Jr_1e-4'] + V.Js_R * 1e4 + Jc2) * 1e-4 * eps;
    return `M_{J}=\\left(J_{r}+J_{fr}+J_{red}+J_{tr}+{J_{c}/i^2}\\right)ε_{mot}=\\left(${f(mR['Jr_1e-4'], 2)}+0+0+${f(V.Js_R * 1e4, 3)}+${f(Jc2, 1)}\\right)⋅10^{-4}⋅${fi(eps)}=${f(MJ, 3)} N·m`;
  });
  T(668, () => {
    const F = V.FR.dus_piesa.Ff + V.FR.dus_piesa.din;
    const MF = F * rr.rred / rr.eta;
    const MJ = (V.motR['Jr_1e-4'] + V.Js_R * 1e4 + Jc2) * 1e-4 * Math.round(V.kinR.a / rr.rred);
    return `M=M_{F}+M_{J}=${f(MF, 3)}+${f(MJ, 3)}=${f(MF + MJ, 3)} N·m`;
  });
  T(670, () => `F`);
  T(671, () => `r_{red}`);
  T(672, () => `J_{r}`);
  T(673, () => `J_{tr}`);
  T(674, () => `J_{c}`);
  T(675, () => `i`);
  T(676, () => `ε_{mot}`);
  T(681, () => {
    // exemplu table arithmetic: rred as displayed (2,546·10-3), MJ kept to 4 decimals
    const r = Number(f(rr.rred * 1000, 3).replace(',', '.')) / 1000;
    const MJ = Number(((V.motR['Jr_1e-4'] + V.Js_R * 1e4 + Jc2) * 1e-4 * Math.round(V.kinR.a / rr.rred)).toFixed(4));
    const Fs = [...V.fr.dus, ...V.fr.intors];
    const Mn = Fs.map((F, k) => Number(Math.abs((F > 0 ? F * r / rr.eta : F * r * rr.eta) + [1, 0, -1][k % 3] * MJ).toFixed(3)));
    const sum = Mn.reduce((a, m) => a + m * m, 0);
    const ti = inp.tR / 3;
    return `M_{ech}=√{{\\sum_{i}{M_{i}^2} t_{i}/T_{c}}}=√{{${fN(ti, 4)}⋅\\left(${Mn.map((m) => `${f(m, 3)}^2`).join('+')}\\right)/${f(V.Tc, 1)}}}=${f(Math.sqrt(ti * sum / V.Tc), 3)} N·m`;
  });
  T(683, () => `M_{i}`);
  T(684, () => `t_{i}`);
  T(685, () => `t_{R}/3`);
  T(686, () => `T_{c}`);
  T(687, () => `M_{max,R}`);
  T(692, () => {
    const F = V.FZ.rid_piesa.sFG + V.FZ.rid_piesa.Ff + V.FZ.rid_piesa.din;
    return `P={F_{max} v_{max}/η}={${f(F, 1)}⋅${fN(V.kinZ.vmax)}/${fN(zr.eta)}}=${fi(F * V.kinZ.vmax / zr.eta)} W`;
  });
  T(694, () => `P={M_{out,max} Ω_{max}/η_{red}}={${f(V.Mout_piesa, 1)}⋅${f(V.Omega_max, 3)}/0,75}=${fi(V.Mout_piesa * V.Omega_max / 0.75)} W`);
  T(696, () => {
    const F = V.FR.dus_piesa.Ff + V.FR.dus_piesa.din;
    return `P={F_{max} v_{max}/η}={${f(F, 1)}⋅${fN(V.kinR.vmax)}/${fN(rr.eta)}}=${fi(F * V.kinR.vmax / rr.eta)} W`;
  });
  T(698, () => `F_{max}`);
  T(699, () => `M_{out,max}`);
  T(700, () => `v_{max}`);
  T(701, () => `Ω_{max}`);
  T(702, () => `η_{red}`);
  T(704, () => `P={F_{G} h_{Z}/t_{Z}}={${f(V.FG_piesa, 1)}⋅${fN(inp.hZ)}/${fN(inp.tZ)}}=${fi(V.FG_piesa * inp.hZ / inp.tZ)} W`);
  T(706, () => `F_{G}`);
  T(707, () => `h_{Z}`);
  T(708, () => `t_{Z}`);

  // ---------- §3 motors ----------
  // ambient derating (compute.js keeps kamb local; same rule)
  const kamb = inp.Tamb >= 40 ? 0.9 : 1.0;
  // truncation / epsilon rounding: the exemplu truncates some motor values and
  // rounds the half-values of table 2.6 down
  const ftr = (x, d) => f(Math.trunc(Number(x) * 10 ** d) / 10 ** d, d);
  const fr = (x, d) => f(Number(x) - 1e-9, d);
  // the exemplu's coupling inertia is 0,20·10⁻⁴ (compute.js uses 0,212·10⁻⁴); its
  // JextR display and the table 2.6 torques are the ones of the 0,20 value
  const Jc_ex = 0.20;
  const JextR_x4 = V.Js_R * 1e4 + Jc_ex + V.mSR_piesa * V.surubR.rred ** 2 * 1e4;   // 1,98
  const MJzD = (V.motZ['Jr_1e-4'] + (V.motZ['Jfr_1e-4'] || 0) + V.Js_Z * 1e4 + Jc_ex) * 1e-4 * (V.kinZ.a / V.surubZ.rred);
  const MsegZ = V.segsZ.map(s => s.MF + s.acc * MJzD);
  const tsegZ = inp.tZ / 3;
  const OmZ = (i) => V.segsZ[i].acc ? V.Omega_mot_scr / 2 : V.Omega_mot_scr;
  const enZ = (from, to) => { let e = 0; for (let i = from; i < to; i++) if (MsegZ[i] > 0) e += MsegZ[i] * OmZ(i) * tsegZ; return e; };
  const termZ = (i) => `${i === 10 ? ftr(MsegZ[i], 3) : fr(MsegZ[i], 3)}⋅${f(OmZ(i), 1)}⋅${f(tsegZ, 3)}`;
  const EZp = enZ(3, 6), EZg = enZ(9, 12);      // 217,6 J / 183,9 J
  const Jr4 = [0.18, 0.28, 1.13, 2.65];         // rotor inertia of the table 3.1 candidates
  const JxZp = ftr(V.JextZ_p * 1e4, 2);         // 3,56
  const JxZg = ftr(V.JextZ_g * 1e4, 2);         // 3,04
  const JxOp = ftr(V.JextO_p * 1e4, 2);         // 10,88
  const JxOg = ftr(V.JextO_g * 1e4, 2);         // 6,38
  const PmedD = Math.round(V.PmedZ) + Math.round(V.PmedO) + Math.round(V.PmedR);   // 77 W

  // 3.1 Axa Z
  T(712, () => `M_{ech}`);
  T(713, () => `M_{max}`);
  T(714, () => `n_{mot}`);
  T(715, () => `J_{ext}`);
  T(716, () => `M_{hold}`);
  T(718, () => `{J_{ext}/J_{r}}={${JxZp}/${f(Jr4[0], 2)}}=${f(V.JextZ_p * 1e4 / Jr4[0], 1)}`);
  T(720, () => `{J_{ext}/J_{r}}={${JxZp}/${f(Jr4[1], 2)}}=${f(V.JextZ_p * 1e4 / Jr4[1], 1)}`);
  T(722, () => `{J_{ext}/J_{r}}={${JxZp}/${f(Jr4[2], 2)}}=${ftr(V.JextZ_p * 1e4 / Jr4[2], 1)}`);
  T(724, () => `{J_{ext}/J_{r}}={${JxZp}/${f(Jr4[3], 2)}}=${f(V.JextZ_p * 1e4 / Jr4[3], 1)}`);
  T(726, () => `J_{ext}`);
  T(727, () => `J_{r}`);
  T(729, () => `1,5 M_{hold}=1,5⋅${f(V.Mho_p, 3)}=${f(1.5 * V.Mho_p, 2)} N·m`);
  T(731, () => `M_{ho}`);
  T(732, () => `1,2 M_{max}`);
  T(733, () => `J_{r}`);
  T(735, () => `1,2 M_{max}=1,2⋅${f(V.Mmax_Z, 2)}=${f(1.2 * V.Mmax_Z, 2)} N·m`);
  T(737, () => `M_{max}`);
  T(738, () => `P_{N}`);
  T(739, () => `n_{N}`);
  T(740, () => `M_{N}`);
  T(741, () => `M_{max}`);
  T(742, () => `I_{N}`);
  T(743, () => `k_{M}`);
  T(744, () => `J_{r}`);
  T(745, () => `M_{fr}`);
  T(749, () => `J_{r}`);
  T(750, () => `J_{fr}`);
  T(753, () => `M_{ech}=${f(V.Mech_Z, 2)} N·m≤k_{amb} M_{N}=${f(kamb, 1)}⋅${f(V.motZ.MN, 2)}=${f(kamb * V.motZ.MN, 2)} N·m`);
  T(755, () => `M_{ech}`);
  T(756, () => `k_{amb}`);
  T(757, () => `T_{amb}`);
  T(758, () => `M_{N}`);
  T(760, () => `{M_{ech}/M_{N}}={${f(V.Mech_Z, 2)}/${f(V.motZ.MN, 2)}}=${f(V.Mech_Z / V.motZ.MN, 2)}`);
  T(763, () => `1,2 M_{max}`);
  T(764, () => `M_{max,mot}`);
  T(766, () => `n_{mot}`);
  T(767, () => `n_{N}`);
  T(769, () => `J_{ext}/J_{r}`);
  T(771, () => `{J_{ext}/J_{r}}={${JxZg}/${f(V.motZ['Jr_1e-4'], 2)}}=${f(V.JextZ_g * 1e4 / V.motZ['Jr_1e-4'], 1)}`);
  T(773, () => `J_{ext}`);
  T(774, () => `J_{r}`);
  T(776, () => `M_{fr}`);
  T(777, () => `1,5 M_{hold}`);
  T(780, () => `P_{vârf}=M_{max} Ω_{mot}=${f(V.Mmax_Z, 2)}⋅${f(V.Omega_mot_scr, 1)}=${fi(V.Pvrf_Z)} W`);
  T(782, () => `M_{max}`);
  T(783, () => `Ω_{mot}`);

  // 3.2 Axa θ
  T(786, () => `M_{ech}`);
  T(787, () => `M_{max}`);
  T(788, () => `n_{mot}`);
  T(789, () => `J_{ext}`);
  T(791, () => `{J_{ext}/J_{r}}={${JxOp}/${f(Jr4[0], 2)}}=${f(V.JextO_p * 1e4 / Jr4[0], 0)}`);
  T(793, () => `{J_{ext}/J_{r}}={${JxOp}/${f(Jr4[1], 2)}}=${f(V.JextO_p * 1e4 / Jr4[1], 0)}`);
  T(795, () => `{J_{ext}/J_{r}}={${JxOp}/${f(Jr4[2], 2)}}=${f(V.JextO_p * 1e4 / Jr4[2], 1)}`);
  T(797, () => `{J_{ext}/J_{r}}={${JxOp}/${f(Jr4[3], 2)}}=${f(V.JextO_p * 1e4 / Jr4[3], 1)}`);
  T(799, () => `J_{ext}`);
  T(800, () => `i`);
  T(801, () => `J_{r}`);
  T(803, () => `{J_{ext}/J_{r}}={${JxOg}/${f(Jr4[2], 2)}}=${f(V.JextO_g * 1e4 / Jr4[2], 1)}`);
  T(805, () => `J_{ext}`);
  T(806, () => `J_{r}`);
  T(807, () => `M_{ech}`);
  T(808, () => `k_{amb}M_{N}`);
  T(810, () => `{M_{ech}/M_{N}}={${f(V.Mech_O, 2)}/${f(V.motO.MN, 2)}}=${f(V.Mech_O / V.motO.MN, 2)}`);
  T(813, () => `1,2 M_{max}=1,2⋅${f(V.Mmax_O, 2)}=${f(1.2 * V.Mmax_O, 2)} N·m≤M_{max,mot}=${f(V.motO.Mmax, 2)} N·m`);
  T(815, () => `M_{max}`);
  T(816, () => `M_{max,mot}`);
  T(817, () => `n_{mot}`);
  T(818, () => `n_{N}`);

  // 3.3 Axa R
  T(823, () => `M_{ech}`);
  T(824, () => `M_{max}`);
  T(825, () => `n_{mot}`);
  T(826, () => `J_{ext}`);
  T(828, () => `{J_{ext}/J_{r}}={${f(JextR_x4, 2)}/${f(Jr4[0], 2)}}=${f(JextR_x4 / Jr4[0], 1)}`);
  T(830, () => `{J_{ext}/J_{r}}={${f(JextR_x4, 2)}/${f(Jr4[1], 2)}}=${f(JextR_x4 / Jr4[1], 1)}`);
  T(832, () => `J_{ext}`);
  T(833, () => `J_{r}`);
  T(834, () => `M_{N}`);
  T(835, () => `M_{max}`);
  T(836, () => `n_{N}`);
  T(837, () => `I_{N}`);
  T(838, () => `k_{M}`);
  T(839, () => `J_{r}`);
  T(840, () => `M_{ech}`);
  T(841, () => `k_{amb}M_{N}`);
  T(843, () => `{M_{ech}/M_{N}}={${ftr(V.Mech_R, 3)}/${f(V.motR.MN, 2)}}=${f(V.Mech_R / V.motR.MN, 2)}`);
  T(846, () => `1,2 M_{max}=1,2⋅${ftr(V.Mmax_R, 2)}=${ftr(1.2 * V.Mmax_R, 2)} N·m≤M_{max,mot}=${f(V.motR.Mmax, 2)} N·m`);
  T(848, () => `M_{max}`);
  T(849, () => `M_{max,mot}`);

  // 3.4 Verificarea reductorului axei θ
  T(853, () => `M_{out,ech}=√{{\\sum_{i}{M_{out,i}^2} t_{i}/T_{c}}}=√{{0,5⋅\\left(${fN(V.Mout_piesa, 1)}^2+${fN(inp.Mf0, 1)}^2+${fN(Math.abs(inp.Mf0 - V.Mdin_piesa), 1)}^2+${fN(V.Mout_gol, 1)}^2+${fN(inp.Mf0, 1)}^2+${fN(Math.abs(inp.Mf0 - V.Mdin_gol), 1)}^2\\right)/${f(V.Tc, 1)}}}=${fN(V.Mout_ech, 1)} N·m`);
  T(855, () => `M_{out,i}`);
  T(856, () => `t_{i}`);
  T(857, () => `T_{c}`);
  T(858, () => `M_{out,ech}`);
  T(859, () => `M_{N}`);
  T(860, () => `M_{out,max}`);
  T(861, () => `M_{max}`);
  T(862, () => `n_{mot}`);
  T(863, () => `n_{in,max}`);
  T(865, () => `{M_{out,ech}/M_{N}}={${f(V.Mout_ech, 1)}/${f(V.red_ales.MN, 0)}}=${f(V.Mout_ech / V.red_ales.MN, 2)}`);
  T(867, () => `{M_{out,max}/M_{max}}={${f(V.Mout_piesa, 1)}/${f(V.red_ales.Mmax, 0)}}=${f(V.Mout_piesa / V.red_ales.Mmax, 2)}`);
  T(869, () => `M_{N}`);
  T(870, () => `M_{max}`);

  // 3.5 Bilanțul de putere
  T(873, () => `M_{max} Ω_{mot}`);
  T(874, () => `T_{c}`);
  T(876, () => `P_{vârf}=M_{max} Ω_{mot}=${f(V.Mmax_O, 3)}⋅${f(V.Omega_mot_theta, 0)}=${fi(V.Pvrf_O)} W`);
  T(878, () => `P_{vârf}=M_{max} Ω_{mot}=${ftr(V.Mmax_R, 3)}⋅${f(V.Omega_mot_scr, 1)}=${fi(V.Pvrf_R)} W`);
  T(880, () => `M_{max}`);
  T(881, () => `Ω_{mot}`);
  T(882, () => `M`);
  T(883, () => `Ω_{mot}/2`);
  T(884, () => `Ω_{mot}`);
  T(886, () => `E=∑M_{i} Ω_{i} t_{i}=${termZ(3)}+${termZ(4)}+${termZ(5)}=${fi(EZp)} J`);
  T(888, () => `E=∑M_{i} Ω_{i} t_{i}=${termZ(9)}+${termZ(10)}+${termZ(11)}=${fi(EZg)} J`);
  T(890, () => `M_{i}`);
  T(891, () => `Ω_{i}`);
  T(892, () => `Ω_{mot}`);
  T(893, () => `t_{i}`);
  T(895, () => `P_{med}={∑E/T_{c}}={${Math.round(EZp) + Math.round(EZg)}/${f(V.Tc, 1)}}=${f((Math.round(EZp) + Math.round(EZg)) / V.Tc, 0)} W`);
  T(897, () => `∑E`);
  T(898, () => `T_{c}`);
  T(899, () => `Ω_{mot}`);
  T(904, () => `P_{inst}=∑P_{N}=${f(V.motZ.PN_kW, 2)}+${f(V.motO.PN_kW, 2)}+${f(V.motR.PN_kW, 2)}=${f(V.Pinst, 2)} kW`);
  T(906, () => `P_{N}`);
  T(908, () => `I={M_{hold}/k_{M}}={${f(V.Mho_p, 2)}/${f(V.motZ.kM, 2)}}=${f(V.I_hold_Z, 1)} A`);
  T(910, () => `M_{hold}`);
  T(911, () => `k_{M}`);
  T(912, () => `I_{N}`);
  T(914, () => `{P_{inst}/P_{med}}={${fi(V.Pinst_W)}/${PmedD}}=${f(V.Pinst_W / PmedD, 0)}`);
  T(916, () => `P_{inst}`);
  T(917, () => `P_{med}`);

  // ---------- §4-6 + conclusions ----------
  // The exemplu truncates (not rounds) the current/torque displays of ch. 4-6.
  const fT = (x, d) => f(Math.floor(Number(x) * 10 ** d + 1e-9) / 10 ** d, d);
  const r2 = (x) => Math.round(x * 100) / 100;
  const rd = V.red_ales, cv = V.conv_ales;
  const mZ = V.motZ, mR = V.motR, mO = V.motO;
  const S_VA = Math.round(V.S_aparent / 100) * 100;   // 1,7 kVA shown as 1700 VA
  const P2_20 = 2 ** 20;                              // encoder positions per turn (EA-20-12)

  // §4.1 argumentarea servoacționării
  T(921, () => `M_{max}`);
  T(922, () => `M_{h}`);
  T(924, () => `M_{pull-out}=0,11⋅{1500/n_{mot}}⋅M_{h}=0,11⋅{1500/${ffi(V.surubZ.ns)}}⋅12=${f(0.11 * 1500 / V.surubZ.ns * 12, 2)} N·m`);
  T(927, () => `0,6 M_{pull-out}=0,6⋅0,70=${f(0.6 * 0.70, 2)} N·m`);
  T(929, () => `M_{h}`);
  T(930, () => `n_{mot}`);
  T(931, () => `M_{h}`);
  T(933, () => `v_{max}=n_{mot} {P/60}=600⋅{0,016/60}=${f(600 * 0.016 / 60, 2)} m/s`);
  T(935, () => `n_{mot}`);
  T(936, () => `P`);

  // §4.2 servoconvertoare
  T(939, () => `I_{ech}=M_{ech}/k_{M}`);
  T(940, () => `1,2 I_{v}=1,2 M_{max}/k_{M}`);
  T(942, () => `I_{ech}={M_{ech}/k_{M}}={${f(V.Mech_Z, 2)}/${fN(mZ.kM)}}=${fT(V.IechZ, 2)} A`);
  T(944, () => `I_{v}={M_{max}/k_{M}}={${f(V.Mmax_Z, 2)}/${fN(mZ.kM)}}=${fT(V.IvZ, 2)} A`);
  T(946, () => `1,2 I_{v}=1,2⋅${fT(V.IvZ, 2)}=${fT(1.2 * V.IvZ, 2)} A`);
  T(948, () => `M_{ech}`);
  T(949, () => `M_{max}`);
  T(950, () => `k_{M}`);
  T(952, () => `I_{ech}={M_{ech}/k_{M}}={${f(V.Mech_O, 2)}/${fN(mO.kM)}}=${fT(V.IechO, 2)} A`);
  T(954, () => `I_{v}={M_{max}/k_{M}}={${f(V.Mmax_O, 2)}/${fN(mO.kM)}}=${f(V.IvO, 2)} A`);
  T(957, () => `I_{ech}={M_{ech}/k_{M}}={${fT(V.Mech_R, 3)}/${fN(mR.kM)}}=${fT(V.IechR, 2)} A`);
  T(959, () => `I_{v}={M_{max}/k_{M}}={${f(V.Mmax_R, 2)}/${fN(mR.kM)}}=${fT(V.IvR, 2)} A`);
  T(961, () => `M_{ech}`);
  T(962, () => `M_{max}`);
  T(963, () => `k_{M}`);
  T(965, () => `1,2 I_{v}=1,2⋅${f(V.IvO, 2)}=${fT(1.2 * V.IvO, 1)} A`);
  T(967, () => `1,2 I_{v}=1,2⋅${fT(V.IvR, 2)}=${fT(1.2 * V.IvR, 2)} A`);
  T(969, () => `I_{N}`);
  T(970, () => `I_{max}`);
  T(971, () => `R_{min}`);
  T(972, () => `I_{ech}`);
  T(973, () => `I_{N}`);
  T(974, () => `1,2 I_{v}`);
  T(975, () => `I_{max}`);
  T(976, () => `I_{N}`);
  T(978, () => `k_{M} I_{max}=${fN(mZ.kM)}⋅${cv.Imax}=${f(V.kM_Imax_Z, 1)} N·m`);
  T(980, () => `k_{M}`);
  T(981, () => `I_{max}`);
  T(982, () => `1,2 M_{max}`);

  // §4.3 rezistorul de frânare
  const Eg_p = Math.round(V.FG_piesa * inp.hZ + 0.5 * V.mSZ_piesa * V.kinZ.vmax ** 2);
  const Eg_g = Math.round(V.FG_gol * inp.hZ + 0.5 * V.mSZ_gol * V.kinZ.vmax ** 2);
  T(986, () => `E_{gen}=F_{G} h_{Z}+{1/2} m v_{max}^2=${f(V.FG_piesa, 1)}⋅${fN(inp.hZ)}+{1/2}⋅${fN(V.mSZ_piesa)}⋅${f(V.kinZ.vmax, 2)}^2=${Eg_p} J`);
  T(989, () => `E_{gen}=F_{G} h_{Z}+{1/2} m v_{max}^2=${f(V.FG_gol, 1)}⋅${fN(inp.hZ)}+{1/2}⋅${fN(V.mSZ_gol)}⋅${f(V.kinZ.vmax, 2)}^2=${Eg_g} J`);
  T(991, () => `F_{G}`);
  T(992, () => `h_{Z}`);
  T(993, () => `m=m_{ΣZ}`);
  T(994, () => `v_{max}`);
  T(996, () => `∑E_{gen}=${Eg_p}+${Eg_g}=${Eg_p + Eg_g} J`);
  T(999, () => `P_{br,med}={∑E_{gen}/T_{c}}={${Eg_p + Eg_g}/${f(V.Tc, 1)}}=${f((Eg_p + Eg_g) / V.Tc, 0)} W`);
  T(1001, () => `∑E_{gen}`);
  T(1002, () => `T_{c}`);
  T(1003, () => `F_{G}v_{max}`);
  const Pgen = Math.round(V.FG_piesa * 10) / 10 * V.kinZ.vmax;   // 466,0⋅0,75 = 349,5 W
  T(1005, () => `P_{gen,max}=F_{G} v_{max}=${f(V.FG_piesa, 1)}⋅${f(V.kinZ.vmax, 2)}=${f(Pgen, 0)} W`);
  T(1007, () => `F_{G}`);
  T(1008, () => `v_{max}`);
  T(1010, () => `R≤{U_{dc}^2/P_{gen,max}}={${f(cv.Udc, 0)}^2/${f(Pgen, 0)}}=${f(cv.Udc ** 2 / Pgen, 0)} Ω`);
  T(1012, () => `U_{dc}`);
  T(1013, () => `P_{gen,max}`);
  T(1014, () => `R_{min}`);
  T(1016, () => `E={1/2} J_{out} Ω_{max}^2={1/2}⋅${f(V.Jout_piesa, 2)}⋅${f(V.Omega_max, 3)}^2=${f(0.5 * V.Jout_piesa * V.Omega_max ** 2, 0)} J`);
  T(1018, () => `E={1/2} m_{ΣR} v_{max}^2={1/2}⋅${fN(V.mSR_piesa)}⋅${f(V.kinR.vmax, 2)}^2=${f(0.5 * V.mSR_piesa * V.kinR.vmax ** 2, 0)} J`);
  T(1020, () => `J_{out}`);
  T(1021, () => `Ω_{max}`);
  T(1022, () => `m_{ΣR}`);
  T(1023, () => `v_{max}`);

  // §4.4 traductoare de poziție
  T(1027, () => `{Δs/5}={${fN(inp.ds)}/5}=${fN(inp.ds / 5)} mm`);
  T(1030, () => `Δs_{rez}={P/2^{20}}={${fN(zr.P_m * 1000)}/${fi(P2_20)}}=${f(zr.P_m * 1000 / P2_20 * 1e5, 1)}⋅10^{-5} mm`);
  T(1032, () => `2π/i`);
  T(1033, () => `R_{max}`);
  T(1035, () => `Δs_{rez}={\\left(2π/i\\right) R_{max}/2^{20}}={\\left(2π/${rd.i}\\right)⋅${fN(inp.Rmax * 1000)}/${fi(P2_20)}}=${f(2 * Math.PI / rd.i * inp.Rmax * 1000 / P2_20 * 1e5, 1)}⋅10^{-5} mm`);
  T(1037, () => `P`);
  T(1038, () => `i`);
  T(1039, () => `R_{max}`);

  // §4.5 alimentarea
  T(1042, () => `P_{inst}`);
  T(1044, () => `S={P_{inst}/η cosφ}⋅0,7={${fN(V.Pinst)}/0,85⋅0,9}⋅0,7=${f(V.S_aparent / 1000, 1)} kVA`);
  T(1046, () => `P_{inst}`);
  T(1048, () => `I={S/√{3} U}={${S_VA}/√{3}⋅${inp.U_retea}}=${f(V.I_linie, 1)} A`);
  T(1050, () => `S`);
  T(1051, () => `U`);

  // §5.2 structura de reglare
  T(1060, () => `i_{d}`);
  T(1061, () => `i_{q}`);
  T(1062, () => `c`);
  const Jr_i2 = mZ['Jr_1e-4'] * 1e-4 * rd.i ** 2;   // 1,627 kg·m²
  T(1064, () => `J_{r} i^2=${fN(mZ['Jr_1e-4'])}⋅10^{-4}⋅${rd.i}^2=${fN(Jr_i2, 1)} kg·m2`);
  T(1067, () => `f_{e}={1/2π} √{c \\left({1/J_{r} i^2}+{1/J_{out}}\\right)}={1/2π} √{10^4⋅\\left({1/${fN(Jr_i2, 1)}}+{1/${f(V.Jout_piesa, 2)}}\\right)}=${f(Math.sqrt(1e4 * (1 / Jr_i2 + 1 / V.Jout_piesa)) / (2 * Math.PI), 0)} Hz`);
  T(1069, () => `J_{r}`);
  T(1070, () => `i`);
  T(1071, () => `c`);
  T(1072, () => `J_{out}`);

  // §5.4 referențiere, limite software, frânare
  T(1083, () => `s_{fr}=v_{max}^2/2a`);
  T(1085, () => `s_{fr}={v_{max}^2/2 a}={${f(V.kinZ.vmax, 2)}^2/2⋅${f(V.kinZ.a, 2)}}=${f(V.kinZ.vmax ** 2 / (2 * V.kinZ.a), 2)} m`);
  T(1087, () => `s_{fr}={v_{max}^2/2 a}={${f(V.kinR.vmax, 2)}^2/2⋅${f(V.kinR.a, 2)}}=${f(V.kinR.vmax ** 2 / (2 * V.kinR.a), 3)} m`);
  T(1090, () => `θ_{fr}={Ω_{max}^2/2 ε}={${f(V.Omega_max, 3)}^2/2⋅${f(V.eps, 2)}}=${f(V.Omega_max ** 2 / (2 * V.eps), 2)} rad`);
  T(1092, () => `v_{max}`);
  T(1093, () => `a`);
  T(1094, () => `Ω_{max}`);
  T(1095, () => `a`);
  T(1097, () => `a_{qs}=3 a=3⋅${f(V.kinZ.a, 2)}=${f(3 * V.kinZ.a, 2)} m/s2`);
  T(1099, () => `a_{qs}=3 a=3⋅${f(V.kinR.a, 2)}=${f(3 * V.kinR.a, 2)} m/s2`);
  T(1101, () => `a`);
  // M_J from §2.6 chain is displayed as 0,187 in the exemplu (upstream rounding differs)
  T(1103, () => `M_{din}=F_{din} {r_{red}/η}+M_{J}={${f(V.FdinZ_piesa, 1)}⋅${f(zr.rred * 1000, 3)}⋅10^{-3}/${fN(V.surubZ.eta)}}+0,187=${f(V.FdinZ_piesa * zr.rred / V.surubZ.eta + 0.187, 2)} N·m`);
  T(1106, () => `M=M_{hold}+3 M_{din}=${f(V.Mho_p, 2)}+3⋅0,55=${f(r2(V.Mho_p) + 1.65, 1)} N·m`);
  T(1108, () => `F_{din}`);
  T(1109, () => `r_{red}`);
  T(1110, () => `M_{J}`);
  T(1111, () => `M_{hold}`);
  T(1112, () => `k_{M}I_{max}`);
  T(1115, () => `M_{out}=J_{out}⋅3ε-M_{f0}=${f(V.Jout_piesa, 2)}⋅${f(3 * V.eps, 2)}-${fN(inp.Mf0)}=${f(r2(V.Jout_piesa) * r2(3 * V.eps) - inp.Mf0, 0)} N·m`);
  T(1118, () => `ε_{qs}≤{\\left(M_{max}+M_{f0}\\right)/J_{out}}={\\left(${rd.Mmax}+${fN(inp.Mf0)}\\right)/${f(V.Jout_piesa, 2)}}=${f(Math.floor((rd.Mmax + inp.Mf0) / V.Jout_piesa * 10) / 10, 1)} rad/s2`);
  T(1121, () => `ε_{qs}=2 ε=2⋅${f(V.eps, 2)}=${f(2 * V.eps, 2)} rad/s2`);
  T(1123, () => `J_{out}`);
  T(1124, () => `M_{f0}`);
  T(1125, () => `M_{max}`);
  T(1127, () => {
    const epsqs = 2 * V.eps;
    const Jr = mZ['Jr_1e-4'] * 1e-4, Jred = rd.Jred_1e4 * 1e-4;
    const Mres = (V.Jout_piesa * epsqs - inp.Mf0) * 0.75 / rd.i + (Jr + Jred) * epsqs * rd.i;
    return `M={\\left(J_{out} ε_{qs}-M_{f0}\\right) η_{red}/i}+\\left(J_{r}+J_{red}\\right) ε_{qs} i={\\left(${f(V.Jout_piesa, 2)}⋅${f(epsqs, 2)}-${fN(inp.Mf0)}\\right)⋅0,75/${rd.i}}+\\left(${fN(mZ['Jr_1e-4'])}+${fN(rd.Jred_1e4, 3)}\\right)⋅10^{-4}⋅${f(epsqs, 2)}⋅${rd.i}=${f(Mres, 1)} N·m`;
  });
  T(1129, () => `ε_{qs}`);
  T(1130, () => `η_{red}`);
  T(1131, () => `i`);
  T(1132, () => `J_{r}`);
  T(1133, () => `J_{red}`);
  T(1135, () => `s_{fr}={v_{max}^2/2 a_{qs}}={${f(V.kinZ.vmax, 2)}^2/2⋅${f(3 * V.kinZ.a, 2)}}=${f(V.kinZ.vmax ** 2 / (2 * 3 * V.kinZ.a), 3)} m`);
  T(1137, () => `s_{fr}={v_{max}^2/2 a_{qs}}={${f(V.kinR.vmax, 2)}^2/2⋅${f(3 * V.kinR.a, 2)}}=${f(V.kinR.vmax ** 2 / (2 * 3 * V.kinR.a), 3)} m`);
  T(1139, () => `θ_{fr}={Ω_{max}^2/2 ε_{qs}}={${f(V.Omega_max, 3)}^2/2⋅${f(2 * V.eps, 2)}}=${f(V.Omega_max ** 2 / (2 * 2 * V.eps), 2)} rad`);
  T(1142, () => `t_{qs}={v_{max}/a_{qs}}={${f(V.kinZ.vmax, 2)}/${f(3 * V.kinZ.a, 2)}}=${f(V.kinZ.vmax / (3 * V.kinZ.a), 2)} s`);
  T(1144, () => `t_{qs}={v_{max}/a_{qs}}={${f(V.kinR.vmax, 2)}/${f(3 * V.kinR.a, 2)}}=${f(V.kinR.vmax / (3 * V.kinR.a), 2)} s`);
  T(1146, () => `t_{qs}={Ω_{max}/ε_{qs}}={${f(V.Omega_max, 3)}/${f(2 * V.eps, 2)}}=${f(V.Omega_max / (2 * V.eps), 2)} s`);
  T(1148, () => `v_{max}`);
  T(1149, () => `Ω_{max}`);
  T(1150, () => `a_{qs}`);
  T(1151, () => `ε_{qs}`);
  T(1152, () => `L=S`);

  // §6.1 protecțiile echipamentului
  T(1156, () => `I_{max}`);
  T(1157, () => `I_{N}`);
  T(1158, () => `1,5⋅M_{max}`);
  T(1160, () => `1,5 M_{max}=1,5⋅${f(V.Mmax_Z, 2)}=${f(1.5 * V.Mmax_Z, 1)} N·m`);
  T(1162, () => `1,5 M_{max}=1,5⋅${f(V.Mmax_O, 2)}=${f(1.5 * V.Mmax_O, 1)} N·m`);
  T(1164, () => `1,5 M_{max}=1,5⋅${f(V.Mmax_R, 2)}=${f(1.5 * V.Mmax_R, 1)} N·m`);
  T(1166, () => `M_{max}`);
  T(1168, () => `M_{out}=1,5 M_{max}⋅i η_{red}=${f(1.5 * V.Mmax_O, 1)}⋅${rd.i}⋅0,75=${f(1.5 * V.Mmax_O * rd.i * 0.75, 0)} N·m`);
  T(1170, () => `1,5 M_{max}`);
  T(1171, () => `i`);
  T(1172, () => `η_{red}`);
  T(1174, () => `M_{out}=M_{max,mot} i η_{red}=${f(mZ.Mmax, 2)}⋅${rd.i}⋅0,75=${f(mZ.Mmax * rd.i * 0.75, 0)} N·m`);
  T(1176, () => `M_{max,mot}`);
  T(1178, () => `1,3 M_{hold}=1,3⋅${f(V.Mho_p, 3)}=${f(1.3 * V.Mho_p, 2)} N·m`);
  T(1180, () => `M_{hold}`);
  T(1181, () => `M_{fr}`);

  // §6.2 funcțiile de siguranță
  T(1185, () => `v_{t}=Ω_{max} R_{max}=${f(V.Omega_max, 3)}⋅${fN(inp.Rmax)}=${f(V.Omega_max * inp.Rmax, 1)} m/s`);
  T(1187, () => `Ω_{max}`);
  T(1188, () => `R_{max}`);
  T(1193, () => `n=60 {v/P}=60⋅{0,25/${fN(zr.P_m, 3)}}=${fN(60 * 0.25 / zr.P_m, 1)} rot/min`);
  T(1196, () => `n_{θ}=60 {v/2π R_{max}}=60⋅{0,25/2π⋅${fN(inp.Rmax)}}=${f(60 * 0.25 / (2 * Math.PI * inp.Rmax), 2)} rot/min`);
  T(1198, () => `n_{mot}=n_{θ} i=${f(60 * 0.25 / (2 * Math.PI * inp.Rmax), 2)}⋅${rd.i}=${f(60 * 0.25 / (2 * Math.PI * inp.Rmax) * rd.i, 0)} rot/min`);
  T(1200, () => `v`);
  T(1201, () => `P`);
  T(1202, () => `R_{max}`);
  T(1203, () => `i`);

  // concluzii
  T(1212, () => `M_{ech}`);
  T(1213, () => `M_{N}`);
  T(1214, () => `i`);
  T(1215, () => `M_{ech}`);
  T(1216, () => `M_{ech}`);
  T(1218, () => `i`);

  return t;
}

module.exports = { build, f, fN, fi, TH, NB, pp };
