/* ============================================================================
   Final consumption, second pass (88–92)
   ========================================================================== */

ana({ sec: 'use', inds: ['TFC_TRANS', 'TFC', 'TFC_OIL'],
  t: ['النقل: أكبر قطاع، وربع زيادته في 5 سنين', 'Transport: the largest sector, and a quarter of its growth in five years'],
  s: ['حجم استهلاك النقل، حصته، ونصيبه من الزيادة الأخيرة.', 'Transport consumption, its share, and its part in the latest increase.'],
  ex: { what: ['بيتابع استهلاك النقل، ويقيس حصته من الزيادة الكلية في آخر فترة، مش حصته من الإجمالي بس.',
               'It follows transport consumption and measures its part in the latest total increase, not only its share of the total.'],
        ana: ['زي ما تلاحظ إن أكتر حاجة بتزيد في مصاريفك هي المواصلات: مش أكبر بند بالضرورة، لكن أسرع واحد في الزيادة.',
              'Like noticing transport is what grows fastest in your spending: not necessarily the largest item, but the fastest rising.'],
        where: ['TFC_TRANS من تدفق TOTTRANS، مقسوماً على TFC، والزيادة محسوبة بين 2019 و2024.',
                'TFC_TRANS from the TOTTRANS flow, divided by TFC, with the increase computed between 2019 and 2024.'],
        why: ['عشان حصة القطاع من الإجمالي مش بتقول مين بيدفع الزيادة: قطاع بحصة 34% ممكن يكون مسؤول عن 100% من النمو.',
              'Because a sector\'s share of the total does not say who drives the increase: a sector at 34% can account for all of the growth.'] },
  run: function () {
    var l = latestOf('TFC_TRANS', 'EGY'), f = firstOf('TFC_TRANS', 'EGY');
    if (!l || !f) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var sh = shareOf('TFC_TRANS', 'TFC', 'EGY', l.y);
    var t19 = val('TFC_TRANS', 'EGY', 2019), T19 = val('TFC', 'EGY', 2019);
    var dTr = l.v - t19, dT = val('TFC', 'EGY', l.y) - T19;
    var pts = {};
    for (var y = 1990; y <= 2024; y++) pts[y] = val('TFC_TRANS', 'EGY', y);
    return {
      html: figs([fv(t('النقل ' + f.y, 'Transport ' + f.y), 'TFC_TRANS', 'EGY', f.y, 0),
                  fv(t('النقل ' + l.y, 'Transport ' + l.y), 'TFC_TRANS', 'EGY', l.y, 0),
                  fnum(t('الحصة ' + l.y, 'Share ' + l.y), sh, '%', 1, 'TFC_TRANS ÷ TFC'),
                  fnum(t('المضاعف', 'Multiple'), l.v / f.v, '×', 1, f.y + '→' + l.y),
                  fnum(t('حصته من زيادة 2019→2024', 'Part of the 2019→2024 increase'), dTr / dT * 100, '%', 1, 'Δtransport ÷ Δtotal'),
                  fnum(t('من وقود النفط', 'Of oil fuel'), l.v / val('TFC_OIL', 'EGY', l.y) * 100, '%', 1, 'TFC_TRANS ÷ TFC_OIL')]) +
        svgLine({ series: [{ name: t('النقل', 'Transport'), pts: pts }], y0: 1990, y1: 2024, dec: 0, zero: true, h: 230, label: t('الاستهلاك النهائي في النقل', 'Final consumption in transport') }),
      f: 'share = ' + nf(l.v, 0) + ' ÷ ' + nf(val('TFC', 'EGY', l.y), 0) + ' × 100 = ' + pct(sh, 1) +
         '\npart of the increase = ' + nf(dTr, 0) + ' ÷ ' + nf(dT, 0) + ' × 100 = ' + pct(dTr / dT * 100, 1),
      as: t('النقل هنا استهلاك نهائي لكل أنواع الوقود. الربط بينه وبين وقود النفط تقريبي، لأن جزء من النفط بيروح لقطاعات تانية.',
            'Transport here is final consumption of all fuels. The link to oil fuel is approximate, because part of the oil goes to other sectors.'),
      cn: t('النقل كبر ' + nf(l.v / f.v, 1) + ' مرة من ' + f.y + '، وبقى ' + pct(sh, 1) + ' من الاستهلاك النهائي. بين 2019 و2024 مسؤول عن ' +
            pct(dTr / dT * 100, 1) + ' من الزيادة الكلية، و' + pct(l.v / val('TFC_OIL', 'EGY', l.y) * 100, 1) +
            ' من وقود النفط بيروح للنقل. يعني سياسة الوقود في مصر هي سياسة نقل بالأساس.',
            'Transport grew ' + nf(l.v / f.v, 1) + ' times since ' + f.y + ' and is now ' + pct(sh, 1) + ' of final consumption. Between 2019 and 2024 it accounts for ' +
            pct(dTr / dT * 100, 1) + ' of the total increase, and ' + pct(l.v / val('TFC_OIL', 'EGY', l.y) * 100, 1) +
            ' of oil fuel goes to transport. Fuel policy in Egypt is therefore transport policy first.')
    };
  } });

ana({ sec: 'use', inds: ['TFC_RES', 'POP', 'SHT_RES'],
  t: ['المنازل: الاستهلاك نزل 11% من 2015', 'Households: consumption fell 11% from 2015'],
  s: ['استهلاك المنازل وحصته، واستهلاك الفرد في البيت.', 'Household consumption and its share, and consumption per person at home.'],
  ex: { what: ['بيتابع استهلاك المنازل من 1990، ويطلع سنة الذروة، ويحسب نصيب الفرد في البيت في سنتين.',
               'It follows household consumption from 1990, finds the peak year, and computes consumption per person at home in two years.'],
        ana: ['زي ما تلاحظ إن فاتورة البيت نزلت بعد ما الأجهزة اتغيرت: نفس عدد الناس، كهرباء أقل.',
              'Like noticing the household bill fell after appliances changed: the same people, less energy.'],
        where: ['TFC_RES من تدفق RESIDENT، مقسوماً على TFC، ومقسوماً على السكان للفرد.',
                'TFC_RES from the RESIDENT flow, divided by TFC, and divided by population per person.'],
        why: ['عشان المنازل هي القطاع الوحيد اللي استهلاكه نزل، وده بيفرق في قراءة الطلب المستقبلي: التوسع السكاني مش معناه استهلاك أكتر بالضرورة.',
              'Because households are the only sector whose consumption fell, which matters for future demand: population growth does not automatically mean more consumption.'] },
  run: function () {
    var l = latestOf('TFC_RES', 'EGY'), f = firstOf('TFC_RES', 'EGY');
    if (!l || !f) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var ys = yearsOf('TFC_RES', 'EGY'), peak = null, i;
    for (i = 0; i < ys.length; i++) { var vv = val('TFC_RES', 'EGY', ys[i]); if (peak === null || vv > peak.v) peak = { y: ys[i], v: vv }; }
    var pcPeak = peak.v / (val('POP', 'EGY', peak.y) * 1000);
    var pcLast = l.v / (val('POP', 'EGY', l.y) * 1000);
    return {
      html: figs([fv(t('المنازل ' + f.y, 'Households ' + f.y), 'TFC_RES', 'EGY', f.y, 0),
                  fnum(t('الذروة ' + peak.y, 'Peak ' + peak.y), peak.v, t('تيراجول', 'TJ'), 0, 'TFC_RES'),
                  fv(t('في ' + l.y, 'In ' + l.y), 'TFC_RES', 'EGY', l.y, 0),
                  fnum(t('التغير من الذروة', 'Change from peak'), (l.v / peak.v - 1) * 100, '%', 1, peak.y + '→' + l.y),
                  fnum(t('للفرد ' + peak.y, 'Per person ' + peak.y), pcPeak, 'GJ', 2, 'TFC_RES ÷ السكان'),
                  fnum(t('للفرد ' + l.y, 'Per person ' + l.y), pcLast, 'GJ', 2, 'TFC_RES ÷ السكان'),
                  fnum(t('الحصة ' + l.y, 'Share ' + l.y), shareOf('TFC_RES', 'TFC', 'EGY', l.y), '%', 1, 'SHT_RES')]),
      f: 'per person = TFC_RES ÷ (population × 1000)\n' + peak.y + ': ' + nf(peak.v, 0) + ' ÷ ' + nf(val('POP', 'EGY', peak.y) * 1000, 0) + ' = ' + nf(pcPeak, 2) + ' GJ' +
         '\n' + l.y + ': ' + nf(l.v, 0) + ' ÷ ' + nf(val('POP', 'EGY', l.y) * 1000, 0) + ' = ' + nf(pcLast, 2) + ' GJ',
      as: t('المنازل هنا كل الطاقة المستخدمة في البيت: غاز وكهرباء ووقود، مش الكهرباء لوحدها. التغير ممكن يكون من الأجهزة أو من الأسعار أو من الطقس.',
            'Households here are all energy used at home: gas, electricity and fuels, not electricity alone. The change could come from appliances, prices or weather.'),
      cn: t('استهلاك المنازل وصل ذروته ' + nf(peak.v, 0) + ' تيراجول سنة ' + peak.y + ' ونزل لـ' + nf(l.v, 0) + ' سنة ' + l.y +
            ' (' + pct((l.v / peak.v - 1) * 100, 1) + ')، ونصيب الفرد في البيت نزل من ' + nf(pcPeak, 2) + ' لـ' + nf(pcLast, 2) +
            ' جيجاجول. ده القطاع الوحيد اللي استهلاكه نزل، وده بيفسر ليه الطلب الكلي كبر أقل من نمو السكان والاقتصاد مع بعض.',
            'Household consumption peaked at ' + nf(peak.v, 0) + ' TJ in ' + peak.y + ' and fell to ' + nf(l.v, 0) + ' in ' + l.y +
            ' (' + pct((l.v / peak.v - 1) * 100, 1) + '), and consumption per person at home fell from ' + nf(pcPeak, 2) + ' to ' + nf(pcLast, 2) +
            ' GJ. It is the only sector whose consumption fell, which is why total demand grew less than population and output together.')
    };
  } });

ana({ sec: 'use', inds: ['TFC_IND', 'SHT_IND', 'GDP'],
  t: ['الصناعة: زادت 43% في 10 سنين وحدها', 'Industry: up 43% in ten years alone'],
  s: ['استهلاك الصناعة في آخر 10 سنين، وحصته، وعلاقته بالناتج.', 'Industrial consumption over the last ten years, its share, and its relation to output.'],
  ex: { what: ['بيقيس نمو استهلاك الصناعة في العقد الأخير، ويقارنه بنمو الناتج في نفس الفترة.',
               'It measures industrial consumption growth over the last decade and compares it with output growth in the same period.'],
        ana: ['زي ما مصنع يزود خط إنتاج: الطاقة بتزيد قبل ما الإنتاج يزيد، والفارق الزمني بيبان في الأرقام.',
              'Like a factory adding a production line: energy rises before output does, and the lag shows in the numbers.'],
        where: ['TFC_IND من تدفق TOTIND، والناتج المحلي بأسعار 2015 من سلسلة المؤشرات.',
                'TFC_IND from the TOTIND flow and GDP at 2015 prices from the indicators series.'],
        why: ['عشان الصناعة هي القطاع اللي استهلاكه بيكبر أسرع من الاقتصاد في آخر 10 سنين، وده بيغيّر شكل الطلب على الكهرباء والغاز.',
              'Because industry is the sector whose consumption outgrew the economy over the last ten years, and that reshapes demand for electricity and gas.'] },
  run: function () {
    var l = latestOf('TFC_IND', 'EGY'), y0 = 2014;
    var v0 = val('TFC_IND', 'EGY', y0);
    if (!l || v0 === null) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var c = cagr('TFC_IND', 'EGY', y0, l.y), g = cagr('GDP', 'EGY', y0, l.y);
    return {
      html: figs([fv(t('الصناعة ' + y0, 'Industry ' + y0), 'TFC_IND', 'EGY', y0, 0),
                  fv(t('الصناعة ' + l.y, 'Industry ' + l.y), 'TFC_IND', 'EGY', l.y, 0),
                  fnum(t('النمو', 'Growth'), (l.v / v0 - 1) * 100, '%', 1, y0 + '→' + l.y),
                  fnum(t('الحصة ' + l.y, 'Share ' + l.y), shareOf('TFC_IND', 'TFC', 'EGY', l.y), '%', 1, 'SHT_IND'),
                  fnum(t('نمو الناتج', 'Output growth'), g.ok ? g.pc : null, '%', 2, y0 + '→' + l.y + ' CAGR'),
                  fnum(t('مرونة الصناعة', 'Industry elasticity'), c.ok && g.ok ? c.pc / g.pc : null, '', 2, t('طاقة ÷ ناتج', 'energy ÷ output'))]),
      f: 'industry growth = (' + nf(l.v, 0) + ' ÷ ' + nf(v0, 0) + ' − 1) × 100 = ' + pct((l.v / v0 - 1) * 100, 1) +
         '\nelasticity = ' + (c.ok ? nf(c.pc, 2) : '—') + '% ÷ ' + (g.ok ? nf(g.pc, 2) : '—') + '% = ' + (c.ok && g.ok ? nf(c.pc / g.pc, 2) : '—'),
      as: t('الصناعة هنا استهلاك نهائي فقط، مش وقود محطات الكهرباء. مرونة أكبر من 1 معناها الصناعة بتستهلك طاقة أسرع من نمو الاقتصاد.',
            'Industry here is final consumption only, not power-station fuel. An elasticity above 1 means industrial energy use grows faster than the economy.'),
      cn: t('الصناعة زادت استهلاكها ' + pct((l.v / v0 - 1) * 100, 1) + ' بين ' + y0 + ' و' + l.y + '، بمرونة ' + (c.ok && g.ok ? nf(c.pc / g.pc, 2) : '—') +
            ' مقابل الناتج، وبقت ' + pct(shareOf('TFC_IND', 'TFC', 'EGY', l.y), 1) + ' من الاستهلاك النهائي. النمو الصناعي هو اللي بيدفع الطلب، وده بيخلي كفاءة المصانع أهم من كفاءة البيوت.',
            'Industry raised consumption ' + pct((l.v / v0 - 1) * 100, 1) + ' between ' + y0 + ' and ' + l.y + ', with an elasticity of ' + (c.ok && g.ok ? nf(c.pc / g.pc, 2) : '—') +
            ' against output, and is now ' + pct(shareOf('TFC_IND', 'TFC', 'EGY', l.y), 1) + ' of final consumption. Industrial growth drives demand, which makes factory efficiency matter more than household efficiency.')
    };
  } });

ana({ sec: 'use', inds: ['TFC_COMM', 'SHT_COMM'],
  t: ['التجاري: قفزة 1996 اللي لازم تتقرا بحذر', 'Commercial services: the 1996 jump that has to be read with care'],
  s: ['سلسلة استهلاك الخدمات التجارية، والقفزة اللي فيها.', 'The commercial services series and the jump inside it.'],
  ex: { what: ['بيتابع استهلاك الخدمات التجارية، ويطلع أكبر قفزة سنوية فيه، ويقارن أول سنة بآخر سنة.',
               'It follows commercial services consumption, finds its largest one-year jump, and compares the first year with the last.'],
        ana: ['زي ما تلاقي بند جديد ظهر في كشف الحساب مرة واحدة: مش بالضرورة استهلاك جديد، ممكن كان مسجّل في بند تاني قبل كده.',
              'Like a new line appearing in a statement all at once: not necessarily new spending, possibly what used to sit under another heading.'],
        where: ['TFC_COMM من تدفق COMMPUB، والحصة من TFC. القفزة محسوبة بين سنة واللي قبلها.',
                'TFC_COMM from the COMMPUB flow, with the share of TFC. The jump is computed between a year and the one before.'],
        why: ['عشان سلسلة فيها قفزة إعادة تصنيف بتفسد أي تحليل نمو طويل: لازم تقراها من بعد القفزة، مش من أولها.',
              'Because a series with a reclassification jump spoils any long-run growth reading: it must be read from after the jump, not from the start.'] },
  run: function () {
    var ys = yearsOf('TFC_COMM', 'EGY'), i, jump = null;
    for (i = 1; i < ys.length; i++) {
      var a = val('TFC_COMM', 'EGY', ys[i - 1]), b = val('TFC_COMM', 'EGY', ys[i]);
      if (!a) continue;
      var g = (b / a - 1) * 100;
      if (jump === null || g > jump.g) jump = { y: ys[i], g: g, from: a, to: b };
    }
    var l = latestOf('TFC_COMM', 'EGY'), f = firstOf('TFC_COMM', 'EGY');
    if (!l || !f) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var c = cagr('TFC_COMM', 'EGY', jump.y, l.y);
    return {
      html: figs([fv(t('في ' + f.y, 'In ' + f.y), 'TFC_COMM', 'EGY', f.y, 0),
                  fnum(t('القفزة ' + jump.y, 'Jump ' + jump.y), jump.g, '%', 0, nf(jump.from, 0) + ' → ' + nf(jump.to, 0) + ' TJ'),
                  fv(t('في ' + l.y, 'In ' + l.y), 'TFC_COMM', 'EGY', l.y, 0),
                  fnum(t('النمو بعد القفزة', 'Growth after the jump'), c.ok ? c.pc : null, '%', 1, jump.y + '→' + l.y + ' CAGR'),
                  fnum(t('الحصة ' + l.y, 'Share ' + l.y), shareOf('TFC_COMM', 'TFC', 'EGY', l.y), '%', 1, 'SHT_COMM')]),
      f: 'largest jump = (' + nf(jump.to, 0) + ' ÷ ' + nf(jump.from, 0) + ' − 1) × 100 = ' + pct(jump.g, 0) + ' in ' + jump.y +
         '\ngrowth after the jump = (' + nf(l.v, 0) + ' ÷ ' + nf(jump.to, 0) + ') ^ (1 ÷ ' + (l.y - jump.y) + ') − 1 = ' + (c.ok ? nf(c.pc, 1) : '—') + '%',
      as: t('القفزة في ' + jump.y + ' أقرب لإعادة تصنيف أو توسّع في التغطية من نمو حقيقي: الاستهلاك التجاري في 1990 كان 998 تيراجول فقط، وده أصغر من أي قطاع تاني بحجم غير منطقي.',
            'The ' + jump.y + ' jump looks like a reclassification or a coverage change rather than real growth: commercial consumption in 1990 was only 998 TJ, implausibly small against every other sector.'),
      cn: t('استهلاك الخدمات التجارية قفز ' + pct(jump.g, 0) + ' في سنة واحدة (' + jump.y + ')، وبعد كده نما ' + (c.ok ? nf(c.pc, 1) : '—') +
            '% في السنة. القفزة نفسها مش نمو اقتصادي، هي تغيير في طريقة التسجيل، ولو حد حسب النمو من 1990 هيطلع رقم مضلل تماماً.',
            'Commercial services consumption jumped ' + pct(jump.g, 0) + ' in a single year (' + jump.y + ') and then grew ' + (c.ok ? nf(c.pc, 1) : '—') +
            '% a year. The jump is not economic growth, it is a change in recording, and anyone computing growth from 1990 will get a completely misleading number.')
    };
  } });

ana({ sec: 'use', inds: ['TFC_GAS', 'TFC_ELEC', 'TFC'],
  t: ['الغاز في الاستهلاك النهائي: نمو 4 سنين ثم توقف', 'Gas in final consumption: four years of growth, then a stop'],
  s: ['مسار الغاز في الاستهلاك النهائي، ومقارنته بالكهرباء.', 'The path of gas in final consumption, compared with electricity.'],
  ex: { what: ['بيقيس نمو استهلاك الغاز النهائي في فترتين: 2015-2019 و2019-2024، ويقارنه باستهلاك الكهرباء.',
               'It measures gas final consumption growth in two periods, 2015-2019 and 2019-2024, and compares it with electricity.'],
        ana: ['زي ما سخان البيت يفضل شغال بنفس الكمية: الاستهلاك بيثبت لما الأجهزة تبقى موجودة عند الكل.',
              'Like a water heater running at the same rate: consumption flattens once everyone already has the appliance.'],
        where: ['TFC_GAS وTFC_ELEC من تدفق TFC لمنتجي NATGAS وELECTR.',
                'TFC_GAS and TFC_ELEC from the TFC flow for NATGAS and ELECTR.'],
        why: ['عشان ثبات الغاز في الاستهلاك النهائي معناه إن أي زيادة في الطلب هتروح للكهرباء، وهنا يبقى الغاز مطلوب مرتين.',
              'Because flat gas in final consumption means new demand goes to electricity, where gas is needed again.'] },
  run: function () {
    var g15 = val('TFC_GAS', 'EGY', 2015), g19 = val('TFC_GAS', 'EGY', 2019), gl = latestOf('TFC_GAS', 'EGY');
    if (g15 === null || g19 === null || !gl) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var c1 = cagr('TFC_GAS', 'EGY', 2015, 2019), c2 = cagr('TFC_GAS', 'EGY', 2019, gl.y);
    var e1 = val('TFC_ELEC', 'EGY', gl.y), e0 = val('TFC_ELEC', 'EGY', 2019);
    return {
      html: figs([fv(t('الغاز 2015', 'Gas 2015'), 'TFC_GAS', 'EGY', 2015, 0),
                  fnum(t('الغاز 2019', 'Gas 2019'), g19, t('تيراجول', 'TJ'), 0, 'TFC_GAS'),
                  fv(t('الغاز ' + gl.y, 'Gas ' + gl.y), 'TFC_GAS', 'EGY', gl.y, 0),
                  fnum(t('نمو 2015→2019', 'Growth 2015→2019'), c1.ok ? c1.pc : null, '%', 1, t('في السنة', 'per year')),
                  fnum(t('نمو 2019→' + gl.y, 'Growth 2019→' + gl.y), c2.ok ? c2.pc : null, '%', 1, t('في السنة', 'per year')),
                  fv(t('الكهرباء ' + gl.y, 'Electricity ' + gl.y), 'TFC_ELEC', 'EGY', gl.y, 0),
                  fnum(t('نمو الكهرباء 2019→' + gl.y, 'Electricity growth 2019→' + gl.y), (e1 / e0 - 1) * 100, '%', 1, '')]),
      f: 'gas CAGR 2015→2019 = (' + nf(g19, 0) + ' ÷ ' + nf(g15, 0) + ') ^ (1 ÷ 4) − 1 = ' + (c1.ok ? nf(c1.pc, 1) : '—') + '%' +
         '\ngas CAGR 2019→' + gl.y + ' = (' + nf(gl.v, 0) + ' ÷ ' + nf(g19, 0) + ') ^ (1 ÷ ' + (gl.y - 2019) + ') − 1 = ' + (c2.ok ? nf(c2.pc, 1) : '—') + '%' +
         '\nelectricity change 2019→' + gl.y + ' = ' + pct((e1 / e0 - 1) * 100, 1),
      as: t('استهلاك الغاز النهائي مش وقود المحطات: ده الغاز اللي بيوصل للمصانع والبيوت مباشرة. الفرق بين الاتنين مهم، لأن الاتنين بيتنافسوا على نفس الجزيئات.',
            'Gas final consumption is not power-station fuel: it is gas delivered directly to factories and homes. The distinction matters because both compete for the same molecules.'),
      cn: t('استهلاك الغاز النهائي كبر ' + (c1.ok ? nf(c1.pc, 1) : '—') + '% في السنة بين 2015 و2019، وبعدين بقى ' + (c2.ok ? nf(c2.pc, 1) : '—') +
            '% بين 2019 و' + gl.y + '، والكهرباء زادت ' + pct((e1 / e0 - 1) * 100, 1) + ' في نفس الفترة. يعني الطلب الجديد بيتحوّل للكهرباء، والغاز المطلوب بيتضاعف: مرة كوقود محطة ومرة كخدمة.',
            'Gas final consumption grew ' + (c1.ok ? nf(c1.pc, 1) : '—') + '% a year between 2015 and 2019 and then ' + (c2.ok ? nf(c2.pc, 1) : '—') +
            '% between 2019 and ' + gl.y + ', while electricity rose ' + pct((e1 / e0 - 1) * 100, 1) + ' over the same period. New demand is shifting to electricity, and the gas requirement doubles: once as station fuel, once as a delivered service.')
    };
  } });
