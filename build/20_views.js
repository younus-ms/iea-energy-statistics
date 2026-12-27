/* ============================================================================
   IEA energy statistics — screens
   Overview, series, comparison, simulation.
   ========================================================================== */

var TABS = [
  { id: 'overview', ar: 'نظرة عامة', en: 'Overview' },
  { id: 'series', ar: 'السلاسل الزمنية', en: 'Series' },
  { id: 'compare', ar: 'مقارنة الدول', en: 'Comparison' },
  { id: 'simulate', ar: 'محاكاة', en: 'Simulation' },
  { id: 'scenarios', ar: 'سيناريوهات', en: 'Scenarios' },
  { id: 'analyses', ar: 'التحليلات', en: 'Analyses' },
  { id: 'sources', ar: 'المصادر والمنهج', en: 'Sources & method' }
];
var state = {
  tab: 'overview',
  ind: 'TES', cty: ['EGY', 'SAU', 'MAR', 'TUR', 'ZAF'], from: 1990,
  cmpInd: 'TESPC', cmpYear: 'latest',
  simInd: 'TES', simCty: 'EGY', simRate: null, simHorizon: 2035, simTarget: null,
  scen: { ind: 'TES', cty: 'EGY', lo: 1, base: null, hi: 5, horizon: 2035, target: null },
  anaQ: '', anaSec: 'all'
};

/* ---------- tabs / hash ---------- */
function setHash(h) { try { if (location.hash !== '#' + h) history.replaceState(null, '', '#' + h); } catch (e) { location.hash = h; } }
function readHash() {
  var h = (location.hash || '').replace(/^#/, '');
  if (!h) return;
  if (/^a\d+$/.test(h)) { state.tab = 'analyses'; state.anaFocus = parseInt(h.slice(1), 10); return; }
  for (var i = 0; i < TABS.length; i++) if (TABS[i].id === h) { state.tab = h; return; }
}
function renderTabs() {
  var box = el('tabs'); if (!box) return;
  box.innerHTML = TABS.map(function (x) {
    var on = state.tab === x.id;
    return '<button type="button" role="tab" id="tab-' + x.id + '" aria-selected="' + on + '" aria-controls="view" data-tab="' + x.id + '">' + t(x.ar, x.en) + '</button>';
  }).join('');
}
function renderHead() {
  var T = META;
  el('appTitle').textContent = isAr() ? T.app_ar : T.app_en;
  el('appSub').textContent = isAr() ? T.publisher_ar : T.publisher_en;
  el('lblDefault').textContent = t('اللغة الافتراضية', 'Default language');
  var sel = document.querySelector('[data-deflang]');
  if (sel) sel.value = DEFLANG;
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === LANG));
  });
}
function setLang(l) {
  LANG = l; lsSet('lang', l);
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  renderHead(); renderTabs(); render();
}
function setDefLang(l) { DEFLANG = l; lsSet('deflang', l); toast(t('اللغة الافتراضية اتغيرت.', 'Default language saved.')); }

/* ---------- generic controls ---------- */
function indOptions(selected, filter) {
  var codes = IND_ORDER.slice();
  codes.sort(function (a, b) {
    var ea = has(a, 'EGY') ? 0 : 1, eb = has(b, 'EGY') ? 0 : 1;
    if (ea !== eb) return ea - eb;
    return 0;
  });
  return codes.filter(function (c) { return !filter || filter(c); }).map(function (c) {
    var i = IND[c];
    var last = latestOf(c, 'EGY');
    return '<option value="' + c + '"' + (c === selected ? ' selected' : '') + '>' + esc(isAr() ? i.ar : i.en) +
      ' (' + esc(isAr() ? i.unit_ar : i.unit_en) + ')' + (has(c, 'EGY') ? '' : ' — ' + t('لا بيانات لمصر', 'no Egypt data')) + '</option>';
  }).join('');
}
function ctyChips(list) {
  return '<div class="chips">' + CTY.map(function (c) {
    var on = list.indexOf(c.code) >= 0;
    return '<button type="button" class="chip" aria-pressed="' + on + '" data-cty="' + c.code + '">' + esc(isAr() ? c.ar : c.en) +
      (c.aggregate ? '<span class="agg-tag">' + t('تجميع', 'aggregate') + '</span>' : '') + '</button>';
  }).join('') + '</div>';
}
function yearSelect(sel, min, max, ctl) {
  var h = '<select data-ctl="' + ctl + '">';
  for (var y = min; y <= max; y++) h += '<option value="' + y + '"' + (y === sel ? ' selected' : '') + '>' + y + '</option>';
  return h + '</select>';
}

/* ============================ OVERVIEW ============================ */
var KPI = ['TES', 'TESPC', 'GEN', 'SHR_REN_GEN', 'CO2', 'CO2PC', 'ELECPC', 'GASPRICE'];
function kpiCard(code) {
  var l = latestOf(code, 'EGY');
  if (!l) return '';
  var i = IND[code];
  return '<div class="kpi"><div class="n">' + esc(isAr() ? i.ar : i.en) + '</div>' +
    '<div class="v">' + nf(l.v, i.dec) + ' <span class="u">' + esc(isAr() ? i.unit_ar : i.unit_en) + '</span></div>' +
    prov(code, 'EGY', l.y) + explainHtml('ind:' + code) + '</div>';
}
function overviewFacts() {
  var out = [];
  var tes = chg('TES', 'EGY', 1990, 'latest');
  if (tes.ok) {
    out.push(t('إجمالي الإمداد بالطاقة في مصر كان ' + nf(tes.a, 0) + ' تيراجول سنة ' + tes.y0 +
      '، وبقى ' + nf(tes.b, 0) + ' تيراجول سنة ' + tes.y1 + ': زيادة ' + nf(tes.d, 0) + ' تيراجول، بمعدل ' +
      nf(tes.d / tes.n, 0) + ' تيراجول في السنة في المتوسط.',
      'Egypt\'s total energy supply was ' + nf(tes.a, 0) + ' TJ in ' + tes.y0 + ' and ' + nf(tes.b, 0) +
      ' TJ in ' + tes.y1 + ': a change of ' + nf(tes.d, 0) + ' TJ, averaging ' + nf(tes.d / tes.n, 0) + ' TJ a year.'));
  }
  var gas = shareOf('TES_GAS', 'TES', 'EGY', latestOf('TES', 'EGY') ? latestOf('TES', 'EGY').y : 2024);
  if (gas !== null) {
    var y = latestOf('TES', 'EGY').y;
    out.push(t('الغاز الطبيعي كان ' + pct(gas, 1) + ' من إجمالي الإمداد سنة ' + y + '، والنفط ' +
      pct(shareOf('TES_OIL', 'TES', 'EGY', y), 1) + '، والمتجددة ' + pct(shareOf('SH_REN', 'POP', 'EGY', y) === null ? null : val('SH_REN', 'EGY', y), 1) + '.',
      'Natural gas was ' + pct(gas, 1) + ' of total energy supply in ' + y + ', oil ' +
      pct(shareOf('TES_OIL', 'TES', 'EGY', y), 1) + ', and renewables ' + pct(val('SH_REN', 'EGY', y), 1) + '.'));
  }
  var ren = chg('SHR_REN_GEN', 'EGY', 2015, 'latest');
  if (ren.ok) {
    out.push(t('نصيب المتجددة من توليد الكهرباء كان ' + pct(ren.a, 1) + ' سنة ' + ren.y0 + ' وبقى ' +
      pct(ren.b, 1) + ' سنة ' + ren.y1 + '، أي ' + sgn(ren.d, 1) + ' نقطة مئوية.',
      'Renewables were ' + pct(ren.a, 1) + ' of electricity generation in ' + ren.y0 + ' and ' + pct(ren.b, 1) +
      ' in ' + ren.y1 + ', a change of ' + sgn(ren.d, 1) + ' percentage points.'));
  }
  var co2 = chg('CO2PC', 'EGY', 2000, 'latest');
  if (co2.ok) {
    out.push(t('انبعاثات الفرد من ثاني أكسيد الكربون كانت ' + nf(co2.a, 2) + ' طن سنة ' + co2.y0 +
      ' وبقت ' + nf(co2.b, 2) + ' طن سنة ' + co2.y1 + ' (' + sgn(co2.d, 2) + ' طن).',
      'CO2 emissions per person were ' + nf(co2.a, 2) + ' tonnes in ' + co2.y0 + ' and ' + nf(co2.b, 2) +
      ' tonnes in ' + co2.y1 + ' (' + sgn(co2.d, 2) + ' tonnes).'));
  }
  return out;
}
function coverageRows() {
  return IND_ORDER.filter(function (c) { return has(c, 'EGY'); }).map(function (c) {
    var i = IND[c], ys = yearsOf(c, 'EGY'), g = gapsOf(c, 'EGY');
    return [esc(isAr() ? i.ar : i.en), '<code>' + c + '</code>', esc(isAr() ? i.unit_ar : i.unit_en),
      ys[0], ys[ys.length - 1], ys.length, g.length];
  });
}
function viewOverview() {
  var h = '<h2>' + t('نظرة عامة: مصر أولاً', 'Overview: Egypt first') + '</h2>';
  h += '<p class="lede">' + t('آخر سنة منشورة في اللقطة هي ' + Y1 + '. كل رقم هنا من وكالة الطاقة الدولية، ومكتوب تحته كوده وسنته. الثمانية أرقام دول مش ملخص لكل حاجة، لكنهم بيجاوبوا على السؤال الأول: مصر بتستهلك قد إيه، وبتولّد إزاي، وبتنبعث قد إيه.',
    'The latest year in the snapshot is ' + Y1 + '. Every number here comes from the IEA, with its code and year printed underneath. These eight figures are not a summary of everything, but they answer the first question: how much does Egypt use, how does it generate, and how much does it emit.') + '</p>';
  h += '<div class="grid g4">' + KPI.map(kpiCard).join('') + '</div>';

  h += '<div class="card"><h3>' + t('أربع جمل محسوبة من الأرقام', 'Four sentences computed from the numbers') + '</h3>';
  h += '<ul class="plain">' + overviewFacts().map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>';
  h += explainHtml('facts:overview');
  h += '</div>';

  /* supply chart */
  var ys = {}; for (var y = Y0; y <= Y1; y++) ys[y] = val('TES', 'EGY', y);
  h += '<div class="card"><h3>' + t('إجمالي الإمداد بالطاقة في مصر، 1990–' + Y1, 'Egypt\'s total energy supply, 1990–' + Y1) + '</h3>';
  h += '<p class="muted tiny">' + t('المؤشر TES · الوحدة تيراجول · كل نقطة سنة منشورة', 'Indicator TES · unit TJ · every point is a published year') + '</p>';
  h += svgLine({ series: [{ name: t('مصر', 'Egypt'), pts: ys }], y0: Y0, y1: Y1, dec: 0, h: 250, label: t('إجمالي الإمداد بالطاقة في مصر', 'Egypt total energy supply') });
  h += explainHtml('chart:tes');
  h += '<div class="controls"><button type="button" class="btn-sm" data-csv="tes">' + t('تنزيل CSV', 'Download CSV') + '</button></div>';
  h += explainHtml('ctl:csv');
  h += '</div>';

  /* generation mix */
  var gy = latestOf('GEN', 'EGY');
  if (gy) {
    var items = [
      { name: t('الغاز', 'Natural gas'), v: val('GEN_GAS', 'EGY', gy.y) },
      { name: t('النفط', 'Oil'), v: val('GEN_OIL', 'EGY', gy.y) },
      { name: t('المائية', 'Hydro'), v: val('GEN_HYDRO', 'EGY', gy.y) },
      { name: t('الشمسية', 'Solar PV'), v: val('GEN_PV', 'EGY', gy.y) },
      { name: t('الرياح', 'Wind'), v: val('GEN_WIND', 'EGY', gy.y) },
      { name: t('الشمسية الحرارية', 'Solar thermal'), v: val('GEN_SOLARTH', 'EGY', gy.y) }
    ].filter(function (x) { return x.v !== null; });
    items.sort(function (a, b) { return b.v - a.v; });
    h += '<div class="card"><h3>' + t('مزيج توليد الكهرباء في مصر سنة ' + gy.y, 'Egypt\'s electricity generation mix in ' + gy.y) + '</h3>';
    h += '<p class="muted tiny">' + t('الوحدة جيجاوات ساعة · إجمالي التوليد ' + nf(gy.v, 0) + ' جيجاوات ساعة', 'Unit GWh · total generation ' + nf(gy.v, 0) + ' GWh') + '</p>';
    h += svgBars({ items: items, dec: 0, label: t('مزيج توليد الكهرباء', 'Generation mix') });
    h += explainHtml('chart:genmix');
    h += '</div>';
  }

  /* coverage table */
  h += '<div class="card"><h3>' + t('تغطية البيانات لمصر', 'Data coverage for Egypt') + '</h3>';
  h += tbl([t('المؤشر', 'Indicator'), t('الكود', 'Code'), t('الوحدة', 'Unit'), t('أول سنة', 'First year'), t('آخر سنة', 'Last year'), t('عدد السنوات', 'Years'), t('سنوات ناقصة', 'Missing')], coverageRows(), 'cov');
  h += explainHtml('tbl:coverage');
  h += '</div>';

  h += '<div class="card"><h3>' + t('ابدأ من هنا', 'Start here') + '</h3><p>' + t(
    'لو عايز تفهم الصورة كلها، اقرأ التحليلات بالترتيب: الإمداد، الكهرباء، الاستهلاك، الانبعاثات، المقارنات، وبعدين إلى الأمام. كل تحليل بيبني على اللي قبله.',
    'To understand the whole picture, read the analyses in order: supply, electricity, consumption, emissions, comparisons, then forward. Each one builds on the one before.') + '</p>';
  h += '<div class="controls"><button type="button" class="btn-sm" data-tab="analyses">' + t('التحليلات المرقّمة', 'Numbered analyses') + '</button>' +
    '<button type="button" class="btn-sm ghost" data-tab="sources">' + t('المصادر والترخيص', 'Sources and licence') + '</button></div></div>';
  return h;
}

/* ============================ SERIES ============================ */
function viewSeries() {
  var code = state.ind, from = state.from;
  var h = '<h2>' + t('السلاسل الزمنية', 'Time series') + '</h2>';
  h += '<p class="lede">' + t('اختار مؤشر ودول، وشوف كل سنة برقمها. السنوات اللي الوكالة مش نشرتها بتفضل فراغ، ومكتوبة بالاسم تحت الجدول.',
    'Pick an indicator and countries, and see every year with its number. Years the IEA did not publish stay gaps, and are named under the table.') + '</p>';
  h += explainHtml('screen:series');

  h += '<div class="card"><div class="controls">';
  h += '<div class="fld"><label for="indSel">' + t('المؤشر', 'Indicator') + '</label><select id="indSel" data-ctl="ind">' + indOptions(code) + '</select>' + explainHtml('ctl:indicator') + '</div>';
  h += '<div class="fld"><label>' + t('من سنة', 'From year') + '</label>' + yearSelect(from, Y0, Y1 - 5, 'from') + '</div>';
  h += '<div class="fld" style="flex:1 1 100%"><label>' + t('الدول', 'Countries') + '</label>' + ctyChips(state.cty) + explainHtml('ctl:countries') + '</div>';
  h += '</div></div>';

  var i = IND[code];
  if (!i) return h;
  var sel = state.cty.length ? state.cty : ['EGY'];
  var series = sel.map(function (c, k) {
    var pts = {}; for (var y = Y0; y <= Y1; y++) pts[y] = val(code, c, y);
    return { name: cname(c), pts: pts, color: COLORS[k % COLORS.length] };
  });
  h += '<div class="card"><h3>' + esc(isAr() ? i.ar : i.en) + '</h3>';
  h += '<p class="muted tiny">' + esc(isAr() ? i.note_ar : i.note_en) + '</p>';
  h += svgLine({ series: series, y0: Math.max(Y0, from), y1: Y1, dec: i.dec, h: 280, zero: true, label: isAr() ? i.ar : i.en });
  h += explainHtml('chart:line');
  h += '</div>';

  /* table */
  var rows = [];
  for (var y = Y1; y >= Math.max(Y0, from); y--) {
    var r = [y];
    sel.forEach(function (c) {
      var v = val(code, c, y);
      r.push(v === null ? { html: '<span class="muted">—</span>', cls: 'miss' } : nf(v, i.dec));
    });
    rows.push(r);
  }
  h += '<div class="card"><h3>' + t('كل سنة برقمها', 'Every year with its number') + '</h3>';
  h += tbl([t('السنة', 'Year')].concat(sel.map(cname)), rows, 'series');
  h += explainHtml('tbl:series');
  h += '<div class="controls"><button type="button" class="btn-sm" data-csv="series">' + t('تنزيل CSV', 'Download CSV') + '</button></div>';
  h += '</div>';

  /* missing years */
  var miss = sel.map(function (c) {
    var g = gapsOf(code, c), ys2 = yearsOf(code, c);
    return { c: c, g: g, y0: ys2.length ? ys2[0] : null, y1: ys2.length ? ys2[ys2.length - 1] : null };
  });
  var anyGap = miss.some(function (m) { return m.g.length; });
  h += '<div class="card"><h3>' + t('السنوات الناقصة بالاسم', 'Missing years, named') + '</h3>';
  if (!anyGap) {
    h += '<p>' + t('مفيش سنوات ناقصة بين أول وآخر سنة منشورة لأي دولة مختارة في المؤشر ده.',
      'No missing years between the first and last published year for any selected country in this indicator.') + '</p>';
  } else {
    h += '<ul class="plain">' + miss.filter(function (m) { return m.g.length; }).map(function (m) {
      return '<li>' + esc(cname(m.c)) + ': ' + t('منشور من ' + m.y0 + ' لـ' + m.y1 + '، وناقص ' + m.g.length + ' سنة',
        'published ' + m.y0 + ' to ' + m.y1 + ', ' + m.g.length + ' missing') + ' — ' + m.g.join(', ') + '</li>';
    }).join('') + '</ul>';
  }
  h += explainHtml('tbl:missing');
  h += '</div>';
  return h;
}

/* ============================ COMPARE ============================ */
function viewCompare() {
  var code = state.cmpInd, i = IND[code];
  var h = '<h2>' + t('مقارنة الدول', 'Country comparison') + '</h2>';
  h += '<p class="lede">' + t('نفس المؤشر في كل الدول. التجميعات (العالم، أفريقيا، الشرق الأوسط) مكتوب عليها إنها تجميع، ومستثناة من الترتيب.',
    'The same indicator across countries. Aggregates (World, Africa, Middle East) are labelled as aggregates and excluded from the ranking.') + '</p>';
  h += explainHtml('screen:compare');
  h += '<div class="card"><div class="controls">';
  h += '<div class="fld"><label for="cmpSel">' + t('المؤشر', 'Indicator') + '</label><select id="cmpSel" data-ctl="cmpInd">' + indOptions(code) + '</select></div>';
  h += '<div class="fld"><label for="cmpYear">' + t('السنة', 'Year') + '</label><select id="cmpYear" data-ctl="cmpYear">' +
    '<option value="latest"' + (state.cmpYear === 'latest' ? ' selected' : '') + '>' + t('آخر سنة متاحة لكل دولة', 'Latest year for each country') + '</option>' +
    (function () { var s = ''; for (var y = Y1; y >= Y0; y--) s += '<option value="' + y + '"' + (String(state.cmpYear) === String(y) ? ' selected' : '') + '>' + y + '</option>'; return s; })() +
    '</select></div></div></div>';
  if (!i) return h;
  var r = rankAt(code, state.cmpYear);
  if (!r.rows.length) { h += '<div class="card">' + note(t('مفيش بيانات منشورة لهذا المؤشر في السنة دي.', 'No published data for this indicator in that year.')) + '</div>'; return h; }
  var top = r.rows[0], bot = r.rows[r.rows.length - 1];
  var med = median(r.rows.map(function (x) { return x.v; }));
  var items = r.rows.map(function (x) { return { name: cname(x.c), v: x.v, hl: x.c === 'EGY' }; });
  h += '<div class="card"><h3>' + esc(isAr() ? i.ar : i.en) + '</h3>';
  h += '<p class="muted tiny">' + esc(isAr() ? i.unit_ar : i.unit_en) + ' · ' + (state.cmpYear === 'latest' ? t('آخر سنة متاحة لكل دولة (مكتوبة في الجدول)', 'each country\'s latest available year (shown in the table)') : t('سنة ' + state.cmpYear, 'year ' + state.cmpYear)) + '</p>';
  h += svgBars({ items: items, dec: i.dec, rowH: 24, label: isAr() ? i.ar : i.en });
  h += explainHtml('chart:bars');
  h += '</div>';

  var rows = r.rows.map(function (x) {
    return [x.rank, esc(cname(x.c)), x.y, nf(x.v, i.dec), nf(x.v - top.v, i.dec), med === null ? '—' : nf(x.v - med, i.dec)];
  });
  h += '<div class="card"><h3>' + t('الترتيب والفرق عن الأعلى', 'Ranking and gap to the top') + '</h3>';
  h += tbl([t('الترتيب', 'Rank'), t('الدولة', 'Country'), t('السنة', 'Year'), esc(isAr() ? i.unit_ar : i.unit_en), t('الفرق عن الأعلى', 'Gap to top'), t('الفرق عن الوسيط', 'Gap to median')], rows, 'cmp');
  h += explainHtml('tbl:compare');
  h += '<div class="controls"><button type="button" class="btn-sm" data-csv="compare">' + t('تنزيل CSV', 'Download CSV') + '</button></div>';
  h += '</div>';
  h += '<div class="card">' + note(t('الأعلى: ' + cname(top.c) + ' بـ' + nf(top.v, i.dec) + ' · الأدنى: ' + cname(bot.c) + ' بـ' + nf(bot.v, i.dec) +
    ' · الوسيط بين ' + r.n + ' دولة: ' + nf(med, i.dec) + '. مصر في المركز ' + (rankOf(code, 'EGY', state.cmpYear) ? rankOf(code, 'EGY', state.cmpYear).rank : '—') + ' من ' + r.n + '.',
    'Highest: ' + cname(top.c) + ' at ' + nf(top.v, i.dec) + ' · lowest: ' + cname(bot.c) + ' at ' + nf(bot.v, i.dec) +
    ' · median of ' + r.n + ' countries: ' + nf(med, i.dec) + '. Egypt ranks ' + (rankOf(code, 'EGY', state.cmpYear) ? rankOf(code, 'EGY', state.cmpYear).rank : '—') + ' of ' + r.n + '.'), 'proj') + '</div>';
  return h;
}

/* ============================ SIMULATE ============================ */
function simBase(code, cty) { return latestOf(code, cty); }
function histRate(code, cty, span) {
  var l = latestOf(code, cty); if (!l) return null;
  var y0 = Math.max(Y0, l.y - (span || 10));
  var c = cagr(code, cty, y0, l.y);
  return c.ok ? c : null;
}
function viewSimulate() {
  var code = state.simInd, cty = state.simCty, i = IND[code];
  var h = '<h2>' + t('محاكاة', 'Simulation') + '</h2>';
  h += '<p class="lede">' + t('آخر رقم مقاس + معدل تختاره = سلسلة لسنين جاية. كل رقم بعد آخر سنة مقاسة إسقاط، ومكتوب عليه كده، ومفيش رقم إسقاط منسوب للوكالة.',
    'Last measured value + a rate you choose = the following years. Every value after the last measured year is a projection, labelled as such, and no projected value is attributed to the IEA.') + '</p>';
  h += explainHtml('screen:simulate');
  var hr = histRate(code, cty, 10);
  var base = simBase(code, cty);
  if (state.simRate === null && hr) state.simRate = Math.round(hr.pc * 100) / 100;
  h += '<div class="card"><div class="controls">';
  h += '<div class="fld"><label for="simInd">' + t('المؤشر', 'Indicator') + '</label><select id="simInd" data-ctl="simInd">' + indOptions(code, function (c) { return has(c, 'EGY'); }) + '</select></div>';
  h += '<div class="fld"><label for="simCty">' + t('الدولة', 'Country') + '</label><select id="simCty" data-ctl="simCty">' +
    CTY.map(function (c) { return '<option value="' + c.code + '"' + (c.code === cty ? ' selected' : '') + '>' + esc(isAr() ? c.ar : c.en) + '</option>'; }).join('') + '</select></div>';
  h += '<div class="fld"><label for="simRate">' + t('المعدل السنوي %', 'Annual rate %') + '</label><input id="simRate" type="number" step="0.1" data-ctl="simRate" value="' + (state.simRate === null ? '' : state.simRate) + '">' + explainHtml('ctl:rate') + '</div>';
  h += '<div class="fld"><label for="simHor">' + t('سنة الأفق', 'Horizon year') + '</label>' + yearSelect(state.simHorizon, 2025, 2050, 'simHorizon') + explainHtml('ctl:horizon') + '</div>';
  h += '<div class="fld"><label for="simTarget">' + t('هدف (اختياري)', 'Target (optional)') + '</label><input id="simTarget" type="number" step="any" data-ctl="simTarget" value="' + (state.simTarget === null ? '' : state.simTarget) + '">' + explainHtml('ctl:target') + '</div>';
  h += '</div></div>';

  if (!i || !base || !hr) return h + '<div class="card">' + note(t('مفيش بيانات كافية للمحاكاة على المؤشر ده.', 'Not enough data to simulate this indicator.')) + '</div>';
  var rate = state.simRate === null ? hr.pc : state.simRate;
  var r = rate / 100;
  var n = state.simHorizon - base.y;
  var proj = base.v * Math.pow(1 + r, n);
  h += '<div class="card"><h3>' + t('النتيجة', 'The result') + '</h3>';
  h += '<div class="simout"><div class="meas">';
  h += '<div>' + t('آخر رقم مقاس', 'Last measured') + '<b>' + nf(base.v, i.dec) + '</b>' + esc(isAr() ? i.unit_ar : i.unit_en) + ' · ' + base.y + '</div>';
  h += '<div>' + t('المعدل المستخدم', 'Rate used') + '<b>' + sgn(rate, 2) + '%</b>' + t('في السنة', 'per year') + '</div>';
  h += '<div>' + t('الأفق', 'Horizon') + '<b>' + n + '</b>' + t('سنة', 'years') + ' → ' + state.simHorizon + '</div>';
  h += '</div><div class="big">' + nf(proj, i.dec) + ' <span>' + esc(isAr() ? i.unit_ar : i.unit_en) + '</span></div>';
  h += '<p class="tiny muted">' + badge(t('إسقاط', 'Projection'), 'proj') + ' ' + t('مش رقم منشور من الوكالة. الحساب: آخر رقم مقاس مضروب في (1 + المعدل) مرفوع لعدد السنين.',
    'Not an IEA published figure. The arithmetic: last measured value × (1 + rate) ^ years.') + '</p></div>';
  h += formula(t('الإسقاط', 'Projection') + ': ' + nf(base.v, i.dec) + ' × (1 + ' + (r).toFixed(4) + ') ^ ' + n + ' = ' + nf(proj, i.dec) + ' ' + (isAr() ? i.unit_ar : i.unit_en));
  h += formula(t('المعدل التاريخي', 'Historical rate') + ': (' + nf(hr.b, i.dec) + ' ÷ ' + nf(hr.a, i.dec) + ') ^ (1 ÷ ' + hr.n + ') − 1 = ' + (hr.r * 100).toFixed(2) + '% / ' + t('سنة', 'year') + '   [' + hr.y0 + '→' + hr.y1 + ']');
  h += '<p class="muted tiny">' + t('الافتراض: المعدل يفضل ثابت. في الواقع المعدلات بتتغير، والتحليل 51 في قسم «إلى الأمام» بيوضح حساسية النتيجة لتغيير المعدل.',
    'Assumption: the rate stays constant. In reality rates change, and analysis 51 in the forward section shows how sensitive the result is to the rate.') + '</p>';

  /* reverse */
  if (state.simTarget !== null && state.simTarget !== '' && isFinite(state.simTarget) && state.simTarget > 0 && base.v > 0 && n > 0) {
    var need = Math.pow(state.simTarget / base.v, 1 / n) - 1;
    h += '<h3>' + t('الحساب العكسي: المعدل المطلوب للهدف', 'Reverse: the rate the target needs') + '</h3>';
    h += '<div class="simout"><div class="big">' + sgn(need * 100, 2) + '% <span>' + t('في السنة', 'per year') + '</span></div>';
    h += '<p class="tiny muted">' + t('عشان توصل لـ' + nf(state.simTarget, i.dec) + ' في ' + state.simHorizon + ' بداية من ' + nf(base.v, i.dec) + ' في ' + base.y + '.',
      'To reach ' + nf(state.simTarget, i.dec) + ' in ' + state.simHorizon + ' starting from ' + nf(base.v, i.dec) + ' in ' + base.y + '.') + '</p></div>';
    h += formula(t('المعدل المطلوب', 'Required rate') + ': (' + nf(state.simTarget, i.dec) + ' ÷ ' + nf(base.v, i.dec) + ') ^ (1 ÷ ' + n + ') − 1 = ' + (need * 100).toFixed(3) + '%');
  } else if (state.simTarget !== null && state.simTarget !== '' && !(state.simTarget > 0)) {
    h += note(t('الهدف لازم يكون أكبر من صفر عشان الحساب العكسي يبقى له معنى رياضي.', 'The target must be above zero for the reverse calculation to mean anything mathematically.'), 'proj');
  }

  /* table measured vs projected */
  var rows = [];
  for (var y = Math.max(Y0, base.y - 5); y <= state.simHorizon; y++) {
    var measured = val(code, cty, y);
    var p = y > base.y ? base.v * Math.pow(1 + r, y - base.y) : null;
    rows.push([y, measured === null ? { html: '<span class="muted">—</span>', cls: 'miss' } : nf(measured, i.dec),
      p === null ? { html: '<span class="muted">—</span>', cls: 'miss' } : { html: nf(p, i.dec) + ' <span class="badge proj">' + t('إسقاط', 'proj.') + '</span>' }]);
  }
  h += '<h3>' + t('مقاس ومُسقَط جنب بعض', 'Measured and projected side by side') + '</h3>';
  h += tbl([t('السنة', 'Year'), t('مقاس (منشور)', 'Measured (published)'), t('مُسقَط', 'Projected')], rows, 'sim');
  h += explainHtml('tbl:sim');
  h += '<div class="controls"><button type="button" class="btn-sm" data-csv="sim">' + t('تنزيل CSV', 'Download CSV') + '</button></div>';
  h += '</div>';
  return h;
}

/* ============================ SCENARIOS ============================ */
/* Three growth paths on one indicator, each with its own formula, measured and
   projected kept apart, and a reverse calculation for a chosen target. */
function scenBaseRate(code, cty) {
  var hr = histRate(code, cty, 10);
  return hr ? Math.round(hr.pc * 100) / 100 : null;
}
function scenAt(base, r, years) { return base * Math.pow(1 + r / 100, years); }
function viewScenarios() {
  var S = state.scen, code = S.ind, cty = S.cty, i = IND[code];
  var h = '<h2>' + t('سيناريوهات', 'Scenarios') + '</h2>';
  h += '<p class="lede">' + t('نفس الرقم المقاس، تلات مسارات نمو جانب بعض: منخفض وأساسي ومرتفع. كل رقم بعد آخر سنة مقاسة إسقاط معلَّم، وكل مسار بمعادلته، وتحته حساب عكسي للمعدل اللي يوصل لهدف تختاره.',
    'One measured value, three growth paths side by side: low, base and high. Every value after the last measured year is a labelled projection, each path carries its formula, and a reverse calculation below gives the rate a chosen target needs.') + '</p>';
  h += explainHtml('screen:scenarios');
  var base = latestOf(code, cty);
  var auto = scenBaseRate(code, cty);
  var baseRate = (S.base === null || S.base === undefined) ? auto : S.base;
  if (baseRate === null) baseRate = 0;
  h += '<div class="card"><div class="controls">';
  h += '<div class="fld"><label for="scenInd">' + t('المؤشر', 'Indicator') + '</label><select id="scenInd" data-ctl="scenInd">' + indOptions(code, function (c) { return has(c, 'EGY'); }) + '</select></div>';
  h += '<div class="fld"><label for="scenCty">' + t('الدولة', 'Country') + '</label><select id="scenCty" data-ctl="scenCty">' +
    CTY.map(function (c) { return '<option value="' + c.code + '"' + (c.code === cty ? ' selected' : '') + '>' + esc(isAr() ? c.ar : c.en) + '</option>'; }).join('') + '</select></div>';
  h += '<div class="fld"><label for="scenLo">' + t('المعدل المنخفض %', 'Low rate %') + '</label><input id="scenLo" type="number" step="0.1" data-ctl="scenLo" value="' + S.lo + '"></div>';
  h += '<div class="fld"><label for="scenBase">' + t('المعدل الأساسي %', 'Base rate %') + '</label><input id="scenBase" type="number" step="0.1" data-ctl="scenBase" value="' + baseRate + '"></div>';
  h += '<div class="fld"><label for="scenHi">' + t('المعدل المرتفع %', 'High rate %') + '</label><input id="scenHi" type="number" step="0.1" data-ctl="scenHi" value="' + S.hi + '">' + explainHtml('ctl:scenrates') + '</div>';
  h += '<div class="fld"><label for="scenHor">' + t('سنة الأفق', 'Horizon year') + '</label>' + yearSelect(S.horizon, 2025, 2050, 'scenHorizon') + '</div>';
  h += '<div class="fld"><label for="scenTarget">' + t('هدف للحساب العكسي', 'Target for the reverse calculation') + '</label><input id="scenTarget" type="number" step="any" data-ctl="scenTarget" value="' + (S.target === null || S.target === undefined ? '' : S.target) + '"></div>';
  h += '</div></div>';

  if (!i || !base) return h + '<div class="card">' + note(t('مفيش بيانات كافية للمؤشر ده.', 'Not enough data for this indicator.')) + '</div>';
  var n = S.horizon - base.y;
  if (n <= 0) return h + '<div class="card">' + note(t('سنة الأفق لازم تكون بعد آخر سنة مقاسة (' + base.y + ').', 'The horizon year must be after the last measured year (' + base.y + ').'), 'proj') + '</div>';
  var paths = [{ key: 'lo', rate: S.lo, name: t('منخفض', 'Low') }, { key: 'base', rate: baseRate, name: t('أساسي', 'Base') }, { key: 'hi', rate: S.hi, name: t('مرتفع', 'High') }];
  paths.forEach(function (p) { p.v = scenAt(base.v, p.rate, n); });

  h += '<div class="card"><h3>' + t('المسارات الثلاثة سنة ' + S.horizon, 'The three paths in ' + S.horizon) + '</h3>';
  h += '<div class="simout"><div class="meas">';
  h += '<div>' + t('آخر رقم مقاس', 'Last measured') + '<b>' + nf(base.v, i.dec) + '</b>' + esc(isAr() ? i.unit_ar : i.unit_en) + ' · ' + base.y + '</div>';
  h += '<div>' + t('الأفق', 'Horizon') + '<b>' + n + '</b>' + t('سنة', 'years') + ' → ' + S.horizon + '</div>';
  h += '<div>' + t('المؤشر', 'Indicator') + '<b>' + esc(code) + '</b>' + esc(isAr() ? i.unit_ar : i.unit_en) + '</div>';
  h += '</div><div class="big">' + nf(paths[1].v, i.dec) + ' <span>' + esc(isAr() ? i.unit_ar : i.unit_en) + '</span></div>';
  h += '<p class="tiny muted">' + badge(t('إسقاط', 'Projection'), 'proj') + ' ' + t('المسار الأساسي هو المعدل التاريخي محسوب من آخر 10 سنين. الأرقام الثلاثة إسقاطات، مفيش رقم منشور من الوكالة فيها.',
    'The base path is the historical rate computed from the last ten years. All three values are projections; none is an IEA published figure.') + '</p></div>';
  h += figs(paths.map(function (p) { return fnum(p.name + ' (' + sgn(p.rate, 2) + '%)', p.v, isAr() ? i.unit_ar : i.unit_en, i.dec, t('إسقاط', 'projection')); }));
  h += formula(t('المنخفض', 'Low') + ': ' + nf(base.v, i.dec) + ' × (1 + ' + (S.lo / 100).toFixed(4) + ') ^ ' + n + ' = ' + nf(paths[0].v, i.dec) + ' ' + (isAr() ? i.unit_ar : i.unit_en));
  h += formula(t('الأساسي', 'Base') + ': ' + nf(base.v, i.dec) + ' × (1 + ' + (baseRate / 100).toFixed(4) + ') ^ ' + n + ' = ' + nf(paths[1].v, i.dec) + ' ' + (isAr() ? i.unit_ar : i.unit_en));
  h += formula(t('المرتفع', 'High') + ': ' + nf(base.v, i.dec) + ' × (1 + ' + (S.hi / 100).toFixed(4) + ') ^ ' + n + ' = ' + nf(paths[2].v, i.dec) + ' ' + (isAr() ? i.unit_ar : i.unit_en));
  h += formula(t('فرق المسارين', 'Spread between paths') + ': ' + nf(paths[2].v, i.dec) + ' − ' + nf(paths[0].v, i.dec) + ' = ' + nf(paths[2].v - paths[0].v, i.dec) + ' ' + (isAr() ? i.unit_ar : i.unit_en));
  h += '<p class="muted tiny">' + t('الافتراض: المعدل ثابت في كل مسار، ومفيش تغير في الكفاءة ولا في تركيبة الاقتصاد. الفرق بين المسارين هو اللي بيقول حجم أثر السياسة، مش دقة أي مسار لوحده.',
    'Assumption: the rate is constant on each path, with no change in efficiency or economic structure. The spread between paths shows the size of the policy effect, not the accuracy of any single path.') + '</p>';

  /* measured and projected side by side */
  var rows = [];
  for (var y = Math.max(Y0, base.y - 4); y <= S.horizon; y++) {
    var m = val(code, cty, y);
    var r = [y, m === null ? { html: '<span class="muted">—</span>', cls: 'miss' } : nf(m, i.dec)];
    paths.forEach(function (p) {
      r.push(y > base.y ? { html: nf(scenAt(base.v, p.rate, y - base.y), i.dec) + ' <span class="badge proj">' + t('إسقاط', 'proj.') + '</span>' } : { html: '<span class="muted">—</span>', cls: 'miss' });
    });
    rows.push(r);
  }
  h += '<h3>' + t('مقاس ومُسقَط جنب بعض', 'Measured and projected side by side') + '</h3>';
  h += tbl([t('السنة', 'Year'), t('مقاس (منشور)', 'Measured (published)')].concat(paths.map(function (p) { return p.name + ' ' + sgn(p.rate, 1) + '%'; })), rows, 'sim');
  h += '<div class="controls"><button type="button" class="btn-sm" data-csv="scen">' + t('تنزيل CSV', 'Download CSV') + '</button></div>';
  h += '</div>';

  /* reverse calculation */
  h += '<div class="card"><h3>' + t('الحساب العكسي: إيه المعدل اللي يوصل للهدف', 'Reverse: the rate the target needs') + '</h3>';
  var tgt = S.target;
  if (tgt === null || tgt === undefined || tgt === '' || !isFinite(tgt) || tgt <= 0 || base.v <= 0) {
    h += note(t('اكتب هدفاً أكبر من صفر في خانة الهدف، والحساب هيطلع المعدل السنوي المطلوب للوصول له في سنة الأفق، وسنة الوصول لو مشيت على المسار الأساسي.',
      'Enter a target above zero in the target field and the calculation gives the annual rate needed to reach it by the horizon year, and the year it is reached on the base path.'), 'proj');
  } else {
    var need = Math.pow(tgt / base.v, 1 / n) - 1;
    var yearsBase = null;
    if (baseRate > 0 && tgt > base.v) yearsBase = Math.log(tgt / base.v) / Math.log(1 + baseRate / 100);
    else if (baseRate < 0 && tgt < base.v) yearsBase = Math.log(tgt / base.v) / Math.log(1 + baseRate / 100);
    h += '<div class="simout"><div class="big">' + sgn(need * 100, 2) + '% <span>' + t('في السنة', 'per year') + '</span></div>';
    h += '<p class="tiny muted">' + t('عشان توصل لـ' + nf(tgt, i.dec) + ' في ' + S.horizon + ' بداية من ' + nf(base.v, i.dec) + ' في ' + base.y + '.',
      'To reach ' + nf(tgt, i.dec) + ' in ' + S.horizon + ' starting from ' + nf(base.v, i.dec) + ' in ' + base.y + '.') + '</p></div>';
    h += formula(t('المعدل المطلوب', 'Required rate') + ': (' + nf(tgt, i.dec) + ' ÷ ' + nf(base.v, i.dec) + ') ^ (1 ÷ ' + n + ') − 1 = ' + (need * 100).toFixed(3) + '%');
    if (yearsBase !== null && isFinite(yearsBase) && yearsBase > 0) {
      h += formula(t('سنة الوصول على المسار الأساسي', 'Year reached on the base path') + ': ln(' + nf(tgt, i.dec) + ' ÷ ' + nf(base.v, i.dec) + ') ÷ ln(1 + ' + (baseRate / 100).toFixed(4) + ') = ' + yearsBase.toFixed(1) + ' ' + t('سنة', 'years') + ' → ' + Math.round(base.y + yearsBase));
    }
    h += '<p class="muted tiny">' + t('الحساب رياضي على آخر رقم منشور. لو الهدف أصغر من الرقم الحالي، المعدل المطلوب بيطلع سالباً، ومعناه خفض سنوي.',
      'The calculation is arithmetic on the last published value. If the target is below the current value, the required rate is negative and means an annual cut.') + '</p>';
  }
  h += '</div>';
  return h;
}
