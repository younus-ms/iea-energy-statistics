/* ============================================================================
   Forward, second pass (99–102)
   Scenarios, reverse targets, doubling time, the gas gap.
   ========================================================================== */

ana({ sec: 'fwd', inds: ['TES'],
  t: ['ثلاثة سيناريوهات للإمداد: 1% و3.35% و5%', 'Three supply scenarios: 1%, 3.35% and 5%'],
  s: ['نفس آخر رقم مقاس بثلاثة معدلات، والقيمة في 2030 و2035 و2040.', 'The same last measured value at three rates, valued in 2030, 2035 and 2040.'],
  ex: { what: ['بيطبّق ثلاثة معدلات نمو على آخر رقم مقاس، ويعرض كل سيناريو لوحده بمعادلته، ويعرض الثلاثة جنب بعض في جدول.',
               'It applies three growth rates to the last measured value, shows each scenario with its formula, and puts all three side by side in a table.'],
        ana: ['زي ما تحسب إيجار الشقة بثلاث زيادات مختلفة: الرقم مش نبوءة، هو اللي بيوريك حجم الفرق بين السيناريوهات.',
              'Like computing rent under three different annual increases: not a forecast, but a way to see how far the scenarios diverge.'],
        where: ['آخر رقم مقاس منشور من الوكالة، والمعدلات اختيارنا: 1% و3.35% (المعدل التاريخي المحسوب) و5%.',
                'The last measured value is published by the IEA; the rates are our choice: 1%, 3.35% (the computed historical rate) and 5%.'],
        why: ['عشان قرار واحد بيفرق 20 سنة: الفرق بين 1% و5% بعد 16 سنة بيبقى ضعف الحجم، وده الفرق بين محطة ومحطتين.',
              'Because one rate compounds over 20 years: the gap between 1% and 5% after 16 years is a doubling, the difference between one plant and two.'] },
  run: function () {
    var b = latestOf('TES', 'EGY');
    if (!b) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var hist = cagr('TES', 'EGY', 2014, b.y);
    var rates = [1, hist.ok ? Math.round(hist.pc * 100) / 100 : 3.35, 5];
    var years = [2030, 2035, 2040];
    function at(r, y) { return b.v * Math.pow(1 + r / 100, y - b.y); }
    var rows = rates.map(function (r) {
      return [sgn(r, 2) + '%', nf(at(r, years[0]), 0), nf(at(r, years[1]), 0), nf(at(r, years[2]), 0)];
    });
    var mid = rates[1];
    return {
      html: figs([fv(t('آخر مقاس ' + b.y, 'Last measured ' + b.y), 'TES', 'EGY', b.y, 0),
                  fnum(t('المعدل التاريخي', 'Historical rate'), hist.ok ? hist.pc : null, '%', 2, '2014→' + b.y),
                  fnum(t('سيناريو 1% في 2035', '1% scenario in 2035'), at(1, 2035), t('تيراجول', 'TJ'), 0, t('إسقاط', 'projection')),
                  fnum(t('سيناريو المعدل التاريخي في 2035', 'Historical-rate scenario in 2035'), at(mid, 2035), t('تيراجول', 'TJ'), 0, nf(mid, 2) + '% · ' + t('إسقاط', 'projection')),
                  fnum(t('سيناريو 5% في 2035', '5% scenario in 2035'), at(5, 2035), t('تيراجول', 'TJ'), 0, t('إسقاط', 'projection'))]) +
        tbl([t('المعدل', 'Rate'), '2030', '2035', '2040'], rows, 'sim') +
        '<p class="muted tiny">' + t('كل الأرقام في الجدول إسقاطات محسوبة، مفيش رقم واحد منشور من الوكالة بعد ' + b.y + '.', 'Every value in the table is a computed projection; none is an IEA published figure beyond ' + b.y + '.') + '</p>',
      f: 'value = ' + nf(b.v, 0) + ' × (1 + r) ^ (y − ' + b.y + ')\n1% 2035 = ' + nf(b.v, 0) + ' × 1.01^' + (2035 - b.y) + ' = ' + nf(at(1, 2035), 0) +
         '\n' + nf(mid, 2) + '% 2035 = ' + nf(b.v, 0) + ' × ' + (1 + mid / 100).toFixed(4) + '^' + (2035 - b.y) + ' = ' + nf(at(mid, 2035), 0) +
         '\n5% 2035 = ' + nf(b.v, 0) + ' × 1.05^' + (2035 - b.y) + ' = ' + nf(at(5, 2035), 0),
      as: t('السيناريوهات بتفترض معدل ثابت ومفيش تغير في الكفاءة أو تركيبة الاقتصاد. الهدف منها مقارنة الفرق بين المسارات، مش توقع رقم.',
            'The scenarios hold the rate constant with no change in efficiency or economic structure. Their purpose is to compare the paths, not to forecast a number.'),
      cn: t('بعد ' + (2035 - b.y) + ' سنة، السيناريو 1% بيوصل ' + nf(at(1, 2035), 0) + ' تيراجول والسيناريو 5% بيوصل ' + nf(at(5, 2035), 0) +
            '، فرق ' + nf(at(5, 2035) - at(1, 2035), 0) + ' تيراجول بين مسارين معقولين. يعني قرار السياسة الواحد بيفرق أكتر من أي توقع دقيق.',
            'After ' + (2035 - b.y) + ' years the 1% path reaches ' + nf(at(1, 2035), 0) + ' TJ and the 5% path ' + nf(at(5, 2035), 0) +
            ', a gap of ' + nf(at(5, 2035) - at(1, 2035), 0) + ' TJ between two plausible paths. One policy decision therefore matters more than any precise forecast.')
    };
  } });

ana({ sec: 'fwd', inds: ['CO2GDP', 'GDP', 'CO2'],
  t: ['الحساب العكسي: إيه المطلوب لخفض كثافة الكربون 30% بحلول 2035', 'Reverse: what a 30% cut in carbon intensity by 2035 requires'],
  s: ['المعدل السنوي المطلوب في الكثافة، وما يعنيه للانبعاثات.', 'The annual rate the intensity needs, and what it implies for emissions.'],
  ex: { what: ['بياخد هدف (كثافة كربون أقل 30%) ويحسب المعدل السنوي المطلوب للوصول له، وبعدها يحسب معدل الانبعاثات المسموح بمعرفة نمو الناتج.',
               'It takes a target (30% lower carbon intensity), computes the annual rate needed to reach it, then works out the emissions rate allowed given output growth.'],
        ana: ['زي ما تقول: عايز أوصل البيت في ساعة، لازم أمشي بسرعة كام؟ الحساب بيحوّل هدف لك رقم يومي.',
              'Like asking: to get home in an hour, how fast must I drive? The calculation turns a goal into a daily number.'],
        where: ['كثافة الكربون = CO2 × 1000 ÷ الناتج، والهدف 30% أقل من قيمة آخر سنة منشورة.',
                'Carbon intensity = CO2 × 1000 ÷ GDP, and the target is 30% below the latest published value.'],
        why: ['عشان الأهداف السياسية بتتكتب كنسبة، والتنفيذ بيتقاس بمعدل سنوي: الرقم ده هو الجسر بين الاتنين.',
              'Because policy targets are written as percentages while delivery is measured as an annual rate: this number is the bridge between them.'] },
  run: function () {
    var l = latestOf('CO2GDP', 'EGY'), g = cagr('GDP', 'EGY', 2014, 2024), c = cagr('CO2', 'EGY', 2014, 2024);
    if (!l) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var horizon = 2035, n = horizon - l.y;
    var target = l.v * 0.7;
    var need = Math.pow(target / l.v, 1 / n) - 1;
    var allowedCo2 = g.ok ? need + g.r : null;
    return {
      html: figs([fv(t('الكثافة ' + l.y, 'Intensity ' + l.y), 'CO2GDP', 'EGY', l.y, 0),
                  fnum(t('الهدف 2035', 'Target 2035'), target, t('جم/دولار', 'g/USD'), 0, t('أقل 30%', '30% lower')),
                  fnum(t('المعدل المطلوب', 'Required rate'), need * 100, '%', 2, t('في السنة', 'per year')),
                  fnum(t('نمو الناتج المفترض', 'Assumed output growth'), g.ok ? g.pc : null, '%', 2, '2014→2024'),
                  fnum(t('معدل الانبعاثات المسموح', 'Emissions rate allowed'), allowedCo2 === null ? null : allowedCo2 * 100, '%', 2, t('في السنة', 'per year')),
                  fnum(t('معدل الانبعاثات الحالي', 'Current emissions rate'), c.ok ? c.pc : null, '%', 2, '2014→2024')]),
      f: 'required intensity rate = (0.70) ^ (1 ÷ ' + n + ') − 1 = ' + (need * 100).toFixed(2) + '% per year' +
         '\nallowed CO2 rate = ' + (need * 100).toFixed(2) + '% + ' + (g.ok ? nf(g.pc, 2) : '—') + '% = ' + (allowedCo2 === null ? '—' : (allowedCo2 * 100).toFixed(2)) + '% per year' +
         '\nactual CO2 rate 2014→2024 = ' + (c.ok ? nf(c.pc, 2) : '—') + '%',
      as: t('الهدف 30% اختيار توضيحي مش هدف رسمي. الحساب بيفترض نمو ناتج بنفس معدل العقد الأخير، ولو النمو أسرع لازم الانبعاثات تنزل أكتر.',
            'The 30% target is an illustrative choice, not an official goal. The calculation assumes output grows at the last decade\'s rate; faster growth would require deeper emissions cuts.'),
      cn: t('خفض كثافة الكربون 30% بحلول ' + horizon + ' محتاج تحسن ' + Math.abs(need * 100).toFixed(2) + '% في السنة. مع نمو ناتج ' +
            (g.ok ? nf(g.pc, 2) : '—') + '%، ده معناه إن الانبعاثات تقدر تزيد ' + (allowedCo2 === null ? '—' : (allowedCo2 * 100).toFixed(2)) +
            '% في السنة بس، مقابل ' + (c.ok ? nf(c.pc, 2) : '—') + '% في العقد الأخير. يعني الهدف ممكن، لكنه محتاج تباطؤ في نمو الانبعاثات للنص.',
            'Cutting carbon intensity 30% by ' + horizon + ' needs an improvement of ' + Math.abs(need * 100).toFixed(2) + '% a year. With output growing ' +
            (g.ok ? nf(g.pc, 2) : '—') + '%, emissions could then rise only ' + (allowedCo2 === null ? '—' : (allowedCo2 * 100).toFixed(2)) +
            '% a year, against ' + (c.ok ? nf(c.pc, 2) : '—') + '% over the last decade. The target is reachable, but it needs emissions growth to roughly halve.')
    };
  } });

ana({ sec: 'fwd', inds: ['TES', 'GEN', 'CO2'],
  t: ['زمن التضاعف: الطاقة كل 21 سنة والكهرباء كل 14', 'Doubling time: energy every 21 years, electricity every 14'],
  s: ['كام سنة يحتاج كل مؤشر عشان يتضاعف بالمعدل الحالي.', 'How many years each indicator needs to double at its current rate.'],
  ex: { what: ['بيقسم لوغاريتم 2 على لوغاريتم (1 + المعدل)، ويطلع عدد السنين اللازمة للتضاعف لكل مؤشر.',
               'It divides the logarithm of 2 by the logarithm of (1 + rate) to get the years each indicator needs to double.'],
        ana: ['زي ما تعرف إن فلوس في البنك بفايدة 7% بتتضاعف كل 10 سنين تقريباً: نفس الحساب على الطاقة.',
              'Like knowing money at 7% interest doubles in about ten years: the same arithmetic on energy.'],
        where: ['المعدلات محسوبة من السلاسل المنشورة 2014→2024، والحساب رياضي بحت.',
                'The rates are computed from the published series 2014 to 2024, and the arithmetic is purely mathematical.'],
        why: ['عشان التضاعف هو الرقم اللي الناس بتفهمه: "الطلب هيتضاعف قبل 2045" أوضح من "المعدل 3.35%".',
              'Because doubling is the number people grasp: "demand doubles before 2045" is clearer than "the rate is 3.35%".'] },
  run: function () {
    var codes = [['TES', t('إجمالي الإمداد', 'Total supply')], ['GEN', t('توليد الكهرباء', 'Generation')], ['CO2', t('الانبعاثات', 'Emissions')]];
    var rows = codes.map(function (c) {
      var g = cagr(c[0], 'EGY', 2014, 2024);
      if (!g.ok || g.r <= 0) return [c[1], '—', '—', '—'];
      var d = Math.log(2) / Math.log(1 + g.r);
      return [c[1], nf(g.pc, 2) + '%', nf(d, 1), String(Math.round(2024 + d))];
    });
    var gT = cagr('TES', 'EGY', 2014, 2024), gG = cagr('GEN', 'EGY', 2014, 2024);
    return {
      html: tbl([t('المؤشر', 'Indicator'), t('المعدل 2014→2024', 'Rate 2014→2024'), t('سنوات التضاعف', 'Doubling years'), t('يتضاعف سنة', 'Doubles by')], rows, 'sim'),
      f: 'doubling years = ln(2) ÷ ln(1 + r)\nsupply: ln(2) ÷ ln(1 + ' + (gT.ok ? (gT.r).toFixed(4) : '—') + ') = ' + (gT.ok ? (Math.log(2) / Math.log(1 + gT.r)).toFixed(1) : '—') +
         '\ngeneration: ln(2) ÷ ln(1 + ' + (gG.ok ? (gG.r).toFixed(4) : '—') + ') = ' + (gG.ok ? (Math.log(2) / Math.log(1 + gG.r)).toFixed(1) : '—'),
      as: t('الحساب بيفترض ثبات المعدل. الطاقة والكهرباء والانبعاثات مش هيتضاعفوا فعلاً بنفس السرعة للأبد، لأن القيود الفيزيائية والاقتصادية بتوقف النمو.',
            'The arithmetic assumes a constant rate. Energy, electricity and emissions will not really keep doubling at the same speed, because physical and economic limits stop growth.'),
      cn: t('بمعدل العقد الأخير، الإمداد بيتضاعف كل ' + (gT.ok ? nf(Math.log(2) / Math.log(1 + gT.r), 1) : '—') + ' سنة والكهرباء كل ' +
            (gG.ok ? nf(Math.log(2) / Math.log(1 + gG.r), 1) : '—') + ' سنة. يعني الطلب على الكهرباء بيتضاعف أسرع من الطلب على الطاقة ككل، وده بيدفع الغاز والاستيراد.',
            'At the last decade\'s rate, supply doubles every ' + (gT.ok ? nf(Math.log(2) / Math.log(1 + gT.r), 1) : '—') + ' years and electricity every ' +
            (gG.ok ? nf(Math.log(2) / Math.log(1 + gG.r), 1) : '—') + '. Electricity demand doubles faster than total energy demand, and that is what drives gas and imports.')
    };
  } });

ana({ sec: 'fwd', inds: ['PROD_GAS', 'TES_GAS', 'IMP_GAS'],
  t: ['فجوة الغاز في 2035: الاستيراد بيتضاعف لو الاتجاه استمر', 'The 2035 gas gap: imports double if the trend holds'],
  s: ['إنتاج الغاز والإمداد متوقعين لـ2035، والفرق بينهم.', 'Gas production and supply projected to 2035, and the gap between them.'],
  ex: { what: ['بيقيس اتجاه إنتاج الغاز واتجاه الغاز الداخل للإمداد في العقد الأخير، ويمد الاتجاهين لـ2035، ويحسب الفرق.',
               'It measures the direction of gas production and of gas entering supply over the last decade, extends both to 2035, and computes the gap.'],
        ana: ['زي ما تقارن مياه بير بتقل بكمية مياه بتزيد: لو الاتنين ماشيين في اتجاههم، الفرق بيكبر بسرعة.',
              'Like comparing a well whose water falls with a demand that rises: if both keep their direction, the gap widens quickly.'],
        where: ['PROD_GAS وTES_GAS منشورين، والمعدلين محسوبين من 2014 لآخر سنة، والنتيجة إسقاط رياضي.',
                'PROD_GAS and TES_GAS are published, both rates are computed from 2014 to the latest year, and the result is arithmetic projection.'],
        why: ['عشان الفجوة هي اللي بتتحول لفاتورة استيراد: لو الفجوة اتضاعفت، الفاتورة بتتضاعف معاها.',
              'Because the gap is what turns into an import bill: if the gap doubles, the bill doubles with it.'] },
  run: function () {
    var l = latestOf('TES_GAS', 'EGY');
    if (!l) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var gs = cagr('TES_GAS', 'EGY', 2014, l.y), gp = cagr('PROD_GAS', 'EGY', 2014, l.y);
    if (!gs.ok || !gp.ok) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var n = 2035 - l.y;
    var sup = l.v * Math.pow(1 + gs.r, n), prod = val('PROD_GAS', 'EGY', l.y) * Math.pow(1 + gp.r, n);
    var gapNow = l.v - val('PROD_GAS', 'EGY', l.y), gapThen = sup - prod;
    return {
      html: figs([fnum(t('الفجوة ' + l.y, 'Gap ' + l.y), gapNow, t('تيراجول', 'TJ'), 0, t('إمداد − إنتاج', 'supply − production')),
                  fnum(t('نمو الإمداد', 'Supply growth'), gs.pc, '%', 2, '2014→' + l.y),
                  fnum(t('نمو الإنتاج', 'Production growth'), gp.pc, '%', 2, '2014→' + l.y),
                  fnum(t('إسقاط الإمداد 2035', 'Supply 2035'), sup, t('تيراجول', 'TJ'), 0, t('إسقاط', 'projection')),
                  fnum(t('إسقاط الإنتاج 2035', 'Production 2035'), prod, t('تيراجول', 'TJ'), 0, t('إسقاط', 'projection')),
                  fnum(t('الفجوة 2035', 'Gap 2035'), gapThen, t('تيراجول', 'TJ'), 0, t('إسقاط', 'projection')),
                  fnum(t('مضاعف الفجوة', 'Gap multiple'), gapNow ? gapThen / gapNow : null, '×', 2, t('مقارنة بـ' + l.y, 'against ' + l.y))]),
      f: 'supply 2035 = ' + nf(l.v, 0) + ' × (1 + ' + gs.r.toFixed(4) + ') ^ ' + n + ' = ' + nf(sup, 0) + ' TJ' +
         '\nproduction 2035 = ' + nf(val('PROD_GAS', 'EGY', l.y), 0) + ' × (1 + ' + gp.r.toFixed(4) + ') ^ ' + n + ' = ' + nf(prod, 0) + ' TJ' +
         '\ngap 2035 = ' + nf(sup, 0) + ' − ' + nf(prod, 0) + ' = ' + nf(gapThen, 0) + ' TJ',
      as: t('السيناريو بيمد اتجاه 2014→2024 لـ2035، وفيه افتراض قوي: إنتاج الغاز مش هيستقر ولا يزيد باكتشافات جديدة، والطلب مش هيتحسن بكفاءة. أي تغير في الاتنين بيغيّر النتيجة.',
            'The scenario extends the 2014–2024 direction to 2035 with a strong assumption: gas output neither stabilises nor grows with new discoveries, and demand does not improve through efficiency. A change in either moves the result.'),
      cn: t('لو الاتجاهين كمّلوا، فجوة الغاز بتوصل ' + nf(gapThen, 0) + ' تيراجول سنة 2035 مقابل ' + nf(gapNow, 0) + ' سنة ' + l.y +
            '، يعني ' + nf(gapNow ? gapThen / gapNow : 0, 2) + ' ضعف. الفجوة دي هي الفاتورة المستقبلية، وأي استثمار في الإنتاج أو الكفاءة بيقللها بنفس الحساب.',
            'If both trends hold, the gas gap reaches ' + nf(gapThen, 0) + ' TJ in 2035 against ' + nf(gapNow, 0) + ' in ' + l.y +
            ', or ' + nf(gapNow ? gapThen / gapNow : 0, 2) + ' times. That gap is the future bill, and any investment in output or efficiency reduces it by the same arithmetic.')
    };
  } });
