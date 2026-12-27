/* ============================================================================
   Section 3 — Final consumption (19–27)
   ========================================================================== */
sec('use', 'الاستهلاك النهائي', 'Final consumption');

ana({ sec: 'use', inds: ['TFC', 'TES'],
  t: ['الاستهلاك النهائي: كام طاقة وصلت للناس فعلاً', 'Final consumption: how much energy actually reached people'],
  s: ['التغير بين أول وآخر سنة، ونسبة ما يصل من الإمداد.', 'The change from first to last year, and the share of supply that arrives.'],
  ex: { what: ['بيحسب تغير الاستهلاك النهائي، ونسبته من إجمالي الإمداد في آخر سنة.',
               'It computes the change in final consumption and its share of total supply in the latest year.'],
        ana: ['زي الفرق بين اللي اتحمّل على العربية واللي وصل للعميل: في الطريق جزء بيضيع.',
              'Like the difference between what was loaded on the truck and what reached the customer: some of it goes missing on the way.'],
        where: ['تدفق TFC من أرصدة الطاقة، مقابل TES لنفس السنة.',
                'Flow TFC from the energy balances, against TES for the same year.'],
        why: ['عشان ده اللي بيوصل فعلاً للبيت والمصنع والعربية، والباقي كله كلفة تحويل وفقد.',
              'Because this is what actually reaches the home, the factory and the car; the rest is conversion cost and loss.'] },
  run: function () {
    var c = chg('TFC', 'EGY', 'first', 'latest');
    if (!c.ok) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var sh = shareOf('TFC', 'TES', 'EGY', c.y1);
    return {
      html: figs([fv(t('في ' + c.y0, 'In ' + c.y0), 'TFC', 'EGY', c.y0, 0),
                  fv(t('في ' + c.y1, 'In ' + c.y1), 'TFC', 'EGY', c.y1, 0),
                  fnum(t('التغير', 'Change'), c.d, t('تيراجول', 'TJ'), 0, c.y0 + '→' + c.y1),
                  fnum(t('نسبته من الإمداد', 'Share of supply'), sh, '%', 1, c.y1)]),
      f: 'share = TFC ÷ TES × 100 = ' + nf(c.b, 0) + ' ÷ ' + nf(val('TES', 'EGY', c.y1), 0) + ' × 100 = ' + pct(sh, 1) +
         '\nchange = ' + nf(c.b, 0) + ' − ' + nf(c.a, 0) + ' = ' + nf(c.d, 0) + ' TJ',
      as: t('الاستهلاك النهائي يشمل الاستخدام غير الطاقي (زي الغاز في تصنيع الأسمدة)، فهو مش وقود محروق بالكامل.',
            'Final consumption includes non-energy use (such as gas turned into fertiliser), so it is not all fuel burned.'),
      cn: t('الاستهلاك النهائي زاد ' + nf(c.d, 0) + ' تيراجول بين ' + c.y0 + ' و' + c.y1 + '، ووصل لـ' + pct(sh, 1) +
            ' من الإمداد. يعني نحو ' + pct(100 - sh, 1) + ' من الطاقة الداخلة للبلد بتتحول أو بتضيع قبل ما توصل للمستهلك.',
            'Final consumption rose ' + nf(c.d, 0) + ' TJ between ' + c.y0 + ' and ' + c.y1 + ' and reached ' + pct(sh, 1) +
            ' of supply: about ' + pct(100 - sh, 1) + ' of the energy entering the country is converted or lost before it reaches a consumer.')
    };
  } });

ana({ sec: 'use', inds: ['TFC_IND', 'TFC_TRANS', 'TFC_RES', 'TFC_COMM', 'TFC_AGRI'],
  t: ['الاستهلاك النهائي بين القطاعات سنة 2024', 'Final consumption by sector in 2024'],
  s: ['حجم كل قطاع وحصته من الاستهلاك النهائي.', 'Each sector\'s size and its share of final consumption.'],
  ex: { what: ['بيعرض استهلاك كل قطاع وحصته من الاستهلاك النهائي في آخر سنة.',
               'It shows each sector\'s consumption and share of final consumption in the latest year.'],
        ana: ['زي ما تقسّم مصاريف البيت: أكل، مواصلات، فواتير. كل بند بيقول فين الفلوس رايحة.',
              'Like splitting a household budget: food, transport, bills. Each line says where the money goes.'],
        where: ['تدفقات TOTIND وTOTTRANS وRESIDENT وCOMMPUB وAGRICULT من أرصدة الطاقة.',
                'Flows TOTIND, TOTTRANS, RESIDENT, COMMPUB and AGRICULT from the energy balances.'],
        why: ['عشان أي سياسة طاقة بتستهدف قطاع: لو النقل هو الأكبر، الضريبة على البنزين بتأثر أكتر من أي حاجة تانية.',
              'Because energy policy targets a sector: if transport is the largest, a fuel tax bites harder than anything else.'] },
  run: function () {
    var y = (latestOf('TFC', 'EGY') || {}).y;
    if (!y) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var parts = [['TFC_TRANS', t('النقل', 'Transport')], ['TFC_IND', t('الصناعة', 'Industry')],
                 ['TFC_RES', t('المنازل', 'Residential')], ['TFC_COMM', t('التجاري والخدمات', 'Commercial')],
                 ['TFC_AGRI', t('الزراعة', 'Agriculture')], ['TFC_NONEN', t('استخدام غير طاقي', 'Non-energy use')]];
    var total = val('TFC', 'EGY', y);
    var items = parts.filter(function (p) { return val(p[0], 'EGY', y) !== null; }).map(function (p) {
      var v = val(p[0], 'EGY', y);
      return fnum(p[1], v, t('تيراجول', 'TJ'), 0, p[0] + ' · ' + pct(v / total * 100, 1));
    });
    var tr = shareOf('TFC_TRANS', 'TFC', 'EGY', y), ind = shareOf('TFC_IND', 'TFC', 'EGY', y);
    return {
      html: figs([fnum(t('إجمالي الاستهلاك النهائي', 'Total final consumption'), total, t('تيراجول', 'TJ'), 0, 'TFC · ' + y)].concat(items)),
      f: 'share = sector ÷ TFC × 100\ntransport = ' + nf(val('TFC_TRANS', 'EGY', y), 0) + ' ÷ ' + nf(total, 0) + ' × 100 = ' + pct(tr, 1) +
         '\nindustry = ' + nf(val('TFC_IND', 'EGY', y), 0) + ' ÷ ' + nf(total, 0) + ' × 100 = ' + pct(ind, 1),
      as: t('الحصص مش هتجمع 100% لأن فيه قطاعات تانية (غير محدد) وفيه استخدام غير طاقي، والاتنين معروضين هنا بالاسم.',
            'The shares do not add to 100% because other sectors (non-specified) exist; non-energy use is shown here by name.'),
      cn: t('سنة ' + y + ' النقل أكبر مستهلك بنسبة ' + pct(tr, 1) + '، وبعده الصناعة ' + pct(ind, 1) +
            '، والمنازل ' + pct(shareOf('TFC_RES', 'TFC', 'EGY', y), 1) + '. يعني سياسة الطاقة في مصر بتتحدد في النقل والصناعة قبل أي حاجة تانية.',
            'In ' + y + ' transport is the largest consumer at ' + pct(tr, 1) + ', then industry at ' + pct(ind, 1) +
            ', then households at ' + pct(shareOf('TFC_RES', 'TFC', 'EGY', y), 1) + '. Energy policy in Egypt is decided in transport and industry before anything else.')
    };
  } });

ana({ sec: 'use', inds: ['TFC_TRANS', 'TFC_IND', 'TFC_RES'],
  t: ['مين كبر أسرع: النقل ولا الصناعة ولا المنازل', 'Who grew faster: transport, industry or households'],
  s: ['نمو كل قطاع بين 1990 و2024، ومقارنة السرعات.', 'Each sector\'s growth between 1990 and 2024, compared.'],
  ex: { what: ['بيحسب نسبة النمو لكل قطاع بين أول وآخر سنة، ويقارنهم ببعض.',
               'It computes each sector\'s growth from the first to the last year and compares them.'],
        ana: ['زي ما تقارن سرعة ثلاث عربيات على نفس الطريق: المهم مين بيسابق، مش مين بدأ الأول.',
              'Like comparing three cars on the same road: what matters is who is accelerating, not who started first.'],
        where: ['تدفقات TOTTRANS وTOTIND وRESIDENT من أرصدة الطاقة، كل واحد بسلسلته.',
                'Flows TOTTRANS, TOTIND and RESIDENT from the energy balances, each with its own series.'],
        why: ['عشان تعرف الطلب بيزيد فين، وبالتالي فين لازم تبدأ سياسة الكفاءة.',
              'So you know where demand is rising, and therefore where efficiency policy has to start.'] },
  run: function () {
    var rows = [], best = null;
    [['TFC_TRANS', t('النقل', 'Transport')], ['TFC_IND', t('الصناعة', 'Industry')], ['TFC_RES', t('المنازل', 'Households')]].forEach(function (p) {
      var c = chg(p[0], 'EGY', 1990, 'latest');
      if (!c.ok) return;
      var g = (c.b / c.a - 1) * 100;
      rows.push(fnum(p[1], g, '%', 0, c.y0 + '→' + c.y1 + ' · ' + nf(c.a, 0) + '→' + nf(c.b, 0) + ' TJ'));
      if (best === null || g > best.g) best = { n: p[1], g: g };
    });
    if (!rows.length) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    return {
      html: figs(rows),
      f: 'growth = (end ÷ start − 1) × 100\ntransport: (' + nf(val('TFC_TRANS', 'EGY', 2024), 0) + ' ÷ ' + nf(val('TFC_TRANS', 'EGY', 1990), 0) + ' − 1) × 100',
      as: t('المقارنة بين سنتين، مش مسار. القطاع اللي كبر أكتر مش بالضرورة اللي بيستهلك أكتر دلوقتي.',
            'A two-year comparison, not a path. The fastest-growing sector is not necessarily the largest consumer now.'),
      cn: t('أسرع قطاع في النمو كان ' + best.n + ' بنسبة ' + nf(best.g, 0) + '% بين 1990 و2024. النمو في القطاع ده هو اللي بيفسر الجزء الأكبر من زيادة الاستهلاك الكلي.',
            'The fastest-growing sector was ' + best.n + ' at ' + nf(best.g, 0) + '% between 1990 and 2024. Growth there explains most of the rise in total consumption.')
    };
  } });

ana({ sec: 'use', inds: ['SHT_TRANS', 'TFC_TRANS'],
  t: ['النقل: الحصة اللي بتاكل أكبر جزء من الطاقة', 'Transport: the share that eats the largest part'],
  s: ['حصة النقل من الاستهلاك النهائي في أول وآخر سنة.', 'Transport\'s share of final consumption in the first and last year.'],
  ex: { what: ['بيحسب حصة النقل من الاستهلاك النهائي، ويقارن أول سنة بآخر سنة.',
               'It computes transport\'s share of final consumption and compares the first year with the last.'],
        ana: ['زي ما تلاحظ إن البنزين بقى ياكل نص مرتبك: النسبة بتوضح الضغط.',
              'Like noticing petrol now eats half your salary: the share shows the pressure.'],
        where: ['تدفق TOTTRANS مقسوم على TFC، نفس اللقطة.',
                'Flow TOTTRANS divided by TFC, same snapshot.'],
        why: ['عشان النقل هو اللي بيتأثر بأسعار البنزين مباشرة، وحصته بتقول حجم الأثر على الناس.',
              'Because transport is what petrol prices hit first, and its share says how big the effect on people is.'] },
  run: function () {
    var f = firstOf('SHT_TRANS', 'EGY'), l = latestOf('SHT_TRANS', 'EGY');
    if (!f || !l) return { html: note(t('مفيش بيانات.', 'No data.')) };
    return {
      html: figs([fv(t('في ' + f.y, 'In ' + f.y), 'SHT_TRANS', 'EGY', f.y),
                  fv(t('في ' + l.y, 'In ' + l.y), 'SHT_TRANS', 'EGY', l.y),
                  fnum(t('الفرق', 'Change'), l.v - f.v, t('نقطة مئوية', 'pp'), 1, f.y + '→' + l.y),
                  fv(t('استهلاك النقل ' + l.y, 'Transport use ' + l.y), 'TFC_TRANS', 'EGY', l.y, 0)]),
      f: 'share = TFC_TRANS ÷ TFC × 100\n' + l.y + ': ' + nf(val('TFC_TRANS', 'EGY', l.y), 0) + ' ÷ ' + nf(val('TFC', 'EGY', l.y), 0) + ' × 100 = ' + pct(l.v, 1),
      as: t('الحصة محسوبة على الاستهلاك النهائي اللي يشمل الاستخدام غير الطاقي، فلو الاستخدام غير الطاقي كبر الحصة بتتأثر من غير ما النقل يتغير.',
            'The share is computed on final consumption that includes non-energy use, so if non-energy use grows the share moves without transport changing.'),
      cn: t('حصة النقل كانت ' + pct(f.v, 1) + ' سنة ' + f.y + ' وبقت ' + pct(l.v, 1) + ' سنة ' + l.y + '. النقل بقى أكبر بند في ميزان الطاقة المصري، وده بيفسر حساسية التضخم لأسعار الوقود.',
            'Transport was ' + pct(f.v, 1) + ' in ' + f.y + ' and ' + pct(l.v, 1) + ' in ' + l.y + '. It is now the largest line in Egypt\'s energy budget, which explains why inflation reacts to fuel prices.')
    };
  } });

ana({ sec: 'use', inds: ['TFC_RES', 'POP'],
  t: ['استهلاك المنازل للفرد', 'Household energy per person'],
  s: ['استهلاك المنازل مقسوماً على السكان، بين 2000 و2024.', 'Household consumption divided by population, 2000 to 2024.'],
  ex: { what: ['بيقسم استهلاك المنازل على عدد السكان ويقارن سنتين.',
               'It divides household consumption by population and compares two years.'],
        ana: ['زي ما تقسم فاتورة الغاز على عدد سكان الشقة: الرقم بيقول نصيب كل واحد.',
              'Like dividing the gas bill by the number of people in the flat: it gives each person\'s share.'],
        where: ['RESIDENT من أرصدة الطاقة، والسكان من سلسلة المؤشرات.',
                'RESIDENT from the energy balances, population from the indicators series.'],
        why: ['عشان تعرف هل الأسر بتستهلك أكتر فعلاً، ولا الزيادة كلها من عدد السكان.',
              'So you know whether households really consume more, or the whole rise is population.'] },
  run: function () {
    var y = (latestOf('TFC_RES', 'EGY') || {}).y;
    if (!y) return { html: note(t('مفيش بيانات.', 'Not enough data.')) };
    var v1 = val('TFC_RES', 'EGY', y), p1 = val('POP', 'EGY', y);
    var v0 = val('TFC_RES', 'EGY', 2000), p0 = val('POP', 'EGY', 2000);
    var per1 = v1 / p1, per0 = v0 / p0;
    return {
      html: figs([fnum(t('لكل فرد ' + y, 'Per person ' + y), per1, t('جيجاجول', 'GJ'), 2, 'TFC_RES ÷ POP'),
                  fnum(t('لكل فرد 2000', 'Per person 2000'), per0, t('جيجاجول', 'GJ'), 2, 'TFC_RES ÷ POP'),
                  fnum(t('التغير', 'Change'), (per1 / per0 - 1) * 100, '%', 1, '2000→' + y),
                  fv(t('إجمالي المنازل ' + y, 'Household total ' + y), 'TFC_RES', 'EGY', y, 0)]),
      f: 'per person = TFC_RES (TJ) ÷ POP (million) ÷ 1000 = GJ/person\n' + y + ': ' + nf(v1, 0) + ' ÷ ' + nf(p1, 2) + ' ÷ 1000 = ' + nf(per1, 2) + ' GJ',
      as: t('استهلاك المنازل هنا يشمل الكهرباء المستخدمة في البيوت والغاز والبوتاجاز، ومش بيفصل بينهم.',
            'Household consumption here covers electricity used at home, gas and LPG together; it does not split them.'),
      cn: t('نصيب الفرد من استهلاك المنازل كان ' + nf(per0, 2) + ' جيجاجول سنة 2000 وبقى ' + nf(per1, 2) + ' سنة ' + y +
            '، يعني ' + sgn((per1 / per0 - 1) * 100, 1) + '%. لو الرقم ثابت تقريباً، فالزيادة كلها من عدد السكان مش من استهلاك أعلى للفرد.',
            'Household energy per person was ' + nf(per0, 2) + ' GJ in 2000 and ' + nf(per1, 2) + ' in ' + y + ', a change of ' +
            sgn((per1 / per0 - 1) * 100, 1) + '%. If the figure is roughly flat, the rise is population, not higher use per person.')
    };
  } });

ana({ sec: 'use', inds: ['TFC_IND', 'GDP'],
  t: ['كثافة الطاقة في الصناعة: كام طاقة لكل دولار ناتج', 'Industrial energy per dollar of output'],
  s: ['استهلاك الصناعة مقسوماً على الناتج المحلي، بين 2000 و2024.', 'Industrial consumption divided by GDP, 2000 to 2024.'],
  ex: { what: ['بيقسم طاقة الصناعة على الناتج المحلي، ويقارن سنتين.',
               'It divides industrial energy by GDP and compares two years.'],
        ana: ['زي ما تقيس استهلاك بنزين العربية لكل كيلومتر: الرقم بيقول الكفاءة مش الحجم.',
              'Like measuring a car\'s petrol per kilometre: it measures efficiency, not size.'],
        where: ['TOTIND من أرصدة الطاقة، وGDP من سلسلة المؤشرات بأسعار 2015.',
                'TOTIND from the energy balances and GDP from the indicators series at 2015 prices.'],
        why: ['عشان تعرف هل الصناعة بقت أكفأ فعلاً ولا بتنمو بنفس الكثافة.',
              'So you know whether industry really became more efficient or is growing at the same intensity.'] },
  run: function () {
    var y = (latestOf('TFC_IND', 'EGY') || {}).y;
    var a = val('TFC_IND', 'EGY', 2000), b = val('TFC_IND', 'EGY', y);
    var g0 = val('GDP', 'EGY', 2000), g1 = val('GDP', 'EGY', y);
    if (!a || !b) return { html: note(t('مفيش بيانات.', 'Not enough data.')) };
    var i0 = a / g0, i1 = b / g1;
    return {
      html: figs([fnum(t('2000', '2000'), i0, t('ميجاجول/دولار', 'MJ/USD'), 2, nf(a, 0) + ' ÷ ' + nf(g0, 1)),
                  fnum(t(String(y), String(y)), i1, t('ميجاجول/دولار', 'MJ/USD'), 2, nf(b, 0) + ' ÷ ' + nf(g1, 1)),
                  fnum(t('التغير', 'Change'), (i1 / i0 - 1) * 100, '%', 1, '2000→' + y)]),
      f: 'intensity = TFC_IND ÷ GDP\n2000: ' + nf(a, 0) + ' ÷ ' + nf(g0, 1) + ' = ' + nf(i0, 2) + ' MJ/USD\n' + y + ': ' + nf(b, 0) + ' ÷ ' + nf(g1, 1) + ' = ' + nf(i1, 2) + ' MJ/USD',
      as: t('الناتج المحلي بأسعار 2015، فالتضخم مش داخل في المقام. الصناعة هنا تدفق TOTIND اللي يشمل صناعات كتير ومش بيقيس قيمة الإنتاج الصناعي وحده.',
            'GDP is at 2015 prices, so inflation is out of the denominator. Industry here is the TOTIND flow, which covers many industries and does not measure industrial output value alone.'),
      cn: t('طاقة الصناعة لكل دولار ناتج اتغيرت ' + sgn((i1 / i0 - 1) * 100, 1) + '% بين 2000 و' + y +
            '. النزول معناه إن الاقتصاد بينتج أكتر بنفس الطاقة، والزيادة معناها العكس.',
            'Industrial energy per dollar of output changed ' + sgn((i1 / i0 - 1) * 100, 1) + '% between 2000 and ' + y +
            '. A fall means the economy produces more with the same energy; a rise means the opposite.')
    };
  } });

ana({ sec: 'use', inds: ['TFC_NONEN', 'TFC'],
  t: ['الاستخدام غير الطاقي: غاز بيتحول لمنتج مش حرارة', 'Non-energy use: gas turned into a product, not heat'],
  s: ['حجم الاستخدام غير الطاقي وحصته، وأكبر سنة.', 'The size of non-energy use, its share, and the largest year.'],
  ex: { what: ['بيعرض كمية الطاقة المستخدمة كمواد خام (زي الغاز في الأسمدة والبتروكيماويات) وحصتها.',
               'It shows energy used as raw material (gas into fertiliser and petrochemicals) and its share.'],
        ana: ['زي ما تستخدم الدقيق مش للأكل لكن لصناعة حاجة تانية: المادة اتدفعت، لكن مش اتحرقت.',
              'Like using flour not to eat but to make something else: the material went in, but it was not burned.'],
        where: ['تدفق NONENUSE من أرصدة الطاقة.',
                'Flow NONENUSE from the energy balances.'],
        why: ['عشان ده غاز مش بينتج كهرباء ولا حرارة، لكنه بيظهر في الإحصاءات كاستهلاك، ولو اتشال من الحساب الصورة بتتغير.',
              'Because this gas makes no electricity or heat but appears as consumption; removing it from the account changes the picture.'] },
  run: function () {
    var y = (latestOf('TFC_NONEN', 'EGY') || {}).y;
    if (!y) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var ys = yearsOf('TFC_NONEN', 'EGY'), best = null;
    ys.forEach(function (yy) { var v = val('TFC_NONEN', 'EGY', yy); if (best === null || v > best.v) best = { y: yy, v: v }; });
    return {
      html: figs([fv(t('في ' + y, 'In ' + y), 'TFC_NONEN', 'EGY', y, 0),
                  fs(t('حصته من الاستهلاك النهائي', 'Share of final consumption'), 'TFC_NONEN', 'TFC', 'EGY', y),
                  fnum(t('أكبر سنة', 'Largest year'), best.v, t('تيراجول', 'TJ'), 0, String(best.y)),
                  fv(t('الاستهلاك النهائي ' + y, 'Final consumption ' + y), 'TFC', 'EGY', y, 0)]),
      f: 'share = TFC_NONEN ÷ TFC × 100 = ' + nf(val('TFC_NONEN', 'EGY', y), 0) + ' ÷ ' + nf(val('TFC', 'EGY', y), 0) + ' × 100 = ' +
         pct(shareOf('TFC_NONEN', 'TFC', 'EGY', y), 1),
      as: t('الاستخدام غير الطاقي بيظهر في الاستهلاك النهائي لأنه مادة دخلت الاقتصاد، لكنه مش بينتج حرارة ولا كهرباء، فحساباته في الانبعاثات مختلفة.',
            'Non-energy use appears in final consumption because the material entered the economy, but it produces no heat or electricity, so its emission accounting differs.'),
      cn: t('سنة ' + y + ' الاستخدام غير الطاقي كان ' + nf(val('TFC_NONEN', 'EGY', y), 0) + ' تيراجول، يعني ' +
            pct(shareOf('TFC_NONEN', 'TFC', 'EGY', y), 1) + ' من الاستهلاك النهائي. ده غاز ووقود اتحولوا لمنتجات، ومش محروقين في الهوا.',
            'In ' + y + ' non-energy use was ' + nf(val('TFC_NONEN', 'EGY', y), 0) + ' TJ, ' +
            pct(shareOf('TFC_NONEN', 'TFC', 'EGY', y), 1) + ' of final consumption: gas and fuels turned into products, not burned into the air.')
    };
  } });

ana({ sec: 'use', inds: ['TFC_OIL', 'TFC_GAS', 'TFC_ELEC', 'TFC_BIO'],
  t: ['الاستهلاك النهائي بيتكوّن من إيه', 'What final consumption is made of'],
  s: ['حجم كل مصدر في الاستهلاك النهائي وحصته.', 'The size and share of each source in final consumption.'],
  ex: { what: ['بيعرض الاستهلاك النهائي حسب نوع الطاقة: نفط وغاز وكهرباء وحيوي.',
               'It shows final consumption by energy carrier: oil, gas, electricity, biofuels.'],
        ana: ['زي ما تعرف البيت بيشتغل على إيه: كهرباء للحاجات، غاز للطبخ، بنزين للعربية.',
              'Like knowing what the house runs on: electricity for appliances, gas for cooking, petrol for the car.'],
        where: ['تدفق TFC لكل منتج على حدة، من أرصدة الطاقة.',
                'Flow TFC for each product separately, from the energy balances.'],
        why: ['عشان تعرف أي وقود له بديل جاهز (الكهرباء) وأي وقود صعب استبداله (النقل والصناعة).',
              'So you know which fuel has a ready substitute (electricity) and which is hard to replace (transport, industry).'] },
  run: function () {
    var y = (latestOf('TFC', 'EGY') || {}).y;
    if (!y) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var total = val('TFC', 'EGY', y);
    var parts = [['TFC_OIL', t('نفط ومنتجاته', 'Oil products')], ['TFC_GAS', t('غاز', 'Gas')],
                 ['TFC_ELEC', t('كهرباء', 'Electricity')], ['TFC_BIO', t('حيوي ونفايات', 'Biofuels')], ['TFC_COAL', t('فحم', 'Coal')]];
    var items = parts.filter(function (p) { return val(p[0], 'EGY', y) !== null; }).map(function (p) {
      var v = val(p[0], 'EGY', y);
      return fnum(p[1], v, t('تيراجول', 'TJ'), 0, p[0] + ' · ' + pct(v / total * 100, 1));
    });
    var oil = shareOf('TFC_OIL', 'TFC', 'EGY', y);
    return {
      html: figs([fnum(t('الإجمالي ' + y, 'Total ' + y), total, t('تيراجول', 'TJ'), 0, 'TFC')].concat(items)),
      f: 'share = product ÷ TFC × 100\noil products: ' + nf(val('TFC_OIL', 'EGY', y), 0) + ' ÷ ' + nf(total, 0) + ' × 100 = ' + pct(oil, 1),
      as: t('النفط هنا MTOTOIL اللي يشمل الخام والمنتجات مع بعض، بدون تكرار.',
            'Oil here is MTOTOIL, which includes crude and products together, without double counting.'),
      cn: t('سنة ' + y + ' النفط والمنتجات كانوا ' + pct(oil, 1) + ' من الاستهلاك النهائي، والكهرباء ' +
            pct(shareOf('TFC_ELEC', 'TFC', 'EGY', y), 1) + '. يعني معظم الطاقة اللي بتوصل للمستهلك لسه سايلة، والكهرباء حصة أصغر.',
            'In ' + y + ' oil products were ' + pct(oil, 1) + ' of final consumption and electricity ' +
            pct(shareOf('TFC_ELEC', 'TFC', 'EGY', y), 1) + ': most energy reaching consumers is still liquid fuel, with electricity a smaller share.')
    };
  } });

ana({ sec: 'use', inds: ['TFC_ELEC', 'TFC'],
  t: ['الكهربة: نصيب الكهرباء من الاستهلاك النهائي', 'Electrification: electricity\'s share of final consumption'],
  s: ['حصة الكهرباء بين أول سنة متاحة وآخر سنة.', 'Electricity\'s share from the first available year to the latest.'],
  ex: { what: ['بيقسم الكهرباء المستهلكة نهائياً على إجمالي الاستهلاك النهائي.',
               'It divides final electricity consumption by total final consumption.'],
        ana: ['زي ما تلاحظ إن البيت بقى بيشتغل بالكهرباء أكتر من البوتاجاز: نسبة الكهربة بتوضح التحول.',
              'Like noticing the house runs on electricity more than gas: the electrification share shows the shift.'],
        where: ['TFC × ELECTR مقسوم على TFC × TOTAL.',
                'TFC × ELECTR divided by TFC × TOTAL.'],
        why: ['عشان الكهربة هي الطريق الأسهل لنقل الطاقة النظيفة للناس، وحجمها بيقول سرعة التحول.',
              'Because electrification is the easiest route for clean energy to reach people, and its size says how fast the shift is.'] },
  run: function () {
    var f = firstOf('TFC_ELEC', 'EGY'), l = latestOf('TFC_ELEC', 'EGY');
    if (!f || !l) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var s0 = shareOf('TFC_ELEC', 'TFC', 'EGY', f.y), s1 = shareOf('TFC_ELEC', 'TFC', 'EGY', l.y);
    return {
      html: figs([fnum(t('في ' + f.y, 'In ' + f.y), s0, '%', 1, 'TFC_ELEC ÷ TFC'),
                  fnum(t('في ' + l.y, 'In ' + l.y), s1, '%', 1, 'TFC_ELEC ÷ TFC'),
                  fnum(t('الفرق', 'Change'), s1 - s0, t('نقطة مئوية', 'pp'), 1, f.y + '→' + l.y),
                  fv(t('كهرباء ' + l.y, 'Electricity ' + l.y), 'TFC_ELEC', 'EGY', l.y, 0)]),
      f: 'share = TFC_ELEC ÷ TFC × 100\n' + l.y + ': ' + nf(val('TFC_ELEC', 'EGY', l.y), 0) + ' ÷ ' + nf(val('TFC', 'EGY', l.y), 0) + ' × 100 = ' + pct(s1, 1),
      as: t('الكهرباء هنا استهلاك نهائي، مش توليد: مش شاملة الفقد في الشبكة ولا الوقود المستخدم في توليدها.',
            'Electricity here is final consumption, not generation: it excludes network losses and the fuel used to generate it.'),
      cn: t('حصة الكهرباء من الاستهلاك النهائي كانت ' + pct(s0, 1) + ' سنة ' + f.y + ' وبقت ' + pct(s1, 1) + ' سنة ' + l.y +
            '، يعني ' + sgn(s1 - s0, 1) + ' نقطة. الكهربة بتتقدم ببطء نسبي، وده بيفسر ليه استبدال الوقود السائل صعب.',
            'Electricity was ' + pct(s0, 1) + ' of final consumption in ' + f.y + ' and ' + pct(s1, 1) + ' in ' + l.y +
            ', a change of ' + sgn(s1 - s0, 1) + ' points. Electrification is advancing slowly, which explains why replacing liquid fuel is hard.')
    };
  } });
