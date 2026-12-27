/* ============================================================================
   Section 5 — Comparisons (37–45)
   ========================================================================== */
sec('cmp', 'المقارنات', 'Comparisons');

function rankFig(code, label, dec) {
  var r = rankOf(code, 'EGY');
  if (!r) return [label, '—', '', 'EGY'];
  return [label, r.rank + ' / ' + r.n, t('المركز', 'rank'), t('من ' + r.n + ' دولة', 'of ' + r.n + ' countries') + ' · ' + code];
}
function topBottom(code, dec) {
  var r = rankAt(code, 'latest');
  if (!r.rows.length) return null;
  return { top: r.rows[0], bot: r.rows[r.rows.length - 1], med: median(r.rows.map(function (x) { return x.v; })), n: r.n };
}

ana({ sec: 'cmp', inds: ['TESPC'],
  t: ['ترتيب مصر في نصيب الفرد من الطاقة', 'Egypt\'s rank on energy per person'],
  s: ['المركز بين 19 دولة، والأعلى والأدنى والوسيط.', 'Its rank among 19 countries, with the top, bottom and median.'],
  ex: { what: ['بيرتب الدول حسب نصيب الفرد من الطاقة، ويطلع مركز مصر والأعلى والأدنى والوسيط.',
               'It ranks countries by energy per person and gives Egypt\'s position, the top, the bottom and the median.'],
        ana: ['زي ترتيب الفصل في امتحان: الترتيب بيقول موقعك، مش مستواك الحقيقي.',
              'Like a class ranking: it says where you stand, not what you really know.'],
        where: ['TESPC لكل دولة في آخر سنة عندها، والتجميعات مستثناة من الترتيب.',
                'TESPC for each country at its own latest year; aggregates are excluded from the ranking.'],
        why: ['عشان تعرف موقع مصر من الجيران: الدولة الغنية بالبترول مش مقارنة عادلة بدولة مستوردة.',
              'So you know where Egypt sits among its neighbours: an oil-rich state is not a fair comparison for an importer.'] },
  run: function () {
    var tb = topBottom('TESPC'); if (!tb) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var r = rankOf('TESPC', 'EGY');
    return {
      html: figs([fnum(t('مركز مصر', 'Egypt\'s rank'), r ? r.rank : null, t('من ' + tb.n, 'of ' + tb.n), 0, 'TESPC'),
                  fnum(t('الأعلى: ' + cname(tb.top.c), 'Top: ' + cname(tb.top.c)), tb.top.v, t('جيجاجول/فرد', 'GJ/person'), 1, String(tb.top.y)),
                  fnum(t('الوسيط', 'Median'), tb.med, t('جيجاجول/فرد', 'GJ/person'), 1, ''),
                  fnum(t('الأدنى: ' + cname(tb.bot.c), 'Lowest: ' + cname(tb.bot.c)), tb.bot.v, t('جيجاجول/فرد', 'GJ/person'), 1, String(tb.bot.y))]),
      f: 'rank over ' + tb.n + ' countries by TESPC at each country\'s latest year\nEgypt: ' + nf(r ? r.v : null, 1) + ' GJ/person (' + (r ? r.y : '') + ')',
      as: t('الترتيب بين 19 دولة مختارة، مش بين كل دول العالم. والدول المنتجة للنفط والغاز بتطلع فوق بطبيعتها.',
            'The ranking is among 19 selected countries, not the whole world, and oil- and gas-producing states naturally come out on top.'),
      cn: t('مصر في المركز ' + (r ? r.rank : '—') + ' من ' + tb.n + ' بنصيب ' + nf(r ? r.v : null, 1) + ' جيجاجول للفرد. ' +
            'فوقها ' + cname(tb.top.c) + ' بـ' + nf(tb.top.v, 1) + '، وتحتها ' + cname(tb.bot.c) + ' بـ' + nf(tb.bot.v, 1) +
            '. الوسيط ' + nf(tb.med, 1) + '، ومصر ' + ((r && r.v > tb.med) ? 'فوق' : 'تحت') + ' الوسيط.',
            'Egypt ranks ' + (r ? r.rank : '—') + ' of ' + tb.n + ' at ' + nf(r ? r.v : null, 1) + ' GJ per person, with ' +
            cname(tb.top.c) + ' at ' + nf(tb.top.v, 1) + ' and ' + cname(tb.bot.c) + ' at ' + nf(tb.bot.v, 1) +
            '. The median is ' + nf(tb.med, 1) + ' and Egypt sits ' + ((r && r.v > tb.med) ? 'above' : 'below') + ' it.')
    };
  } });

ana({ sec: 'cmp', inds: ['CO2PC'],
  t: ['ترتيب مصر في انبعاثات الفرد', 'Egypt\'s rank on emissions per person'],
  s: ['المركز بين 19 دولة، والأعلى والأدنى.', 'Its rank among 19 countries, with the top and bottom.'],
  ex: { what: ['بيرتب الدول حسب انبعاثات الفرد ويطلع مركز مصر.',
               'It ranks countries by emissions per person and gives Egypt\'s position.'],
        ana: ['زي ترتيب استهلاك البنزين للعربية: الترتيب بيقول مين بيسرف أكتر لكل راكب.',
              'Like ranking cars by petrol per passenger: it says who wastes more per rider.'],
        where: ['CO2PC لكل دولة في آخر سنة عندها، تجميعات مستثناة.',
                'CO2PC for each country at its own latest year, aggregates excluded.'],
        why: ['عشان ده الرقم اللي بيتقال في المفاوضات، ومصر مركزها فيه مختلف تماماً عن مركزها في الإجمالي.',
              'Because this is the number quoted in negotiations, and Egypt\'s position on it differs completely from its position on the total.'] },
  run: function () {
    var tb = topBottom('CO2PC'); if (!tb) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var r = rankOf('CO2PC', 'EGY');
    return {
      html: figs([fnum(t('مركز مصر', 'Egypt\'s rank'), r ? r.rank : null, t('من ' + tb.n, 'of ' + tb.n), 0, 'CO2PC'),
                  fnum(t('الأعلى: ' + cname(tb.top.c), 'Top: ' + cname(tb.top.c)), tb.top.v, t('طن/فرد', 't/person'), 2, String(tb.top.y)),
                  fnum(t('مصر', 'Egypt'), r ? r.v : null, t('طن/فرد', 't/person'), 2, ''),
                  fnum(t('الوسيط', 'Median'), tb.med, t('طن/فرد', 't/person'), 2, '')]),
      f: 'rank over ' + tb.n + ' countries by CO2PC\nEgypt ' + nf(r ? r.v : null, 2) + ' t/person vs top ' + nf(tb.top.v, 2),
      as: t('الدول المنتجة للنفط والغاز بتطلع فوق لأن حرق الغاز المصاحب والإنتاج نفسه بيستهلك طاقة كبيرة لكل فرد قليل.',
            'Oil and gas producers come out on top because associated gas burning and production itself use a lot of energy for a small population.'),
      cn: t('مصر في المركز ' + (r ? r.rank : '—') + ' من ' + tb.n + ' في انبعاثات الفرد بـ' + nf(r ? r.v : null, 2) +
            ' طن، والأعلى ' + cname(tb.top.c) + ' بـ' + nf(tb.top.v, 2) + ' طن. الفرق بين المركزين في الإجمالي والفرد هو جوهر الخلاف في المفاوضات.',
            'Egypt ranks ' + (r ? r.rank : '—') + ' of ' + tb.n + ' on emissions per person at ' + nf(r ? r.v : null, 2) +
            ' tonnes, with ' + cname(tb.top.c) + ' at ' + nf(tb.top.v, 2) + '. The gap between its rank on the total and on the per-person figure is the heart of the negotiating argument.')
    };
  } });

ana({ sec: 'cmp', inds: ['SHR_REN_GEN'],
  t: ['ترتيب مصر في المتجددة من الكهرباء', 'Egypt\'s rank on renewable electricity'],
  s: ['المركز، ومين فوق، والفرق عن المتصدر.', 'Its rank, who leads, and the gap to the leader.'],
  ex: { what: ['بيرتب الدول حسب حصة المتجددة من التوليد ويطلع مركز مصر والفرق عن الأول.',
               'It ranks countries by the renewables share of generation and gives Egypt\'s position and gap to the leader.'],
        ana: ['زي ما تقارن نسبة الطلبة اللي بيروحوا بالمواصلات في مدرستين: النسبة بتعتمد على حجم المدرسة كمان.',
              'Like comparing the share of students who walk to two schools: the share depends on the school\'s size too.'],
        where: ['SHR_REN_GEN لكل دولة في آخر سنة، محسوبة من سلسلة الكهرباء.',
                'SHR_REN_GEN for each country at its latest year, computed from the electricity series.'],
        why: ['عشان الحصة بتخفي الحجم: دولة صغيرة بتوليد مائي كبير بتبان الأولى، ومش معناها إن عندها سياسة متجددة.',
              'Because the share hides the size: a small country with big hydro looks first, which does not mean it has a renewables policy.'] },
  run: function () {
    var tb = topBottom('SHR_REN_GEN'); if (!tb) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var r = rankOf('SHR_REN_GEN', 'EGY');
    return {
      html: figs([fnum(t('مركز مصر', 'Egypt\'s rank'), r ? r.rank : null, t('من ' + tb.n, 'of ' + tb.n), 0, 'SHR_REN_GEN'),
                  fnum(t('مصر', 'Egypt'), r ? r.v : null, '%', 1, ''),
                  fnum(t('الأول: ' + cname(tb.top.c), 'First: ' + cname(tb.top.c)), tb.top.v, '%', 1, String(tb.top.y)),
                  fnum(t('الفرق عن الأول', 'Gap to first'), r ? tb.top.v - r.v : null, t('نقطة مئوية', 'pp'), 1, '')]),
      f: 'rank over ' + tb.n + ' countries by SHR_REN_GEN\nEgypt ' + pct(r ? r.v : null, 1) + ' vs ' + cname(tb.top.c) + ' ' + pct(tb.top.v, 1),
      as: t('الحصة من التوليد، مش من الطاقة كلها: دولة عندها مائي كبير بتبان عالية حتى لو باقي طاقتها وقود.',
            'A share of generation, not of all energy: a country with big hydro looks high even if the rest of its energy is fuel.'),
      cn: t('مصر في المركز ' + (r ? r.rank : '—') + ' بنسبة ' + pct(r ? r.v : null, 1) + '، والأول ' + cname(tb.top.c) + ' بـ' +
            pct(tb.top.v, 1) + '. المتصدرين عندهم مائي أو حرارة أرضية بطبيعتها الجغرافية، ومصر بتقارن بيهم وهي معتمدة على الغاز.',
            'Egypt ranks ' + (r ? r.rank : '—') + ' at ' + pct(r ? r.v : null, 1) + ', with ' + cname(tb.top.c) + ' at ' +
            pct(tb.top.v, 1) + '. The leaders have hydro or geothermal by geography, and Egypt is compared with them while running on gas.')
    };
  } });

ana({ sec: 'cmp', inds: ['SH_GAS'],
  t: ['ترتيب مصر في الاعتماد على الغاز', 'Egypt\'s rank on gas dependence'],
  s: ['المركز بين 19 دولة في حصة الغاز من الإمداد.', 'Its rank among 19 countries on the gas share of supply.'],
  ex: { what: ['بيرتب الدول حسب حصة الغاز من إمدادها، ويطلع مركز مصر.',
               'It ranks countries by the gas share of their supply and gives Egypt\'s position.'],
        ana: ['زي ترتيب البيوت حسب الاعتماد على أنبوبة غاز واحدة: كل ما تعتمد على مصدر واحد، الخطر يزيد.',
              'Like ranking homes by reliance on a single gas cylinder: the more you depend on one source, the bigger the risk.'],
        where: ['SH_GAS لكل دولة في آخر سنة، من أرصدة الطاقة.',
                'SH_GAS for each country at its latest year, from the energy balances.'],
        why: ['عشان الغاز هو أكبر مصدر في مصر، ومقارنتها بالدول التانية بتقول هل ده شذوذ ولا نمط إقليمي.',
              'Because gas is Egypt\'s largest source, and the comparison says whether that is an outlier or a regional pattern.'] },
  run: function () {
    var tb = topBottom('SH_GAS'); if (!tb) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var r = rankOf('SH_GAS', 'EGY');
    return {
      html: figs([fnum(t('مركز مصر', 'Egypt\'s rank'), r ? r.rank : null, t('من ' + tb.n, 'of ' + tb.n), 0, 'SH_GAS'),
                  fnum(t('مصر', 'Egypt'), r ? r.v : null, '%', 1, ''),
                  fnum(t('الأول: ' + cname(tb.top.c), 'First: ' + cname(tb.top.c)), tb.top.v, '%', 1, ''),
                  fnum(t('الوسيط', 'Median'), tb.med, '%', 1, '')]),
      f: 'rank over ' + tb.n + ' countries by SH_GAS\nEgypt ' + pct(r ? r.v : null, 1) + ' vs median ' + pct(tb.med, 1),
      as: t('الحصة من إجمالي الإمداد، مش من الكهرباء. دول مصدّرة للغاز بتحرق غاز كتير في الصناعة والتحلية كمان.',
            'A share of total supply, not of electricity. Gas exporters also burn a lot of gas in industry and desalination.'),
      cn: t('مصر في المركز ' + (r ? r.rank : '—') + ' في حصة الغاز بـ' + pct(r ? r.v : null, 1) + '، والوسيط ' + pct(tb.med, 1) +
            '. يعني مصر من أكتر الدول اعتماداً على الغاز في المجموعة، وده بيفسر حساسيتها لأي نقص في الإمداد.',
            'Egypt ranks ' + (r ? r.rank : '—') + ' on the gas share at ' + pct(r ? r.v : null, 1) + ', against a median of ' + pct(tb.med, 1) +
            ': one of the most gas-dependent countries in the group, which explains its sensitivity to any supply shortfall.')
    };
  } });

ana({ sec: 'cmp', inds: ['ELECPC'],
  t: ['ترتيب مصر في استهلاك الكهرباء للفرد', 'Egypt\'s rank on electricity per person'],
  s: ['المركز، والفرق عن المتوسط العالمي.', 'Its rank and the gap to the world average.'],
  ex: { what: ['بيرتب الدول حسب استهلاك الفرد من الكهرباء، ويقارن مصر بالعالم.',
               'It ranks countries by electricity per person and compares Egypt with the world.'],
        ana: ['زي ترتيب الشقق بعدد اللمبات: بيقول حجم الكهربة، مش مستوى المعيشة.',
              'Like ranking flats by the number of bulbs: it measures electrification, not living standards.'],
        where: ['ELECPC لكل دولة في آخر سنة، من سلسلة الكهرباء والسكان.',
                'ELECPC for each country at its latest year, from the electricity and population series.'],
        why: ['عشان الطلب في مصر لسه بعيد عن مستوى الجيران الغنيين، وده معناه ضغط نمو مستقبلي.',
              'Because Egyptian demand is still far below richer neighbours, which means future growth pressure.'] },
  run: function () {
    var tb = topBottom('ELECPC'); if (!tb) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var r = rankOf('ELECPC', 'EGY'), w = latestOf('ELECPC', 'WORLD');
    return {
      html: figs([fnum(t('مركز مصر', 'Egypt\'s rank'), r ? r.rank : null, t('من ' + tb.n, 'of ' + tb.n), 0, 'ELECPC'),
                  fnum(t('مصر', 'Egypt'), r ? r.v : null, t('كيلووات ساعة/فرد', 'kWh/person'), 0, ''),
                  fnum(t('العالم', 'World'), w ? w.v : null, t('كيلووات ساعة/فرد', 'kWh/person'), 0, String(w ? w.y : '')),
                  fnum(t('الأول: ' + cname(tb.top.c), 'First: ' + cname(tb.top.c)), tb.top.v, t('كيلووات ساعة/فرد', 'kWh/person'), 0, '')]),
      f: 'rank over ' + tb.n + ' countries by ELECPC\nEgypt ' + nf(r ? r.v : null, 0) + ' kWh/person vs world ' + nf(w ? w.v : null, 0),
      as: t('الاستهلاك النهائي مش التوليد، ومش شامل الفقد. الدول الخليجية بتظهر عالية جداً لأن التحلية والتكييف بيستهلكوا كهرباء ضخمة.',
            'Final consumption, not generation, and excludes losses. Gulf states appear very high because desalination and air conditioning use huge amounts of power.'),
      cn: t('مصر في المركز ' + (r ? r.rank : '—') + ' بـ' + nf(r ? r.v : null, 0) + ' كيلووات ساعة للفرد، والعالم ' + nf(w ? w.v : null, 0) +
            '، والأول ' + cname(tb.top.c) + ' بـ' + nf(tb.top.v, 0) + '. الفرق الكبير ده هو الطلب الكامن اللي الشبكة المصرية هتواجهه.',
            'Egypt ranks ' + (r ? r.rank : '—') + ' at ' + nf(r ? r.v : null, 0) + ' kWh per person against a world average of ' + nf(w ? w.v : null, 0) +
            ' and a leader at ' + nf(tb.top.v, 0) + '. That gap is the latent demand the Egyptian grid will face.')
    };
  } });

ana({ sec: 'cmp', inds: ['TES', 'TESPC', 'SH_GAS', 'CO2PC', 'SHR_REN_GEN', 'SELFR'],
  t: ['مصر مقابل السعودية: نفس الحي، حجمين مختلفين', 'Egypt against Saudi Arabia: same neighbourhood, different scale'],
  s: ['ستة مؤشرات جنب بعض للدولتين في آخر سنة.', 'Six indicators side by side for the two countries in the latest year.'],
  ex: { what: ['بيعرض ستة مؤشرات للبلدين في جدول واحد عشان المقارنة تبقى في نظرة.',
               'It shows six indicators for both countries in one table so the comparison fits in one look.'],
        ana: ['زي ما تقارن بيتين في نفس الشارع: نفس الجو، لكن المساحة والاستهلاك مختلفين تماماً.',
              'Like comparing two houses on the same street: same weather, very different size and consumption.'],
        where: ['نفس اللقطة ونفس المؤشرات، وكل رقم مكتوب بكوده.',
                'The same snapshot and the same indicators, each figure with its code.'],
        why: ['عشان تعرف الفرق بين دولة مصدّرة وأخرى مستوردة في نفس المنطقة، ومش كل فرق سببه السياسة.',
              'So you see the difference between an exporter and an importer in the same region, and not every gap is policy.'] },
  run: function () {
    var rows = [];
    [['TES', t('الإمداد', 'Supply'), 0], ['TESPC', t('نصيب الفرد', 'Per person'), 1],
     ['SH_GAS', t('حصة الغاز', 'Gas share'), 1], ['CO2PC', t('انبعاثات الفرد', 'CO2 per person'), 2],
     ['SHR_REN_GEN', t('متجددة من الكهرباء', 'Renewables in power'), 1], ['SELFR', t('الاكتفاء الذاتي', 'Self-sufficiency'), 1]].forEach(function (x) {
      var e = latestOf(x[0], 'EGY'), s = latestOf(x[0], 'SAU');
      rows.push([x[1], esc(iunit(x[0])), nf(e ? e.v : null, x[2]) + ' <span class="muted">(' + (e ? e.y : '') + ')</span>',
        nf(s ? s.v : null, x[2]) + ' <span class="muted">(' + (s ? s.y : '') + ')</span>']);
    });
    var eg = latestOf('TESPC', 'EGY'), sa = latestOf('TESPC', 'SAU');
    return {
      html: tbl([t('المؤشر', 'Indicator'), t('الوحدة', 'Unit'), t('مصر', 'Egypt'), t('السعودية', 'Saudi Arabia')], rows, 'two'),
      f: 'per-person ratio = ' + nf(sa ? sa.v : null, 1) + ' ÷ ' + nf(eg ? eg.v : null, 1) + ' = ' + nf(sa && eg ? sa.v / eg.v : null, 2) + '×',
      as: t('الجدول بيقارن أرقام، مش أسباب. السعودية دولة منتجة ومصدّرة والناتج للفرد أعلى بمرات، فالمقارنة بتوصف مش بتحكم.',
            'The table compares numbers, not causes. Saudi Arabia is a producer and exporter with a much higher output per person, so the comparison describes rather than judges.'),
      cn: t('السعودية بتستخدم ' + nf(sa && eg ? sa.v / eg.v : null, 1) + ' ضعف نصيب الفرد المصري من الطاقة، وانبعاثات فردها ' +
            nf((latestOf('CO2PC', 'SAU') || {}).v / (latestOf('CO2PC', 'EGY') || {}).v, 1) + ' ضعف. الفرق مش في السياسة بس، لكن في الحجم والتصدير والدخل.',
            'Saudi Arabia uses ' + nf(sa && eg ? sa.v / eg.v : null, 1) + ' times Egypt\'s energy per person and ' +
            nf((latestOf('CO2PC', 'SAU') || {}).v / (latestOf('CO2PC', 'EGY') || {}).v, 1) + ' times its emissions per person. The gap is not only policy: it is size, exports and income.')
    };
  } });

ana({ sec: 'cmp', inds: ['SHR_REN_GEN', 'IMPDEP'],
  t: ['مصر مقابل المغرب: المتجددة والاعتماد على الخارج', 'Egypt against Morocco: renewables and import dependence'],
  s: ['مقارنة حصة المتجددة في الكهرباء والاعتماد على الواردات.', 'The renewables share of power and the import dependence, compared.'],
  ex: { what: ['بيقارن البلدين في مؤشرين: حصة المتجددة من الكهرباء، والاعتماد على صافي الواردات.',
               'It compares the two countries on two indicators: the renewables share of power and net import dependence.'],
        ana: ['زي ما تقارن بيتين: واحد مركب سطوح شمسية والتاني لسه بيشتري كهرباء من الجار.',
              'Like comparing two houses: one put solar on the roof, the other still buys power from the neighbour.'],
        where: ['SHR_REN_GEN وIMPDEP من نفس اللقطة، كل دولة في آخر سنة عندها.',
                'SHR_REN_GEN and IMPDEP from the same snapshot, each country at its own latest year.'],
        why: ['عشان المغرب بلد مستورد للطاقة زي مصر بالظبط، فالفرق بينهم في المتجددة بيبقى درس مش جغرافية.',
              'Because Morocco imports energy just like Egypt, so the difference in renewables is a lesson rather than geography.'] },
  run: function () {
    var e1 = latestOf('SHR_REN_GEN', 'EGY'), m1 = latestOf('SHR_REN_GEN', 'MAR');
    var e2 = latestOf('IMPDEP', 'EGY'), m2 = latestOf('IMPDEP', 'MAR');
    if (!e1 || !m1) return { html: note(t('مفيش بيانات.', 'No data.')) };
    return {
      html: figs([fnum(t('متجددة مصر ' + e1.y, 'Egypt renewables ' + e1.y), e1.v, '%', 1, 'SHR_REN_GEN'),
                  fnum(t('متجددة المغرب ' + m1.y, 'Morocco renewables ' + m1.y), m1.v, '%', 1, 'SHR_REN_GEN'),
                  fnum(t('اعتماد مصر', 'Egypt import dependence'), e2 ? e2.v : null, '%', 1, e2 ? String(e2.y) : ''),
                  fnum(t('اعتماد المغرب', 'Morocco import dependence'), m2 ? m2.v : null, '%', 1, m2 ? String(m2.y) : '')]),
      f: 'difference in renewables = ' + nf(m1.v, 1) + ' − ' + nf(e1.v, 1) + ' = ' + sgn(m1.v - e1.v, 1) + ' pp',
      as: t('المغرب عندها مائي ورياح وشمس بحجم أكبر نسبة لتوليدها، ومصر عندها غاز محلي رخيص تاريخياً، فالفرق له سبب اقتصادي مش إداري بس.',
            'Morocco has hydro, wind and solar at a larger scale relative to its generation, while Egypt historically had cheap domestic gas, so the gap has an economic cause, not only an administrative one.'),
      cn: t('المغرب بتولّد ' + pct(m1.v, 1) + ' من كهربائها من المتجددة مقابل ' + pct(e1.v, 1) + ' لمصر، والاعتماد على الواردات عندهم قريب من بعض (' +
            pct(e2 ? e2.v : null, 0) + '% و' + pct(m2 ? m2.v : null, 0) + '%). يعني الفرق في المتجددة مش فرق في الحاجة للاستيراد.',
            'Morocco generates ' + pct(m1.v, 1) + ' of its power from renewables against ' + pct(e1.v, 1) + ' for Egypt, while import dependence is close (' +
            pct(e2 ? e2.v : null, 0) + '% and ' + pct(m2 ? m2.v : null, 0) + '%). The renewables gap is not a difference in the need to import.')
    };
  } });

ana({ sec: 'cmp', inds: ['GDPPC', 'ELECPC'],
  t: ['العلاقة بين دخل الفرد واستهلاك الكهرباء', 'The link between income per person and electricity use'],
  s: ['معامل ارتباط بين البلدين في آخر سنة، مع عدد النقاط.', 'A correlation coefficient across countries in the latest year, with the number of points.'],
  ex: { what: ['بيحسب معامل ارتباط بيرسون بين نصيب الفرد من الناتج ونصيب الفرد من الكهرباء عبر الدول.',
               'It computes Pearson\'s correlation between GDP per person and electricity per person across countries.'],
        ana: ['زي ما تلاحظ إن الطلبة اللي بيذاكروا أكتر بيجيبوا درجات أعلى: العلاقة موجودة، لكن مش معناها إن المذاكرة لوحدها السبب.',
              'Like noticing students who study more get higher marks: the relationship exists, but it does not mean study alone is the cause.'],
        where: ['GDPPC وELECPC لكل دولة في آخر سنة عندها، والتجميعات مستثناة.',
                'GDPPC and ELECPC for each country at its own latest year, aggregates excluded.'],
        why: ['عشان تعرف قد إيه الكهرباء مرتبطة بالدخل: لو الارتباط قوي، نمو الدخل معناه طلب كهرباء أكبر.',
              'So you know how tightly electricity tracks income: a strong link means income growth brings more demand.'] },
  run: function () {
    var pairs = [];
    COUNTRY_REAL.forEach(function (c) {
      var a = latestOf('GDPPC', c), b = latestOf('ELECPC', c);
      if (a && b) pairs.push([a.v, b.v]);
    });
    var p = pearson(pairs);
    if (!p.ok) return { html: note(t('مفيش نقاط كافية.', 'Not enough points.')) };
    return {
      html: figs([fnum(t('معامل الارتباط', 'Correlation coefficient'), p.r, '', 3, 'r'),
                  fnum(t('عدد الدول', 'Countries'), p.n, '', 0, ''),
                  fnum(t('مربع الارتباط', 'R squared'), p.r * p.r, '', 3, 'r²'),
                  fnum(t('مصر', 'Egypt'), latestOf('GDPPC', 'EGY') ? latestOf('GDPPC', 'EGY').v : null, t('دولار/فرد', 'USD/person'), 0, 'GDPPC')]),
      f: 'r = Σ(x−x̄)(y−ȳ) ÷ √(Σ(x−x̄)² · Σ(y−ȳ)²) over ' + p.n + ' countries = ' + nf(p.r, 3),
      as: t('الارتباط بين الدول مش بين السنين، ومش سببية: البلدان الغنية بتستهلك كهرباء أكتر لأسباب كتير غير الدخل نفسه (صناعة، مناخ، تحلية).',
            'The correlation is across countries, not across time, and it is not causation: richer countries use more power for many reasons other than income (industry, climate, desalination).'),
      cn: t('الارتباط ' + nf(p.r, 3) + ' بين ' + p.n + ' دولة، وده ارتباط قوي وموجب. مربع الارتباط ' + nf(p.r * p.r, 2) +
            ' يعني إن جزء من فرق الكهرباء بين الدول بيتفسر بفرق الدخل، والباقي أسباب تانية.',
            'The correlation is ' + nf(p.r, 3) + ' across ' + p.n + ' countries: strong and positive. R squared of ' + nf(p.r * p.r, 2) +
            ' means part of the electricity gap between countries is explained by income, and the rest by other causes.')
    };
  } });

ana({ sec: 'cmp', inds: ['TESPC', 'CO2PC', 'SHR_REN_GEN', 'SELFR', 'ENINT', 'ELECPC'],
  t: ['مصر مقابل وسيط 19 دولة في ستة مؤشرات', 'Egypt against the 19-country median on six indicators'],
  s: ['كل مؤشر: رقم مصر، الوسيط، ونسبة مصر منه.', 'For each indicator: Egypt\'s value, the median, and Egypt as a share of it.'],
  ex: { what: ['بيحسب وسيط المجموعة لكل مؤشر، ويقارن بيه رقم مصر كنسبة.',
               'It computes the group median for each indicator and compares Egypt with it as a ratio.'],
        ana: ['زي ما تقارن درجاتك بمتوسط الفصل: مش الأول ولا الأخير، لكن موقعك بيقول حاجة.',
              'Like comparing your marks with the class average: not first, not last, but the position says something.'],
        where: ['كل مؤشر في آخر سنة عند مصر، والوسيط محسوب من آخر سنة لكل دولة.',
                'Each indicator at Egypt\'s latest year, with the median computed from each country\'s latest year.'],
        why: ['عشان الوسيط أقل حساسية من المتوسط للدول الشاذة زي قطر والكويت.',
              'Because the median is less sensitive than the mean to outliers such as Qatar and Kuwait.'] },
  run: function () {
    var rows = [], items = [];
    [['TESPC', t('نصيب الفرد من الطاقة', 'Energy per person'), 1], ['ELECPC', t('كهرباء الفرد', 'Electricity per person'), 0],
     ['CO2PC', t('انبعاثات الفرد', 'CO2 per person'), 2], ['SHR_REN_GEN', t('متجددة من الكهرباء', 'Renewables in power'), 1],
     ['SELFR', t('الاكتفاء الذاتي', 'Self-sufficiency'), 1], ['ENINT', t('كثافة الطاقة', 'Energy intensity'), 0]].forEach(function (x) {
      var e = latestOf(x[0], 'EGY'), tb = topBottom(x[0]);
      if (!e || !tb || tb.med === null) return;
      rows.push([x[1], nf(e.v, x[2]), nf(tb.med, x[2]), pct(e.v / tb.med * 100, 0), tb.n]);
    });
    if (!rows.length) return { html: note(t('مفيش بيانات.', 'No data.')) };
    return {
      html: tbl([t('المؤشر', 'Indicator'), t('مصر', 'Egypt'), t('الوسيط', 'Median'), t('مصر كنسبة من الوسيط', 'Egypt as % of median'), t('عدد الدول', 'Countries')], rows, 'six'),
      f: 'ratio = Egypt ÷ median × 100 (each indicator at its own latest year)',
      as: t('الوسيط لسه بيتأثر بمجموعة الدول المختارة: لو شيلت دول الخليج، الوسيط ينزل ورقم مصر يبان أعلى.',
            'The median still depends on the chosen group: remove the Gulf states and the median falls, making Egypt look higher.'),
      cn: t('مصر أعلى من الوسيط في ' + rows.filter(function (r) { return parseFloat(String(r[3]).replace('%', '')) > 100; }).length +
            ' من ' + rows.length + ' مؤشرات. الصورة مش "متخلفة في كل حاجة" ولا "متقدمة في كل حاجة"، لكنها ملف مختلف في كل بند.',
            'Egypt is above the median on ' + rows.filter(function (r) { return parseFloat(String(r[3]).replace('%', '')) > 100; }).length +
            ' of ' + rows.length + ' indicators. The picture is neither behind on everything nor ahead on everything: each line is a different story.')
    };
  } });
