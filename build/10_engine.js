/* ============================================================================
   IEA energy statistics — engine
   Data, language, formatting, accessors, charts, explanations, CSV.
   No network access at run time: everything comes from the embedded snapshot.
   ========================================================================== */
'use strict';

var SNAP = JSON.parse(document.getElementById('iea-data').textContent);
var META = SNAP.meta;
var D = SNAP.series;
var IND = {}, IND_ORDER = [];
META.indicators.forEach(function (i) { IND[i.code] = i; IND_ORDER.push(i.code); });
var CTY = META.countries;
var CNAME = {}, CAGG = {};
CTY.forEach(function (c) { CNAME[c.code] = c; CAGG[c.code] = !!c.aggregate; });
var Y0 = META.years[0], Y1 = META.years[1];
var COUNTRY_CODES = CTY.map(function (c) { return c.code; });
var COUNTRY_REAL = CTY.filter(function (c) { return !c.aggregate; }).map(function (c) { return c.code; });

/* ---------- language ---------- */
var LS = 'iea.';
function lsGet(k, d) { try { var v = localStorage.getItem(LS + k); return v === null ? d : v; } catch (e) { return d; } }
function lsSet(k, v) { try { localStorage.setItem(LS + k, v); } catch (e) { /* private mode */ } }
var DEFLANG = lsGet('deflang', 'ar');
var LANG = lsGet('lang', DEFLANG);
if (LANG !== 'ar' && LANG !== 'en') { LANG = 'ar'; }
function isAr() { return LANG === 'ar'; }
function t(ar, en) { return isAr() ? ar : en; }
function cname(code) { var c = CNAME[code]; return c ? (isAr() ? c.ar : c.en) : code; }
function iname(code) { var i = IND[code]; return i ? (isAr() ? i.ar : i.en) : code; }
function iunit(code) { var i = IND[code]; return i ? (isAr() ? i.unit_ar : i.unit_en) : ''; }
function idec(code) { var i = IND[code]; return i ? i.dec : 1; }
function el(id) { return document.getElementById(id); }
function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

/* ---------- numbers (always Western digits, so Excel and both languages agree) ---------- */
function nf(v, dec) {
  if (v === null || v === undefined || (typeof v === 'number' && !isFinite(v))) return '—';
  var d = (dec === undefined || dec === null) ? 1 : dec;
  var s = Math.abs(v).toFixed(d);
  var parts = s.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (v < 0 ? '-' : '') + parts.join('.');
}
function sgn(v, dec) {
  if (v === null || v === undefined || !isFinite(v)) return '—';
  return (v > 0 ? '+' : '') + nf(v, dec);
}
function pct(v, dec) { return nf(v, dec === undefined ? 1 : dec) + '%'; }

/* ---------- data accessors ---------- */
function raw(code, cty) { return (D[code] && D[code][cty]) || {}; }
function has(code, cty) { return !!(D[code] && D[code][cty] && Object.keys(D[code][cty]).length); }
function val(code, cty, y) {
  var o = raw(code, cty), v = o[String(y)];
  return (v === undefined || v === null) ? null : v;
}
function yearsOf(code, cty) { return Object.keys(raw(code, cty)).map(Number).sort(function (a, b) { return a - b; }); }
function firstOf(code, cty) { var ys = yearsOf(code, cty); return ys.length ? { y: ys[0], v: val(code, cty, ys[0]) } : null; }
function latestOf(code, cty) { var ys = yearsOf(code, cty); return ys.length ? { y: ys[ys.length - 1], v: val(code, cty, ys[ys.length - 1]) } : null; }
function latestYearAny(code) { var m = null; for (var i = 0; i < COUNTRY_CODES.length; i++) { var l = latestOf(code, COUNTRY_CODES[i]); if (l && (m === null || l.y > m)) m = l.y; } return m; }
function gapsOf(code, cty) {
  var ys = yearsOf(code, cty); if (!ys.length) return [];
  var have = {}; ys.forEach(function (y) { have[y] = 1; });
  var out = [];
  for (var y = ys[0]; y <= ys[ys.length - 1]; y++) if (!have[y]) out.push(y);
  return out;
}
function chg(code, cty, y0, y1) {
  var a, b;
  var f = firstOf(code, cty), l = latestOf(code, cty);
  if (!f || !l) return { ok: false };
  if (y0 === undefined || y0 === null || y0 === 'first') { y0 = f.y; a = f.v; } else { a = val(code, cty, y0); }
  if (y1 === undefined || y1 === null || y1 === 'latest') { y1 = l.y; b = l.v; } else { b = val(code, cty, y1); }
  if (a === null || b === null || y1 === y0) return { ok: false, y0: y0, y1: y1 };
  return { ok: true, y0: y0, y1: y1, a: a, b: b, d: b - a, n: y1 - y0, per: (b - a) / (y1 - y0) };
}
function cagr(code, cty, y0, y1) {
  var c = chg(code, cty, y0, y1);
  if (!c.ok || c.a <= 0 || c.b <= 0) return { ok: false };
  var r = Math.pow(c.b / c.a, 1 / c.n) - 1;
  return { ok: true, y0: c.y0, y1: c.y1, a: c.a, b: c.b, n: c.n, r: r, pc: r * 100 };
}
function sumCodes(codes, cty, y) {
  var s = null;
  for (var i = 0; i < codes.length; i++) {
    var v = val(codes[i], cty, y);
    if (v !== null) s = (s === null ? 0 : s) + v;
  }
  return s;
}
function shareOf(numCode, denCode, cty, y) {
  var a = val(numCode, cty, y), b = val(denCode, cty, y);
  if (a === null || b === null || b === 0) return null;
  return a / b * 100;
}
function rankAt(code, y, opts) {
  opts = opts || {};
  var rows = [];
  for (var i = 0; i < COUNTRY_REAL.length; i++) {
    var c = COUNTRY_REAL[i];
    var yy = (y === 'latest' || y === undefined || y === null) ? (latestOf(code, c) || {}).y : y;
    if (yy === undefined || yy === null) continue;
    var v = val(code, c, yy);
    if (v === null) continue;
    rows.push({ c: c, v: v, y: yy });
  }
  rows.sort(function (a, b) { return b.v - a.v; });
  rows.forEach(function (r, i) { r.rank = i + 1; });
  return { rows: rows, n: rows.length };
}
function rankOf(code, cty, y) {
  var r = rankAt(code, y === undefined ? 'latest' : y);
  for (var i = 0; i < r.rows.length; i++) if (r.rows[i].c === cty) return { rank: r.rows[i].rank, n: r.n, v: r.rows[i].v, y: r.rows[i].y };
  return null;
}
function pearson(pairs) {
  var xs = [], ys = [];
  pairs.forEach(function (p) { if (p[0] !== null && p[1] !== null && isFinite(p[0]) && isFinite(p[1])) { xs.push(p[0]); ys.push(p[1]); } });
  var n = xs.length;
  if (n < 3) return { ok: false, n: n };
  var sx = 0, sy = 0, i;
  for (i = 0; i < n; i++) { sx += xs[i]; sy += ys[i]; }
  var mx = sx / n, my = sy / n, num = 0, dx = 0, dy = 0;
  for (i = 0; i < n; i++) {
    var a = xs[i] - mx, b = ys[i] - my;
    num += a * b; dx += a * a; dy += b * b;
  }
  if (!dx || !dy) return { ok: false, n: n };
  return { ok: true, n: n, r: num / Math.sqrt(dx * dy) };
}
function median(arr) {
  var a = arr.filter(function (v) { return v !== null && v !== undefined && isFinite(v); }).slice().sort(function (x, y) { return x - y; });
  if (!a.length) return null;
  var m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}
function avg(arr) {
  var a = arr.filter(function (v) { return v !== null && v !== undefined && isFinite(v); });
  if (!a.length) return null;
  return a.reduce(function (x, y) { return x + y; }, 0) / a.length;
}
function prov(code, cty, y) {
  var i = IND[code];
  return '<span class="prov"><code>' + esc(code) + '</code> · ' + esc(cname(cty)) + ' · ' + y +
    (i ? ' · ' + esc(isAr() ? i.unit_ar : i.unit_en) : '') + '</span>';
}

/* ---------- chart primitives (hand-written SVG, no libraries) ---------- */
var COLORS = ['#0d6b62', '#1f4e79', '#a9551a', '#6b4c9a', '#2b7a3d', '#8c2f39', '#7a6a1f', '#3f6f8f'];
function niceTicks(lo, hi, want) {
  if (lo === hi) { hi = lo + (Math.abs(lo) || 1) * 0.1; lo = lo - (Math.abs(lo) || 1) * 0.1; }
  var span = hi - lo;
  var step = Math.pow(10, Math.floor(Math.log(span / want) / Math.LN10));
  var err = span / want / step;
  if (err >= 7.5) step *= 10; else if (err >= 3.5) step *= 5; else if (err >= 1.5) step *= 2;
  var start = Math.floor(lo / step) * step, end = Math.ceil(hi / step) * step;
  var ticks = [];
  for (var v = start; v <= end + step * 0.5; v += step) ticks.push(Math.round(v / step) * step);
  return { lo: start, hi: end, step: step, ticks: ticks };
}
function svgLine(opt) {
  var series = opt.series, dec = opt.dec === undefined ? 1 : opt.dec;
  var W = 760, H = opt.h || 250, P = { l: 62, r: 16, t: 12, b: 34 };
  var y0 = opt.y0, y1 = opt.y1;
  var lo = Infinity, hi = -Infinity;
  series.forEach(function (s) {
    for (var y = y0; y <= y1; y++) {
      var v = s.pts[y];
      if (v === null || v === undefined || !isFinite(v)) continue;
      if (v < lo) lo = v; if (v > hi) hi = v;
    }
  });
  if (!isFinite(lo)) return '<p class="muted">' + t('لا توجد بيانات.', 'No data.') + '</p>';
  if (opt.zero) { if (lo > 0) lo = 0; if (hi < 0) hi = 0; }
  var pad = (hi - lo) * 0.06 || Math.abs(hi) * 0.06 || 1;
  /* a chart pinned at zero must not grow negative ticks below the data */
  var loT = (opt.zero && lo === 0) ? 0 : lo - pad;
  var tk = niceTicks(loT, hi + pad, 5);
  var X = function (y) { return P.l + (y - y0) / Math.max(1, (y1 - y0)) * (W - P.l - P.r); };
  var Y = function (v) { return H - P.b - (v - tk.lo) / (tk.hi - tk.lo) * (H - P.t - P.b); };
  var s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opt.label || '') + '">';
  tk.ticks.forEach(function (v) {
    s += '<line x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" stroke="#e4e9ec" stroke-width="1"/>';
    s += '<text x="' + (P.l - 8) + '" y="' + (Y(v) + 3.5).toFixed(1) + '" text-anchor="end" font-size="10.5" fill="#5a6a76">' + nf(v, dec) + '</text>';
  });
  var step = (y1 - y0) > 24 ? 5 : ((y1 - y0) > 12 ? 2 : 1);
  for (var yy = y0; yy <= y1; yy++) {
    if ((yy - y0) % step !== 0) continue;
    s += '<text x="' + X(yy).toFixed(1) + '" y="' + (H - P.b + 15) + '" text-anchor="middle" font-size="10.5" fill="#5a6a76">' + yy + '</text>';
  }
  s += '<line x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + (H - P.b) + '" y2="' + (H - P.b) + '" stroke="#d5dde2"/>';
  series.forEach(function (se, si) {
    var color = se.color || COLORS[si % COLORS.length];
    var d = '', open = false, lastPt = null;
    for (var y = y0; y <= y1; y++) {
      var v = se.pts[y];
      if (v === null || v === undefined || !isFinite(v)) { open = false; continue; }
      d += (open ? 'L' : 'M') + X(y).toFixed(1) + ' ' + Y(v).toFixed(1) + ' ';
      open = true; lastPt = { x: X(y), y: Y(v), v: v, yy: y };
    }
    s += '<path d="' + d.trim() + '" fill="none" stroke="' + color + '" stroke-width="2"' +
      (se.dash ? ' stroke-dasharray="6 4"' : '') + ' stroke-linejoin="round" stroke-linecap="round"/>';
    if (lastPt) {
      s += '<circle cx="' + lastPt.x.toFixed(1) + '" cy="' + lastPt.y.toFixed(1) + '" r="3.4" fill="' + color + '">' +
        '<title>' + esc(se.name + ': ' + nf(lastPt.v, dec) + ' (' + lastPt.yy + ')') + '</title></circle>';
    }
  });
  s += '</svg>';
  var lg = '';
  if (series.length > 1) {
    lg = '<div class="legend">';
    series.forEach(function (se, si) {
      lg += '<span><i style="background:' + (se.color || COLORS[si % COLORS.length]) + '"' + (se.dash ? ' class="dash"' : '') + '></i>' + esc(se.name) + '</span>';
    });
    lg += '</div>';
  }
  return s + lg;
}
function svgBars(opt) {
  var items = opt.items.slice(), dec = opt.dec === undefined ? 1 : opt.dec;
  var W = 760, rowH = opt.rowH || 26, P = { l: 168, r: 96, t: 6, b: 6 };
  var H = P.t + P.b + items.length * rowH;
  var hi = 0;
  items.forEach(function (it) { if (it.v !== null && Math.abs(it.v) > hi) hi = Math.abs(it.v); });
  if (!hi) return '<p class="muted">' + t('لا توجد بيانات.', 'No data.') + '</p>';
  var s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opt.label || '') + '">';
  items.forEach(function (it, i) {
    var y = P.t + i * rowH;
    var w = Math.max(0, (Math.abs(it.v) / hi) * (W - P.l - P.r));
    s += '<text x="' + (P.l - 10) + '" y="' + (y + rowH * 0.62).toFixed(1) + '" text-anchor="end" font-size="12" fill="' + (it.hl ? '#0f1d26' : '#2f404b') + '"' + (it.hl ? ' font-weight="700"' : '') + '>' + esc(it.name) + '</text>';
    s += '<rect x="' + P.l + '" y="' + (y + 4) + '" width="' + (W - P.l - P.r) + '" height="' + (rowH - 10) + '" fill="#eef2f4"/>';
    s += '<rect x="' + P.l + '" y="' + (y + 4) + '" width="' + w.toFixed(1) + '" height="' + (rowH - 10) + '" fill="' + (it.hl ? '#a9551a' : (it.color || '#0d6b62')) + '"><title>' + esc(it.name + ': ' + nf(it.v, dec)) + '</title></rect>';
    s += '<text x="' + (W - P.r + 8) + '" y="' + (y + rowH * 0.62).toFixed(1) + '" font-size="11.5" fill="#2f404b">' + nf(it.v, dec) + '</text>';
  });
  return s + '</svg>';
}
function legendFor(keys) {
  var h = '<div class="legend">';
  keys.forEach(function (k, i) { h += '<span><i style="background:' + COLORS[i % COLORS.length] + '"></i>' + esc(k) + '</span>'; });
  return h + '</div>';
}

/* ---------- small builders ---------- */
function figs(items) {
  var h = '<div class="figs">';
  items.forEach(function (f) {
    h += '<div class="fig"><div class="fl">' + f[0] + '</div><div class="fv">' + f[1] +
      (f[2] ? '<span class="fu">' + f[2] + '</span>' : '') + '</div>' +
      (f[3] ? '<div class="fn">' + f[3] + '</div>' : '') + '</div>';
  });
  return h + '</div>';
}
function formula(txt) { return '<div class="formula">' + esc(txt) + '</div>'; }
function note(txt, cls) { return '<div class="note' + (cls ? ' ' + cls : '') + '">' + txt + '</div>'; }
function concl(txt) { return '<div class="concl"><span class="cl">' + t('الخلاصة', 'Conclusion') + '</span>' + txt + '</div>'; }
function cap(txt) { return '<div class="cap">' + txt + '</div>'; }
function badge(txt, cls) { return '<span class="badge' + (cls ? ' ' + cls : '') + '">' + txt + '</span>'; }
function tbl(headers, rows, cls) {
  var h = '<div class="scroll"><table' + (cls ? ' class="' + cls + '"' : '') + '><thead><tr>';
  headers.forEach(function (x) { h += '<th>' + x + '</th>'; });
  h += '</tr></thead><tbody>';
  rows.forEach(function (r) {
    h += '<tr>';
    r.forEach(function (cell, i) {
      if (cell && typeof cell === 'object' && cell.html !== undefined) h += '<td' + (cell.cls ? ' class="' + cell.cls + '"' : '') + '>' + cell.html + '</td>';
      else h += '<td' + (i > 0 ? ' class="num"' : '') + '>' + cell + '</td>';
    });
    h += '</tr>';
  });
  return h + '</tbody></table></div>';
}

/* ---------- explanations: «شرح مبسط» / Plain explanation ---------- */
var EX = {
  'screen:overview': {
    what: ['الصفحة دي بتعرض آخر رقم نشرته وكالة الطاقة الدولية لمصر في ثمانية مؤشرات رئيسية، وتحتها رسم لإجمالي الإمداد بالطاقة من 1990 لـ2024، ورسم لمزيج توليد الكهرباء في آخر سنة، وجدول يقول كل مؤشر من أي سنة لأي سنة وكام سنة ناقصة.',
           'This screen shows the latest number the IEA published for Egypt in eight headline indicators, then a chart of total energy supply from 1990 to 2024, a chart of the electricity generation mix in the latest year, and a table saying which years each indicator covers and how many are missing.'],
    ana: ['زي عدادات العربية: العداد يقول الرقم الحالي، وتحته لوحة صغيرة فيها الوحدة والسنة ومين أصدر الرقم. مش رقم سايب في نص الصفحة من غير مصدر.',
          'Like the dashboard of a car: each gauge shows the current reading, and under it a small plate with the unit, the year and who issued it. No number is left in the middle of the page without a source.'],
    where: ['كل الأرقام من أرصدة الطاقة العالمية (World Energy Balances) اللي بتعرضها وكالة الطاقة الدولية في متصفح إحصاءات الطاقة. الكود والسنة والناشر مكتوبين تحت كل كارت، وتاريخ سحب البيانات في صفحة المصادر.',
            'Every number comes from the IEA World Energy Balances served by the Energy Statistics Data Browser. The code, year and publisher sit under each card, and the download date is on the sources screen.'],
    why: ['عشان تاخد صورة سريعة عن الطاقة في مصر في نص دقيقة، وفي نفس الوقت تقدر تتأكد من أي رقم بنفسك في صفحة المصادر.',
          'So you get a quick picture of Egypt\'s energy in half a minute while still being able to check any number yourself on the sources screen.']
  },
  'screen:series': {
    what: ['الصفحة دي بتعرض المؤشر اللي تختاره سنة بسنة، لأي مجموعة من الدول اللي تحددها. الرسم بيوضح الشكل العام، والجدول بيعرض كل سنة برقمها، وقائمة السنوات الناقصة بتسمّي كل سنة مش منشورة.',
           'This screen shows the indicator you pick, year by year, for any set of countries you choose. The chart shows the shape, the table gives every year with its number, and the missing-years list names each year that was not published.'],
    ana: ['زي كشف حساب البنك: كل سطر ليه تاريخ ورقم، والسطر الناقص مكتوب إنه ناقص، مش متساب فاضي من غير تفسير.',
          'Like a bank statement: every line has a date and a number, and a missing line is marked as missing, not left blank with no explanation.'],
    where: ['من نفس لقطة بيانات الوكالة المخزنة جوه الملف. مفيش أي طلب إنترنت وقت التشغيل، فالأرقام ثابتة ومطابقة لتاريخ السحب المكتوب في صفحة المصادر.',
            'From the same IEA snapshot stored inside this file. There is no network request at run time, so the numbers are fixed and match the download date on the sources screen.'],
    why: ['عشان تشوف الاتجاه مش رقم واحد: هل بيرتفع؟ بينزل؟ واقف؟ والسنة اللي فيها قفزة تستاهل سؤال.',
          'So you see the direction, not one number: rising, falling, flat? And a year with a jump deserves a question.']
  },
  'screen:compare': {
    what: ['الصفحة دي بتقارن نفس المؤشر في آخر سنة متاحة لكل دولة، أو في سنة واحدة تحددها. الأعمدة مرتبة من الأعلى للأقل، والجدول بيقول الفرق بين كل دولة وأعلى دولة.',
           'This screen compares the same indicator across countries at each country\'s latest year, or at one year you pick. The bars run from highest to lowest, and the table gives each country\'s gap to the top.'],
    ana: ['زي ما تصطف عيال البابا في المدرسة وتشوف مين أطول: المقارنة مفيدة، بس مش معناها إن الطول هو اللي بيفرق في حاجة.',
          'Like lining up a class against the door frame: the comparison is useful, but it does not mean height is what decides anything.'],
    where: ['كل دولة بآخر سنة عندها في المؤشر ده، وده مكتوب في الجدول. لو السنين مختلفة، الفرق بين الدولتين بيبقى بين رقمين من سنتين مختلفتين، والبرنامج بيقول كده صريح.',
            'Each country at its own latest year for that indicator, and the table names that year. When the years differ, a gap between two countries is a gap between two different years, and the app says so plainly.'],
    why: ['عشان تعرف موقع مصر من الجيران بنفس المقياس، بدل ما تسمع رقم من غير مرجع.',
          'So you know where Egypt sits among its neighbours on the same measure, instead of hearing a number with nothing to compare it to.']
  },
  'screen:simulate': {
    what: ['الصفحة دي بتاخد آخر رقم مقاس، وتضرب فيه معدل نمو تختاره أنت، وتطلع سلسلة لسنين جاية. كل رقم بعد آخر سنة مقاسة هو إسقاط، مش رقم منشور، ومكتوب جنبه.',
           'This screen takes the last measured value, applies a growth rate you choose, and produces the following years. Every value after the last measured year is a projection, not a published number, and is labelled as one.'],
    ana: ['زي ما تقول: لو العربية ماشية 100 كم في الساعة، بعد ساعة تكون قطعت 100 كم. الحساب ده صح لو السرعة فضلت زي ما هي، وده بالظبط الافتراض اللي مكتوب تحت النتيجة.',
          'Like saying: if the car is doing 100 km an hour, in an hour it will have covered 100 km. The arithmetic is right only if the speed stays the same, and that is exactly the assumption printed under the result.'],
    where: ['الرقم الأساسي منشور من الوكالة، والمعدل إما تاريخي (محسوب من السلسلة المنشورة) أو رقم تختاره أنت. مفيش أي رقم إسقاط منسوب للوكالة.',
            'The starting value is published by the IEA; the rate is either historical (computed from the published series) or a number you choose. No projected value is attributed to the IEA.'],
    why: ['عشان تشوف أثر معدل نمو على المدى الطويل: فرق 2% في السنة بيبقى فرق كبير بعد 15 سنة، والحساب بيوضح ده بأرقامه.',
          'So you can see what a growth rate does over time: 2% a year compounds into a large difference after 15 years, and the arithmetic shows it in numbers.']
  },
  'screen:analyses': {
    what: ['الصفحة دي فيها التحليلات المرقّمة، كل واحد بيحسب أرقامه من نفس اللقطة، ويعرض المعادلة بأرقامها، والافتراض اللي واقف عليه، والخلاصة المكتوبة.',
           'This screen holds the numbered analyses. Each one computes its own figures from the same snapshot, shows the formula with real numbers, the assumption it rests on, and a written conclusion.'],
    ana: ['زي تقرير طبيب: مش بس "السكر عالي"، لكن "السكر 180، والحد 126، والفرق 54، والسبب المحتمل كذا، ولازم نتأكد بكذا".',
          'Like a doctor\'s note: not just "sugar is high" but "sugar is 180, the threshold is 126, the gap is 54, the likely reason is this, and we need to confirm with that".'],
    where: ['كل رقم في التحليل محسوب وقت العرض من اللقطة المخزنة، ومكتوب تحتيه كود المؤشر والسنة. مفيش رقم مكتوب بالإيد.',
            'Every figure is computed at render time from the stored snapshot, and the indicator code and year sit under it. Nothing is typed in by hand.'],
    why: ['عشان أي حد يقدر يراجع الحساب خطوة بخطوة، ويشوف الفرق بين اللي البيانات بتقوله واللي إحنا بنستنتجه.',
          'So anyone can retrace the calculation step by step and see the difference between what the data say and what we infer.']
  },
  'screen:sources': {
    what: ['الصفحة دي بتقول البيانات جاية منين بالظبط: اسم قاعدة البيانات، والواجهة البرمجية، وكل طلب اتسحب بيه، وتاريخ السحب، والترخيص وشروطه، والمؤشرات كلها بتغطيتها، والحدود المعروفة.',
           'This screen says exactly where the data come from: the database name, the API, every request that was made, the download date, the licence and its conditions, every indicator with its coverage, and the known limits.'],
    ana: ['زي الفاتورة: كل بند مكتوب، والسعر جنبه، ومين باع، وامتى. لو حاجة مش موجودة، مكتوب إنها مش موجودة.',
          'Like an invoice: every line item written, its price next to it, who sold it and when. If something is missing, it says it is missing.'],
    where: ['الطلبات المكتوبة في الجدول هي نفسها اللي اتنفذت فعلاً وقت بناء الملف، وكل طلب بيرجع البيانات اللي بتشوفها في باقي الشاشات.',
            'The requests listed are the ones actually executed when this file was built, and each one returns the data you see on the other screens.'],
    why: ['عشان تعرف بالظبط إيه اللي تقدر تنشره وإيه اللي محتاج إذن، وتقدر تعيد سحب نفس البيانات بكرة وتقارن.',
          'So you know what you may publish and what needs permission, and you can pull the same data tomorrow and compare.']
  },
  'ctl:indicator': {
    what: ['القائمة دي بتختار المؤشر اللي الشاشة بتعرضه. كل مؤشر له وحدة قياس وسنة بداية، ومكتوبين تحته.',
           'This list picks the indicator the screen shows. Each indicator has a unit and a starting year, printed under the chart.'],
    ana: ['زي ما تختار نوع الفحص في جهاز الأشعة: نفس الجهاز، لكن كل فحص بيوريك حاجة مختلفة.',
          'Like choosing the scan type on an imaging machine: same machine, but each scan shows you something different.'],
    where: ['قائمة المؤشرات هي نفسها اللي في متصفح إحصاءات الطاقة، ومحسوبة من تدفقات ومنتجات أرصدة الطاقة. المعادلة مكتوبة في صفحة المصادر.',
            'The list mirrors the Energy Statistics Data Browser indicators, computed from the balance flows and products. The formula for each is on the sources screen.'],
    why: ['عشان تختار اللي يجاوب سؤالك: إجمالي؟ نصيب الفرد؟ حصة؟ انبعاثات؟ كل واحد بيحكي حاجة مختلفة.',
          'So you pick the one that answers your question: total, per person, share, emissions. Each tells a different story.']
  },
  'ctl:countries': {
    what: ['الأزرار دي بتحدد الدول اللي تظهر في الرسم والجدول. مصر محددة دايماً في الأول.',
           'These buttons choose which countries appear in the chart and the table. Egypt is always first.'],
    ana: ['زي ما تختار مين يقعد على نفس الترابيزة: العدد بيفرق في اللي تقدر تشوفه.',
          'Like choosing who sits at the table: the number changes what you can see.'],
    where: ['كل دولة لها سلسلتها المنشورة. تجميعات زي «العالم» و«أفريقيا» مش دولة، ومكتوب عليها إنها تجميع، وبتتستثنى من الترتيب.',
            'Each country has its own published series. Aggregates such as World and Africa are not countries, are labelled as aggregates, and are excluded from rankings.'],
    why: ['عشان المقارنة تبقى عادلة: نفس المؤشر، نفس السنة، نفس الوحدة.',
          'So the comparison is fair: same indicator, same year, same unit.']
  },
  'ctl:rate': {
    what: ['ده المعدل السنوي اللي الإسقاط بيمشي عليه. القيمة الافتراضية هي المعدل التاريخي المحسوب من السلسلة المنشورة.',
           'This is the annual rate the projection follows. The default is the historical rate computed from the published series.'],
    ana: ['زي سرعة العربية على الكروز كنترول: لو غيّرت السرعة، الوصول بيتغير.',
          'Like the cruise-control setting: change the speed and the arrival time changes.'],
    where: ['المعدل التاريخي محسوب بمعادلة النمو المركب من أول وآخر رقم منشور، ومكتوب في المعادلة تحت النتيجة.',
            'The historical rate is computed with the compound-growth formula from the first and last published values, printed in the formula under the result.'],
    why: ['عشان تجرب سيناريو بنفسك: لو النمو أسرع أو أبطأ، النتيجة بتتغير قد إيه؟',
          'So you can try a scenario yourself: if growth is faster or slower, how much does the result change?']
  },
  'ctl:horizon': {
    what: ['ده آخر سنة في الإسقاط. كل سنة بين آخر سنة مقاسة والسنة دي بتتحسب بالمعادلة.',
           'This is the last year of the projection. Every year between the last measured year and this one is computed with the formula.'],
    ana: ['زي ما تحدد ميعاد وصولك، وتحسب المسافة على سرعة ثابتة.',
          'Like setting your arrival date and working out the distance at a fixed speed.'],
    where: ['السنة دي اختيارك أنت، مش تقدير الوكالة. الوكالة بتعرض بيانات تاريخية، ومفيش سيناريو منشور في الملف ده.',
            'This year is your choice, not an IEA estimate. The IEA publishes historical data; no published scenario is used here.'],
    why: ['عشان تشوف المدى: سيناريو 5 سنين وسيناريو 20 سنة بيرسموا صورتين مختلفتين تماماً.',
          'So you see the horizon: a 5-year and a 20-year scenario draw very different pictures.']
  },
  'ctl:target': {
    what: ['الرقم ده بيشغّل الحساب العكسي: إيه المعدل السنوي المطلوب عشان توصل للقيمة دي في سنة الأفق؟',
           'This number turns on the reverse calculation: what annual rate is needed to reach this value by the horizon year?'],
    ana: ['زي ما تعرف إنك عايز توصل 100 كم، وتسأل: لازم أمشي بسرعة كام؟',
          'Like knowing you want to cover 100 km and asking: how fast must I go?'],
    where: ['الحساب رياضي على الرقم المنشور، ومفيش فيه أي تقدير من الوكالة. لو الهدف مستحيل رياضياً (صفر أو سالب) البرنامج بيقول كده.',
            'The calculation is arithmetic on the published value, with no IEA estimate in it. If the target is arithmetically impossible (zero or negative), the app says so.'],
    why: ['عشان تحوّل هدف سياسي أو خطابي لرقم: «نوصل لكذا» معناها معدل سنوي كذا بالظبط.',
          'So you turn a policy headline into a number: "reach X" means exactly this annual rate.']
  },
  'ctl:csv': {
    what: ['الزر ده بينزّل نفس البيانات اللي على الشاشة في ملف CSV يفتح في Excel.',
           'This button downloads the same data shown on the screen as a CSV file that opens in Excel.'],
    ana: ['زي ما تصوّر الشاشة، لكن بدل صورة تطلع جدول تقدر تعدّل فيه.',
          'Like taking a screenshot, except you get a table you can edit.'],
    where: ['الأرقام من نفس اللقطة المخزنة، والملف مكتوب بترميز UTF-8 بعلامة BOM عشان العربي يظهر صح في Excel.',
            'The numbers come from the same stored snapshot, and the file is UTF-8 with a BOM so Arabic displays correctly in Excel.'],
    why: ['عشان تعمل حسابك الخاص أو تحط الأرقام في عرض، من غير ما تعيد كتابتها بالإيد.',
          'So you can run your own numbers or drop them into a presentation without retyping them.']
  }
};

/* explanation families for the 75 indicators */
function exFamily(code) {
  var i = IND[code]; if (!i) return null;
  var u = isAr() ? i.unit_ar : i.unit_en;
  var src = isAr() ? i.src_ar : i.src_en;
  var fam = {
    TES: 'supply', TFC: 'consume', CO2: 'emit', GEN: 'power'
  };
  var key = null;
  if (/^TES_/.test(code)) key = 'fuel';
  if (/^SH_/.test(code)) key = 'share';
  if (/^TFC_/.test(code)) key = 'sector';
  if (/^SHT_/.test(code)) key = 'sectorshare';
  if (/^GEN_/.test(code)) key = 'fuelgen';
  if (/^SHR_/.test(code)) key = 'mixshare';
  if (/^CO2_/.test(code)) key = 'emitsector';
  var base = {
    what: [i.note_ar, i.note_en],
    where: [t('من ' + src + '. الوحدة: ' + u + '.', 'From ' + src + '. Unit: ' + u + '.'),
            t('من ' + src + '. الوحدة: ' + u + '.', 'From ' + src + '. Unit: ' + u + '.')]
  };
  var famText = {
    fuel: ['زي ما تفصل فاتورة الكهرباء: كل سطر نوع طاقة بحجمه، والمجموع تحت.',
           'Like an itemised electricity bill: each line is one kind of energy with its size, and the total is at the bottom.'],
    share: ['زي نسبة كل مكوّن في كوب عصير: الحصص بتوضح الشكل، مش الحجم.',
            'Like the share of each ingredient in a glass of juice: shares show the shape, not the size.'],
    sector: ['زي ما تقسّم مصاريف البيت: أكل، مواصلات، فواتير. كل بند بيقول فين الفلوس رايحة.',
             'Like splitting a household budget: food, transport, bills. Each line says where the money goes.'],
    sectorshare: ['زي نسبة كل بند من مصاريف البيت: النسبة بتوضح الأولوية، والمبلغ بيوضح الحجم.',
                  'Like each line of a household budget as a percentage: the share shows priority, the amount shows size.'],
    fuelgen: ['زي ما تعرف كل محطة كهرباء بتولّد قد إيه، وتحطهم جنب بعض.',
              'Like knowing how much each power plant generates and putting them side by side.'],
    mixshare: ['زي تركيبة فريق: النسبة بتقول مين لعب أكتر وقت، مش مين كسب.',
               'Like a team\'s line-up: the share says who played the most minutes, not who won.'],
    emitsector: ['زي ما تحسب دخان كل عربية في الشارع على حدة، وبعدين تجمع.',
                 'Like counting each car\'s smoke in the street separately, then adding them up.']
  };
  var f = famText[key];
  if (!f) {
    return {
      what: base.what, where: base.where,
      ana: [t('زي عداد بتقراه في وقت محدد: الرقم ليه وحدة وسنة، ومقارنته بسنة تانية هي اللي بتقول حاجة.',
              'Like a meter read at a point in time: the number has a unit and a year, and comparing it with another year is what tells you something.')],
      why: [t('عشان الرقم يبقى له معنى: من غير وحدة وسنة وسياق، أي رقم بيبقى مجرد شكل.',
              'So the number means something: without a unit, a year and context, any number is just a shape.')]
    };
  }
  return {
    what: base.what,
    ana: [f[0], f[1]],
    where: base.where,
    why: [t('عشان تعرف حجم الحاجة وتكوينها في نفس الوقت، وتشوف هل التغيير جاء من الحجم ولا من التركيبة.',
            'So you know both the size and the make-up, and can see whether a change came from size or from composition.')]
  };
}
function explainHtml(id, custom) {
  var e = custom || EX[id] || exFamily(id);
  if (!e) return '';
  var L = [
    [t('بيقيس إيه', 'What it measures'), e.what],
    [t('مثال من الحياة', 'An everyday analogy'), e.ana],
    [t('من أين تأتي الأرقام', 'Where the numbers come from'), e.where],
    [t('ليه يهم', 'Why it matters'), e.why]
  ];
  var h = '<details class="explain"><summary>' + t('شرح مبسط', 'Plain explanation') + '</summary><div class="ex-body">';
  L.forEach(function (p) {
    if (!p[2] || !p[2].length) return;
    var txt = isAr() ? p[2][0] : p[2][1];
    if (!txt) return;
    h += '<p><span class="ex-l">' + p[0] + '.</span> ' + txt + '</p>';
  });
  return h + '</div></details>';
}
function indEx(code) { return explainHtml('ind:' + code); }

/* ---------- CSV ---------- */
function csvDownload(name, rows) {
  var out = rows.map(function (r) {
    return r.map(function (c) {
      var s = (c === null || c === undefined) ? '' : String(c);
      return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(',');
  }).join('\r\n');
  var blob = new Blob(['\ufeff' + out], { type: 'text/csv;charset=utf-8' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800);
  toast(t('تم تنزيل الملف.', 'File downloaded.'));
}
function toast(msg) {
  var box = el('toast'); if (!box) return;
  box.textContent = msg; box.classList.add('on');
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { box.classList.remove('on'); }, 2600);
}
