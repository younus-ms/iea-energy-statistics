/* ============================================================================
   Section 1 — Energy supply (1–9)
   ========================================================================== */
sec('supply', 'الإمداد بالطاقة', 'Energy supply');

ana({ sec: 'supply', inds: ['TES'],
  t: ['إجمالي الإمداد بالطاقة في مصر: من كام لكام', 'Egypt\'s total energy supply: from where to where'],
  s: ['أول رقم منشور وآخر رقم، والفرق، والمتوسط السنوي.', 'The first and last published values, the change, and the yearly average.'],
  ex: { what: ['بيحسب الفرق بين أول وآخر رقم منشور لإجمالي الإمداد في مصر، ويقسمه على عدد السنين.',
               'It computes the difference between Egypt\'s first and last published total energy supply and divides it by the number of years.'],
        ana: ['زي ما تقيس كمية المياه الداخلة لخزان: الرقم بيقول الحجم، والفرق بين سنتين بيقول السرعة.',
              'Like measuring the water entering a tank: the number gives the volume, the difference between two years gives the speed.'],
        where: ['تدفق TES من أرصدة الطاقة العالمية، منتج TOTAL، بمحرك متصفح إحصاءات الطاقة.',
                'Flow TES of the World Energy Balances, product TOTAL, from the Energy Statistics Data Browser API.'],
        why: ['عشان تعرف حجم النمو: الاقتصاد كبر، لكن هل الطاقة كبرت معاه وبنفس السرعة؟',
              'So you know the size of the growth: the economy grew, but did energy grow with it, and at the same speed?'] },
  run: function () {
    var c = chg('TES', 'EGY', 'first', 'latest');
    if (!c.ok) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    return {
      html: figs([fv(t('في ' + c.y0, 'In ' + c.y0), 'TES', 'EGY', c.y0, 0),
                  fv(t('في ' + c.y1, 'In ' + c.y1), 'TES', 'EGY', c.y1, 0),
                  fnum(t('الفرق', 'Change'), c.d, t('تيراجول', 'TJ'), 0, c.y0 + '→' + c.y1),
                  fnum(t('في السنة', 'Per year'), c.d / c.n, t('تيراجول/سنة', 'TJ/year'), 0, '÷ ' + c.n + ' ' + t('سنة', 'years'))]),
      f: 'change = TES(' + c.y1 + ') − TES(' + c.y0 + ') = ' + nf(c.b, 0) + ' − ' + nf(c.a, 0) + ' = ' + nf(c.d, 0) + ' TJ\nper year = ' + nf(c.d, 0) + ' ÷ ' + c.n + ' = ' + nf(c.d / c.n, 0) + ' TJ/year',
      as: t('الرقمين منشورين من الوكالة بنفس التعريف ونفس المنهج، والمتوسط خطي على الفترة كلها.',
            'Both values are published by the IEA under the same definition and method; the average is a straight line across the whole period.'),
      cn: t('إجمالي الإمداد بالطاقة في مصر زاد ' + nf(c.d, 0) + ' تيراجول بين ' + c.y0 + ' و' + c.y1 +
            '، يعني ' + pct((c.b / c.a - 1) * 100, 0) + ' في ' + c.n + ' سنة، بمتوسط ' + nf(c.d / c.n, 0) + ' تيراجول كل سنة. المتوسط ده بيخفي إن النمو كان أسرع في سنين وأبطأ في غيرها.',
            'Egypt\'s total energy supply rose by ' + nf(c.d, 0) + ' TJ between ' + c.y0 + ' and ' + c.y1 +
            ', a change of ' + pct((c.b / c.a - 1) * 100, 0) + ' over ' + c.n + ' years, averaging ' + nf(c.d / c.n, 0) +
            ' TJ a year. That average hides the fact that some years grew faster and others slower.')
    };
  } });

ana({ sec: 'supply', inds: ['TESPC'],
  t: ['نصيب الفرد من الطاقة: مصر مقابل العالم', 'Energy per person: Egypt against the world'],
  s: ['إمداد الطاقة لكل شخص في مصر والعالم، والفرق بينهم.', 'Energy supply per person in Egypt and the world, and the gap between them.'],
  ex: { what: ['بيقسم إجمالي الإمداد على عدد السكان في نفس السنة، ويقارن الرقم المصري بالرقم العالمي.',
               'It divides total energy supply by population in the same year, then compares Egypt\'s number with the world\'s.'],
        ana: ['زي ما تقسم فاتورة الكهرباء على عدد سكان الشقة: الرقم بيقول نصيب الفرد، مش مستوى الرفاهية.',
              'Like dividing the electricity bill by the number of people in the flat: it gives each person\'s share, not their standard of living.'],
        where: ['TES مقسوم على POP، والاتنين من سلسلة المؤشرات في نفس الواجهة البرمجية.',
                'TES divided by POP, both from the indicators series of the same API.'],
        why: ['عشان المقارنة بين دول بحجم سكان مختلف تبقى عادلة: الإجمالي بيخدع، ونصيب الفرد بيقرب الصورة.',
              'So a comparison between countries of very different size is fair: the total misleads, per person gets closer to the picture.'] },
  run: function () {
    var e = latestOf('TESPC', 'EGY'), w = latestOf('TESPC', 'WORLD');
    if (!e || !w) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var c = chg('TESPC', 'EGY', 1990, e.y);
    return {
      html: figs([fv(t('مصر ' + e.y, 'Egypt ' + e.y), 'TESPC', 'EGY', e.y),
                  fv(t('العالم ' + w.y, 'World ' + w.y), 'TESPC', 'WORLD', w.y),
                  fnum(t('الفرق', 'Gap'), e.v - w.v, t('جيجاجول/فرد', 'GJ/person'), 1, t('مصر − العالم', 'Egypt − world')),
                  fnum(t('نسبة مصر من العالم', 'Egypt as share of world'), e.v / w.v * 100, '%', 0, e.y)]),
      f: 'per person = TES ÷ population\nEgypt ' + e.y + ': ' + nf(e.v, 1) + ' GJ/person\nWorld ' + w.y + ': ' + nf(w.v, 1) + ' GJ/person\ngap = ' + nf(e.v, 1) + ' − ' + nf(w.v, 1) + ' = ' + nf(e.v - w.v, 1) + ' GJ/person',
      as: t('السكان هنا نفس السلسلة المستخدمة في كل مؤشرات نصيب الفرد، فالمقارنة متسقة. الرقم مش دخل ولا استهلاك أسري، هو إجمالي طاقة الاقتصاد لكل شخص.',
            'Population here is the same series used in every per-capita indicator, so the comparison is consistent. This is not income or household consumption; it is the whole economy\'s energy per person.'),
      cn: t('مصر بتستخدم ' + nf(e.v, 1) + ' جيجاجول للفرد سنة ' + e.y + '، والعالم ' + nf(w.v, 1) + '. يعني نصيب المصري ' +
            pct(e.v / w.v * 100, 0) + ' من المتوسط العالمي. الرقم ارتفع من ' + nf(c.a, 1) + ' سنة ' + c.y0 + ' لـ' + nf(c.b, 1) +
            '، لكنه لسه أقل من العالم لأن النمو السكاني بياكل جزء كبير من الزيادة.',
            'Egypt used ' + nf(e.v, 1) + ' GJ per person in ' + e.y + ', against a world average of ' + nf(w.v, 1) +
            ': ' + pct(e.v / w.v * 100, 0) + ' of the world figure. It rose from ' + nf(c.a, 1) + ' in ' + c.y0 + ' to ' + nf(c.b, 1) +
            ', but stays below the world because population growth absorbs much of the increase.')
    };
  } });

ana({ sec: 'supply', inds: ['TES_GAS', 'TES_OIL', 'TES_COAL', 'TES_HYDRO', 'TES_SW', 'TES_BIO'],
  t: ['مزيج الإمداد في مصر سنة 2024', 'Egypt\'s supply mix in 2024'],
  s: ['حصة كل مصدر من إجمالي الإمداد في آخر سنة منشورة.', 'Each source\'s share of total energy supply in the latest published year.'],
  ex: { what: ['بيحسب حصة كل نوع طاقة من إجمالي الإمداد في سنة واحدة، ويعرضها جنب بعض.',
               'It computes each energy source\'s share of total supply in one year and puts them side by side.'],
        ana: ['زي ما تفصل مكونات كوب عصير: كل مكوّن بنسبته، والمجموع 100%.',
              'Like separating the ingredients of a glass of juice: each one with its share, adding to 100%.'],
        where: ['من تدفق TES لكل منتج على حدة. المنتجات بتتجمع بدون تكرار: النفط هنا MTOTOIL وهو يشمل الخام والمنتجات.',
                'From flow TES for each product separately. Products are combined without double counting: oil here is MTOTOIL, which already includes crude and products.'],
        why: ['عشان تعرف على إيه الاقتصاد قائم فعلاً، وإيه اللي بيتغير لو مصدر واحد اتأثر.',
              'So you know what the economy actually runs on, and what changes if one source is disrupted.'] },
  run: function () {
    var y = (latestOf('TES', 'EGY') || {}).y;
    if (!y) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var parts = [['TES_GAS', t('غاز', 'Gas')], ['TES_OIL', t('نفط', 'Oil')], ['TES_BIO', t('حيوي ونفايات', 'Biofuels')],
                 ['TES_COAL', t('فحم', 'Coal')], ['TES_HYDRO', t('مائي', 'Hydro')], ['TES_SW', t('شمس ورياح', 'Solar and wind')]];
    var items = parts.map(function (p) { return fv(p[1], p[0], 'EGY', y); });
    var gas = shareOf('TES_GAS', 'TES', 'EGY', y), oil = shareOf('TES_OIL', 'TES', 'EGY', y);
    var ren = val('SH_REN', 'EGY', y);
    return {
      html: figs(items),
      f: 'share = product ÷ TES × 100\ngas = ' + nf(val('TES_GAS', 'EGY', y), 0) + ' ÷ ' + nf(val('TES', 'EGY', y), 0) + ' × 100 = ' + pct(gas, 1) +
         '\noil = ' + nf(val('TES_OIL', 'EGY', y), 0) + ' ÷ ' + nf(val('TES', 'EGY', y), 0) + ' × 100 = ' + pct(oil, 1),
      as: t('الحصص محسوبة على إجمالي الإمداد اللي يشمل صافي واردات الكهرباء (رقم صغير سالب)، فمجموع الحصص المعروضة أقل من 100% بفارق بسيط.',
            'Shares are computed on total energy supply, which includes net electricity imports (a small negative number), so the shares shown add up to slightly under 100%.'),
      cn: t('سنة ' + y + ' الغاز هو أكبر مصدر في مصر بنسبة ' + pct(gas, 1) + '، والنفط ' + pct(oil, 1) +
            '، والمتجددة (مائي وشمس ورياح وحيوي) ' + pct(ren, 1) + '. يعني الاقتصاد المصري بيعتمد على الغاز والنفط مع بعض بنسبة ' +
            pct(gas + oil, 1) + '، وأي تغير في سعر الغاز بيوصل للاقتصاد كله.',
            'In ' + y + ' gas is Egypt\'s largest source at ' + pct(gas, 1) + ', oil at ' + pct(oil, 1) +
            ', and renewables (hydro, solar, wind, biofuels) at ' + pct(ren, 1) + '. Gas and oil together are ' + pct(gas + oil, 1) +
            ' of supply, so a change in the gas price reaches the whole economy.')
    };
  } });

ana({ sec: 'supply', inds: ['SH_GAS', 'SH_OIL', 'SH_REN'],
  t: ['إزاي تغيّر مزيج الإمداد بين 1990 و2024', 'How the supply mix changed between 1990 and 2024'],
  s: ['الحصص في أول وآخر سنة، والفرق بالنقاط المئوية.', 'Shares in the first and last year, and the change in percentage points.'],
  ex: { what: ['بيقارن حصة الغاز والنفط والمتجددة في 1990 بحصتهم في آخر سنة، والفرق بينهم بالنقاط المئوية.',
               'It compares the gas, oil and renewables shares in 1990 with their shares in the latest year, in percentage points.'],
        ana: ['زي ما تقارن شكل طبق أكل قبل وبعد: نفس الطبق، لكن المكونات اتغيرت نسبها.',
              'Like comparing a plate before and after: same plate, but the proportions of the ingredients changed.'],
        where: ['من حصص TES المحسوبة من نفس اللقطة. الفرق بالنقاط المئوية مش بالنسبة المئوية.',
                'From the TES shares computed on the same snapshot. The change is in percentage points, not per cent.'],
        why: ['عشان تعرف هل التغيير جاء من مصدر جديد دخل، ولا من مصدر قديم خرج. الفرق بين الاتنين هو اللي بيحدد أين الخطر.',
              'So you know whether the change came from a new source entering or an old one leaving. That difference decides where the risk sits.'] },
  run: function () {
    var y1 = (latestOf('TES', 'EGY') || {}).y, y0 = 1990;
    var g0 = val('SH_GAS', 'EGY', y0), g1 = val('SH_GAS', 'EGY', y1);
    var o0 = val('SH_OIL', 'EGY', y0), o1 = val('SH_OIL', 'EGY', y1);
    var r0 = (val('TES_HYDRO', 'EGY', y0) + val('TES_SW', 'EGY', y0) + val('TES_BIO', 'EGY', y0)) / val('TES', 'EGY', y0) * 100;
    var r1 = val('SH_REN', 'EGY', y1);
    return {
      html: figs([fnum(t('غاز ' + y0, 'Gas ' + y0), g0, '%', 1, 'SH_GAS'),
                  fnum(t('غاز ' + y1, 'Gas ' + y1), g1, '%', 1, 'SH_GAS'),
                  fnum(t('الفرق', 'Change'), g1 - g0, t('نقطة مئوية', 'pp'), 1, y0 + '→' + y1),
                  fnum(t('نفط ' + y0, 'Oil ' + y0), o0, '%', 1, 'SH_OIL'),
                  fnum(t('نفط ' + y1, 'Oil ' + y1), o1, '%', 1, 'SH_OIL'),
                  fnum(t('الفرق', 'Change'), o1 - o0, t('نقطة مئوية', 'pp'), 1, y0 + '→' + y1),
                  fnum(t('متجددة ' + y0, 'Renewables ' + y0), r0, '%', 1, 'SH_REN'),
                  fnum(t('متجددة ' + y1, 'Renewables ' + y1), r1, '%', 1, 'SH_REN')]),
      f: 'change = share(' + y1 + ') − share(' + y0 + ')  [percentage points]\ngas: ' + nf(g1, 1) + ' − ' + nf(g0, 1) + ' = ' + sgn(g1 - g0, 1) + ' pp\noil: ' + nf(o1, 1) + ' − ' + nf(o0, 1) + ' = ' + sgn(o1 - o0, 1) + ' pp',
      as: t('المقارنة بين سنتين فقط، مش مسار كامل. حصة المتجددة سنة 1990 محسوبة من مكوناتها (مائي + شمس ورياح + حيوي) لأن مؤشر SH_REN المنشور يبدأ 1999. النقاط المئوية مش نسبة: لو حصة اتضاعفت من 20% لـ40% ده +20 نقطة، مش +100%.',
            'The comparison is between two years only, not the whole path. The 1990 renewables share is computed from its components (hydro + solar/wind + biofuels) because the published SH_REN indicator starts in 1999. Percentage points are not per cent: a share doubling from 20% to 40% is +20 points, not +100%.'),
      cn: t('بين ' + y0 + ' و' + y1 + ' حصة الغاز زادت ' + sgn(g1 - g0, 1) + ' نقطة مئوية، والنفط ' + sgn(o1 - o0, 1) +
            ' نقطة، والمتجددة ' + sgn(r1 - r0, 1) + '. التحول الأكبر كان من النفط للغاز، وده بيفسر جزء كبير من انخفاض كثافة الكربون في الطاقة (تحليل 33).',
            'Between ' + y0 + ' and ' + y1 + ' the gas share moved ' + sgn(g1 - g0, 1) + ' points, oil ' + sgn(o1 - o0, 1) +
            ' points and renewables ' + sgn(r1 - r0, 1) + '. The big shift was from oil to gas, which explains much of the fall in the carbon intensity of energy (analysis 33).')
    };
  } });

ana({ sec: 'supply', inds: ['PROD', 'SELFR'],
  t: ['الاكتفاء الذاتي: مصر بتنتج قد إيه من اللي بتستهلكه', 'Self-sufficiency: how much of what Egypt uses it produces'],
  s: ['الإنتاج المحلي كنسبة من الإمداد، وأعلى سنة وأقل سنة.', 'Domestic production as a share of supply, with the best and worst year.'],
  ex: { what: ['بيقسم الإنتاج المحلي على إجمالي الإمداد في كل سنة، ويطلع أعلى وأقل نسبة.',
               'It divides domestic production by total energy supply in every year and finds the highest and lowest ratio.'],
        ana: ['زي ما تقارن محصول أرضك باللي بتشتريه من السوق: النسبة بتقول أنت مستقل ولا معتمد.',
              'Like comparing your own harvest with what you buy at the market: the ratio says whether you are independent or dependent.'],
        where: ['PROD من تدفق INDPROD، وTES من تدفق TES، نفس اللقطة ونفس السنة.',
                'PROD from flow INDPROD and TES from flow TES, same snapshot, same year.'],
        why: ['عشان تعرف هشاشة الإمداد: البلد اللي بينتج أقل من نص اللي بيستهلكه بيتأثر بأي انقطاع في الاستيراد.',
              'So you know how fragile supply is: a country producing less than half of what it uses is exposed to any interruption in imports.'] },
  run: function () {
    var ys = yearsOf('SELFR', 'EGY');
    if (!ys.length) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var best = null, worst = null;
    ys.forEach(function (y) {
      var v = val('SELFR', 'EGY', y);
      if (best === null || v > best.v) best = { y: y, v: v };
      if (worst === null || v < worst.v) worst = { y: y, v: v };
    });
    var last = latestOf('SELFR', 'EGY'), first = firstOf('SELFR', 'EGY');
    return {
      html: figs([fv(t('في ' + first.y, 'In ' + first.y), 'SELFR', 'EGY', first.y),
                  fv(t('في ' + last.y, 'In ' + last.y), 'SELFR', 'EGY', last.y),
                  fnum(t('أعلى سنة', 'Best year'), best.v, '%', 1, String(best.y)),
                  fnum(t('أقل سنة', 'Worst year'), worst.v, '%', 1, String(worst.y)),
                  fv(t('الإنتاج ' + last.y, 'Production ' + last.y), 'PROD', 'EGY', last.y, 0),
                  fv(t('الإمداد ' + last.y, 'Supply ' + last.y), 'TES', 'EGY', last.y, 0)]),
      f: 'self-sufficiency = PROD ÷ TES × 100\n' + last.y + ': ' + nf(val('PROD', 'EGY', last.y), 0) + ' ÷ ' + nf(val('TES', 'EGY', last.y), 0) + ' × 100 = ' + pct(last.v, 1),
      as: t('الإنتاج المحلي هنا طاقة أولية (نفط وغاز ومتجددة) قبل التحويل، فالنسبة بتقيس الاعتماد على الاستيراد مش كفاءة الاستخدام.',
            'Production here is primary energy (oil, gas, renewables) before conversion, so the ratio measures import dependence, not efficiency of use.'),
      cn: t('مصر كانت بتنتج ' + pct(first.v, 1) + ' من احتياجها سنة ' + first.y + '، وبقت ' + pct(last.v, 1) + ' سنة ' + last.y +
            '. أعلى نسبة كانت ' + pct(best.v, 1) + ' سنة ' + best.y + '، وأقلها ' + pct(worst.v, 1) + ' سنة ' + worst.y +
            '. يعني البلد بيتحرك من الاكتفاء للاعتماد على الاستيراد.',
            'Egypt produced ' + pct(first.v, 1) + ' of its needs in ' + first.y + ' and ' + pct(last.v, 1) + ' in ' + last.y +
            '. The best year was ' + pct(best.v, 1) + ' in ' + best.y + ' and the worst ' + pct(worst.v, 1) + ' in ' + worst.y +
            ': the country is moving from self-sufficiency towards import dependence.')
    };
  } });

ana({ sec: 'supply', inds: ['NETIMP', 'IMPDEP'],
  t: ['الاعتماد على الاستيراد: كام تيراجول بنجيبها من بره', 'Import dependence: how many TJ come from outside'],
  s: ['صافي الواردات بالوحدة، وحصتها من الإمداد، وأكبر سنة.', 'Net imports in TJ, their share of supply, and the peak year.'],
  ex: { what: ['بيحسب الواردات ناقص الصادرات، ويقسمها على إجمالي الإمداد.',
               'It computes imports minus exports and divides that by total energy supply.'],
        ana: ['زي ما تحسب صافي اللي بتشتريه من بره بعد ما تبيع: الرقم ده هو الاعتماد الحقيقي.',
              'Like working out your net purchases from outside after what you sell: that is the real dependence.'],
        where: ['تدفقا IMPORTS وEXPORTS، منتج TOTAL، من أرصدة الطاقة.',
                'Flows IMPORTS and EXPORTS, product TOTAL, from the energy balances.'],
        why: ['عشان تعرف حجم التعرض لتقلبات الأسعار والحدود: كل تيراجول مستورد بيتحدد سعره بره.',
              'So you know exposure to price and border shocks: every imported terajoule is priced abroad.'] },
  run: function () {
    var ys = yearsOf('IMPDEP', 'EGY');
    if (!ys.length) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var peak = null;
    ys.forEach(function (y) { var v = val('IMPDEP', 'EGY', y); if (peak === null || v > peak.v) peak = { y: y, v: v }; });
    var last = latestOf('IMPDEP', 'EGY');
    return {
      html: figs([fv(t('صافي الواردات ' + last.y, 'Net imports ' + last.y), 'NETIMP', 'EGY', last.y, 0),
                  fv(t('الحصة ' + last.y, 'Share ' + last.y), 'IMPDEP', 'EGY', last.y),
                  fnum(t('أعلى حصة', 'Peak share'), peak.v, '%', 1, String(peak.y)),
                  fv(t('الإمداد ' + last.y, 'Supply ' + last.y), 'TES', 'EGY', last.y, 0)]),
      f: 'net imports = IMPORTS − EXPORTS = ' + nf(val('NETIMP', 'EGY', last.y), 0) + ' TJ\ndependence = ' + nf(val('NETIMP', 'EGY', last.y), 0) + ' ÷ ' + nf(val('TES', 'EGY', last.y), 0) + ' × 100 = ' + pct(last.v, 1),
      as: t('صافي الواردات ممكن يكون سالب لو البلد مصدّر، وساعتها الحصة سالبة ومعناها اكتفاء مش اعتماد.',
            'Net imports can be negative for an exporter, in which case the share is negative and means surplus, not dependence.'),
      cn: t('مصر استوردت صافياً ' + nf(val('NETIMP', 'EGY', last.y), 0) + ' تيراجول سنة ' + last.y + '، يعني ' + pct(last.v, 1) +
            ' من إجمالي إمدادها. أعلى حصة كانت ' + pct(peak.v, 1) + ' سنة ' + peak.y + '.',
            'Egypt imported ' + nf(val('NETIMP', 'EGY', last.y), 0) + ' TJ net in ' + last.y + ', ' + pct(last.v, 1) +
            ' of its total supply. The peak share was ' + pct(peak.v, 1) + ' in ' + peak.y + '.')
    };
  } });

ana({ sec: 'supply', inds: ['TES'],
  t: ['أكبر سنة وأكبر هبوط سنوي في الإمداد', 'The peak year and the largest one-year fall'],
  s: ['أعلى قيمة، وأكبر فرق سلبي بين سنة واللي قبلها.', 'The highest value and the largest negative step between a year and the one before.'],
  ex: { what: ['بيدور على أعلى قيمة في السلسلة، وأكبر هبوط من سنة لسنة، ويقول السنة اللي حصل فيها.',
               'It finds the highest value in the series and the largest year-on-year fall, naming the year it happened.'],
        ana: ['زي ما تبص على رسم القلب: مش بس المعدل، لكن أكبر هبطة ومتى حصلت.',
              'Like reading a heart trace: not just the average, but the deepest dip and when it happened.'],
        where: ['من سلسلة TES المنشورة لمصر. الهبوط محسوب بين سنتين متتاليتين منشورتين.',
                'From Egypt\'s published TES series. The fall is computed between two consecutive published years.'],
        why: ['عشان سنة فيها هبوط حاد تستاهل سؤال: أزمة؟ انقطاع غاز؟ تغيير في طريقة الحساب؟',
              'So a year with a sharp fall deserves a question: a crisis, a gas cut, or a change in method?'] },
  run: function () {
    var ys = yearsOf('TES', 'EGY');
    if (ys.length < 3) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var peak = null, drop = null;
    ys.forEach(function (y) {
      var v = val('TES', 'EGY', y);
      if (peak === null || v > peak.v) peak = { y: y, v: v };
      var p = val('TES', 'EGY', y - 1);
      if (p !== null) { var d = v - p; if (drop === null || d < drop.d) drop = { y: y, d: d, p: p, v: v }; }
    });
    return {
      html: figs([fnum(t('أعلى سنة', 'Peak year'), peak.v, t('تيراجول', 'TJ'), 0, String(peak.y)),
                  fnum(t('أكبر هبوط', 'Largest fall'), drop.d, t('تيراجول', 'TJ'), 0, String(drop.y - 1) + '→' + drop.y),
                  fnum(t('نسبة الهبوط', 'Fall in per cent'), drop.d / drop.p * 100, '%', 1, String(drop.y)),
                  fnum(t('القيمة قبل الهبوط', 'Value before'), drop.p, t('تيراجول', 'TJ'), 0, String(drop.y - 1))]),
      f: 'largest step down = min over years of [TES(y) − TES(y−1)]\n' + drop.y + ': ' + nf(drop.v, 0) + ' − ' + nf(drop.p, 0) + ' = ' + nf(drop.d, 0) + ' TJ  (' + pct(drop.d / drop.p * 100, 1) + ')',
      as: t('الرقم بيوصف الحركة، مش سببها. السبب ممكن يكون اقتصادي أو سياسي أو تصحيحي في البيانات، والبيانات لوحدها مش بتقول.',
            'The figure describes the movement, not its cause. The cause could be economic, political or a data revision, and the data alone do not say.'),
      cn: t('أعلى إمداد كان ' + nf(peak.v, 0) + ' تيراجول سنة ' + peak.y + '. أكبر هبوط سنوي كان ' + nf(drop.d, 0) +
            ' تيراجول سنة ' + drop.y + ' (' + pct(drop.d / drop.p * 100, 1) + '). سنة زي دي بتستاهل مراجعة الحدث اللي حصل فيها.',
            'Supply peaked at ' + nf(peak.v, 0) + ' TJ in ' + peak.y + '. The largest one-year fall was ' + nf(drop.d, 0) +
            ' TJ in ' + drop.y + ' (' + pct(drop.d / drop.p * 100, 1) + '). A year like that deserves a look at what happened.')
    };
  } });

ana({ sec: 'supply', inds: ['TES', 'PROD_GAS', 'PROD_OIL'],
  t: ['مصر في أفريقيا والعالم: حصة الإمداد', 'Egypt in Africa and the world: its share of supply'],
  s: ['حصة مصر من إمداد القارة والعالم سنة 2024، وإنتاجها من الغاز والنفط.', 'Egypt\'s share of Africa\'s and the world\'s supply in 2024, with its gas and oil output.'],
  ex: { what: ['بيقسم إمداد مصر على إمداد أفريقيا والعالم في نفس السنة.',
               'It divides Egypt\'s supply by Africa\'s and the world\'s supply in the same year.'],
        ana: ['زي ما تعرف وزنك من وزن الفريق كله: النسبة بتقول حجمك في الصورة الكبيرة.',
              'Like your weight as a share of the whole team: the ratio says how big you are in the big picture.'],
        where: ['تجميعات الوكالة نفسها (أفريقيا والعالم) من نفس الواجهة، ومصر دولة مش تجميع.',
                'The IEA\'s own aggregates (Africa, World) from the same API; Egypt is a country, not an aggregate.'],
        why: ['عشان تحط الرقم المصري في مقامه: رقم كبير في بلد صغير مش زي رقم كبير في قارة.',
              'So the Egyptian number sits in its proper scale: a big number in a small country is not the same as in a continent.'] },
  run: function () {
    var y = (latestOf('TES', 'EGY') || {}).y;
    var e = val('TES', 'EGY', y), a = val('TES', 'AFRICA', y), w = val('TES', 'WORLD', y);
    if (e === null || a === null || w === null) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    return {
      html: figs([fnum(t('حصة مصر من أفريقيا', 'Egypt\'s share of Africa'), e / a * 100, '%', 1, y),
                  fnum(t('حصة مصر من العالم', 'Egypt\'s share of the world'), e / w * 100, '%', 2, y),
                  fv(t('إنتاج الغاز ' + y, 'Gas output ' + y), 'PROD_GAS', 'EGY', y, 0),
                  fv(t('إنتاج النفط ' + y, 'Oil output ' + y), 'PROD_OIL', 'EGY', y, 0)]),
      f: 'share = Egypt ÷ aggregate × 100\n' + nf(e, 0) + ' ÷ ' + nf(a, 0) + ' × 100 = ' + pct(e / a * 100, 1) + ' of Africa\n' + nf(e, 0) + ' ÷ ' + nf(w, 0) + ' × 100 = ' + pct(e / w * 100, 2) + ' of the world',
      as: t('التجميعات منشورة من الوكالة نفسها، ومش مجموع محسوب بالإيد. مصر جزء من التجميع، فالحصة محسوبة على أساس إن مصر داخلة في المقام.',
            'The aggregates are published by the IEA itself, not summed by hand. Egypt is part of the aggregate, so the share is computed with Egypt inside the denominator.'),
      cn: t('مصر بتستهلك ' + pct(e / a * 100, 1) + ' من طاقة أفريقيا و' + pct(e / w * 100, 2) +
            ' من طاقة العالم سنة ' + y + '. الحجم ده بيفسر ليه السياسة المصرية في الطاقة بتتأثر بالأسعار العالمية أكتر من دول أصغر.',
            'Egypt uses ' + pct(e / a * 100, 1) + ' of Africa\'s energy and ' + pct(e / w * 100, 2) +
            ' of the world\'s in ' + y + '. That size explains why Egyptian energy policy is exposed to world prices more than smaller countries are.')
    };
  } });

ana({ sec: 'supply', inds: ['PROD_GAS', 'TES_GAS'],
  t: ['الغاز: بننتج قد اللي بنحرقه؟', 'Gas: do we produce as much as we burn?'],
  s: ['إنتاج الغاز مقابل الغاز الداخل للإمداد، والنسبة بينهم.', 'Gas production against gas entering supply, and the ratio between them.'],
  ex: { what: ['بيقسم إنتاج الغاز المحلي على الغاز الداخل للإمداد في نفس السنة. نسبة أقل من 100% معناها استيراد.',
               'It divides domestic gas production by the gas entering supply in the same year. Under 100% means imports.'],
        ana: ['زي ما تقارن إنتاجك من الطماطم باستهلاكك: لو أكلت أكتر من اللي زرعته، الفرق جايب من بره.',
              'Like comparing the tomatoes you grow with the ones you eat: eat more than you grow and the difference came from outside.'],
        where: ['INDPROD × NATGAS وTES × NATGAS، الاتنين من أرصدة الطاقة.',
                'INDPROD × NATGAS and TES × NATGAS, both from the energy balances.'],
        why: ['عشان الغاز هو أكبر مصدر في مصر: أي فجوة بين الإنتاج والاستخدام بتتحول فوراً لفاتورة استيراد.',
              'Because gas is Egypt\'s largest source: any gap between output and use turns immediately into an import bill.'] },
  run: function () {
    var ys = yearsOf('PROD_GAS', 'EGY');
    var last = latestOf('TES_GAS', 'EGY');
    if (!ys.length || !last) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var y = last.y;
    var pr = val('PROD_GAS', 'EGY', y), sup = val('TES_GAS', 'EGY', y);
    var prev = val('PROD_GAS', 'EGY', y - 5);
    return {
      html: figs([fv(t('الإنتاج ' + y, 'Production ' + y), 'PROD_GAS', 'EGY', y, 0),
                  fv(t('الداخل للإمداد ' + y, 'Into supply ' + y), 'TES_GAS', 'EGY', y, 0),
                  fnum(t('النسبة', 'Ratio'), pr / sup * 100, '%', 1, y),
                  fnum(t('الفرق', 'Gap'), sup - pr, t('تيراجول', 'TJ'), 0, y)]),
      f: 'ratio = PROD_GAS ÷ TES_GAS × 100\n' + nf(pr, 0) + ' ÷ ' + nf(sup, 0) + ' × 100 = ' + pct(pr / sup * 100, 1),
      as: t('TES للغاز يشمل الواردات والصادرات والمخزون، فالنسبة دي تقريبية للتوازن: مش كل فرق معناه استيراد فوري، ممكن يكون سحب من المخزون أو تصدير.',
            'TES for gas includes imports, exports and stock changes, so this ratio approximates the balance: not every gap is an immediate import; it could be stock withdrawal or exports.'),
      cn: t('سنة ' + y + ' مصر أنتجت ' + nf(pr, 0) + ' تيراجول غاز واستخدمت ' + nf(sup, 0) + '، يعني ' + pct(pr / sup * 100, 1) +
            ' من احتياجها. الفجوة ' + nf(sup - pr, 0) + ' تيراجول هي اللي بتتحول لاستيراد أو سحب من المخزون.',
            'In ' + y + ' Egypt produced ' + nf(pr, 0) + ' TJ of gas and supplied ' + nf(sup, 0) + ', i.e. ' + pct(pr / sup * 100, 1) +
            ' of its needs. The gap of ' + nf(sup - pr, 0) + ' TJ is what turns into imports or stock withdrawal.')
    };
  } });
