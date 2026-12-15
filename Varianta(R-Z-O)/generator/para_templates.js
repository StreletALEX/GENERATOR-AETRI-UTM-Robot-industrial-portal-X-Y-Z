// para_templates.js — aggregates paragraph generators from partA + partB
function build(V) {
  const t = {};
  require('./para_partA').buildA(V, t);
  require('./para_partB').buildB(V, t);
  return t;
}
module.exports = { build };
