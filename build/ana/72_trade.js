/* ============================================================================
   Section 8 — Cross-border trade (62–69)
   What Egypt buys, what it sells, and how the balance flipped.
   ========================================================================== */
sec('trade', 'التجارة عبر الحدود', 'Cross-border trade');

function yoyVolatility(code, cty) {
  var ys = yearsOf(code, cty), i, ch = [];
  for (i = 1; i < ys.length; i++) {
    var a = val(code, cty, ys[i - 1]), b = val(code, cty, ys[i]);
    if (a && b) ch.push(Math.abs(b / a - 1) * 100);
  }
  return { mean: avg(ch), n: ch.length, max: ch.length ? Math.max.apply(null, ch) : null };
}
function firstYearWhere(code, cty, fn) {
  var ys = yearsOf(code, cty), i;
  for (i = 0; i < ys.length; i++) if (fn(val(code, cty, ys[i]), ys[i])) return ys[i];
  return null;
}
function sumSeries(code, cty) {
  var ys = yearsOf(code, cty), s = 0, i;
  for (i = 0; i < ys.length; i++) { var v = val(code, cty, ys[i]); if (v !== null) s += v; }
  return s;
}

ana({ sec: 'trade', inds: ['NETIMP', 'IMP_TOTAL', 'EXP_TOTAL'],
  t: ['مصر بقت مستورد صافٍ للطاقة، لكن التحول مش في اتجاه واحد', 'Egypt became a net energy importer, but the flip is not one-way'],
  s: ['صافي الواردات من 1990 لـ2024، وسنوات تغيّر الإشارة.', 'Net imports from 1990 to 2024, and the years the sign changed.'],
  ex: { what: ['بيحسب صافي الواردات كل سنة (واردات + صادرات بالإشارة الأصلية، والصادرات سالبة)، ويطلع سنين تغيّر الإشارة.',
               'It computes net imports every year (imports plus exports in their original signs, with exports negative) and finds the years the sign changed.'],
        ana: ['زي ما تتابع رصيد حساب: مدة في الموجب ومدة في السالب، والمهم هو الاتجاه والسنين اللي بيتقلب فيها.',
              'Like watching a bank balance: positive for a while, negative for a while, and what matters is the direction and the years it turns.'],
        where: ['NETIMP من رصيد التجارة: IMPORTS + EXPORTS، والصادرات مسجّلة بالسالب في الرصيد الأصلي.',
                'NETIMP from the trade balance: IMPORTS + EXPORTS, with exports recorded negative in the original balance.'],
        why: ['عشان كلمة "مستورد" مش حالة ثابتة: مصر بتتنقل بين التصدير والاستيراد حسب إنتاج الغاز، والسياسة بتتأثر بكل نقلة.',
              'Because "importer" is not a fixed state: Egypt moves between exporting and importing with gas output, and policy reacts to every move.'] },
  run: function () {
    var ys = yearsOf('NETIMP', 'EGY'), flips = [], i;
    for (i = 1; i < ys.length; i++) {
      var p = val('NETIMP', 'EGY', ys[i - 1]), c = val('NETIMP', 'EGY', ys[i]);
      if (p === null || c === null) continue;
      if ((p < 0 && c >= 0) || (p >= 0 && c < 0)) flips.push(ys[i]);
    }
    var first = firstYearWhere('NETIMP', 'EGY', function (v) { return v !== null && v > 0; });
    var last = latestOf('NETIMP', 'EGY'), first0 = firstOf('NETIMP', 'EGY');
    if (!last || !first0) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var pts = {};
    for (var y = 1990; y <= 2024; y++) pts[y] = val('NETIMP', 'EGY', y);
    return {
      html: figs([fv(t('الصافي ' + first0.y, 'Net ' + first0.y), 'NETIMP', 'EGY', first0.y, 0),
                  fv(t('الصافي ' + last.y, 'Net ' + last.y), 'NETIMP', 'EGY', last.y, 0),
                  first === null ? fnum(t('أول سنة مستورد', 'First importing year'), null, '', 0, '') : [t('أول سنة مستورد', 'First importing year'), String(first), '', t('بعد 1990', 'after 1990')],
                  fnum(t('عدد مرات قلب الإشارة', 'Sign changes'), flips.length, '', 0, flips.join(' · ')),
                  fnum(t('أعلى صافي استيراد', 'Largest net imports'), Math.max.apply(null, ys.map(function (yy) { return val('NETIMP', 'EGY', yy) || -1e18; })), t('تيراجول', 'TJ'), 0, t('بالموجب = استيراد', 'positive = importing'))]) +
        svgLine({ series: [{ name: t('صافي الواردات', 'Net imports'), pts: pts }], y0: 1990, y1: 2024, dec: 0, zero: true, h: 240, label: t('صافي واردات الطاقة', 'Net energy imports') }),
      f: 'net imports = IMPORTS + EXPORTS (exports negative in the balance)\n' + first0.y + ': ' + nf(val('IMP_TOTAL', 'EGY', first0.y), 0) + ' + (−' + nf(val('EXP_TOTAL', 'EGY', first0.y), 0) + ') = ' + nf(first0.v, 0) + ' TJ\n' +
         last.y + ': ' + nf(val('IMP_TOTAL', 'EGY', last.y), 0) + ' + (−' + nf(val('EXP_TOTAL', 'EGY', last.y), 0) + ') = ' + nf(last.v, 0) + ' TJ',
      as: t('الإشارة هنا بتعتمد على اصطلاح الرصيد: الصادرات سالبة. أي حد يجمع الواردات ناقص الصادرات بالقيمة المطلقة هيطلع رقم غلط، وده اللي بيحصل لو الصادرات اتقرت بالموجب.',
            'The sign depends on the balance convention: exports are negative. Anyone subtracting the absolute value of exports gets a wrong number, which is what happens if exports are read as positive.'),
      cn: t('مصر كانت مصدّر صافٍ بـ' + nf(Math.abs(first0.v), 0) + ' تيراجول سنة ' + first0.y + '، وبقت مستورد صافٍ بـ' + nf(last.v, 0) +
            ' تيراجول سنة ' + last.y + '. أول سنة استيراد كانت ' + first + '، والإشارة اتقلبت ' + flips.length + ' مرات (' + flips.join('، ') +
            ')، يعني التحول مش خط مستقيم: كل ما إنتاج الغاز بيزيد بترجع مصدّر، وكل ما يقل بترجع مستورد.',
            'Egypt was a net exporter of ' + nf(Math.abs(first0.v), 0) + ' TJ in ' + first0.y + ' and a net importer of ' + nf(last.v, 0) +
            ' TJ in ' + last.y + '. The first importing year was ' + first + ', and the sign changed ' + flips.length + ' times (' + flips.join(', ') +
            '), so the move is not a straight line: as gas output rises the country exports again, and as it falls it imports again.')
    };
  } });

ana({ sec: 'trade', inds: ['IMP_TOTAL', 'TES'],
  t: ['الواردات الإجمالية: من 5% لـ37% من الإمداد', 'Gross imports: from 5% to 37% of supply'],
  s: ['نمو الواردات وحصتها من الإمداد، ومعدل النمو السنوي.', 'Import growth and its share of supply, with the annual growth rate.'],
  ex: { what: ['بيقيس الواردات الإجمالية بكل المنتجات، ويقسمها على إجمالي الإمداد في نفس السنة.',
               'It measures gross imports of all products and divides them by total supply in the same year.'],
        ana: ['زي ما تقيس نسبة الأكل اللي بيتشرى من بره البيت: النسبة بتقول الاعتماد، والرقم بيقول الحجم.',
              'Like measuring the share of food bought from outside the household: the share shows dependence, the amount shows size.'],
        where: ['IMP_TOTAL من IMPORTS × TOTAL، وTES من تدفق TES، نفس اللقطة ونفس السنة.',
                'IMP_TOTAL from IMPORTS × TOTAL and TES from the TES flow, same snapshot, same year.'],
        why: ['عشان حجم الفاتورة وحده مش كافي: 1.6 مليون تيراجول في اقتصاد 4.3 مليون تيراجول حاجة، وفي اقتصاد 8 مليون حاجة تانية.',
              'Because the size of the bill alone is not enough: 1.6 million TJ in a 4.3-million-TJ economy is one thing, in an 8-million one it is another.'] },
  run: function () {
    var l = latestOf('IMP_TOTAL', 'EGY'), f = firstOf('IMP_TOTAL', 'EGY');
    if (!l || !f) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var c = cagr('IMP_TOTAL', 'EGY', f.y, l.y);
    var sh1 = shareOf('IMP_TOTAL', 'TES', 'EGY', l.y), sh0 = shareOf('IMP_TOTAL', 'TES', 'EGY', f.y);
    return {
      html: figs([fv(t('الواردات ' + f.y, 'Imports ' + f.y), 'IMP_TOTAL', 'EGY', f.y, 0),
                  fv(t('الواردات ' + l.y, 'Imports ' + l.y), 'IMP_TOTAL', 'EGY', l.y, 0),
                  fnum(t('المضاعف', 'Multiple'), l.v / f.v, '×', 1, f.y + '→' + l.y),
                  fnum(t('النمو السنوي', 'Annual growth'), c.ok ? c.pc : null, '%', 2, f.y + '→' + l.y + ' CAGR'),
                  fnum(t('الحصة ' + f.y, 'Share ' + f.y), sh0, '%', 1, t('من الإمداد', 'of supply')),
                  fnum(t('الحصة ' + l.y, 'Share ' + l.y), sh1, '%', 1, t('من الإمداد', 'of supply'))]),
      f: 'imports share = IMP_TOTAL ÷ TES × 100\n' + l.y + ': ' + nf(l.v, 0) + ' ÷ ' + nf(val('TES', 'EGY', l.y), 0) + ' × 100 = ' + pct(sh1, 1) +
         '\ngrowth = (' + nf(l.v, 0) + ' ÷ ' + nf(f.v, 0) + ') ^ (1 ÷ ' + (l.y - f.y) + ') − 1 = ' + (c.ok ? (c.pc).toFixed(2) : '—') + '%',
      as: t('الواردات هنا إجمالية، وفيها نفط وغاز ومنتجات مستوردة بتتصدّر تاني بعد التكرير، فمش كلها استهلاك محلي.',
            'Imports here are gross and include oil, gas and products that are partly re-exported after refining, so not all of it is domestic consumption.'),
      cn: t('الواردات كبرت ' + nf(l.v / f.v, 1) + ' مرة بين ' + f.y + ' و' + l.y + ' بمعدل ' + (c.ok ? nf(c.pc, 2) : '—') +
            '% في السنة، وحصتها من الإمداد طلعت من ' + pct(sh0, 1) + ' لـ' + pct(sh1, 1) + '. يعني كل تيراجول من كل أربعة بييجي من بره، مقابل واحد من كل عشرين سنة ' + f.y + '.',
            'Imports grew ' + nf(l.v / f.v, 1) + ' times between ' + f.y + ' and ' + l.y + ' at ' + (c.ok ? nf(c.pc, 2) : '—') +
            '% a year, and their share of supply rose from ' + pct(sh0, 1) + ' to ' + pct(sh1, 1) + ': about one terajoule in four now comes from outside, against one in twenty in ' + f.y + '.')
    };
  } });

ana({ sec: 'trade', inds: ['EXP_GAS', 'GEN_GAS'],
  t: ['صادرات الغاز: من 627 ألف تيراجول لـ53 ألف', 'Gas exports: from 627 thousand TJ to 53 thousand'],
  s: ['مسار صادرات الغاز، سنة الذروة، وأعمق هبوط.', 'The path of gas exports, the peak year, and the deepest fall.'],
  ex: { what: ['بيتابع صادرات الغاز سنة بسنة، ويطلع سنة الذروة وأكبر هبوط وأكبر انتعاش.',
               'It follows gas exports year by year and finds the peak, the largest fall and the largest recovery.'],
        ana: ['زي ما تتابع محصول بستان بيتباع للخارج: سنة كويسة بتملأ الخزنة، وسنة ضعيفة بتفرّغها، والفرق بيبان في الميزان.',
              'Like following an orchard crop sold abroad: a good year fills the account, a weak one empties it, and the difference shows in the balance.'],
        where: ['EXP_GAS = EXPORTS × NATGAS من رصيد التجارة، معروضة بالموجب.',
                'EXP_GAS = EXPORTS × NATGAS from the trade balance, shown positive.'],
        why: ['عشان الغاز كان أهم مصدر للنقد الأجنبي في مصر، وانهياره بيفسر جزء كبير من أزمة العملة وارتفاع فاتورة الاستيراد.',
              'Because gas was one of Egypt\'s main sources of foreign currency, and its collapse explains much of the currency pressure and the higher import bill.'] },
  run: function () {
    var ys = yearsOf('EXP_GAS', 'EGY'), i, peak = null, drop = null, rise = null;
    for (i = 0; i < ys.length; i++) {
      var vv = val('EXP_GAS', 'EGY', ys[i]);
      if (peak === null || vv > peak.v) peak = { y: ys[i], v: vv };
      var pv = val('EXP_GAS', 'EGY', ys[i - 1]);
      if (i > 0 && pv !== null && pv > 0) {
        var d = vv - pv;
        if (drop === null || d < drop.d) drop = { y: ys[i], d: d, from: pv, to: vv };
        if (rise === null || d > rise.d) rise = { y: ys[i], d: d, from: pv, to: vv };
      }
    }
    var last = latestOf('EXP_GAS', 'EGY');
    if (!peak || !last) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var pts = {};
    for (var y = 2004; y <= 2024; y++) pts[y] = val('EXP_GAS', 'EGY', y);
    return {
      html: figs([fnum(t('الذروة ' + peak.y, 'Peak ' + peak.y), peak.v, t('تيراجول', 'TJ'), 0, 'EXP_GAS'),
                  fv(t('في ' + last.y, 'In ' + last.y), 'EXP_GAS', 'EGY', last.y, 0),
                  fnum(t('الانخفاض عن الذروة', 'Fall from peak'), (last.v / peak.v - 1) * 100, '%', 1, peak.y + '→' + last.y),
                  fnum(t('أكبر هبوط سنوي', 'Largest one-year fall'), drop.d, t('تيراجول', 'TJ'), 0, String(drop.y)),
                  fnum(t('أكبر انتعاش سنوي', 'Largest one-year rise'), rise.d, t('تيراجول', 'TJ'), 0, String(rise.y))]) +
        svgLine({ series: [{ name: t('صادرات الغاز', 'Gas exports'), pts: pts }], y0: 2004, y1: 2024, dec: 0, zero: true, h: 240, label: t('صادرات الغاز الطبيعي', 'Natural gas exports') }),
      f: 'change from peak = (' + nf(last.v, 0) + ' ÷ ' + nf(peak.v, 0) + ' − 1) × 100 = ' + pct((last.v / peak.v - 1) * 100, 1) +
         '\nlargest fall = ' + nf(drop.from, 0) + ' → ' + nf(drop.to, 0) + ' in ' + drop.y + ' (' + nf(drop.d, 0) + ' TJ)',
      as: t('الصادرات بتتحسب من رصيد التجارة، ومش بتفرّق بين غاز بأنابيب وغاز مسال. سنة 2015 الصادرات كانت 8,813 تيراجول فقط، وده أقل من 2% من الذروة.',
            'Exports come from the trade balance and do not distinguish pipeline gas from LNG. In 2015 exports were only 8,813 TJ, under 2% of the peak.'),
      cn: t('صادرات الغاز وصلت القمة سنة ' + peak.y + ' بـ' + nf(peak.v, 0) + ' تيراجول، ونزلت لـ' + nf(last.v, 0) + ' سنة ' + last.y +
            '، يعني ' + pct((last.v / peak.v - 1) * 100, 1) + ' عن القمة. الانتعاش اللي حصل بين 2019 و2021 (' + nf(rise.d, 0) +
            ' تيراجول في سنة واحدة) اترجع تاني بعد 2021. الصادرات بقت حاجة متقلبة مش مصدر ثابت للنقد الأجنبي.',
            'Gas exports peaked in ' + peak.y + ' at ' + nf(peak.v, 0) + ' TJ and fell to ' + nf(last.v, 0) + ' in ' + last.y +
            ', which is ' + pct((last.v / peak.v - 1) * 100, 1) + ' from the peak. The recovery between 2019 and 2021 (a ' + nf(rise.d, 0) +
            '-TJ jump in a single year) was lost again after 2021. Exports have become a volatile line, not a stable source of foreign currency.')
    };
  } });

ana({ sec: 'trade', inds: ['IMP_GAS', 'IMP_TOTAL'],
  t: ['واردات الغاز: من صفر لـ461 ألف تيراجول', 'Gas imports: from zero to 461 thousand TJ'],
  s: ['أول سنة استيراد غاز، والنمو، وحصة الغاز من فاتورة الواردات.', 'The first gas-import year, the growth, and gas as a share of the import bill.'],
  ex: { what: ['بيطلع أول سنة ظهرت فيها واردات غاز، ويقيس نموها وحصتها من إجمالي الواردات.',
               'It finds the first year gas imports appear, then measures their growth and their share of total imports.'],
        ana: ['زي ما تحوّل من بائع لمنتج لشراي: مش بس الكمية اللي بتتغير، لكن اتجاه الفلوس نفسه.',
              'Like turning from seller to buyer: it is not only the quantity that changes, but the direction of the money.'],
        where: ['IMP_GAS = IMPORTS × NATGAS، وIMP_TOTAL = IMPORTS × TOTAL، من رصيد التجارة.',
                'IMP_GAS = IMPORTS × NATGAS and IMP_TOTAL = IMPORTS × TOTAL, from the trade balance.'],
        why: ['عشان واردات الغاز بتتحدد بالأسعار العالمية للغاز المسال، وهي أعلى وأقل استقراراً من الغاز المحلي.',
              'Because gas imports are priced on the world LNG market, which is higher and less stable than domestic gas.'] },
  run: function () {
    var first = firstYearWhere('IMP_GAS', 'EGY', function (v) { return v !== null && v > 0; });
    var l = latestOf('IMP_GAS', 'EGY');
    if (!first || !l) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var c = cagr('IMP_GAS', 'EGY', first, l.y);
    var share = shareOf('IMP_GAS', 'IMP_TOTAL', 'EGY', l.y);
    var pts = {};
    for (var y = 2010; y <= 2024; y++) pts[y] = val('IMP_GAS', 'EGY', y);
    return {
      html: figs([[t('أول سنة استيراد', 'First import year'), String(first), '', t('قبلها صفر أو غير منشور', 'zero or unpublished before')],
                  fv(t('الواردات ' + first, 'Imports ' + first), 'IMP_GAS', 'EGY', first, 0),
                  fv(t('الواردات ' + l.y, 'Imports ' + l.y), 'IMP_GAS', 'EGY', l.y, 0),
                  fnum(t('النمو السنوي', 'Annual growth'), c.ok ? c.pc : null, '%', 1, first + '→' + l.y),
                  fnum(t('حصة الغاز من الواردات', 'Gas share of imports'), share, '%', 1, l.y)]) +
        svgLine({ series: [{ name: t('واردات الغاز', 'Gas imports'), pts: pts }], y0: 2010, y1: 2024, dec: 0, zero: true, h: 230, label: t('واردات الغاز الطبيعي', 'Natural gas imports') }),
      f: 'gas share of imports = IMP_GAS ÷ IMP_TOTAL × 100\n' + l.y + ': ' + nf(l.v, 0) + ' ÷ ' + nf(val('IMP_TOTAL', 'EGY', l.y), 0) + ' × 100 = ' + pct(share, 1),
      as: t('السلسلة مش كاملة: فيه سنين مفيهاش صف واردات غاز منشور أصلاً (زي 2019)، وسيبناها فراغ مش صفر.',
            'The series is not complete: some years have no published gas-import row at all (2019, for example), and those stay gaps rather than zeros.'),
      cn: t('واردات الغاز بدأت سنة ' + first + ' بـ' + nf(val('IMP_GAS', 'EGY', first), 0) + ' تيراجول، ووصلت ' + nf(l.v, 0) + ' سنة ' + l.y +
            '، وبقت ' + pct(share, 1) + ' من فاتورة الواردات. الغاز اللي كان بيطلع كان بيجيب عملة، والغاز اللي بيدخل بقى بياكل عملة.',
            'Gas imports began in ' + first + ' at ' + nf(val('IMP_GAS', 'EGY', first), 0) + ' TJ, reached ' + nf(l.v, 0) + ' in ' + l.y +
            ', and are now ' + pct(share, 1) + ' of the import bill. Gas that used to leave earned foreign currency; gas that now arrives spends it.')
    };
  } });

ana({ sec: 'trade', inds: ['EXP_GAS', 'IMP_GAS'],
  t: ['ميزان الغاز: صافي التصدير بقى صافي استيراد', 'The gas balance: net exports became net imports'],
  s: ['الصادرات ناقص الواردات سنة بسنة، وأول سنة تحوّل.', 'Exports minus imports year by year, and the first year the balance turned.'],
  ex: { what: ['بيحسب صافي الغاز (صادرات ناقص واردات) لكل سنة، ويطلع أول سنة بقى فيها البلد مستورد صافٍ للغاز.',
               'It computes net gas (exports minus imports) for each year and finds the first year Egypt became a net gas importer.'],
        ana: ['زي ما تطرح اللي بتبيعه من اللي بتشتريه في نفس السلعة: الرقم الصافي بيقول أنت فين من السوق.',
              'Like subtracting what you buy from what you sell in the same good: the net tells you where you stand.'],
        where: ['EXP_GAS وIMP_GAS من رصيد التجارة لمنتج NATGAS.',
                'EXP_GAS and IMP_GAS from the trade balance for product NATGAS.'],
        why: ['عشان ميزان الغاز هو أوضح مؤشر على أمن الطاقة المصري: نفس البلد بيبيع وبيشتري الغاز في نفس السنة.',
              'Because the gas balance is the clearest indicator of Egyptian energy security: the same country sells and buys gas in the same year.'] },
  run: function () {
    var ys = [], y, first = null, rows = [];
    for (y = 2004; y <= 2024; y++) {
      var e = val('EXP_GAS', 'EGY', y), i = val('IMP_GAS', 'EGY', y);
      var net = (e === null && i === null) ? null : (e || 0) - (i || 0);
      if (net === null) continue;
      ys.push({ y: y, net: net, e: e, i: i });
      if (first === null && net < 0) first = y;
    }
    if (!ys.length) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var last = ys[ys.length - 1];
    var best = ys.reduce(function (a, b) { return b.net > a.net ? b : a; });
    return {
      html: figs([fnum(t('أفضل سنة تصدير', 'Best export year'), best.net, t('تيراجول', 'TJ'), 0, String(best.y)),
                  fnum(t('أول سنة استيراد صافٍ', 'First net import year'), first, '', 0, t('صافي سالب', 'negative net')),
                  fnum(t('صافي ' + last.y, 'Net ' + last.y), last.net, t('تيراجول', 'TJ'), 0, t('سالب = استيراد', 'negative = importing')),
                  fv(t('صادرات ' + last.y, 'Exports ' + last.y), 'EXP_GAS', 'EGY', last.y, 0),
                  fv(t('واردات ' + last.y, 'Imports ' + last.y), 'IMP_GAS', 'EGY', last.y, 0)]) +
        tbl([t('السنة', 'Year'), t('الصادرات', 'Exports'), t('الواردات', 'Imports'), t('الصافي', 'Net')],
          ys.map(function (r) { return [r.y, r.e === null ? '—' : nf(r.e, 0), r.i === null ? '—' : nf(r.i, 0), nf(r.net, 0)]; }), 'gas'),
      f: 'net gas = EXP_GAS − IMP_GAS\n' + last.y + ': ' + nf(last.e || 0, 0) + ' − ' + nf(last.i || 0, 0) + ' = ' + nf(last.net, 0) + ' TJ',
      as: t('الفراغ في عمود الواردات معناه مفيش صف منشور، مش صفر. وحساب الصافي بيعامل الغياب كصفر، فسنين زي 2019 لازم تتقرا بحذر.',
            'A dash in the imports column means no published row, not zero. The net treats absence as zero, so years such as 2019 must be read with care.'),
      cn: t('مصر كانت تصدّر غاز صافياً بأفضل رقم ' + nf(best.net, 0) + ' تيراجول سنة ' + best.y + '، وأول سنة بقت فيها مستورد صافٍ هي ' + first +
            '. سنة ' + last.y + ' الصافي ' + nf(last.net, 0) + ' تيراجول، يعني البلد بيدفع في الاتجاهين: بيصدّر كمية صغيرة وبيستورد كمية أكبر.',
            'Egypt exported ' + nf(best.net, 0) + ' TJ net of gas at its best, in ' + best.y + ', and first became a net importer in ' + first +
            '. In ' + last.y + ' the net is ' + nf(last.net, 0) + ' TJ: the country pays in both directions, exporting a little and importing more.')
    };
  } });

ana({ sec: 'trade', inds: ['IMP_OIL', 'EXP_OIL'],
  t: ['النفط: مصر بقت مستورد صافٍ بعد ما كانت مصدّر', 'Oil: Egypt became a net importer after being an exporter'],
  s: ['واردات وصادرات النفط والمنتجات، والصافي بينهم 1990 و2024.', 'Oil and product imports and exports, and the net between them in 1990 and 2024.'],
  ex: { what: ['بيقارن واردات النفط والمنتجات بصادراتها في أول وآخر سنة، ويحسب الصافي.',
               'It compares oil and product imports with exports in the first and last year and computes the net.'],
        ana: ['زي مصنع بيستورد خام وبيبيع منتج: لو استورد أكتر مما باع، صافي الحركة بقى في اتجاه الاستيراد.',
              'Like a factory importing crude and selling product: when it imports more than it sells, the net moves to the import side.'],
        where: ['IMP_OIL وEXP_OIL من رصيد التجارة لمنتج MTOTOIL، وهو مجموع الخام والمنتجات بدون تكرار.',
                'IMP_OIL and EXP_OIL from the trade balance for MTOTOIL, the sum of crude and products without double counting.'],
        why: ['عشان ده بيوضح إن مصر بتستورد خام وبتصدّر منتجات مكررة، وأن ميزان النفط بيتحدد بحجم التكرير مش بحجم الإنتاج بس.',
              'Because it shows Egypt imports crude and exports refined products, so the oil balance depends on refining capacity, not only on output.'] },
  run: function () {
    var y1 = (latestOf('IMP_OIL', 'EGY') || {}).y, y0 = 1990;
    var i1 = val('IMP_OIL', 'EGY', y1), e1 = val('EXP_OIL', 'EGY', y1);
    var i0 = val('IMP_OIL', 'EGY', y0), e0 = val('EXP_OIL', 'EGY', y0);
    if (i1 === null || e1 === null || i0 === null || e0 === null) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    return {
      html: figs([fv(t('واردات ' + y0, 'Imports ' + y0), 'IMP_OIL', 'EGY', y0, 0),
                  fv(t('صادرات ' + y0, 'Exports ' + y0), 'EXP_OIL', 'EGY', y0, 0),
                  fnum(t('الصافي ' + y0, 'Net ' + y0), e0 - i0, t('تيراجول', 'TJ'), 0, t('موجب = تصدير', 'positive = exporting')),
                  fv(t('واردات ' + y1, 'Imports ' + y1), 'IMP_OIL', 'EGY', y1, 0),
                  fv(t('صادرات ' + y1, 'Exports ' + y1), 'EXP_OIL', 'EGY', y1, 0),
                  fnum(t('الصافي ' + y1, 'Net ' + y1), e1 - i1, t('تيراجول', 'TJ'), 0, t('سالب = استيراد', 'negative = importing'))]),
      f: 'net oil = EXP_OIL − IMP_OIL\n' + y0 + ': ' + nf(e0, 0) + ' − ' + nf(i0, 0) + ' = ' + nf(e0 - i0, 0) + ' TJ\n' + y1 + ': ' + nf(e1, 0) + ' − ' + nf(i1, 0) + ' = ' + nf(e1 - i1, 0) + ' TJ',
      as: t('MTOTOIL بيجمع الخام والمنتجات، فمش ممكن يحصل جمع مزدوج. لكن الرصيد مش بيقول الخام داخل والمنتج خارج، وده تفصيل مهم للتكرير مش متاح في اللقطة.',
            'MTOTOIL covers crude and products together, so no double counting is possible. But the balance does not say crude in and product out, and that refining detail is not in this snapshot.'),
      cn: t('سنة ' + y0 + ' مصر كانت مصدّر نفط صافٍ بـ' + nf(e0 - i0, 0) + ' تيراجول، وسنة ' + y1 + ' بقت مستورد صافٍ بـ' + nf(Math.abs(e1 - i1), 0) +
            ' تيراجول. الواردات كبرت ' + nf(i1 / i0, 1) + ' مرة والصادرات نزلت ' + pct((e1 / e0 - 1) * 100, 1) +
            '، يعني الفجوة مش من انهيار التصدير لوحده لكن من نمو الاستيراد كمان.',
            'In ' + y0 + ' Egypt was a net oil exporter by ' + nf(e0 - i0, 0) + ' TJ; in ' + y1 + ' it is a net importer by ' + nf(Math.abs(e1 - i1), 0) +
            ' TJ. Imports grew ' + nf(i1 / i0, 1) + ' times while exports fell ' + pct((e1 / e0 - 1) * 100, 1) +
            '%, so the gap comes from import growth as much as from weaker exports.')
    };
  } });

ana({ sec: 'trade', inds: ['IMP_TOTAL', 'EXP_TOTAL'],
  t: ['الواردات بتتقلب أكتر من الصادرات', 'Imports swing more than exports'],
  s: ['متوسط التغير السنوي في الاتجاهين، وأكبر قفزة استيراد.', 'The average annual change in both directions, and the largest import jump.'],
  ex: { what: ['بيحسب متوسط التغير السنوي المطلق للواردات والصادرات، ويطلع أكبر قفزة في كل اتجاه.',
               'It computes the mean absolute annual change in imports and exports and finds the largest jump in each direction.'],
        ana: ['زي ما تقيس استقرار دخل شهر بشهر: المتوسط بيقول الدخل ثابت ولا بيتقلب، والرقم لوحده مش كفاية.',
              'Like measuring month-to-month income stability: the average says whether it is steady, and the total alone does not.'],
        where: ['من سلسلتي IMP_TOTAL وEXP_TOTAL المنشورتين، والتغير محسوب سنة لسنة.',
                'From the published IMP_TOTAL and EXP_TOTAL series, with change computed year on year.'],
        why: ['عشان التخطيط محتاج يعرف أي جانب بيتقلب: لو الواردات هي المتقلبة، فالتوقعات المالية أصعب من ما يبدو.',
              'Because planning needs to know which side moves: if imports are the volatile side, financial forecasting is harder than it looks.'] },
  run: function () {
    var vi = yoyVolatility('IMP_TOTAL', 'EGY'), ve = yoyVolatility('EXP_TOTAL', 'EGY');
    if (vi.mean === null || ve.mean === null) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var ys = yearsOf('IMP_TOTAL', 'EGY'), big = null, i;
    for (i = 1; i < ys.length; i++) {
      var a = val('IMP_TOTAL', 'EGY', ys[i - 1]), b = val('IMP_TOTAL', 'EGY', ys[i]);
      if (!a) continue;
      var d = (b - a) / a * 100;
      if (big === null || Math.abs(d) > Math.abs(big.d)) big = { y: ys[i], d: d };
    }
    return {
      html: figs([fnum(t('تقلب الواردات', 'Import volatility'), vi.mean, '%', 1, t('متوسط التغير السنوي المطلق', 'mean absolute annual change')),
                  fnum(t('تقلب الصادرات', 'Export volatility'), ve.mean, '%', 1, t('متوسط التغير السنوي المطلق', 'mean absolute annual change')),
                  fnum(t('أكبر تغير في الواردات', 'Largest import change'), big ? big.d : null, '%', 1, big ? String(big.y) : ''),
                  fnum(t('عدد السنوات', 'Years compared'), vi.n, '', 0, '1990–2024')]),
      f: 'volatility = mean(|value(y) ÷ value(y−1) − 1|) × 100\nimports = ' + nf(vi.mean, 1) + '%  ·  exports = ' + nf(ve.mean, 1) + '%\nlargest import change: ' + (big ? sgn(big.d, 1) + '% in ' + big.y : '—'),
      as: t('التقلب هنا بيقيس الحركة النسبية مش مستوى المخاطرة. واردات بدأت من رقم صغير بتظهر متقلبة أكتر، وده بيأثر على المقارنة.',
            'Volatility here measures relative movement, not risk. Imports starting from a small base look more volatile, which affects the comparison.'),
      cn: t('متوسط التغير السنوي في الواردات ' + nf(vi.mean, 1) + '% مقابل ' + nf(ve.mean, 1) + '% في الصادرات، يعني الواردات هي الجانب الأقل استقراراً. ' +
            'أكبر تغير في الواردات كان ' + (big ? sgn(big.d, 1) + '% سنة ' + big.y : '—') + '، وده يفسر ليه فاتورة الاستيراد بتتغير فجأة.',
            'The mean annual change is ' + nf(vi.mean, 1) + '% for imports against ' + nf(ve.mean, 1) + '% for exports, so imports are the less stable side. The largest import change was ' +
            (big ? sgn(big.d, 1) + '% in ' + big.y : '—') + ', which is why the import bill moves suddenly.')
    };
  } });

ana({ sec: 'trade', inds: ['IMPDEP', 'SELFR'],
  t: ['اعتماد مصر على الاستيراد مقابل 19 دولة', 'Egypt\'s import dependence against 19 countries'],
  s: ['ترتيب مصر في صافي الاعتماد، وأين تقع بين الجيران.', 'Egypt\'s rank on net dependence, and where it sits among its neighbours.'],
  ex: { what: ['بيرتب الدول بصافي الاعتماد على الاستيراد سنة 2024، ويحدد موقع مصر.',
               'It ranks countries by net import dependence in 2024 and locates Egypt.'],
        ana: ['زي ما تعرف نسبة استيراد كل بيت في العمارة: اللي بيستورد كل حاجته غير اللي بيصدّر.',
              'Like knowing each household\'s import share in a building: the one importing everything is not the one exporting.'],
        where: ['IMPDEP = (IMPORTS + EXPORTS) ÷ TES × 100 لكل دولة، والتجميعات مستثناة.',
                'IMPDEP = (IMPORTS + EXPORTS) ÷ TES × 100 for each country, with aggregates excluded.'],
        why: ['عشان الاعتماد على الاستيراد في مصر مش الأعلى في المنطقة: دول الخليج مصدّرة، والمغرب والأردن مستوردين أكتر بكتير.',
              'Because Egyptian import dependence is not the highest in the region: the Gulf exports, while Morocco and Jordan import far more.'] },
  run: function () {
    var r = rankAt('IMPDEP', 2024);
    if (!r.rows.length) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var me = null, i;
    for (i = 0; i < r.rows.length; i++) if (r.rows[i].c === 'EGY') me = r.rows[i];
    var items = r.rows.map(function (x) { return { name: cname(x.c), v: x.v, hl: x.c === 'EGY' }; });
    return {
      html: figs([fnum(t('مصر', 'Egypt'), me ? me.v : null, '%', 1, 'IMPDEP 2024'),
                  fnum(t('الترتيب', 'Rank'), me ? me.rank : null, '', 0, t('من ' + r.n + '، الأعلى اعتماداً أولاً', 'of ' + r.n + ', most dependent first')),
                  fnum(t('الأعلى', 'Highest'), r.rows[0].v, '%', 1, cname(r.rows[0].c)),
                  fnum(t('الأدنى', 'Lowest'), r.rows[r.rows.length - 1].v, '%', 1, cname(r.rows[r.rows.length - 1].c))]) +
        svgBars({ items: items, dec: 1, rowH: 20, label: t('صافي الاعتماد على الاستيراد 2024', 'Net import dependence 2024') }),
      f: 'IMPDEP = (IMPORTS + EXPORTS) ÷ TES × 100\nEgypt: (' + nf(val('IMP_TOTAL', 'EGY', 2024), 0) + ' − ' + nf(val('EXP_TOTAL', 'EGY', 2024), 0) + ') ÷ ' + nf(val('TES', 'EGY', 2024), 0) + ' × 100 = ' + pct(me ? me.v : null, 1),
      as: t('الترتيب على سنة واحدة، ودولة مصدّرة بتبان بالسالب لأن صادراتها أكبر من وارداتها. الرقم بيقيس الاعتماد الصافي مش حجم التجارة.',
            'The ranking is for one year, and an exporting country appears negative because its exports exceed its imports. The number measures net dependence, not trade volume.'),
      cn: t('مصر رقم ' + (me ? me.rank : '—') + ' من ' + r.n + ' في صافي الاعتماد على الاستيراد بـ' + pct(me ? me.v : null, 1) +
            ' سنة 2024. يعني مصر في النص: أقل اعتماداً من ' + cname(r.rows[0].c) + ' (' + pct(r.rows[0].v, 1) + ') وأعلى من الخليج المصدّر. المشكلة مش في الحجم، لكن في سرعة التقلب.',
            'Egypt ranks ' + (me ? me.rank : '—') + ' of ' + r.n + ' on net import dependence at ' + pct(me ? me.v : null, 1) +
            ' in 2024. That is the middle: less dependent than ' + cname(r.rows[0].c) + ' (' + pct(r.rows[0].v, 1) + ') and more than the exporting Gulf. The problem is not the level but the speed of the swing.')
    };
  } });
