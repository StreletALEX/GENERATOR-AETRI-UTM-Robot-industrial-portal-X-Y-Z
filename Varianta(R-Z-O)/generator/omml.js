// omml.js - Convert simple math markup to OMML XML
function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function wrapText(s) { if (s === '') return ''; return '<m:r><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr><m:t>' + esc(s) + '</m:t></m:r>'; }

function parse(markup) {
  const nodes = [];
  let i = 0;
  let textBuf = '';
  function flushText() { if (textBuf !== '') { nodes.push({ type: 'text', value: textBuf }); textBuf = ''; } }
  // _ / ^ attach to the last character of the preceding text, LaTeX-style:
  // "v_{max}" -> sSub(v, max); den "2a_{adm}" -> text "2" + sSub(a, adm);
  // den "2·0,9^2" -> text "2·" + sSup(0,9, 2) — as in the source document.
  function pushScript(type, key, val) {
    flushText();
    const last = nodes.pop();
    if (last && last.type === 'sub' && type === 'sup') {   // a_{X}^2 -> sSubSup(a, X, 2)
      nodes.push({ type: 'subsup', base: last.base, idx: last.idx, exp: val });
      return;
    }
    if (last && last.type === 'sup' && type === 'sub') {   // a^2_{X} -> sSubSup(a, X, 2)
      nodes.push({ type: 'subsup', base: last.base, exp: last.exp, idx: val });
      return;
    }
    // fraction / radical / delimiter as base: {a/b}^3 -> sSup(frac, 3)
    if (last && (last.type === 'frac' || last.type === 'sqrt' || last.type === 'delim' || last.type === 'subsup')) {
      nodes.push({ type, baseNode: last, [key]: val });
      return;
    }
    if (last && last.type === 'text' && last.value.length > 0) {
      // base: the trailing number ("2·0,9^2" -> "0,9") or the last character ("2a_{adm}" -> "a")
      const numM = last.value.match(/[0-9][0-9,]*$/);
      const base = numM ? numM[0] : last.value.slice(-1);
      const prefix = last.value.slice(0, last.value.length - base.length);
      if (prefix) nodes.push({ type: 'text', value: prefix });
      nodes.push({ type, base, [key]: val });
    } else {
      if (last) nodes.push(last);
      nodes.push({ type, base: '', [key]: val });
    }
  }
  function parseGroup(str, startIdx) {
    let depth = 0; let j = startIdx; let buf = '';
    while (j < str.length) {
      if (str[j] === '{') { depth++; buf += str[j]; j++; }
      else if (str[j] === '}') { if (depth === 0) break; depth--; buf += str[j]; j++; }
      else { buf += str[j]; j++; }
    }
    return { content: buf, end: j };
  }
  while (i < markup.length) {
    if (markup[i] === '{') {
      const g = parseGroup(markup, i + 1);
      const inner = g.content;
      if (inner.includes('/')) {
        const slashIdx = inner.indexOf('/');
        flushText();
        nodes.push({ type: 'frac', num: inner.slice(0, slashIdx), den: inner.slice(slashIdx + 1) });
        i = g.end + 1;
      } else {
        textBuf += '{' + inner + '}';
        i = g.end + 1;
      }
    } else if (markup[i] === '^') {
      let supText = '';
      if (i + 1 < markup.length && markup[i+1] === '{') { const g = parseGroup(markup, i + 2); supText = g.content; i = g.end + 1; }
      else if (i + 1 < markup.length) { supText = markup[i+1]; i += 2; }
      else { i++; continue; }
      pushScript('sup', 'exp', supText);
    } else if (markup[i] === '_') {
      let subText = '';
      if (i + 1 < markup.length && markup[i+1] === '{') { const g = parseGroup(markup, i + 2); subText = g.content; i = g.end + 1; }
      else if (i + 1 < markup.length) { subText = markup[i+1]; i += 2; }
      else { i++; continue; }
      pushScript('sub', 'idx', subText);
    } else if (markup.startsWith('\\sqrt{', i) || markup.startsWith('√{', i)) {
      const offset = markup.startsWith('\\sqrt{', i) ? 6 : 2;
      const g = parseGroup(markup, i + offset);
      flushText();
      nodes.push({ type: 'sqrt', radicand: g.content });
      i = g.end + 1;
    } else if (markup.startsWith('\\left(', i)) {
      const close = markup.indexOf('\\right)', i + 6);
      if (close < 0) { textBuf += markup[i]; i++; }
      else {
        flushText();
        nodes.push({ type: 'delim', content: markup.slice(i + 6, close) });
        i = close + 7;
      }
    } else if (markup.startsWith('\\pi', i)) { textBuf += '\u03C0'; i += 4; }
    else if (markup.startsWith('\\cdot', i)) { textBuf += '\u00B7'; i += 5; }
    else { textBuf += markup[i]; i++; }
  }
  flushText();
  return nodes;
}

function nodeToOMML(node) {
  switch (node.type) {
    case 'text': return wrapText(node.value);
    case 'frac':
      return '<m:f><m:fPr><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr></m:ctrlPr></m:fPr>' +
        '<m:num>' + genOMML(node.num) + '</m:num>' +
        '<m:den>' + genOMML(node.den) + '</m:den></m:f>';
    case 'sup': {
      const supBase = node.baseNode ? nodeToOMML(node.baseNode) : wrapText(node.base);
      return '<m:sSup><m:sSupPr><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr></m:ctrlPr></m:sSupPr>' +
        '<m:e>' + supBase + '</m:e>' +
        '<m:sup>' + genOMML(node.exp) + '</m:sup></m:sSup>';
    }
    case 'sub': {
      const subBase = node.baseNode ? nodeToOMML(node.baseNode) : wrapText(node.base);
      return '<m:sSub><m:sSubPr><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr></m:ctrlPr></m:sSubPr>' +
        '<m:e>' + subBase + '</m:e>' +
        '<m:sub>' + genOMML(node.idx) + '</m:sub></m:sSub>';
    }
    case 'subsup':
      return '<m:sSubSup><m:sSubSupPr><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr></m:ctrlPr></m:sSubSupPr>' +
        '<m:e>' + wrapText(node.base) + '</m:e>' +
        '<m:sub>' + genOMML(node.idx) + '</m:sub>' +
        '<m:sup>' + genOMML(node.exp) + '</m:sup></m:sSubSup>';
    case 'sqrt':
      return '<m:rad><m:radPr><m:degHide m:val="1"/><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr></m:ctrlPr></m:radPr><m:deg/><m:e>' +
        genOMML(node.radicand) + '</m:e></m:rad>';
    // \left(...\right) -> m:d delimiter (renders adaptive parentheses, adds no text)
    case 'delim':
      return '<m:d><m:dPr><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr></m:ctrlPr></m:dPr><m:e>' +
        genOMML(node.content) + '</m:e></m:d>';
    // trailing unit, upright (plain style) as in the source document: "m/s", "s"
    case 'unit':
      return '<m:r><m:rPr><m:sty m:val="p"/></m:rPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr><m:t>' + esc(node.value) + '</m:t></m:r>';
    // trailing unit with a real superscript: "m/s²" -> sSup("m/s" plain, "2")
    case 'usup':
      return '<m:sSup><m:sSupPr><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr></m:ctrlPr></m:sSupPr>' +
        '<m:e><m:r><m:rPr><m:sty m:val="p"/></m:rPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr><m:t>' + esc(node.base) + '</m:t></m:r></m:e>' +
        '<m:sup>' + wrapText(node.exp) + '</m:sup></m:sSup>';
    default: return '';
  }
}

// Split a trailing unit off the last text node ("…=0,667\u00A0m/s",
// "…=2,222\u2009m/s²"): units render upright; "m/s²" becomes sSup(m/s, 2).
function splitTrailingUnit(nodes) {
  const last = nodes[nodes.length - 1];
  if (!last || last.type !== 'text') return nodes;
  // unit = letters/·/slashes, optionally ending in ² (or ASCII 2) as a real
  // exponent; an NBSP "(în gol)" / "(X)" suffix may follow the unit
  const mch = last.value.match(/^([\s\S]*[\u00A0\u2009\u2005])([A-Za-z\u00B7]+(?:\/[A-Za-z]+)*(?:\u00B2|2)?)(\u00A0\([^)]*\))?$/);
  if (!mch) return nodes;
  nodes.pop();
  if (mch[1]) nodes.push({ type: 'text', value: mch[1] });
  const unit = mch[2];
  if (unit.endsWith('\u00B2') || unit.endsWith('2')) {
    nodes.push({ type: 'usup', base: unit.slice(0, -1), exp: '2' });
  } else {
    nodes.push({ type: 'unit', value: unit });
  }
  if (mch[3]) nodes.push({ type: 'unit', value: mch[3] });   // suffix, upright text run
  return nodes;
}

function genOMML(markup) { return parse(markup).map(nodeToOMML).join(''); }
// bare <m:oMath> only — the surrounding template already provides the
// <m:oMathPara> wrapper; wrapping here would nest oMathPara inside
// oMathPara, which Word flags as unreadable content and "repairs" on open.
function makeMathSpan(markup) {
  return '<m:oMath>' + splitTrailingUnit(parse(markup)).map(nodeToOMML).join('') + '</m:oMath>';
}

// canonical flattened form of generated math markup, used by the verifiers:
// markup syntax ({num/den}, √{…}, _{…}, ^…) and every whitespace kind removed,
// so generated text compares equal to the linearized OMML of the written docx.
function canonMath(s) {
  return String(s)
    .replace(/\\sqrt/g, '').replace(/\u221A/g, '')
    .replace(/\\left\(/g, '').replace(/\\right\)/g, '')
    // unwrap ^{...} and _{...} BEFORE fraction-group processing so that
    // "/" in exponents (like ^{1/3}) is preserved, not stripped as a fraction bar
    .replace(/\^\{([^}]*)\}/g, '^$1')
    .replace(/_\{([^}]*)\}/g, '_$1')
    .replace(/\{(?:[^{}]|\{[^}]*\})*\}/g, function(m) { return m.replace(/[{}]/g, '').replace(/\//g, ''); })
    .replace(/_/g, '').replace(/\^/g, '')
    .replace(/[{}]/g, '')
    .replace(/\u00B2/g, '2').replace(/\u00B3/g, '3')
    .replace(/\u2070/g, '0').replace(/[\u2074-\u2079]/g, d => String(d.charCodeAt(0) - 0x2070))
    .replace(/\u207B/g, '-')
    .replace(/[\s\u00A0\u2009]/g, '');
}

module.exports = { parse, genOMML, makeMathSpan, canonMath };
