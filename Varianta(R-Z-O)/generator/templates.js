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
  T(128, () => `t_{min} = max √{{9 Δθ R_{max}/2 a_{adm}}}, {3 Δθ/2}√{{R_{max}/a_{adm}}} = max √{{9⋅${f(V.dTheta,3)}⋅${fN(inp.Rmax)}/2⋅${fN(inp.aadm)}}}, {3⋅${f(V.dTheta,3)}/2}√{{${fN(inp.Rmax)}/${fN(inp.aadm)}}} = ${f(V.tminO,2)} s`);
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
  T(177, () => `m_{R} r_{R}^2`);
  T(178, () => `\\left(m_{g}+m_{p}\\right) R_{max}^2`);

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
  T(226, () => `F=s F_{G}+F_{f}+F_{din}=+1⋅${f(V.FG_piesa,1)}+${fN(V.FfZ)}+${f(V.FdinZ_piesa,1)}=${f(V.FZ.rid_piesa.sFG + V.FfZ + V.FdinZ_piesa,1)} N`);
  T(229, () => `F=s F_{G}+F_{f}-F_{din}=-1⋅${f(V.FG_piesa,1)}+${fN(V.FfZ)}-${f(V.FdinZ_piesa,1)}=${f(-V.FG_piesa + V.FfZ - V.FdinZ_piesa,1)} N`);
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
  T(282, () => `r_{red}={P/2π}={0,016/2π}=${f(zr.rred * 1000, 3)}⋅10-3 m`);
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
  T(333, () => `n_{m}={∑n_{i} t_{i}/T_{c}}={4⋅${nr}+${nu}+${nr}⋅${f(zr.ti, 4)}/7,2}=${fnm(zr.nm)} rot/min`);
  T(335, () => `n_{i}`);
  T(336, () => `n_{s}`);
  T(337, () => `t_{i}`);
  T(338, () => `t_{Z}/3`);
  T(339, () => `T_{c}`);
  T(341, () => `F_{m}={∑F_{i}^3 n_{i} t_{i}/∑n_{i} t_{i}}^1/3`);
  T(343, () => {
    const terms = [V.fz.cob_gol, V.fz.rid_piesa, V.fz.cob_piesa, V.fz.rid_gol]
      .flatMap(st => st.map((Fv, i) => `${f(Math.abs(Fv), 1)}^3⋅${i === 1 ? nu : nr}`)).join('+');
    return `F_{m}={${terms}⋅${f(zr.ti, 4)}/4⋅${nr}+${nu}+${nr}⋅${f(zr.ti, 4)}}^1/3=${f(V.lifeZ.Fm_d, 0)} N`;
  });
  T(345, () => `F_{i}`);
  T(346, () => `n_{i}`);
  T(347, () => `t_{i}`);
  T(348, () => `n_{m}`);
  T(350, () => `L_{10}={C_{a}/F_{m}}^3⋅10^6={${fN(zr.Ca)}/${f(V.lifeZ.Fm_d, 0)}}^3⋅10^6=${f(V.lifeZ.L10_d / 1e9, 2)}⋅10^9 rotații`);
  T(352, () => `L_{10h}={L_{10}/60 n_{m}}={${f(V.lifeZ.L10_d / 1e9, 2)}⋅10^9/60⋅${fnm(zr.nm)}}=${fi(V.lifeZ.L10h)} h`);
  T(354, () => `C_{a}`);
  T(355, () => `F_{m}`);
  T(356, () => `n_{m}`);
  T(357, () => `L_{10h}`);
  T(358, () => `L_{h}`);
  // Z screw inertia
  T(364, () => `J_{s}=J' L=0,5⋅10-4⋅${fN(zr.L)}=${f(V.Js_Z * 1e4, 3)}⋅10-4 kg·m2`);
  T(366, () => `J'`);
  T(367, () => `L`);
  T(368, () => `J_{c}`);
  T(370, () => `m_{ΣZ} r_{red}^2=${fN(V.mSZ_piesa)}⋅2,546⋅10-3^2=${f(V.mSZ_piesa * zr.rred ** 2 * 1e4, 2)}⋅10-4 kg·m2`);
  T(372, () => `m_{ΣZ} r_{red}^2=${fN(V.mSZ_gol)}⋅2,546⋅10-3^2=${f(V.mSZ_gol * zr.rred ** 2 * 1e4, 2)}⋅10-4 kg·m2`);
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
  T(393, () => `n_{m}={∑n_{i} t_{i}/T_{c}}={2⋅${nr}+${nu}+${nr}⋅${f(rr.ti, 4)}/7,2}=${fnm(rr.nm)} rot/min`);
  T(395, () => `F_{m}={∑F_{i}^3 n_{i} t_{i}/∑n_{i} t_{i}}^1/3`);
  T(397, () => {
    const terms = [V.fr.dus, V.fr.intors]
      .flatMap(st => st.map((Fv, i) => `${f(Math.abs(Fv), 1)}^3⋅${i === 1 ? nu : nr}`)).join('+');
    return `F_{m}={${terms}⋅${f(rr.ti, 4)}/2⋅${nr}+${nu}+${nr}⋅${f(rr.ti, 4)}}^1/3=${f(V.lifeR.Fm_d, 1)} N`;
  });
  T(399, () => `L_{10}={C_{a}/F_{m}}^3⋅10^6={${fN(rr.Ca)}/${f(V.lifeR.Fm_d, 1)}}^3⋅10^6=${f(V.lifeR.L10_d / 1e12, 2)}⋅10^12 rotații`);
  T(401, () => `L_{10h}={L_{10}/60 n_{m}}={${f(V.lifeR.L10_d / 1e12, 2)}⋅10^12/60⋅${fnm(rr.nm)}}=${f(V.lifeR.L10h / 1e8, 1)}⋅10^8 h`);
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
  T(427, () => `J_{s}=J' L=0,5⋅10-4⋅${fN(rr.L)}=${f(V.Js_R * 1e4, 3)}⋅10-4 kg·m2`);
  T(429, () => `J_{c}`);
  T(431, () => `m_{ΣR} r_{red}^2=${fN(V.mSR_piesa)}⋅2,546⋅10-3^2=${f(V.mSR_piesa * rr.rred ** 2 * 1e4, 2)}⋅10-4 kg·m2`);
  T(433, () => `m_{ΣR} r_{red}^2=${fN(V.mSR_gol)}⋅2,546⋅10-3^2=${f(V.mSR_gol * rr.rred ** 2 * 1e4, 2)}⋅10-4 kg·m2`);
  T(435, () => `J'`);
  T(436, () => `L`);
  T(437, () => `m_{ΣR}`);
  T(438, () => `r_{red}`);

  return t;
}

module.exports = { build, f, fN, fi, TH, NB, pp };
