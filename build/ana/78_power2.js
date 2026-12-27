/* ============================================================================
   Electricity, second pass (83–87)
   ========================================================================== */

ana({ sec: 'power', inds: ['GEN_GAS', 'GEN', 'SHR_FOSSIL_GEN'],
  t: ['الغاز في التوليد: 9 أضعاف في 34 سنة', 'Gas in generation: nine times over in 34 years'],
  s: ['توليد الكهرباء من الغاز بالجيجاوات ساعة، وحصته من التوليد.', 'Gas-fired generation in GWh and its share of total generation.'],
  ex: { what: ['بيتابع الكهرباء المولّدة من الغاز وحصتها من إجمالي التوليد في أول وآخر سنة.',
               'It follows gas-fired generation and its share of the total in the first and last year.'],
        ana: ['زي ما بيت يعتمد على أنبوبة غاز واحدة: كل ما الأكل يزيد، الاعتماد على الأنبوبة يزيد.',
              'Like a home depending on one gas cylinder: the more cooking, the deeper the dependence.'],
        where: ['GEN_GAS من إحصاءات الكهرباء (EHNATGAS)، وGEN من EHINDPROD.',
                'GEN_GAS from the electricity statistics (EHNATGAS) and GEN from EHINDPROD.'],
        why: ['عشان الغاز في التوليد هو أكبر مستهلك للغاز في مصر: أي حساب لأمن الغاز لازم يبدأ من هنا.',
              'Because gas-fired power is Egypt\'s largest gas consumer: any gas-security calculation starts here.'] },
  run: function () {
    var f = firstOf('GEN_GAS', 'EGY'), l = latestOf('GEN_GAS', 'EGY');
    if (!f || !l) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var s0 = shareOf('GEN_GAS', 'GEN', 'EGY', f.y), s1 = shareOf('GEN_GAS', 'GEN', 'EGY', l.y);
    var pts = {}, pts2 = {};
    for (var y = 1990; y <= 2024; y++) { pts[y] = val('GEN_GAS', 'EGY', y); pts2[y] = val('GEN', 'EGY', y); }
    return {
      html: figs([fv(t('غاز ' + f.y, 'Gas ' + f.y), 'GEN_GAS', 'EGY', f.y, 0),
                  fv(t('غاز ' + l.y, 'Gas ' + l.y), 'GEN_GAS', 'EGY', l.y, 0),
                  fnum(t('المضاعف', 'Multiple'), l.v / f.v, '×', 1, f.y + '→' + l.y),
                  fnum(t('الحصة ' + f.y, 'Share ' + f.y), s0, '%', 1, t('من التوليد', 'of generation')),
                  fnum(t('الحصة ' + l.y, 'Share ' + l.y), s1, '%', 1, t('من التوليد', 'of generation')),
                  fnum(t('التغير', 'Change'), s1 - s0, t('نقطة مئوية', 'pp'), 1, f.y + '→' + l.y)]) +
        svgLine({ series: [{ name: t('غاز', 'Gas'), pts: pts }, { name: t('إجمالي التوليد', 'Total generation'), pts: pts2 }], y0: 1990, y1: 2024, dec: 0, zero: true, h: 240, label: t('التوليد من الغاز مقابل الإجمالي', 'Gas generation against total') }),
      f: 'share = GEN_GAS ÷ GEN × 100\n' + f.y + ': ' + nf(f.v, 0) + ' ÷ ' + nf(val('GEN', 'EGY', f.y), 0) + ' × 100 = ' + pct(s0, 1) +
         '\n' + l.y + ': ' + nf(l.v, 0) + ' ÷ ' + nf(val('GEN', 'EGY', l.y), 0) + ' × 100 = ' + pct(s1, 1),
      as: t('الرقم بيقيس الكهرباء المولّدة، مش الوقود الداخل. الكفاءة بتفرق: نفس الكهرباء ممكن تطلع من غاز أقل لو المحطات أحدث.',
            'The figure measures electricity generated, not fuel input. Efficiency matters: the same output needs less gas from newer plants.'),
      cn: t('الكهرباء من الغاز كبرت ' + nf(l.v / f.v, 1) + ' مرة بين ' + f.y + ' و' + l.y + '، وحصتها من التوليد طلعت من ' + pct(s0, 1) + ' لـ' + pct(s1, 1) +
            '. يعني الشبكة بقت معتمدة على الغاز أكتر من أي وقت، وأي نقص في الغاز بيتحول فوراً لنقص كهرباء.',
            'Gas-fired generation grew ' + nf(l.v / f.v, 1) + ' times between ' + f.y + ' and ' + l.y + ', and its share rose from ' + pct(s0, 1) + ' to ' + pct(s1, 1) +
            '. The grid is more gas-dependent than ever, so any gas shortage becomes an electricity shortage at once.')
    };
  } });

ana({ sec: 'power', inds: ['GEN_PV', 'GEN_WIND', 'GEN'],
  t: ['الشمس والرياح: 14.8 ألف جيجاوات ساعة في 2024', 'Solar and wind: 14.8 thousand GWh in 2024'],
  s: ['توليد الشمس والرياح وحصته، وسنة البداية لكل مصدر.', 'Solar and wind output and share, with the first year of each source.'],
  ex: { what: ['بيجمع توليد الشمس الكهروضوئية والرياح، ويقارنه بإجمالي التوليد، ويطلع أول سنة ظهر فيها كل مصدر.',
               'It adds solar PV and wind generation, compares the total with all generation, and finds the first year each source appeared.'],
        ana: ['زي ما تزرع شجرة: أول سنين مش هتفرق، وبعدها النمو بيتسارع لو السقاية مستمرة.',
              'Like planting a tree: the early years show little, then growth accelerates if the watering continues.'],
        where: ['GEN_PV من ESOLARPV، وGEN_WIND من EWIND، وGEN من EHINDPROD، كلهم من إحصاءات الكهرباء.',
                'GEN_PV from ESOLARPV, GEN_WIND from EWIND and GEN from EHINDPROD, all from the electricity statistics.'],
        why: ['عشان الشمس والرياح هما المصدرين الوحيدين اللي سقفهم مش فيزيائي زي المائي، فمعدل نموهم هو اللي بيحدد مستقبل المتجددة.',
              'Because solar and wind are the only sources without a physical ceiling like hydro, so their growth rate decides the renewable future.'] },
  run: function () {
    var y = (latestOf('GEN', 'EGY') || {}).y;
    var pv = val('GEN_PV', 'EGY', y), wd = val('GEN_WIND', 'EGY', y), gen = val('GEN', 'EGY', y);
    if (pv === null || wd === null || !gen) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var firstPv = firstOf('GEN_PV', 'EGY'), firstWd = firstOf('GEN_WIND', 'EGY');
    var pts = {};
    for (var yy = 2000; yy <= 2024; yy++) pts[yy] = (val('GEN_PV', 'EGY', yy) || 0) + (val('GEN_WIND', 'EGY', yy) || 0);
    return {
      html: figs([fv(t('شمس ' + y, 'Solar ' + y), 'GEN_PV', 'EGY', y, 0),
                  fv(t('رياح ' + y, 'Wind ' + y), 'GEN_WIND', 'EGY', y, 0),
                  fnum(t('المجموع', 'Total'), pv + wd, t('جيجاوات ساعة', 'GWh'), 0, y),
                  fnum(t('الحصة', 'Share'), (pv + wd) / gen * 100, '%', 2, t('من التوليد', 'of generation')),
                  fnum(t('أول سنة شمس', 'First solar year'), firstPv ? firstPv.y : null, '', 0, firstPv ? nf(firstPv.v, 0) + ' GWh' : ''),
                  fnum(t('أول سنة رياح', 'First wind year'), firstWd ? firstWd.y : null, '', 0, firstWd ? nf(firstWd.v, 0) + ' GWh' : '')]) +
        svgLine({ series: [{ name: t('شمس + رياح', 'Solar + wind'), pts: pts }], y0: 2000, y1: 2024, dec: 0, zero: true, h: 230, label: t('توليد الشمس والرياح', 'Solar and wind generation') }),
      f: 'share = (GEN_PV + GEN_WIND) ÷ GEN × 100\n= (' + nf(pv, 0) + ' + ' + nf(wd, 0) + ') ÷ ' + nf(gen, 0) + ' × 100 = ' + pct((pv + wd) / gen * 100, 2),
      as: t('السنة اللي قبل أول صف منشور بتبان صفر في الحساب، وده مش قياس: معناه مفيش توليد منشور، والفرق مش كبير في أول سنين.',
            'A year before the first published row shows as zero in this arithmetic, which is not a measurement: it means no published generation, and in the early years the difference is small.'),
      cn: t('الشمس والرياح ولّدوا ' + nf(pv + wd, 0) + ' جيجاوات ساعة سنة ' + y + '، يعني ' + pct((pv + wd) / gen * 100, 2) +
            ' من التوليد. الرياح بدأت قبل الشمس (' + (firstWd ? firstWd.y : '—') + ' مقابل ' + (firstPv ? firstPv.y : '—') +
            ') لكن الشمس سبقتها في 2024. النمو سريع من قاعدة صغيرة، والحصة لسه صغيرة مقابل ' + pct(shareOf('GEN_GAS', 'GEN', 'EGY', y), 1) + ' من الغاز.',
            'Solar and wind generated ' + nf(pv + wd, 0) + ' GWh in ' + y + ', which is ' + pct((pv + wd) / gen * 100, 2) +
            ' of generation. Wind started before solar (' + (firstWd ? firstWd.y : '—') + ' against ' + (firstPv ? firstPv.y : '—') +
            '), but solar overtook it by 2024. Growth is fast from a small base, and the share is still small against ' + pct(shareOf('GEN_GAS', 'GEN', 'EGY', y), 1) + ' gas.')
    };
  } });

ana({ sec: 'power', inds: ['GEN_OIL', 'GEN'],
  t: ['توليد النفط: الوقود اللي بيتحرك في الأزمات', 'Oil-fired generation: the fuel that moves in a crisis'],
  s: ['توليد الكهرباء من النفط سنة بسنة، وأعلى وأقل سنة.', 'Oil-fired generation year by year, with its highest and lowest years.'],
  ex: { what: ['بيتابع الكهرباء المولّدة من النفط، ويطلع أعلى سنة وأقل سنة والفرق بينهم.',
               'It follows oil-fired generation and finds the highest and lowest year and the gap between them.'],
        ana: ['زي ما تشغّل مولد كهرباء احتياطي لما الشبكة تقطع: بيشتغل شهور قليلة، لكنه هو اللي بينقذ الموقف.',
              'Like running a backup generator when the grid fails: it runs for a few months but it is what saves the day.'],
        where: ['GEN_OIL من إحصاءات الكهرباء (EHOIL)، مقارنة بإجمالي التوليد.',
                'GEN_OIL from the electricity statistics (EHOIL), compared with total generation.'],
        why: ['عشان النفط في التوليد هو أداة التوازن: لما الغاز يقل، المحطات بتحرق نفط أغلى، والفاتورة بتزيد.',
              'Because oil in generation is the balancing tool: when gas falls short, plants burn more expensive oil and the bill rises.'] },
  run: function () {
    var ys = yearsOf('GEN_OIL', 'EGY'), i, hi = null, lo = null;
    for (i = 0; i < ys.length; i++) {
      var vv = val('GEN_OIL', 'EGY', ys[i]);
      if (hi === null || vv > hi.v) hi = { y: ys[i], v: vv };
      if (lo === null || vv < lo.v) lo = { y: ys[i], v: vv };
    }
    var l = latestOf('GEN_OIL', 'EGY');
    if (!l) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var pts = {};
    for (var y = 1990; y <= 2024; y++) pts[y] = val('GEN_OIL', 'EGY', y);
    return {
      html: figs([fv(t('في ' + l.y, 'In ' + l.y), 'GEN_OIL', 'EGY', l.y, 0),
                  fnum(t('الحصة ' + l.y, 'Share ' + l.y), l.v / val('GEN', 'EGY', l.y) * 100, '%', 1, t('من التوليد', 'of generation')),
                  fnum(t('أعلى سنة', 'Highest year'), hi.v, t('جيجاوات ساعة', 'GWh'), 0, String(hi.y)),
                  fnum(t('أقل سنة', 'Lowest year'), lo.v, t('جيجاوات ساعة', 'GWh'), 0, String(lo.y)),
                  fnum(t('نسبة الأعلى للأقل', 'High to low ratio'), hi.v / lo.v, '×', 1, '')]) +
        svgLine({ series: [{ name: t('توليد من النفط', 'Oil-fired generation'), pts: pts }], y0: 1990, y1: 2024, dec: 0, zero: true, h: 230, label: t('توليد الكهرباء من النفط', 'Oil-fired generation') }),
      f: 'share = GEN_OIL ÷ GEN × 100 = ' + nf(l.v, 0) + ' ÷ ' + nf(val('GEN', 'EGY', l.y), 0) + ' × 100 = ' + pct(l.v / val('GEN', 'EGY', l.y) * 100, 1) +
         '\nhigh ÷ low = ' + nf(hi.v, 0) + ' ÷ ' + nf(lo.v, 0) + ' = ' + nf(hi.v / lo.v, 1) + '×',
      as: t('النفط في التوليد مش وقود أساسي، هو وقود توازن. التقلب الكبير في السلسلة معناه تغيّر في توفر الغاز أو في أسعاره، مش تغيّر في الطلب.',
            'Oil in generation is not a base fuel but a balancing one. The large swings in the series mean a change in gas availability or price, not in demand.'),
      cn: t('توليد النفط سنة ' + l.y + ' كان ' + nf(l.v, 0) + ' جيجاوات ساعة (' + pct(l.v / val('GEN', 'EGY', l.y) * 100, 1) +
            ' من التوليد)، وأعلى سنة ' + hi.y + ' بـ' + nf(hi.v, 0) + ' وأقل سنة ' + lo.y + ' بـ' + nf(lo.v, 0) + '. فرق ' + nf(hi.v / lo.v, 1) +
            ' مرة يعني إن النفط بيتشغّل ويطفي حسب أزمة الغاز، وكل مرة بيتشغّل بتزيد تكلفة الكهرباء.',
            'Oil-fired generation in ' + l.y + ' was ' + nf(l.v, 0) + ' GWh (' + pct(l.v / val('GEN', 'EGY', l.y) * 100, 1) +
            ' of generation), with a high of ' + nf(hi.v, 0) + ' in ' + hi.y + ' and a low of ' + nf(lo.v, 0) + ' in ' + lo.y + '. A ' + nf(hi.v / lo.v, 1) +
            '-fold spread means oil is switched on and off with the gas situation, and every switch-on raises the cost of electricity.')
    };
  } });

ana({ sec: 'power', inds: ['GEN', 'POP'],
  t: ['اللي اتضاف للشبكة من 2019 لـ2024: 3.5 جيجاوات متوسط', 'What was added to the grid from 2019 to 2024: 3.5 GW of average output'],
  s: ['الزيادة في التوليد، وتحويلها إلى قدرة متوسطة مستمرة.', 'The increase in generation, converted into average continuous capacity.'],
  ex: { what: ['بياخد الفرق في التوليد بين سنتين ويقسمه على عدد ساعات السنة، فيطلع القدرة المتوسطة المطلوبة لتغطية الفرق.',
               'It takes the generation difference between two years and divides it by the hours in a year, giving the average capacity needed to cover it.'],
        ana: ['زي ما تحوّل كمية مية اتضافت في السنة لمضخة شغالة 24 ساعة: الرقم بيقول حجم المضخة مش عدد ساعات التشغيل.',
              'Like converting a yearly volume of water into a pump running 24 hours: the number gives the pump size, not the running hours.'],
        where: ['GEN من إحصاءات الكهرباء، والسنة بتتكون من 8,760 ساعة. التحويل 1 جيجاوات ساعة ÷ 8,760 ساعة = 0.114 ميجاوات متوسط.',
                'GEN from the electricity statistics, with 8,760 hours in a year. One GWh ÷ 8,760 h = 0.114 MW of average output.'],
        why: ['عشان الأرقام بالجيجاوات ساعة صعبة على القرار: القدرة بالميجاوات هي اللي بتتقارن بمحطات وميزانيات.',
              'Because GWh figures are hard to act on: capacity in MW is what gets compared with plants and budgets.'] },
  run: function () {
    var y1 = (latestOf('GEN', 'EGY') || {}).y, y0 = 2019;
    var g1 = val('GEN', 'EGY', y1), g0 = val('GEN', 'EGY', y0);
    if (g1 === null || g0 === null) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var add = g1 - g0, mw = add / 8760 * 1000;
    return {
      html: figs([fv(t('التوليد ' + y0, 'Generation ' + y0), 'GEN', 'EGY', y0, 0),
                  fv(t('التوليد ' + y1, 'Generation ' + y1), 'GEN', 'EGY', y1, 0),
                  fnum(t('الزيادة', 'Increase'), add, t('جيجاوات ساعة', 'GWh'), 0, y0 + '→' + y1),
                  fnum(t('القدرة المتوسطة', 'Average capacity'), mw, t('ميجاوات', 'MW'), 0, t('24 ساعة × 365 يوم', '24 h × 365 days')),
                  fnum(t('لو اشتغلت 50% من الوقت', 'If running half the time'), mw * 2, t('ميجاوات مركّبة', 'MW installed'), 0, t('تقدير', 'estimate'))]),
      f: 'increase = ' + nf(g1, 0) + ' − ' + nf(g0, 0) + ' = ' + nf(add, 0) + ' GWh' +
         '\naverage capacity = ' + nf(add, 0) + ' GWh ÷ 8,760 h × 1,000 = ' + nf(mw, 0) + ' MW' +
         '\ninstalled at 50% load factor = ' + nf(mw * 2, 0) + ' MW',
      as: t('الحساب بيفترض تشغيل مستمر، والقدرة المركّبة بتتوقف على معامل الحمل. 50% افتراض شائع لمحطات متوسطة، ومش رقم منشور.',
            'The calculation assumes continuous running, and installed capacity depends on the load factor. The 50% figure is a common assumption for mid-merit plants, not a published number.'),
      cn: t('الشبكة ولّدت ' + nf(add, 0) + ' جيجاوات ساعة أكتر سنة ' + y1 + ' من ' + y0 + '، يعني ' + nf(mw, 0) +
            ' ميجاوات شغالة طول الوقت، أو حوالي ' + nf(mw * 2, 0) + ' ميجاوات مركّبة لو المحطات بتشتغل نص الوقت. الرقم ده هو حجم البناء المطلوب في 5 سنين.',
            'The grid generated ' + nf(add, 0) + ' GWh more in ' + y1 + ' than in ' + y0 + ', which is ' + nf(mw, 0) +
            ' MW running all the time, or about ' + nf(mw * 2, 0) + ' MW installed if plants run half the time. That is the scale of building needed in five years.')
    };
  } });

ana({ sec: 'power', inds: ['ELECPC'],
  t: ['كهرباء الفرد: 3 أضعاف أفريقيا ونص العالم', 'Electricity per person: three times Africa, half the world'],
  s: ['استهلاك الفرد من الكهرباء في مصر مقابل أفريقيا والعالم والمنطقة.', 'Electricity per person in Egypt against Africa, the world and the region.'],
  ex: { what: ['بيقارن استهلاك الفرد من الكهرباء في مصر بمتوسطات أكبر منها: القارة والعالم والشرق الأوسط.',
               'It compares Egyptian electricity per person with averages larger than the country: the continent, the world and the Middle East.'],
        ana: ['زي ما تقارن فاتورة كهرباء بيت بفاتورة العمارة: المقارنة بتقول موقعك، مش حالتك.',
              'Like comparing a flat\'s electricity bill with the building\'s: the comparison gives your position, not your situation.'],
        where: ['ELECPC = الاستهلاك النهائي للكهرباء ÷ السكان، من نفس اللقطة لكل دولة وتجميع.',
                'ELECPC = final electricity consumption ÷ population, from the same snapshot for each country and aggregate.'],
        why: ['عشان تعرف إن كان الطلب المصري مرتفع ولا متوسط: الرقم بيحدد أولوية السياسة، كفاءة ولا توسع.',
              'So you know whether Egyptian demand is high or middling: the figure sets the policy priority, efficiency or expansion.'] },
  run: function () {
    var y = (latestOf('ELECPC', 'EGY') || {}).y;
    var e = val('ELECPC', 'EGY', y), a = val('ELECPC', 'AFRICA', y), w = val('ELECPC', 'WORLD', y), r = val('ELECPC', 'WEOMIDEAST', y);
    if (!e) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    return {
      html: figs([fnum(t('مصر ' + y, 'Egypt ' + y), e, t('كيلووات ساعة/فرد', 'kWh/person'), 0, 'ELECPC'),
                  fnum(t('أفريقيا', 'Africa'), a, t('كيلووات ساعة/فرد', 'kWh/person'), 0, t('تجميع الوكالة', 'IEA aggregate')),
                  fnum(t('العالم', 'World'), w, t('كيلووات ساعة/فرد', 'kWh/person'), 0, t('تجميع الوكالة', 'IEA aggregate')),
                  fnum(t('الشرق الأوسط', 'Middle East'), r, t('كيلووات ساعة/فرد', 'kWh/person'), 0, t('تجميع الوكالة', 'IEA aggregate')),
                  fnum(t('مصر ÷ أفريقيا', 'Egypt ÷ Africa'), e / a, '×', 2, ''),
                  fnum(t('مصر ÷ العالم', 'Egypt ÷ world'), e / w * 100, '%', 0, '')]) +
        svgBars({ items: [{ name: t('مصر', 'Egypt'), v: e, hl: true }, { name: t('أفريقيا', 'Africa'), v: a }, { name: t('العالم', 'World'), v: w }, { name: t('الشرق الأوسط', 'Middle East'), v: r }], dec: 0, rowH: 30, label: t('كهرباء الفرد', 'Electricity per person') }),
      f: 'ratio = Egypt ÷ comparator\n' + nf(e, 0) + ' ÷ ' + nf(a, 0) + ' = ' + nf(e / a, 2) + '× Africa\n' + nf(e, 0) + ' ÷ ' + nf(w, 0) + ' × 100 = ' + pct(e / w * 100, 0) + ' of the world',
      as: t('التجميعات منشورة من الوكالة ومصر داخلة فيها، فالنسبة تقريبية. الاستهلاك النهائي مش التوليد، والفاقد مش داخل.',
            'The aggregates are published by the IEA with Egypt inside them, so the ratio is approximate. This is final consumption, not generation, and excludes losses.'),
      cn: t('المصري بيستهلك ' + nf(e, 0) + ' كيلووات ساعة في السنة، يعني ' + nf(e / a, 2) + ' ضعف متوسط الأفريقي و' + pct(e / w * 100, 0) +
            ' من المتوسط العالمي. الرقم فوق المتوسط الأفريقي بكتير، وتحت العالمي، فالأولوية هي كفاءة الاستخدام مش التوسع الأعمى.',
            'An Egyptian consumes ' + nf(e, 0) + ' kWh a year, ' + nf(e / a, 2) + ' times the African average and ' + pct(e / w * 100, 0) +
            ' of the world average. That is well above Africa and below the world, so the priority is efficiency of use rather than blind expansion.')
    };
  } });
