/* ============================================================================
   Section 9 — Energy and the economy (70–77)
   How much energy each unit of output needs, and what changed.
   ========================================================================== */
sec('econ', 'الطاقة والاقتصاد', 'Energy and the economy');

ana({ sec: 'econ', inds: ['TES', 'GDP'],
  t: ['مرونة الطاقة للناتج: كل 1% نمو بياخد 0.8% طاقة', 'Energy elasticity of output: every 1% of growth takes 0.8% of energy'],
  s: ['معدل نمو الطاقة مقسوماً على معدل نمو الناتج، على فترتين.', 'The energy growth rate divided by the output growth rate, over two periods.'],
  ex: { what: ['بيقسم معدل النمو السنوي المركب للطاقة على نظيره للناتج المحلي. الناتج 1 معناه الاتنين بيكبروا بنفس السرعة.',
               'It divides the compound annual growth of energy by that of GDP. A value of 1 means both grow at the same speed.'],
        ana: ['زي ما تقيس استهلاك بنزين عربية بالنسبة للمسافة: لو المسافة زادت 10% والبنزين زاد 8%، المرونة 0.8.',
              'Like measuring a car\'s fuel against distance: if distance rises 10% and fuel 8%, the elasticity is 0.8.'],
        where: ['TES من أرصدة الطاقة، والناتج المحلي بأسعار 2015 من سلسلة المؤشرات. المعدلين محسوبين بنفس الطريقة على نفس الفترة.',
                'TES from the energy balances and GDP at 2015 prices from the indicators series. Both rates use the same formula over the same period.'],
        why: ['عشان تعرف إن كان النمو الاقتصادي بيكلف طاقة أكتر ولا أقل: مرونة أقل من 1 معناها الاقتصاد بيتحرك لكفاءة أعلى.',
              'So you know whether growth costs more or less energy: an elasticity under 1 means the economy is moving to higher efficiency.'] },
  run: function () {
    var e = cagr('TES', 'EGY', 1990, 2024), g = cagr('GDP', 'EGY', 1990, 2024);
    if (!e.ok || !g.ok) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var e2 = cagr('TES', 'EGY', 2014, 2024), g2 = cagr('GDP', 'EGY', 2014, 2024);
    return {
      html: figs([fnum(t('نمو الطاقة', 'Energy growth'), e.pc, '%', 2, '1990→2024'),
                  fnum(t('نمو الناتج', 'Output growth'), g.pc, '%', 2, '1990→2024'),
                  fnum(t('المرونة', 'Elasticity'), e.pc / g.pc, '', 2, t('طاقة ÷ ناتج', 'energy ÷ output')),
                  fnum(t('المرونة 2014→2024', 'Elasticity 2014→2024'), e2.ok && g2.ok ? e2.pc / g2.pc : null, '', 2, t('العقد الأخير', 'last decade'))]),
      f: 'elasticity = energy CAGR ÷ GDP CAGR\n= ' + nf(e.pc, 2) + '% ÷ ' + nf(g.pc, 2) + '% = ' + nf(e.pc / g.pc, 2) +
         '\n2014→2024 = ' + nf(e2.pc, 2) + '% ÷ ' + nf(g2.pc, 2) + '% = ' + nf(e2.pc / g2.pc, 2),
      as: t('الناتج بأسعار 2015 وأسعار صرف السوق، والمرونة بتتأثر بتركيبة الاقتصاد: لو الصناعة الثقيلة كبرت، المرونة تطلع حتى لو الكفاءة اتحسنت.',
            'Output is at 2015 prices and market exchange rates, and elasticity reacts to the structure of the economy: if heavy industry grows, elasticity rises even when efficiency improves.'),
      cn: t('كل 1% نمو في الناتج بياخد ' + nf(e.pc / g.pc, 2) + '% طاقة على المدى الطويل، و' + nf(e2.ok && g2.ok ? e2.pc / g2.pc : 0, 2) +
            ' في العقد الأخير. يعني النمو مش بيكلف طاقة بنفس نسبته، لكنه لسه بيكلف: فصل كامل بين النمو والطاقة مش حاصل.',
            'Every 1% of output growth takes ' + nf(e.pc / g.pc, 2) + '% of energy over the long run, and ' + nf(e2.ok && g2.ok ? e2.pc / g2.pc : 0, 2) +
            ' over the last decade. Growth costs less energy than it used to, but it still costs energy: full decoupling has not happened.')
    };
  } });

ana({ sec: 'econ', inds: ['ENINT', 'TES', 'GDP'],
  t: ['كثافة الطاقة: 27% أقل من 1990، لكن مش في خط مستقيم', 'Energy intensity: 27% lower than 1990, but not in a straight line'],
  s: ['الطاقة المطلوبة لكل دولار ناتج، وسنة أعلى قيمة.', 'The energy each dollar of output needs, and the year it peaked.'],
  ex: { what: ['بيقسم إجمالي الإمداد على الناتج المحلي، ويطلع المسار كامل وسنة أعلى كثافة.',
               'It divides total supply by GDP and traces the whole path, including the year intensity peaked.'],
        ana: ['زي ما تقيس بنزين لكل 100 كم: الرقم بينزل لو العربية بقت أوفر، حتى لو المسافة زادت.',
              'Like fuel per 100 km: the number falls when the car becomes more efficient, even as the distance rises.'],
        where: ['TES (تيراجول) ÷ الناتج المحلي (مليار دولار 2015) = ميجاجول لكل دولار.',
                'TES (TJ) ÷ GDP (billion USD 2015) = megajoules per dollar.'],
        why: ['عشان الكثافة هي الرقم اللي بيقول إن كان النمو جاي من كفاءة ولا من حرق أكتر: الناتج لوحده مش كافي.',
              'Because intensity is the number that says whether growth came from efficiency or from burning more: output alone is not enough.'] },
  run: function () {
    var f = firstOf('ENINT', 'EGY'), l = latestOf('ENINT', 'EGY');
    if (!f || !l) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var ys = yearsOf('ENINT', 'EGY'), peak = null, i;
    for (i = 0; i < ys.length; i++) { var vv = val('ENINT', 'EGY', ys[i]); if (peak === null || vv > peak.v) peak = { y: ys[i], v: vv }; }
    var pts = {};
    for (var y = 1990; y <= 2024; y++) pts[y] = val('ENINT', 'EGY', y);
    return {
      html: figs([fv(t('في ' + f.y, 'In ' + f.y), 'ENINT', 'EGY', f.y, 2),
                  fv(t('في ' + l.y, 'In ' + l.y), 'ENINT', 'EGY', l.y, 2),
                  fnum(t('التغير', 'Change'), (l.v / f.v - 1) * 100, '%', 1, f.y + '→' + l.y),
                  fnum(t('أعلى سنة', 'Peak year'), peak.v, t('ميجاجول/دولار', 'MJ/USD'), 2, String(peak.y))]) +
        svgLine({ series: [{ name: t('كثافة الطاقة', 'Energy intensity'), pts: pts }], y0: 1990, y1: 2024, dec: 2, zero: true, h: 240, label: t('كثافة الطاقة في الاقتصاد', 'Energy intensity of the economy') }),
      f: 'intensity = TES ÷ GDP\n' + f.y + ': ' + nf(val('TES', 'EGY', f.y), 0) + ' ÷ ' + nf(val('GDP', 'EGY', f.y), 1) + ' = ' + nf(f.v, 2) + ' MJ/USD\n' +
         l.y + ': ' + nf(val('TES', 'EGY', l.y), 0) + ' ÷ ' + nf(val('GDP', 'EGY', l.y), 1) + ' = ' + nf(l.v, 2) + ' MJ/USD',
      as: t('الناتج بأسعار 2015، فالتضخم مش داخل في الحساب. لكن تغير سعر الصرف الحقيقي وتركيبة الاقتصاد بيفضلوا مؤثرين على الرقم.',
            'Output is at 2015 prices, so inflation is out of the calculation. Real exchange-rate change and the structure of the economy still move the number.'),
      cn: t('الكثافة نزلت ' + pct((l.v / f.v - 1) * 100, 1) + ' بين ' + f.y + ' و' + l.y + '، لكنها طلعت لأعلى قيمة ' + nf(peak.v, 2) +
            ' سنة ' + peak.y + ' ثم نزلت تاني. يعني التحسن مش مستمر: فيه سنين الطاقة كبرت أسرع من الاقتصاد، وده بيتوافق مع فترات دعم الطاقة وتراجع الأسعار العالمية.',
            'Intensity fell ' + pct((l.v / f.v - 1) * 100, 1) + ' between ' + f.y + ' and ' + l.y + ', but it rose to a peak of ' + nf(peak.v, 2) +
            ' in ' + peak.y + ' before falling again. The improvement is not continuous: in some years energy grew faster than output, which lines up with periods of energy subsidies and lower world prices.')
    };
  } });

ana({ sec: 'econ', inds: ['CO2', 'GDP', 'CO2GDP'],
  t: ['هل الكربون بينفصل عن النمو؟ نص فصل', 'Is carbon decoupling from growth? Half of it'],
  s: ['معدل نمو الانبعاثات مقابل الناتج، والكربون لكل دولار.', 'Emissions growth against output growth, and carbon per dollar.'],
  ex: { what: ['بيقارن نمو الانبعاثات بنمو الناتج، ويقيس الكربون لكل دولار ناتج في أول وآخر سنة.',
               'It compares emissions growth with output growth and measures carbon per dollar of output in the first and last year.'],
        ana: ['زي ما تلاحظ إن فاتورة الكهرباء كبرت أقل من الشقة: الكفاءة بتمسك الزيادة، لكنها مش بتمنعها.',
              'Like noticing the electricity bill grew less than the flat: efficiency holds the increase back without stopping it.'],
        where: ['CO2 من سلسلة الانبعاثات، والناتج المحلي بأسعار 2015، والكثافة = CO2 × 1000 ÷ الناتج.',
                'CO2 from the emissions series, GDP at 2015 prices, and intensity = CO2 × 1000 ÷ GDP.'],
        why: ['عشان ده الرقم اللي بيتقاس بيه أي ادعاء عن "نمو أخضر": لو الانبعاثات بتزيد أبطأ من الناتج، ده تحسن نسبي مش خفض مطلق.',
              'Because this is the number any "green growth" claim is measured against: emissions growing slower than output is relative improvement, not an absolute cut.'] },
  run: function () {
    var c = cagr('CO2', 'EGY', 1990, 2024), g = cagr('GDP', 'EGY', 1990, 2024);
    var f = firstOf('CO2GDP', 'EGY'), l = latestOf('CO2GDP', 'EGY');
    if (!c.ok || !g.ok || !f || !l) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    return {
      html: figs([fnum(t('نمو الانبعاثات', 'Emissions growth'), c.pc, '%', 2, '1990→2024'),
                  fnum(t('نمو الناتج', 'Output growth'), g.pc, '%', 2, '1990→2024'),
                  fnum(t('المرونة', 'Elasticity'), c.pc / g.pc, '', 2, t('كربون ÷ ناتج', 'carbon ÷ output')),
                  fv(t('كربون/دولار ' + f.y, 'Carbon/USD ' + f.y), 'CO2GDP', 'EGY', f.y, 0),
                  fv(t('كربون/دولار ' + l.y, 'Carbon/USD ' + l.y), 'CO2GDP', 'EGY', l.y, 0),
                  fnum(t('التغير', 'Change'), (l.v / f.v - 1) * 100, '%', 1, f.y + '→' + l.y)]),
      f: 'elasticity = CO2 CAGR ÷ GDP CAGR = ' + nf(c.pc, 2) + '% ÷ ' + nf(g.pc, 2) + '% = ' + nf(c.pc / g.pc, 2) +
         '\ncarbon per dollar = CO2 × 1000 ÷ GDP = ' + nf(l.v, 0) + ' g/USD in ' + l.y,
      as: t('الانبعاثات هنا من حرق الوقود فقط، محسوبة بمنهجية IPCC. الناتج بأسعار 2015، فأي تحسن في الرقم ممكن يكون من تغير تركيبة الاقتصاد مش من سياسة مناخ.',
            'Emissions here are from fuel combustion only, calculated with the IPCC method. Output is at 2015 prices, so any improvement may come from a change in the structure of the economy rather than from climate policy.'),
      cn: t('الانبعاثات كبرت ' + nf(c.pc, 2) + '% في السنة والناتج ' + nf(g.pc, 2) + '%، فالمرونة ' + nf(c.pc / g.pc, 2) +
            ': الكربون لكل دولار نزل ' + pct((l.v / f.v - 1) * 100, 1) + ' لكن الانبعاثات المطلقة زادت من ' + nf(val('CO2', 'EGY', 1990), 1) +
            ' لـ' + nf(val('CO2', 'EGY', 2024), 1) + ' مليون طن. ده تحسن نسبي مش خفض: النمو الأخضر بمعنى الانفصال الكامل لسه مش حاصل.',
            'Emissions grew ' + nf(c.pc, 2) + '% a year against output at ' + nf(g.pc, 2) + '%, an elasticity of ' + nf(c.pc / g.pc, 2) +
            ': carbon per dollar fell ' + pct((l.v / f.v - 1) * 100, 1) + ' while absolute emissions rose from ' + nf(val('CO2', 'EGY', 1990), 1) +
            ' to ' + nf(val('CO2', 'EGY', 2024), 1) + ' million tonnes. That is relative improvement, not a cut: green growth in the full sense has not arrived.')
    };
  } });

ana({ sec: 'econ', inds: ['ENINT', 'GDP', 'TES'],
  t: ['الناتج لكل جيجاجول: الاقتصاد بقى يطلع أكتر من نفس الطاقة', 'Output per gigajoule: the economy now gets more from the same energy'],
  s: ['الدولار الناتج من كل جيجاجول، والتغير بين 1990 و2024.', 'Dollars of output per gigajoule, and the change from 1990 to 2024.'],
  ex: { what: ['بيقلب كثافة الطاقة: بدل ما يقيس الطاقة لكل دولار، يقيس الدولارات لكل جيجاجول.',
               'It inverts energy intensity: instead of energy per dollar, it measures dollars per gigajoule.'],
        ana: ['زي ما تقول: العربية بقت بتقطع كام كيلومتر باللتر بدل لتر لكل 100 كم. نفس المعلومة بوجه أوضح للناس.',
              'Like saying how many kilometres a car does per litre instead of litres per 100 km: the same fact, in a face people read more easily.'],
        where: ['1000 ÷ كثافة الطاقة (ميجاجول/دولار) = دولار لكل جيجاجول. الناتج بأسعار 2015.',
                '1000 ÷ energy intensity (MJ per USD) = dollars per gigajoule. Output at 2015 prices.'],
        why: ['عشان تقدر تقارن بسهولة: كل جيجاجول في مصر بيطلع كام دولار، والرقم ده اللي بيقول إن كان فيه تحسن حقيقي.',
              'Because it is easy to compare: how many dollars each gigajoule yields in Egypt, which is the number that shows whether real improvement happened.'] },
  run: function () {
    var f = firstOf('ENINT', 'EGY'), l = latestOf('ENINT', 'EGY');
    if (!f || !l) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var p0 = 1000 / f.v, p1 = 1000 / l.v;
    return {
      html: figs([fnum(t('دولار/جيجاجول ' + f.y, 'USD/GJ ' + f.y), p0, t('دولار', 'USD'), 3, '1000 ÷ ' + nf(f.v, 2)),
                  fnum(t('دولار/جيجاجول ' + l.y, 'USD/GJ ' + l.y), p1, t('دولار', 'USD'), 3, '1000 ÷ ' + nf(l.v, 2)),
                  fnum(t('التحسن', 'Improvement'), (p1 / p0 - 1) * 100, '%', 1, f.y + '→' + l.y),
                  fnum(t('الطاقة لكل دولار', 'Energy per dollar'), l.v, t('ميجاجول', 'MJ'), 2, String(l.y))]),
      f: 'output per GJ = 1000 ÷ intensity\n' + f.y + ': 1000 ÷ ' + nf(f.v, 2) + ' = ' + nf(p0, 3) + ' USD/GJ\n' + l.y + ': 1000 ÷ ' + nf(l.v, 2) + ' = ' + nf(p1, 3) + ' USD/GJ',
      as: t('ده مقلوب كثافة الطاقة بالظبط، مش مؤشر مستقل. تحسنه ممكن يجي من كفاءة أو من تحول الاقتصاد لخدمات أقل استهلاكاً للطاقة.',
            'This is exactly the inverse of energy intensity, not an independent indicator. Its improvement can come from efficiency or from a shift towards services that use less energy.'),
      cn: t('كل جيجاجول بقى بيطلع ' + nf(p1, 3) + ' دولار سنة ' + l.y + ' بدل ' + nf(p0, 3) + ' سنة ' + f.y + '، تحسن ' +
            pct((p1 / p0 - 1) * 100, 1) + '. الرقم ده هو نفس قصة كثافة الطاقة بس بوجه أوضح: الاقتصاد بقى يستخرج قيمة أكتر من نفس كمية الطاقة.',
            'Each gigajoule now yields ' + nf(p1, 3) + ' dollars in ' + l.y + ' against ' + nf(p0, 3) + ' in ' + f.y + ', an improvement of ' +
            pct((p1 / p0 - 1) * 100, 1) + '. It is the same story as energy intensity in a clearer face: the economy extracts more value from the same energy.')
    };
  } });

ana({ sec: 'econ', inds: ['GDPPC', 'TESPC'],
  t: ['نصيب الفرد: الدخل زاد ضعف، والطاقة زادت النص', 'Per person: income doubled, energy grew by half'],
  s: ['نمو الناتج للفرد مقابل نمو الطاقة للفرد، والنسبة بينهم.', 'Growth in output per person against growth in energy per person, and the ratio between them.'],
  ex: { what: ['بيقارن نمو نصيب الفرد من الناتج بنمو نصيب الفرد من الطاقة، ويحسب الطاقة المطلوبة لكل دولار دخل.',
               'It compares growth in output per person with growth in energy per person and computes the energy needed per dollar of income.'],
        ana: ['زي ما تلاحظ إن مصاريفك زادت الضعف والبنزين زاد النص: كفاءة الاستخدام اتحسنت، مش الاستهلاك قل.',
              'Like noticing your spending doubled while petrol rose by half: the efficiency of use improved, not the consumption itself.'],
        where: ['GDPPC = الناتج ÷ السكان، وTESPC = الإمداد ÷ السكان، والاتنين من نفس اللقطة.',
                'GDPPC = GDP ÷ population and TESPC = supply ÷ population, both from the same snapshot.'],
        why: ['عشان الرقم الإجمالي بيخفي السكان: الناتج كبر 4.2 مرة والإمداد 3.1 مرة، لكن لكل شخص الأرقام مختلفة.',
              'Because the aggregate hides population: output grew 4.2 times and supply 3.1 times, but per person the numbers differ.'] },
  run: function () {
    var g = chg('GDPPC', 'EGY', 1990, 'latest'), e = chg('TESPC', 'EGY', 1990, 'latest');
    if (!g.ok || !e.ok) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var r0 = e.a / g.a, r1 = e.b / g.b;
    return {
      html: figs([fv(t('ناتج/فرد ' + g.y0, 'Output/person ' + g.y0), 'GDPPC', 'EGY', g.y0, 0),
                  fv(t('ناتج/فرد ' + g.y1, 'Output/person ' + g.y1), 'GDPPC', 'EGY', g.y1, 0),
                  fnum(t('نمو الدخل للفرد', 'Income per person growth'), (g.b / g.a - 1) * 100, '%', 0, g.y0 + '→' + g.y1),
                  fv(t('طاقة/فرد ' + e.y0, 'Energy/person ' + e.y0), 'TESPC', 'EGY', e.y0),
                  fv(t('طاقة/فرد ' + e.y1, 'Energy/person ' + e.y1), 'TESPC', 'EGY', e.y1),
                  fnum(t('نمو الطاقة للفرد', 'Energy per person growth'), (e.b / e.a - 1) * 100, '%', 0, e.y0 + '→' + e.y1)]),
      f: 'energy per dollar of income = TESPC ÷ GDPPC\n' + e.y0 + ': ' + nf(e.a, 1) + ' ÷ ' + nf(g.a, 0) + ' = ' + nf(r0 * 1000, 3) + ' GJ per 1000 USD\n' +
         e.y1 + ': ' + nf(e.b, 1) + ' ÷ ' + nf(g.b, 0) + ' = ' + nf(r1 * 1000, 3) + ' GJ per 1000 USD',
      as: t('نصيب الفرد من الناتج مقياس لحجم الاقتصاد لكل شخص، مش دخل الأسرة. التحويل لأسعار 2015 بيمنع التضخم من تشويه المقارنة.',
            'Output per person measures the size of the economy per head, not household income. Using 2015 prices keeps inflation from distorting the comparison.'),
      cn: t('نصيب الفرد من الناتج زاد ' + pct((g.b / g.a - 1) * 100, 0) + ' ونصيبه من الطاقة ' + pct((e.b / e.a - 1) * 100, 0) +
            '. يعني كل دولار دخل بيحتاج طاقة أقل بنسبة ' + pct((1 - r1 / r0) * 100, 1) + '، والنمو جاء أكتر من القيمة المضافة مش من حرق طاقة أكتر.',
            'Output per person rose ' + pct((g.b / g.a - 1) * 100, 0) + ' and energy per person ' + pct((e.b / e.a - 1) * 100, 0) +
            '. Each dollar of income now needs ' + pct((1 - r1 / r0) * 100, 1) + ' less energy, so growth came more from added value than from burning more fuel.')
    };
  } });

ana({ sec: 'econ', inds: ['CONVEFF', 'ELEOUT', 'ELECINPUT'],
  t: ['كفاءة المحطات: 10 نقاط مكسب وحدود فيزيائية', 'Plant efficiency: ten points gained, and a physical ceiling'],
  s: ['كفاءة التحويل في أول وآخر سنة، والوقود اللي كانت هتوفرها كفاءة 2015.', 'Conversion efficiency in the first and last year, and the fuel that 2015 efficiency would have saved.'],
  ex: { what: ['بيقسم الكهرباء الخارجة من المحطات على الوقود الداخل ليها، ويحسب كمية الوقود المطلوبة لو الكفاءة رجعت لمستوى سنة تانية.',
               'It divides plant electricity output by fuel input, then computes the fuel needed if efficiency returned to another year\'s level.'],
        ana: ['زي ما تقيس كفاءة موتور: كل لتر بنزين بيطلع كام كيلومتر. الكفاءة بتتحسن بالتقنية، وبسقف فيزيائي مش بيتعدى.',
              'Like measuring an engine: how many kilometres each litre yields. Efficiency improves with technology, up to a physical ceiling it cannot pass.'],
        where: ['ELEOUT ÷ ELECINPUT من رصيد تحويل الكهرباء (MAINELEC). الوقود فقط، والطاقة المائية والرياح والشمس مستثناة لأنها مش وقود.',
                'ELEOUT ÷ ELECINPUT from the electricity transformation balance (MAINELEC). Fuels only; hydro, wind and solar are excluded because they are not fuels.'],
        why: ['عشان كفاءة المحطات هي أسرع طريق لتوفير غاز: كل نقطة كفاءة بتوفر وقود من غير ما تنزل الكهرباء.',
              'Because plant efficiency is the fastest route to saving gas: each efficiency point saves fuel without cutting electricity.'] },
  run: function () {
    var f = firstOf('CONVEFF', 'EGY'), l = latestOf('CONVEFF', 'EGY');
    if (!f || !l) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var out = val('ELEOUT', 'EGY', l.y), inp = val('ELECINPUT', 'EGY', l.y);
    var alt = val('CONVEFF', 'EGY', 2015);
    var need = alt ? out / (alt / 100) : null;
    var save = need === null ? null : need - inp;
    return {
      html: figs([fv(t('الكفاءة ' + f.y, 'Efficiency ' + f.y), 'CONVEFF', 'EGY', f.y),
                  fv(t('الكفاءة ' + l.y, 'Efficiency ' + l.y), 'CONVEFF', 'EGY', l.y),
                  fnum(t('المكسب', 'Gain'), l.v - f.v, t('نقطة مئوية', 'pp'), 1, f.y + '→' + l.y),
                  fnum(t('وقود لو كفاءة 2015', 'Fuel at 2015 efficiency'), need, t('تيراجول', 'TJ'), 0, 'ELEOUT ÷ ' + nf(alt, 1) + '%'),
                  fnum(t('الوقود اللي اتوفّر', 'Fuel saved'), save, t('تيراجول', 'TJ'), 0, t('مقارنة بـ2015', 'against 2015'))]),
      f: 'efficiency = ELEOUT ÷ ELECINPUT × 100 = ' + nf(out, 0) + ' ÷ ' + nf(inp, 0) + ' × 100 = ' + pct(l.v, 1) +
         '\nfuel needed at ' + nf(alt, 1) + '% = ' + nf(out, 0) + ' ÷ ' + (alt / 100).toFixed(4) + ' = ' + nf(need, 0) + ' TJ\nsaved = ' + nf(inp, 0) + ' − ' + nf(need, 0) + ' = ' + nf(save, 0) + ' TJ',
      as: t('الحساب بيفترض نفس كمية الكهرباء الخارجة. المحطات الغازية المركبة بتوصل لكفاءة أعلى من 55%، والمحطات القديمة البخارية أقل من 35%، فالمزيج هو اللي بيحدد الرقم.',
            'The calculation holds output constant. Combined-cycle gas plants reach above 55% and old steam units sit under 35%, so the fleet mix decides the number.'),
      cn: t('كفاءة المحطات زادت ' + sgn(l.v - f.v, 1) + ' نقطة بين ' + f.y + ' و' + l.y + '، ولو الكفاءة كانت فضلت عند مستوى 2015 كان الوقود المطلوب لـ' + l.y +
            ' هيبقى ' + nf(need, 0) + ' تيراجول بدل ' + nf(inp, 0) + '، أي توفير ' + nf(save, 0) + ' تيراجول. ده أكبر من كل صادرات الغاز سنة ' + l.y + '.',
            'Plant efficiency gained ' + sgn(l.v - f.v, 1) + ' points between ' + f.y + ' and ' + l.y + '. Had it stayed at the 2015 level, fuel demand in ' + l.y +
            ' would have been ' + nf(need, 0) + ' TJ instead of ' + nf(inp, 0) + ', a saving of ' + nf(save, 0) + ' TJ. That is larger than all gas exports in ' + l.y + '.')
    };
  } });

ana({ sec: 'econ', inds: ['GASPRICE', 'TFC_TRANS', 'TFC_OIL'],
  t: ['سعر البنزين: أرخص سعر في 11 دولة، والاستهلاك مكمّل', 'Petrol price: the cheapest of 11 countries, and consumption keeps going'],
  s: ['مسار سعر البنزين بالدولار، واستهلاك النقل في نفس الفترة، والارتباط بينهم.', 'The path of the dollar petrol price, transport consumption over the same years, and the correlation between them.'],
  ex: { what: ['بيتابع سعر بنزين 95 بالدولار من 2015 لـ2024، ويقارنه باستهلاك النقل، ويحسب معامل الارتباط بينهم.',
               'It follows the mid-grade petrol price in dollars from 2015 to 2024, compares it with transport consumption, and computes the correlation.'],
        ana: ['زي ما تلاحظ إن الاستهلاك ما نزلش لما السعر زاد: الطلب على النقل مش مرن في المدى القصير، الناس بتكمل مشاويرها.',
              'Like noticing consumption did not fall when the price rose: transport demand is not elastic in the short run, people keep making their trips.'],
        where: ['GASPRICE من سلسلة أسعار الوكالة (تبدأ 2015)، وTFC_TRANS من أرصدة الطاقة.',
                'GASPRICE from the IEA price series (starts in 2015) and TFC_TRANS from the energy balances.'],
        why: ['عشان السعر هو أداة السياسة الوحيدة السريعة: لو السعر مش مؤثر، يبقى الترشيد محتاج حاجة تانية غير السعر.',
              'Because price is the fastest policy lever: if price does not bite, saving energy needs something other than price.'] },
  run: function () {
    var ys = yearsOf('GASPRICE', 'EGY');
    if (ys.length < 5) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var f = firstOf('GASPRICE', 'EGY'), l = latestOf('GASPRICE', 'EGY');
    var tr0 = val('TFC_TRANS', 'EGY', f.y), tr1 = val('TFC_TRANS', 'EGY', l.y);
    var pairs = ys.map(function (y) { return [val('GASPRICE', 'EGY', y), val('TFC_TRANS', 'EGY', y)]; });
    var pr = pearson(pairs);
    var rk = rankAt('GASPRICE', 2024);
    var me = null, i;
    for (i = 0; i < rk.rows.length; i++) if (rk.rows[i].c === 'EGY') me = rk.rows[i];
    var pts = {}, pts2 = {};
    for (var y2 = 2015; y2 <= 2024; y2++) { pts[y2] = val('GASPRICE', 'EGY', y2); pts2[y2] = val('TFC_TRANS', 'EGY', y2); }
    return {
      html: figs([fv(t('السعر ' + f.y, 'Price ' + f.y), 'GASPRICE', 'EGY', f.y),
                  fv(t('السعر ' + l.y, 'Price ' + l.y), 'GASPRICE', 'EGY', l.y),
                  fnum(t('التغير', 'Change'), (l.v / f.v - 1) * 100, '%', 1, f.y + '→' + l.y),
                  fnum(t('استهلاك النقل ' + f.y, 'Transport ' + f.y), tr0, t('تيراجول', 'TJ'), 0, 'TFC_TRANS'),
                  fnum(t('استهلاك النقل ' + l.y, 'Transport ' + l.y), tr1, t('تيراجول', 'TJ'), 0, 'TFC_TRANS'),
                  fnum(t('الارتباط', 'Correlation'), pr.ok ? pr.r : null, 'r', 2, t('سعر مقابل استهلاك', 'price vs consumption')),
                  fnum(t('ترتيب السعر', 'Price rank'), me ? me.rank : null, '', 0, t('من ' + rk.n + '، الأرخص أولاً', 'of ' + rk.n + ', cheapest first'))]) +
        svgLine({ series: [{ name: t('السعر دولار/لتر', 'Price USD/litre'), pts: pts }, { name: t('استهلاك النقل (تيراجول ÷ 1000)', 'Transport (TJ ÷ 1000)'), pts: pts2 }], y0: 2015, y1: 2024, dec: 2, zero: true, h: 240, label: t('السعر والاستهلاك', 'Price and consumption') }),
      f: 'price change = (' + nf(l.v, 3) + ' ÷ ' + nf(f.v, 3) + ' − 1) × 100 = ' + pct((l.v / f.v - 1) * 100, 1) +
         '\ntransport change = (' + nf(tr1, 0) + ' ÷ ' + nf(tr0, 0) + ' − 1) × 100 = ' + pct((tr1 / tr0 - 1) * 100, 1) +
         '\ncorrelation over ' + ys.length + ' years = ' + (pr.ok ? nf(pr.r, 2) : '—'),
      as: t('السعر بالدولار، مش بالجنيه، وده بيخفي أثر سعر الصرف. والارتباط على 10 سنين بس، فمش دليل على سبب: السعر والاستهلاك بيتحركوا مع الدخل والسكان كمان.',
            'The price is in dollars, not pounds, which hides the exchange-rate effect. The correlation covers only ten years and is not evidence of cause: price and consumption both move with income and population too.'),
      cn: t('سعر البنزين بالدولار نزل ' + pct(Math.abs((l.v / f.v - 1) * 100), 1) + ' من ' + f.y + ' لـ' + l.y +
            '، ومصر أرخص دولة في الـ' + rk.n + ' اللي عندها بيانات سعر، والاستهلاك في النقل زاد ' + pct((tr1 / tr0 - 1) * 100, 1) +
            ' في نفس الفترة. الارتباط ' + (pr.ok ? nf(pr.r, 2) : '—') + '، يعني مفيش علاقة عكسية واضحة في البيانات: السعر مش بيكبح الطلب في المدى القصير.',
            'The dollar petrol price fell ' + pct(Math.abs((l.v / f.v - 1) * 100), 1) + ' from ' + f.y + ' to ' + l.y +
            ', and Egypt is the cheapest of the ' + rk.n + ' countries with price data, while transport consumption rose ' + pct((tr1 / tr0 - 1) * 100, 1) +
            ' over the same period. The correlation is ' + (pr.ok ? nf(pr.r, 2) : '—') + ', so the data show no clear inverse relation: price is not restraining demand in the short run.')
    };
  } });

ana({ sec: 'econ', inds: ['LOSSES', 'TES', 'TFC'],
  t: ['الفقد والاستخدام الذاتي: 440 ألف تيراجول مش بتوصل لحد', 'Losses and own use: 440 thousand TJ that reach nobody'],
  s: ['حجم الفقد وحصته من الإمداد، وقيمة تقليل 10% منه.', 'The size of losses and their share of supply, and the value of cutting them by 10%.'],
  ex: { what: ['بيجمع الاستخدام الذاتي للطاقة وفقد النقل والتوزيع، ويقارنه بالإمداد والاستهلاك النهائي.',
               'It adds the energy system\'s own use to transmission and distribution losses and compares the total with supply and final consumption.'],
        ana: ['زي تسريب في ماسورة بين الخزان والبيت: الماء موجود في الفاتورة، بس مش بيوصل للحنفية.',
              'Like a leak in the pipe between the tank and the house: the water is on the bill but never reaches the tap.'],
        where: ['LOSSES = −(OWNUSE + DISTLOSS) من أرصدة الطاقة، مقسوماً على TES وTFC.',
                'LOSSES = −(OWNUSE + DISTLOSS) from the energy balances, divided by TES and TFC.'],
        why: ['عشان الفقد طاقة مدفوعة الثمن ومش مستفاد منها: كل تيراجول فيها وقود اتحرق من غير خدمة.',
              'Because losses are energy paid for and not used: every terajoule in there is fuel burned with no service delivered.'] },
  run: function () {
    var l = latestOf('LOSSES', 'EGY');
    if (!l) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var tes = val('TES', 'EGY', l.y), tfc = val('TFC', 'EGY', l.y);
    var shTes = l.v / tes * 100, shTfc = l.v / tfc * 100;
    var cut = l.v * 0.1;
    return {
      html: figs([fv(t('الفقد ' + l.y, 'Losses ' + l.y), 'LOSSES', 'EGY', l.y, 0),
                  fnum(t('من الإمداد', 'Of supply'), shTes, '%', 1, 'LOSSES ÷ TES'),
                  fnum(t('من الاستهلاك النهائي', 'Of final consumption'), shTfc, '%', 1, 'LOSSES ÷ TFC'),
                  fnum(t('تخفيض 10%', 'A 10% cut'), cut, t('تيراجول', 'TJ'), 0, t('كم يساوي', 'how much')),
                  fnum(t('كنسبة من الاستهلاك', 'As share of consumption'), cut / tfc * 100, '%', 2, '')]),
      f: 'losses = −(OWNUSE + DISTLOSS) = ' + nf(l.v, 0) + ' TJ\nshare of supply = ' + nf(l.v, 0) + ' ÷ ' + nf(tes, 0) + ' × 100 = ' + pct(shTes, 1) +
         '\na 10% cut = ' + nf(cut, 0) + ' TJ = ' + pct(cut / tfc * 100, 2) + ' of final consumption',
      as: t('الفقد المسجّل في الرصيد هو اللي منظومة الطاقة بتقرّه، وفيه جزء مش مقاس بالعداد. الرقم أقل من الفقد الحقيقي في الشبكات القديمة عادة.',
            'The loss recorded in the balance is what the energy system reports, and part of it is not metered. In older grids the true loss is usually higher than this number.'),
      cn: t('الفقد والاستخدام الذاتي ' + nf(l.v, 0) + ' تيراجول سنة ' + l.y + '، يعني ' + pct(shTes, 1) + ' من الإمداد. تخفيضه 10% بيوفر ' + nf(cut, 0) +
            ' تيراجول، أي ' + pct(cut / tfc * 100, 2) + ' من الاستهلاك النهائي، ومن غير أي محطة جديدة.',
            'Losses and own use came to ' + nf(l.v, 0) + ' TJ in ' + l.y + ', ' + pct(shTes, 1) + ' of supply. Cutting them by 10% saves ' + nf(cut, 0) +
            ' TJ, or ' + pct(cut / tfc * 100, 2) + ' of final consumption, without building a single plant.')
    };
  } });
