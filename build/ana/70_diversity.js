/* ============================================================================
   Section 7 — Concentration and diversity (54–61)
   How many real sources Egypt runs on, and how that changed.
   ========================================================================== */
sec('div', 'التركّز والتنوّع', 'Concentration and diversity');

/* concentration of a set of indicators that together make a total */
function hhiOf(codes, cty, y) {
  var vals = [], i, v;
  for (i = 0; i < codes.length; i++) {
    v = val(codes[i], cty, y);
    if (v !== null && v > 0) vals.push(v);
  }
  if (!vals.length) return { ok: false };
  var tot = 0;
  for (i = 0; i < vals.length; i++) tot += vals[i];
  if (!tot) return { ok: false };
  var h = 0;
  for (i = 0; i < vals.length; i++) { var s = vals[i] / tot; h += s * s; }
  return { ok: true, hhi: h, n: vals.length, total: tot, shares: vals.map(function (x) { return x / tot * 100; }) };
}
function effSources(h) { return h > 0 ? 1 / h : null; }
function countAbove(codes, cty, y, thr) {
  var c = hhiOf(codes, cty, y);
  if (!c.ok) return 0;
  var k = 0;
  c.shares.forEach(function (s) { if (s >= thr) k++; });
  return k;
}
var SUPPLY_PARTS = ['TES_GAS', 'TES_OIL', 'TES_BIO', 'TES_COAL', 'TES_HYDRO', 'TES_SW'];
var GEN_PARTS = ['GEN_GAS', 'GEN_OIL', 'GEN_HYDRO', 'GEN_PV', 'GEN_WIND', 'GEN_SOLARTH'];

ana({ sec: 'div', inds: SUPPLY_PARTS,
  t: ['مؤشر هيرفندال لمزيج الإمداد: مفيش تنويع حقيقي بين 1990 و2024', 'Herfindahl index of the supply mix: no real diversification since 1990'],
  s: ['تركّز مصادر الطاقة في رقم واحد من 1990 لـ2024، وعدد المصادر المكافئة.', 'Concentration of Egypt\'s energy sources in one number from 1990 to 2024, and the equivalent number of sources.'],
  ex: { what: ['بيجمع مربعات حصص كل مصدر طاقة. لو مصدر واحد بيمثل كل حاجة الرقم يبقى 1، ولو ستة مصادر متساوية يبقى 0.167. الرقم بيقيس التركّز مش الحجم.',
               'It sums the squares of every energy source\'s share. One source carrying everything gives 1; six equal sources give 0.167. The number measures concentration, not size.'],
        ana: ['زي ما تقيس تنوّع محفظة استثمار: مش عدد الأسهم المهم، لكن حجم كل سهم. عشر أسهم واحدة منهم 90% تبقى محفظة مركزة.',
              'Like measuring how diversified an investment portfolio is: the number of holdings does not matter, their weights do. Ten shares with one at 90% is a concentrated portfolio.'],
        where: ['محسوب من حصص TES لستة منتجات منشورة: غاز، نفط، حيوي، فحم، مائي، شمس ورياح. الكهرباء المستوردة صغيرة ومستثناة.',
                'Computed from the TES shares of six published products: gas, oil, biofuels, coal, hydro, solar and wind. Net imported electricity is small and excluded.'],
        why: ['عشان تعرف هشاشة الإمداد: مزيج فيه مصدرين بيمثلوا 90% بيتأثر بأي مشكلة في واحد منهم، حتى لو عدد المصادر المكتوبة كبير.',
              'So you know how fragile supply is: a mix where two sources carry 90% reacts to trouble in either one, however many sources are listed.'] },
  run: function () {
    var ys = [1990, 2000, 2010, 2019, 2024], pts = {}, rows = [], i, h;
    for (i = 0; i < ys.length; i++) { h = hhiOf(SUPPLY_PARTS, 'EGY', ys[i]); pts[ys[i]] = h.ok ? h.hhi : null; }
    for (var y = 1990; y <= 2024; y++) { h = hhiOf(SUPPLY_PARTS, 'EGY', y); pts[y] = h.ok ? h.hhi : null; }
    var a = hhiOf(SUPPLY_PARTS, 'EGY', 1990), b = hhiOf(SUPPLY_PARTS, 'EGY', 2024);
    if (!a.ok || !b.ok) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var gas = shareOf('TES_GAS', 'TES', 'EGY', 2024), oil = shareOf('TES_OIL', 'TES', 'EGY', 2024);
    var chart = svgLine({ series: [{ name: t('تركّز الإمداد', 'Supply concentration'), pts: pts }], y0: 1990, y1: 2024, dec: 2, h: 230, label: t('مؤشر هيرفندال لمزيج الإمداد', 'Herfindahl index of the supply mix') });
    return {
      html: figs([fnum(t('التركّز 1990', 'Concentration 1990'), a.hhi, '', 3, 'HHI'),
                  fnum(t('التركّز 2024', 'Concentration 2024'), b.hhi, '', 3, 'HHI'),
                  fnum(t('المصادر المكافئة 1990', 'Equivalent sources 1990'), effSources(a.hhi), '', 2, '1 ÷ HHI'),
                  fnum(t('المصادر المكافئة 2024', 'Equivalent sources 2024'), effSources(b.hhi), '', 2, '1 ÷ HHI'),
                  fnum(t('غاز + نفط 2024', 'Gas + oil 2024'), gas + oil, '%', 1, 'SH_GAS + SH_OIL')]) + chart,
      f: 'HHI = Σ share² (shares as fractions)\n1990 = ' + a.shares.map(function (s) { return (s / 100).toFixed(3) + '²'; }).join(' + ') + ' = ' + a.hhi.toFixed(3) +
         '\n2024 = ' + b.shares.map(function (s) { return (s / 100).toFixed(3) + '²'; }).join(' + ') + ' = ' + b.hhi.toFixed(3) +
         '\nequivalent sources = 1 ÷ HHI = ' + effSources(a.hhi).toFixed(2) + ' → ' + effSources(b.hhi).toFixed(2),
      as: t('الحصص محسوبة على مجموع المصادر الستة نفسها، مش على TES الكامل، عشان الكهرباء المستوردة الصغيرة متغيّرش الرقم. الفحم رغم صغره محسوب لأنه مصدر منشور.',
            'Shares are computed on the six sources themselves, not on total supply, so small net electricity imports do not shift the number. Coal counts even though it is small, because it is a published source.'),
      cn: t('التركّز نزل من ' + a.hhi.toFixed(3) + ' لـ' + b.hhi.toFixed(3) + '، يعني عدد المصادر المكافئة زاد من ' + effSources(a.hhi).toFixed(2) +
            ' لـ' + effSources(b.hhi).toFixed(2) + ' بس. التنويع اللي حصل هو استبدال النفط بالغاز مش دخول مصادر جديدة: الغاز والنفط لسه ' +
            pct(gas + oil, 1) + ' من الإمداد سنة 2024. مزيج بيتحرك بين مصدرين مش مزيج متنوّع.',
            'Concentration fell from ' + a.hhi.toFixed(3) + ' to ' + b.hhi.toFixed(3) + ': the equivalent number of sources rose only from ' +
            effSources(a.hhi).toFixed(2) + ' to ' + effSources(b.hhi).toFixed(2) + '. What happened is substitution of gas for oil, not entry of new sources: gas and oil are still ' +
            pct(gas + oil, 1) + ' of supply in 2024. A mix that swings between two fuels is not a diversified mix.')
    };
  } });

ana({ sec: 'div', inds: GEN_PARTS,
  t: ['تركّز توليد الكهرباء زاد: الشبكة بقت على مصدر واحد', 'Concentration of electricity generation rose: the grid now leans on one fuel'],
  s: ['مؤشر هيرفندال لتوليد الكهرباء، وعدد المصادر المكافئة في الشبكة.', 'The Herfindahl index of electricity generation, and the equivalent number of sources on the grid.'],
  ex: { what: ['نفس حساب التركّز بس على مصادر توليد الكهرباء بدل الإمداد كله.',
               'The same concentration arithmetic, applied to generation sources instead of total supply.'],
        ana: ['زي ما تحسب: لو الشبكة كلها من محطة واحدة كبيرة، عطل واحد بيطفي البلد. التنوّع في الشبكة أمان مش رفاهية.',
              'Like this: if the whole grid comes from one big plant, one failure turns the country off. Diversity on the grid is safety, not luxury.'],
        where: ['من مؤشرات التوليد GEN_GAS وGEN_OIL وGEN_HYDRO وGEN_PV وGEN_WIND وGEN_SOLARTH، وكلها منشورة.',
                'From the published generation indicators GEN_GAS, GEN_OIL, GEN_HYDRO, GEN_PV, GEN_WIND and GEN_SOLARTH.'],
        why: ['عشان تعرف إن كان التحول للغاز وسّع الأمان ولا ضيّقه: الغاز رخيص لكنه بيخلي الشبكة تحت رحمة خط أنابيب.',
              'So you know whether the shift to gas widened or narrowed security: gas is cheap but leaves the grid at the mercy of a pipeline.'] },
  run: function () {
    var a = hhiOf(GEN_PARTS, 'EGY', 1990), b = hhiOf(GEN_PARTS, 'EGY', 2024);
    if (!a.ok || !b.ok) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var pts = {};
    for (var y = 1990; y <= 2024; y++) { var h = hhiOf(GEN_PARTS, 'EGY', y); pts[y] = h.ok ? h.hhi : null; }
    var gasGen = shareOf('GEN_GAS', 'GEN', 'EGY', 2024), gas1990 = shareOf('GEN_GAS', 'GEN', 'EGY', 1990);
    var chart = svgLine({ series: [{ name: t('تركّز التوليد', 'Generation concentration'), pts: pts }], y0: 1990, y1: 2024, dec: 2, h: 230, label: t('مؤشر هيرفندال لتوليد الكهرباء', 'Herfindahl index of generation') });
    return {
      html: figs([fnum(t('التركّز 1990', 'Concentration 1990'), a.hhi, '', 3, 'HHI'),
                  fnum(t('التركّز 2024', 'Concentration 2024'), b.hhi, '', 3, 'HHI'),
                  fnum(t('المصادر المكافئة 1990', 'Equivalent sources 1990'), effSources(a.hhi), '', 2, '1 ÷ HHI'),
                  fnum(t('المصادر المكافئة 2024', 'Equivalent sources 2024'), effSources(b.hhi), '', 2, '1 ÷ HHI'),
                  fnum(t('الغاز في التوليد', 'Gas in generation'), gasGen, '%', 1, 'GEN_GAS ÷ GEN')]) + chart,
      f: 'HHI(gen) = Σ (source ÷ GEN)²\n1990 = ' + a.hhi.toFixed(3) + '  ·  2024 = ' + b.hhi.toFixed(3) +
         '\n1 ÷ HHI: ' + effSources(a.hhi).toFixed(2) + ' → ' + effSources(b.hhi).toFixed(2) + ' ' + t('مصدر مكافئ', 'equivalent sources'),
      as: t('الشمس الحرارية والكتلة الحيوية في مصر أرقام صغيرة جداً أو غايبة، فالمزيج عملياً غاز ونفط ومائي. الحساب على المصادر المنشورة فقط، بدون أي إضافة.',
            'Solar thermal and biomass are very small or absent for Egypt, so the mix is in practice gas, oil and hydro. The arithmetic uses published sources only, with nothing added.'),
      cn: t('التركّز في التوليد زاد من ' + a.hhi.toFixed(3) + ' لـ' + b.hhi.toFixed(3) + '، والمصادر المكافئة نزلت من ' + effSources(a.hhi).toFixed(2) +
            ' لـ' + effSources(b.hhi).toFixed(2) + '. الغاز لوحده بقى ' + pct(gasGen, 1) + ' من التوليد بعد ما كان ' + pct(gas1990, 1) +
            ' سنة 1990. يعني الشبكة بقت أقل تنوعاً من الاقتصاد نفسه، وأي انقطاع في إمداد الغاز بيوصل للكهرباء قبل أي حاجة تانية.',
            'Generation concentration rose from ' + a.hhi.toFixed(3) + ' to ' + b.hhi.toFixed(3) + ', and equivalent sources fell from ' +
            effSources(a.hhi).toFixed(2) + ' to ' + effSources(b.hhi).toFixed(2) + '. Gas alone is now ' + pct(gasGen, 1) +
            ' of generation, up from ' + pct(gas1990, 1) + ' in 1990. The grid is therefore less diverse than the economy itself, and any interruption in gas supply reaches electricity first.')
    };
  } });

ana({ sec: 'div', inds: ['SH_GAS', 'GEN_GAS', 'GEN'],
  t: ['الغاز في الاقتصاد والغاز في الشبكة: فرق 28 نقطة', 'Gas in the economy and gas on the grid: a 28-point gap'],
  s: ['حصة الغاز من الإمداد مقابل حصته من التوليد، والفرق بينهما.', 'Gas as a share of supply against its share of generation, and the gap between them.'],
  ex: { what: ['بيقارن حصة الغاز من إجمالي الإمداد بحصته من توليد الكهرباء في نفس السنة.',
               'It compares gas as a share of total energy supply with gas as a share of electricity generation in the same year.'],
        ana: ['زي ما تلاحظ إن البيت بيستهلك كهرباء أكتر من الغاز اللي بيوصله: كل خطوة تحويل بتزود الاعتماد على مصدر واحد.',
              'Like noticing the flat uses more electricity than the gas that arrives at it: every conversion step adds dependence on one source.'],
        where: ['SH_GAS من تدفق TES، وGEN_GAS ÷ GEN من إحصاءات الكهرباء، الاتنين سنة 2024.',
                'SH_GAS from the TES flow and GEN_GAS ÷ GEN from the electricity statistics, both for 2024.'],
        why: ['عشان الرقم الكلي بيخفي إن الكهرباء هي أكتر حاجة معتمدة على الغاز، وهي أول حاجة الناس بتحس بيها.',
              'Because the aggregate number hides that electricity is the most gas-dependent thing in the country, and the first thing people feel.'] },
  run: function () {
    var y = (latestOf('TES', 'EGY') || {}).y;
    var sg = val('SH_GAS', 'EGY', y), gg = shareOf('GEN_GAS', 'GEN', 'EGY', y);
    if (sg === null || gg === null) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    return {
      html: figs([fv(t('الغاز من الإمداد ' + y, 'Gas of supply ' + y), 'SH_GAS', 'EGY', y),
                  fnum(t('الغاز من التوليد ' + y, 'Gas of generation ' + y), gg, '%', 1, 'GEN_GAS ÷ GEN'),
                  fnum(t('الفرق', 'Gap'), gg - sg, t('نقطة مئوية', 'pp'), 1, t('توليد − إمداد', 'generation − supply')),
                  fv(t('الغاز الداخل للشبكة', 'Gas into the grid'), 'GEN_GAS', 'EGY', y, 0)]) +
        svgBars({ items: [{ name: t('حصة الغاز من الإمداد', 'Gas share of supply'), v: sg }, { name: t('حصة الغاز من التوليد', 'Gas share of generation'), v: gg, hl: true }], dec: 1, rowH: 34, label: t('الغاز في مكانين', 'Gas in two places') }),
      f: 'gap = (GEN_GAS ÷ GEN × 100) − (TES_GAS ÷ TES × 100)\n= ' + nf(gg, 1) + ' − ' + nf(sg, 1) + ' = ' + sgn(gg - sg, 1) + ' ' + t('نقطة مئوية', 'percentage points'),
      as: t('النسبة دي مش توزيع طاقة: الغاز اللي بيدخل المحطة بيخرج كهرباء بحوالي نص كميته حرارة، فالحصة من التوليد بتقيس الاعتماد على المصدر مش كفاءة استخدامه.',
            'This is not an energy allocation: gas entering a plant leaves as electricity carrying roughly half its heat, so the generation share measures dependence on the fuel, not efficiency of use.'),
      cn: t('الغاز ' + pct(sg, 1) + ' من الإمداد لكنه ' + pct(gg, 1) + ' من التوليد، فرق ' + sgn(gg - sg, 1) +
            ' نقطة. يعني الكهرباء أكتر حاجة في البلد معتمدة على الغاز، وأي أزمة غاز بتبان في الشبكة قبل أي قطاع تاني.',
            'Gas is ' + pct(sg, 1) + ' of supply but ' + pct(gg, 1) + ' of generation, a gap of ' + sgn(gg - sg, 1) +
            ' points. Electricity is the most gas-dependent part of the country, so a gas problem shows on the grid before anywhere else.')
    };
  } });

ana({ sec: 'div', inds: SUPPLY_PARTS,
  t: ['عدد المصادر الحقيقية: من 3 لـ2', 'Real sources: from three to two'],
  s: ['كام مصدر بيعدي 5% من الإمداد، وكام مصدر منشور أصلاً.', 'How many sources pass 5% of supply, and how many are published at all.'],
  ex: { what: ['بيعد المصادر اللي حصتها 5% أو أكتر، ويقارنها بعدد المصادر المنشورة أصلاً في أول وآخر سنة.',
               'It counts the sources holding 5% or more, and compares that with the number of published sources in the first and last year.'],
        ana: ['زي ما تعد الأصناف في محل: عشرة أصناف معروضة، بس اتنين منهم بيمثلوا كل المبيعات. العدد لوحده مش تنويع.',
              'Like counting the lines in a shop: ten lines on the shelf, but two of them are almost all the sales. Count alone is not diversity.'],
        where: ['من حصص TES المنشورة لستة منتجات. الحد 5% اختيار واضح ومكتوب، وأي حد تاني بيغيّر النتيجة.',
                'From the published TES shares of six products. The 5% threshold is an explicit choice, stated here; any other threshold changes the count.'],
        why: ['عشان تفرّق بين تنويع شكلي وتنويع فعلي: مصدر بحصة 1% مش بديل لأي حاجة لو مصدر تاني وقع.',
              'So you can tell formal diversity from real diversity: a source at 1% is no substitute for anything if another source fails.'] },
  run: function () {
    var y0 = 1990, y1 = (latestOf('TES', 'EGY') || {}).y;
    var c0 = hhiOf(SUPPLY_PARTS, 'EGY', y0), c1 = hhiOf(SUPPLY_PARTS, 'EGY', y1);
    if (!c0.ok || !c1.ok) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var n0 = countAbove(SUPPLY_PARTS, 'EGY', y0, 5), n1 = countAbove(SUPPLY_PARTS, 'EGY', y1, 5);
    var names = { TES_GAS: t('غاز', 'gas'), TES_OIL: t('نفط', 'oil'), TES_BIO: t('حيوي', 'biofuels'), TES_COAL: t('فحم', 'coal'), TES_HYDRO: t('مائي', 'hydro'), TES_SW: t('شمس ورياح', 'solar and wind') };
    var rows = [], i;
    for (i = 0; i < SUPPLY_PARTS.length; i++) {
      var cd = SUPPLY_PARTS[i];
      var a0 = shareOf(cd, 'TES', 'EGY', y0), a1 = shareOf(cd, 'TES', 'EGY', y1);
      rows.push([names[cd], a0 === null ? '—' : pct(a0, 1), a1 === null ? '—' : pct(a1, 1),
        a0 !== null && a1 !== null ? sgn(a1 - a0, 1) : '—']);
    }
    return {
      html: figs([fnum(t('مصادر فوق 5% في ' + y0, 'Sources above 5% in ' + y0), n0, '', 0, t('من ' + c0.n + ' منشور', 'of ' + c0.n + ' published')),
                  fnum(t('مصادر فوق 5% في ' + y1, 'Sources above 5% in ' + y1), n1, '', 0, t('من ' + c1.n + ' منشور', 'of ' + c1.n + ' published')),
                  fnum(t('أكبر مصدر ' + y1, 'Largest source ' + y1), Math.max.apply(null, c1.shares), '%', 1, t('الغاز', 'gas'))]) +
        tbl([t('المصدر', 'Source'), t('الحصة ' + y0, 'Share ' + y0), t('الحصة ' + y1, 'Share ' + y1), t('التغير (نقطة)', 'Change (pp)')], rows, 'mix'),
      f: 'count = number of products with share ≥ 5% of TES\n' + y0 + ': ' + n0 + ' of ' + c0.n + ' published\n' + y1 + ': ' + n1 + ' of ' + c1.n + ' published',
      as: t('الحد 5% هو اللي بيحدد العد. الرقم مش منشور من الوكالة، هو تصنيفنا نحن، ومكتوب صريح عشان أي حد يغيّره ويشوف الفرق.',
            'The 5% threshold decides the count. This is not an IEA figure: it is our classification, stated plainly so anyone can change it and see the difference.'),
      cn: t('سنة ' + y0 + ' كان فيه ' + c0.n + ' مصادر منشورة، ' + n0 + ' منهم فوق 5%. سنة ' + y1 + ' بقى فيه ' + c1.n +
            ' مصادر منشورة لكن ' + n1 + ' بس فوق 5%. الشكل بقى أوسع والاعتماد الفعلي أضيق: الغاز والنفط بيمثلوا ' +
            pct(c1.shares[0] + c1.shares[1], 1) + ' من المزيج.',
            'In ' + y0 + ' there were ' + c0.n + ' published sources, ' + n0 + ' of them above 5%. In ' + y1 + ' there are ' + c1.n +
            ' published sources but only ' + n1 + ' above 5%. The mix looks wider while real dependence is narrower: gas and oil are ' +
            pct(c1.shares[0] + c1.shares[1], 1) + ' of it.')
    };
  } });

ana({ sec: 'div', inds: ['IMP_TOTAL', 'EXP_TOTAL', 'TES', 'PROD'],
  t: ['الانكشاف الحقيقي: الواردات الإجمالية مش الصافي', 'The real exposure: gross imports, not the net figure'],
  s: ['الواردات الإجمالية والصادرات الإجمالية كنسبة من الإمداد في 1990 و2024.', 'Gross imports and gross exports as shares of supply in 1990 and 2024.'],
  ex: { what: ['بيقسم الواردات الإجمالية على الإمداد، ويعمل نفس الشيء للصادرات، عشان يوضح إن مصر بتستورد وبتصدّر في نفس الوقت.',
               'It divides gross imports by supply, does the same for exports, and shows that Egypt imports and exports at the same time.'],
        ana: ['زي محل بيشتري ويبيع نفس البضاعة: صافي الحركة ممكن يبان صغير، لكن حجم التعرض للسوق كبير في الاتجاهين.',
              'Like a shop that buys and sells the same goods: the net movement can look small while exposure to the market is large in both directions.'],
        where: ['IMPORTS × TOTAL وEXPORTS × TOTAL من رصيد التجارة، مقسومين على TES سنة 2024.',
                'IMPORTS × TOTAL and EXPORTS × TOTAL from the trade balance, divided by TES for 2024.'],
        why: ['عشان الصافي بيخفي الحقيقة: بلد بيستورد 37% ويصدّر 11% مش زي بلد بيستورد 26% وما بتصدّرش حاجة، حتى لو الصافي قريب.',
              'Because the net hides the truth: a country importing 37% and exporting 11% is not the same as one importing 26% and exporting nothing, even when the net looks similar.'] },
  run: function () {
    var y = (latestOf('TES', 'EGY') || {}).y, y0 = 1990;
    var imp = val('IMP_TOTAL', 'EGY', y), exp = val('EXP_TOTAL', 'EGY', y), tes = val('TES', 'EGY', y);
    var imp0 = val('IMP_TOTAL', 'EGY', y0), exp0 = val('EXP_TOTAL', 'EGY', y0), tes0 = val('TES', 'EGY', y0);
    if (!imp || !tes || !imp0 || !tes0) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    return {
      html: figs([fnum(t('الواردات ' + y, 'Imports ' + y), imp / tes * 100, '%', 1, t('من الإمداد', 'of supply')),
                  fnum(t('الصادرات ' + y, 'Exports ' + y), exp / tes * 100, '%', 1, t('من الإمداد', 'of supply')),
                  fnum(t('الصافي ' + y, 'Net ' + y), (imp - exp) / tes * 100, '%', 1, 'IMPDEP'),
                  fnum(t('الواردات ' + y0, 'Imports ' + y0), imp0 / tes0 * 100, '%', 1, t('من الإمداد', 'of supply')),
                  fv(t('الواردات ' + y, 'Imports ' + y), 'IMP_TOTAL', 'EGY', y, 0),
                  fv(t('الصادرات ' + y, 'Exports ' + y), 'EXP_TOTAL', 'EGY', y, 0)]) +
        tbl([t('السنة', 'Year'), t('الواردات', 'Imports'), t('الصادرات', 'Exports'), t('الصافي', 'Net'),
             t('الواردات % من الإمداد', 'Imports % of supply'), t('الصادرات % من الإمداد', 'Exports % of supply')],
          [1990, 2000, 2010, 2015, 2024].map(function (yy) {
            var i2 = val('IMP_TOTAL', 'EGY', yy), e2 = val('EXP_TOTAL', 'EGY', yy), t2 = val('TES', 'EGY', yy);
            if (i2 === null || e2 === null || !t2) return [yy, '—', '—', '—', '—', '—'];
            return [yy, nf(i2, 0), nf(e2, 0), nf(i2 - e2, 0), pct(i2 / t2 * 100, 1), pct(e2 / t2 * 100, 1)];
          }), 'trade'),
      f: 'imports share = IMP_TOTAL ÷ TES × 100 = ' + nf(imp, 0) + ' ÷ ' + nf(tes, 0) + ' × 100 = ' + pct(imp / tes * 100, 1) +
         '\nexports share = EXP_TOTAL ÷ TES × 100 = ' + nf(exp, 0) + ' ÷ ' + nf(tes, 0) + ' × 100 = ' + pct(exp / tes * 100, 1),
      as: t('الواردات والصادرات هنا إجمالية، مش صافية، والاتنين بيقيسوا التعرض للسوق. الصادرات معروضة بالموجب بعد ما كانت سالبة في الرصيد الأصلي.',
            'Imports and exports here are gross, not net, and both measure market exposure. Exports are shown positive after being negative in the original balance.'),
      cn: t('سنة ' + y + ' مصر استوردت ' + pct(imp / tes * 100, 1) + ' من إمدادها وصدّرت ' + pct(exp / tes * 100, 1) +
            '، والصافي ' + pct((imp - exp) / tes * 100, 1) + '. سنة ' + y0 + ' كانت الواردات ' + pct(imp0 / tes0 * 100, 1) +
            ' بس. يعني التعرض للسوق العالمية اتضاعف سبع مرات تقريباً، حتى لو الرقم الصافي لسه معقول.',
            'In ' + y + ' Egypt imported ' + pct(imp / tes * 100, 1) + ' of its supply and exported ' + pct(exp / tes * 100, 1) +
            ', for a net of ' + pct((imp - exp) / tes * 100, 1) + '. In ' + y0 + ' imports were only ' + pct(imp0 / tes0 * 100, 1) +
            '. Exposure to the world market has grown about sevenfold even though the net figure still looks moderate.')
    };
  } });

ana({ sec: 'div', inds: ['TFC_IND', 'TFC_TRANS', 'TFC_RES', 'TFC_COMM', 'TFC_AGRI', 'TFC_NONEN'],
  t: ['تركّز الاستهلاك النهائي بين القطاعات', 'Concentration of final consumption across sectors'],
  s: ['مؤشر هيرفندال للقطاعات، وأكبر قطاع في أول وآخر سنة.', 'The Herfindahl index across sectors, and the largest sector in the first and last year.'],
  ex: { what: ['بيقيس تركّز الاستهلاك النهائي على قطاعات: كل ما قطاع واحد بياكل نص الطاقة، الرقم بيقرب من 1.',
               'It measures how concentrated final consumption is across sectors: the more one sector eats half the energy, the closer the number to 1.'],
        ana: ['زي ما تبص على مصاريف بيت: لو الإيجار لوحده 70% من المصاريف، البيت حساس لأي زيادة في الإيجار.',
              'Like a household budget: if rent alone is 70% of spending, the household is exposed to any rent increase.'],
        where: ['من الاستهلاك النهائي المنشور لست قطاعات: صناعة، نقل، منازل، تجاري، زراعة، استخدام غير طاقي.',
                'From published final consumption for six sectors: industry, transport, residential, commercial, agriculture, non-energy use.'],
        why: ['عشان تعرف مين بيحدد الطلب: لو قطاع واحد مسيطر، سياسة واحدة بتتحرك في اتجاهه بتغيّر الصورة كلها.',
              'So you know what drives demand: when one sector dominates, a single policy aimed at it changes the whole picture.'] },
  run: function () {
    var parts = ['TFC_IND', 'TFC_TRANS', 'TFC_RES', 'TFC_COMM', 'TFC_AGRI', 'TFC_NONEN'];
    var y0 = 1990, y1 = (latestOf('TFC', 'EGY') || {}).y;
    var a = hhiOf(parts, 'EGY', y0), b = hhiOf(parts, 'EGY', y1);
    if (!a.ok || !b.ok) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var names = { TFC_IND: t('صناعة', 'Industry'), TFC_TRANS: t('نقل', 'Transport'), TFC_RES: t('منازل', 'Residential'),
      TFC_COMM: t('تجاري', 'Commercial'), TFC_AGRI: t('زراعة', 'Agriculture'), TFC_NONEN: t('غير طاقي', 'Non-energy') };
    var rows = parts.map(function (cd) {
      return [names[cd], pct(shareOf(cd, 'TFC', 'EGY', y0), 1), pct(shareOf(cd, 'TFC', 'EGY', y1), 1),
        sgn(shareOf(cd, 'TFC', 'EGY', y1) - shareOf(cd, 'TFC', 'EGY', y0), 1)];
    });
    var top = 0;
    for (var i = 0; i < parts.length; i++) if (shareOf(parts[i], 'TFC', 'EGY', y1) > shareOf(parts[top], 'TFC', 'EGY', y1)) top = i;
    return {
      html: figs([fnum(t('التركّز ' + y0, 'Concentration ' + y0), a.hhi, '', 3, 'HHI'),
                  fnum(t('التركّز ' + y1, 'Concentration ' + y1), b.hhi, '', 3, 'HHI'),
                  fnum(t('المصادر المكافئة', 'Equivalent sectors'), effSources(b.hhi), '', 2, '1 ÷ HHI'),
                  fnum(t('أكبر قطاع ' + y1, 'Largest sector ' + y1), shareOf(parts[top], 'TFC', 'EGY', y1), '%', 1, names[parts[top]])]) +
        tbl([t('القطاع', 'Sector'), t('الحصة ' + y0, 'Share ' + y0), t('الحصة ' + y1, 'Share ' + y1), t('التغير (نقطة)', 'Change (pp)')], rows, 'mix'),
      f: 'HHI = Σ (sector ÷ TFC)²\n' + y0 + ' = ' + a.hhi.toFixed(3) + '  ·  ' + y1 + ' = ' + b.hhi.toFixed(3) + '\nequivalent sectors = 1 ÷ HHI = ' + effSources(b.hhi).toFixed(2),
      as: t('الحصص محسوبة على إجمالي الاستهلاك النهائي المنشور، والسنة الأولى فيها أرقام تجاري صغيرة جداً (998 تيراجول) وهي على الأغلب نقص تسجيل مش استهلاك حقيقي.',
            'Shares are computed on published total final consumption, and the first year carries a very small commercial figure (998 TJ) that is most likely under-recording rather than real consumption.'),
      cn: t('التركّز نزل من ' + a.hhi.toFixed(3) + ' لـ' + b.hhi.toFixed(3) + ': الاستهلاك اتوزّع أكتر بين القطاعات، وأكبر قطاع بقى ' +
            names[parts[top]] + ' بـ' + pct(shareOf(parts[top], 'TFC', 'EGY', y1), 1) + ' بعد ما كان النقل ' + pct(shareOf('TFC_TRANS', 'TFC', 'EGY', y0), 1) +
            ' والصناعة ' + pct(shareOf('TFC_IND', 'TFC', 'EGY', y0), 1) + ' سنة ' + y0 + '. الطلب بقى أوسع، وده بيصعّب سياسة واحدة تمسك كل حاجة.',
            'Concentration fell from ' + a.hhi.toFixed(3) + ' to ' + b.hhi.toFixed(3) + ': consumption spread across sectors, and the largest is now ' +
            names[parts[top]] + ' at ' + pct(shareOf(parts[top], 'TFC', 'EGY', y1), 1) + ', where in ' + y0 + ' transport was ' + pct(shareOf('TFC_TRANS', 'TFC', 'EGY', y0), 1) +
            ' and industry ' + pct(shareOf('TFC_IND', 'TFC', 'EGY', y0), 1) + '. Demand is broader now, which makes one policy harder to carry everything.')
    };
  } });

ana({ sec: 'div', inds: SUPPLY_PARTS,
  t: ['مصر في ترتيب تركّز الإمداد بين 19 دولة', 'Where Egypt sits on supply concentration among 19 countries'],
  s: ['مؤشر هيرفندال لكل دولة سنة 2024، وترتيب مصر.', 'The Herfindahl index for every country in 2024, and Egypt\'s rank.'],
  ex: { what: ['بيحسب نفس مؤشر التركّز لكل دولة على حدة سنة 2024، ويرتبهم من الأكثر تنوعاً للأقل.',
               'It computes the same concentration index for each country in 2024 and ranks them from most to least diversified.'],
        ana: ['زي ما تقارن تشكيلة فرق: فريق بيعتمد على لاعب واحد، وفريق بيلعب جماعي. النتيجة لوحدها مش بتقول مين هيكسب.',
              'Like comparing team line-ups: one team depends on a single player, another shares the load. The score alone does not say which wins.'],
        where: ['حصص المصادر الستة من TES لكل دولة على حدة. التجميعات الإقليمية مستثناة لأنها مش دول.',
                'The six-source shares of TES, computed per country. Regional aggregates are excluded because they are not countries.'],
        why: ['عشان تعرف إن كان تركّز مصر مرتفع بالمقارنة ولا طبيعي في المنطقة: الخليج كله غاز ونفط، والمغرب مستورد للكهرباء.',
              'So you know whether Egyptian concentration is high by comparison or normal for the region: the Gulf runs on gas and oil, Morocco imports its electricity.'] },
  run: function () {
    var rows = [], i;
    for (i = 0; i < COUNTRY_REAL.length; i++) {
      var c = COUNTRY_REAL[i], h = hhiOf(SUPPLY_PARTS, c, 2024);
      if (h.ok) rows.push({ c: c, hhi: h.hhi, n: h.n });
    }
    if (rows.length < 5) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    rows.sort(function (a, b) { return a.hhi - b.hhi; });
    var rank = 0;
    for (i = 0; i < rows.length; i++) if (rows[i].c === 'EGY') rank = i + 1;
    var med = median(rows.map(function (r) { return r.hhi; }));
    var items = rows.map(function (r) { return { name: cname(r.c), v: r.hhi, hl: r.c === 'EGY' }; });
    return {
      html: figs([fnum(t('تركّز مصر', 'Egypt concentration'), rows[rank - 1] ? rows[rank - 1].hhi : null, '', 3, 'HHI'),
                  fnum(t('ترتيب مصر', 'Egypt rank'), rank, '', 0, t('من ' + rows.length + '، الأقل تركّزاً أولاً', 'of ' + rows.length + ', least concentrated first')),
                  fnum(t('وسيط الـ19', 'Median of 19'), med, '', 3, 'HHI'),
                  fnum(t('أكثرهم تنوعاً', 'Most diversified'), rows[0].hhi, '', 3, cname(rows[0].c))]) +
        svgBars({ items: items, dec: 3, rowH: 20, label: t('تركّز الإمداد 2024', 'Supply concentration 2024') }),
      f: 'HHI per country = Σ share² over the six published products\nEgypt = ' + (rows[rank - 1] ? rows[rank - 1].hhi.toFixed(3) : '—') +
         '  ·  median = ' + med.toFixed(3) + '  ·  rank ' + rank + ' of ' + rows.length,
      as: t('المقارنة على سنة واحدة (2024) وعلي نفس المنتجات الستة. دولة مفيش عندها فحم أو مائي بتبان أكثر تركّزاً، وده مش حكم على سياستها.',
            'The comparison is one year (2024) and the same six products. A country with no coal or hydro looks more concentrated, which is not a judgement on its policy.'),
      cn: t('مصر رقم ' + rank + ' من ' + rows.length + ' في التركّز (الأقل تركّزاً أولاً) بـ' + (rows[rank - 1] ? rows[rank - 1].hhi.toFixed(3) : '—') +
            ' مقابل وسيط ' + med.toFixed(3) + '. يعني تركّزها قريب من متوسط المنطقة، مش استثناء، لكنه بعيد عن الدول المتنوعة زي المغرب وتركيا.',
            'Egypt ranks ' + rank + ' of ' + rows.length + ' on concentration (least concentrated first) at ' + (rows[rank - 1] ? rows[rank - 1].hhi.toFixed(3) : '—') +
            ' against a median of ' + med.toFixed(3) + '. Its concentration is close to the regional average, not an exception, but well away from diversified countries such as Morocco and Türkiye.')
    };
  } });

ana({ sec: 'div', inds: ['TFC_ELEC', 'TFC', 'ELECPC'],
  t: ['الكهربة: الكهرباء بتاخد حصة أكبر من الاستهلاك كل سنة', 'Electrification: electricity takes a bigger share of consumption every year'],
  s: ['نصيب الكهرباء من الاستهلاك النهائي 1990 و2024، وما يعنيه للغاز.', 'Electricity\'s share of final consumption in 1990 and 2024, and what it means for gas.'],
  ex: { what: ['بيقسم الاستهلاك النهائي من الكهرباء على إجمالي الاستهلاك النهائي، ويشوف الحصة بتتحرك فين.',
               'It divides final electricity consumption by total final consumption and watches where the share moves.'],
        ana: ['زي ما البيت يستبدل البوتاجاز بكهرباء: الاستهلاك الكلي ممكن يفضل زي ما هو، بس مصدر الطاقة اللي بيغذيه بيتغير.',
              'Like a home replacing cooking gas with electricity: total consumption can stay the same while the fuel behind it changes.'],
        where: ['TFC_ELEC من تدفق TFC لمنتج ELECTR، وTFC من TOTAL، الاتنين من أرصدة الطاقة.',
                'TFC_ELEC from the TFC flow for product ELECTR and TFC from TOTAL, both from the energy balances.'],
        why: ['عشان الكهربة بتحوّل الاعتماد من وقود بيتحرق في البيت لمصدر واحد كبير: الشبكة. وده بيزوّد أهمية الغاز مش بيقللها.',
              'Because electrification moves dependence from fuel burned at home to one big source: the grid. That raises the importance of gas rather than lowering it.'] },
  run: function () {
    var y1 = (latestOf('TFC', 'EGY') || {}).y, y0 = 1990;
    var s1 = shareOf('TFC_ELEC', 'TFC', 'EGY', y1), s0 = shareOf('TFC_ELEC', 'TFC', 'EGY', y0);
    if (s1 === null || s0 === null) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var e0 = val('ELECPC', 'EGY', y0), e1 = val('ELECPC', 'EGY', y1);
    return {
      html: figs([fnum(t('نصيب الكهرباء ' + y0, 'Electricity share ' + y0), s0, '%', 1, 'TFC_ELEC ÷ TFC'),
                  fnum(t('نصيب الكهرباء ' + y1, 'Electricity share ' + y1), s1, '%', 1, 'TFC_ELEC ÷ TFC'),
                  fnum(t('التغير', 'Change'), s1 - s0, t('نقطة مئوية', 'pp'), 1, y0 + '→' + y1),
                  fv(t('كهرباء للفرد ' + y1, 'Electricity per person ' + y1), 'ELECPC', 'EGY', y1, 0),
                  fnum(t('نمو كهرباء الفرد', 'Growth in electricity per person'), (e1 / e0 - 1) * 100, '%', 1, y0 + '→' + y1)]) +
        svgBars({ items: [{ name: t('كهرباء ' + y0, 'Electricity ' + y0), v: s0 }, { name: t('كهرباء ' + y1, 'Electricity ' + y1), v: s1, hl: true }], dec: 1, rowH: 34, label: t('نصيب الكهرباء', 'Electricity share') }),
      f: 'share = TFC_ELEC ÷ TFC × 100\n' + y0 + ': ' + nf(val('TFC_ELEC', 'EGY', y0), 0) + ' ÷ ' + nf(val('TFC', 'EGY', y0), 0) + ' × 100 = ' + pct(s0, 1) +
         '\n' + y1 + ': ' + nf(val('TFC_ELEC', 'EGY', y1), 0) + ' ÷ ' + nf(val('TFC', 'EGY', y1), 0) + ' × 100 = ' + pct(s1, 1),
      as: t('الكهرباء في الاستهلاك النهائي مسجّلة بوحدة الطاقة (تيراجول) عشان تتحسب مع باقي الوقود على نفس الأساس، مش بالجيجاوات ساعة.',
            'Electricity in final consumption is recorded in energy units (TJ) so it is measured on the same basis as the other fuels, not in GWh.'),
      cn: t('نصيب الكهرباء من الاستهلاك النهائي زاد من ' + pct(s0, 1) + ' لـ' + pct(s1, 1) + '، أي ' + sgn(s1 - s0, 1) +
            ' نقطة، وكهرباء الفرد زادت ' + pct((e1 / e0 - 1) * 100, 1) + '. كل نقطة زيادة هنا بتزيد الطلب على الغاز اللي بيولّد ' +
            pct(shareOf('GEN_GAS', 'GEN', 'EGY', y1), 1) + ' من الكهرباء، يعني الكهربة بتعمّق الاعتماد على مصدر واحد.',
            'Electricity\'s share of final consumption rose from ' + pct(s0, 1) + ' to ' + pct(s1, 1) + ', a change of ' + sgn(s1 - s0, 1) +
            ' points, and electricity per person rose ' + pct((e1 / e0 - 1) * 100, 1) + '. Every point here adds gas demand, since gas generates ' +
            pct(shareOf('GEN_GAS', 'GEN', 'EGY', y1), 1) + ' of the electricity: electrification deepens dependence on one source.')
    };
  } });
