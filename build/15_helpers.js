/* ---------- figure helpers used by the analyses ---------- */
function fv(label, code, cty, y, dec) {
  var v = val(code, cty, y);
  var d = (dec === undefined || dec === null) ? idec(code) : dec;
  return [label, nf(v, d), iunit(code), esc(code) + ' · ' + esc(cname(cty)) + ' · ' + y];
}
function fs(label, numCode, denCode, cty, y, dec) {
  var v = shareOf(numCode, denCode, cty, y);
  return [label, v === null ? '—' : pct(v, dec === undefined ? 1 : dec), '%',
    esc(numCode) + ' ÷ ' + esc(denCode) + ' · ' + esc(cname(cty)) + ' · ' + y];
}
function fnum(label, value, unit, dec, note) {
  return [label, nf(value, dec === undefined ? 1 : dec), unit || '', note || ''];
}
function provTxt(code, cty, y) { return esc(code) + ' · ' + esc(cname(cty)) + ' · ' + y; }
