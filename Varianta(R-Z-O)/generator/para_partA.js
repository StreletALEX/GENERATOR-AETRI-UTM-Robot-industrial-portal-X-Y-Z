// para_partA.js — paragraph generators for the cylindrical robot (R-Z-θ)
// Covers: intro/cover, §1 (analysis), §2 (loads & diagrams)
// Pattern: each t[id] = () => string; only non-static, non-⟦ paragraphs need generators.
// Static paragraphs (same text for every variant) are left without a generator —
// verify_final checks they're unchanged in the written docx.
function buildA(V, t) {
  const inp = V.inp;
  // Workers: add generators here, pattern:
  //   t[id] = () => `text with ${fN(inp.mp)} kg and ${f(V.Tc,1)} s interpolated`;
  return t;
}
module.exports = { buildA };
