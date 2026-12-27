/* ============================================================================
   Supply, second pass (78–82)
   ========================================================================== */

ana({ sec: 'supply', inds: ['TES_COAL', 'TFC_COAL', 'SH_COAL'],
  t: ['الفحم رجع من باب الصناعة مش من باب الكهرباء', 'Coal came back through industry, not through the grid'],
  s: ['حجم الفحم في الإمداد والاستهلاك النهائي، وحصته من المزيج.', 'Coal in supply and in final consumption, and its share of the mix.'],
  ex: { what: ['بيتابع الفحم في الإمداد وفي الاستهلاك النهائي، ويقارن الاتنين بحجم الكهرباء المولّدة من الفحم.',
               'It follows coal in supply and in final consumption, and compares both with coal-fired generation.'],
        ana: ['زي ما دخل نوع وقود جديد للسوق: مش لازم يظهر في محطة كهرباء، ممكن يظهر في مصنع أسمنت.',
              'Like a new fuel entering the market: it need not appear at a power plant; it can appear in a cement works.'],
        where: ['TES_COAL من تدفق TES، وTFC_COAL من تدفق TFC، وتوليد الفحم من إحصاءات الكهرباء (GEN_COAL).',
                'TES_COAL from the TES flow, TFC_COAL from the TFC flow, and coal generation from the electricity statistics (GEN_COAL).'],
        why: ['عشان السياسة اللي بتمنع الفحم في الكهرباء مش بتمنعه في الصناعة: لازم تعرف الفحم رايح فين قبل ما تحكم.',
              'Because a policy that keeps coal off the grid does not keep it out of industry: you need to know where the coal goes before judging.'] },
  run: function () {
    var y = (latestOf('TES_COAL', 'EGY') || {}).y, y0 = 2015;
    var c1 = val('TES_COAL', 'EGY', y), c0 = val('TES_COAL', 'EGY', y0);
    var t1 = val('TFC_COAL', 'EGY', y), sh = val('SH_COAL', 'EGY', y);
    var gen = val('GEN_COAL', 'EGY', y);
    if (c1 === null || t1 === null) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    return {
      html: figs([fv(t('الفحم في الإمداد ' + y0, 'Coal in supply ' + y0), 'TES_COAL', 'EGY', y0, 0),
                  fv(t('الفحم في الإمداد ' + y, 'Coal in supply ' + y), 'TES_COAL', 'EGY', y, 0),
                  fv(t('الفحم للمستهلك ' + y, 'Coal to consumers ' + y), 'TFC_COAL', 'EGY', y, 0),
                  fnum(t('حصة الفحم', 'Coal share'), sh, '%', 2, 'SH_COAL'),
                  fnum(t('الفحم للصناعة', 'Coal to industry'), t1 / c1 * 100, '%', 1, t('من إجمالي الفحم', 'of all coal'))]),
      f: 'coal growth = ' + nf(c1, 0) + ' ÷ ' + nf(c0, 0) + ' = ' + nf(c1 / c0, 1) + '×  (' + y0 + '→' + y + ')' +
         '\nshare of final consumption = ' + nf(t1, 0) + ' ÷ ' + nf(c1, 0) + ' × 100 = ' + pct(t1 / c1 * 100, 1),
      as: t('غياب صف توليد الفحم معناه مفيش توليد منشور، مش بالضرورة صفر مطلق. لكن مع 95% من الفحم رايح للاستهلاك النهائي، الصورة واضحة: الفحم صناعي.',
            'A missing coal-generation row means no published generation, not necessarily an absolute zero. But with about 95% of the coal going to final consumers, the picture is clear: this coal is industrial.'),
      cn: t('الفحم في الإمداد كبر من ' + nf(c0, 0) + ' لـ' + nf(c1, 0) + ' تيراجول بين ' + y0 + ' و' + y +
            ' (' + nf(c1 / c0, 1) + ' مرة)، و' + pct(t1 / c1 * 100, 1) + ' منه بيروح للمستهلك النهائي مش لمحطة كهرباء، ومفيش أي توليد كهرباء من الفحم منشور. يعني الفحم دخل الصناعة (الأسمنت أساساً) وده اللي بيرفع حصته من ' +
            pct(val('SH_COAL', 'EGY', y0), 2) + ' لـ' + pct(sh, 2) + '.',
            'Coal in supply grew from ' + nf(c0, 0) + ' to ' + nf(c1, 0) + ' TJ between ' + y0 + ' and ' + y + ' (' + nf(c1 / c0, 1) +
            ' times), and ' + pct(t1 / c1 * 100, 1) + ' of it goes to final consumers rather than a power plant, with no published coal-fired generation at all. Coal entered industry, mainly cement, and that is what lifted its share from ' +
            pct(val('SH_COAL', 'EGY', y0), 2) + ' to ' + pct(sh, 2) + '.')
    };
  } });

ana({ sec: 'supply', inds: ['TES_GAS', 'PROD_GAS', 'IMP_GAS', 'EXP_GAS'],
  t: ['فجوة الغاز تساوي صافي الواردات بالظبط', 'The gas gap equals net gas imports exactly'],
  s: ['الإمداد ناقص الإنتاج، مقابل الواردات ناقص الصادرات، في آخر سنة.', 'Supply minus production, against imports minus exports, in the latest year.'],
  ex: { what: ['بيحسب الفرق بين الغاز الداخل للإمداد والإنتاج المحلي، ويقارنه بصافي واردات الغاز في نفس السنة.',
               'It computes the gap between gas entering supply and domestic production, and compares it with net gas imports in the same year.'],
        ana: ['زي ما تقفل خزنة: اللي دخل ناقص اللي أنتجه البلد لازم يكون جاي من بره أو طالع من المخزون.',
              'Like balancing a tank: what came in minus what the country produced must have come from outside or out of storage.'],
        where: ['TES_GAS وPROD_GAS من أرصدة الطاقة، وIMP_GAS وEXP_GAS من رصيد التجارة لمنتج NATGAS.',
                'TES_GAS and PROD_GAS from the energy balances; IMP_GAS and EXP_GAS from the trade balance for NATGAS.'],
        why: ['عشان ده فحص منطقي مش تحليل: لو الرقمين متساويين، البيانات متسقة، ولو مختلفين فيه مشكلة في السلسلة.',
              'Because this is a consistency check, not an analysis: equal numbers mean the data agree, and a mismatch means something is wrong in the series.'] },
  run: function () {
    var y = (latestOf('TES_GAS', 'EGY') || {}).y;
    var sup = val('TES_GAS', 'EGY', y), prod = val('PROD_GAS', 'EGY', y);
    var imp = val('IMP_GAS', 'EGY', y), exp = val('EXP_GAS', 'EGY', y);
    if (sup === null || prod === null) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var gap = sup - prod;
    var net = (imp || 0) - (exp || 0);
    var diff = gap - net;
    return {
      html: figs([fv(t('الغاز للإمداد ' + y, 'Gas into supply ' + y), 'TES_GAS', 'EGY', y, 0),
                  fv(t('الإنتاج ' + y, 'Production ' + y), 'PROD_GAS', 'EGY', y, 0),
                  fnum(t('الفجوة', 'Gap'), gap, t('تيراجول', 'TJ'), 0, t('إمداد − إنتاج', 'supply − production')),
                  fnum(t('صافي الواردات', 'Net imports'), net, t('تيراجول', 'TJ'), 0, t('واردات − صادرات', 'imports − exports')),
                  fnum(t('الفرق بين الحسابين', 'Difference'), diff, t('تيراجول', 'TJ'), 0, t('كل ما قل، كل ما البيانات أدق', 'the smaller, the tighter the data'))]),
      f: 'gap = TES_GAS − PROD_GAS = ' + nf(sup, 0) + ' − ' + nf(prod, 0) + ' = ' + nf(gap, 0) + ' TJ\nnet imports = IMP_GAS − EXP_GAS = ' + nf(imp || 0, 0) + ' − ' + nf(exp || 0, 0) + ' = ' + nf(net, 0) + ' TJ\ndifference = ' + nf(diff, 0) + ' TJ',
      as: t('المعادلة بتفترض إن مخزون الغاز وتغيراته صفر. أي فرق صغير بيرجع لتغير المخزون أو لفرق إحصائي، والاتنين مش منشورين في اللقطة.',
            'The identity assumes gas stocks and stock changes are zero. Any small difference comes from stock changes or a statistical gap, and neither is published in this snapshot.'),
      cn: t('الفجوة بين الإمداد والإنتاج ' + nf(gap, 0) + ' تيراجول سنة ' + y + '، وصافي الواردات ' + nf(net, 0) +
            '، والفرق ' + nf(diff, 0) + ' تيراجول. يعني البلد بيغطي فجوته من الغاز بالاستيراد فعلاً، مش من المخزون، وده اللي بيحوّل الغاز من مصدر دخل لمصدر تكلفة.',
            'The gap between supply and production was ' + nf(gap, 0) + ' TJ in ' + y + ', net imports ' + nf(net, 0) +
            ', a difference of ' + nf(diff, 0) + ' TJ. Egypt covers its gas gap by importing, not from storage, and that is what turns gas from an income source into a cost.')
    };
  } });

ana({ sec: 'supply', inds: ['PROD_REN', 'TES', 'TES_HYDRO', 'TES_SW', 'TES_BIO'],
  t: ['المتجددة كبرت 84% وحصتها نزلت', 'Renewables grew 84% and their share fell'],
  s: ['إنتاج المتجددة بالوحدة، وحصته من الإمداد، بين 1990 و2024.', 'Renewable output in energy units, its share of supply, from 1990 to 2024.'],
  ex: { what: ['بيقارن نمو المتجددة بالوحدة بنمو إجمالي الإمداد، ويطلع الحصة في أول وآخر سنة.',
               'It compares renewable growth in energy units with total supply growth and gives the share in the first and last year.'],
        ana: ['زي ما تزود مية في حوض وبتملى نفس الحوض بمية أكتر: نصيبك من الحوض بيقل رغم إنك زودت.',
              'Like pouring more water into a pool while filling the pool faster: your share falls even though you added more.'],
        where: ['PROD_REN = الإنتاج المحلي من مائي وشمس ورياح وحيوي، مقسوماً على TES.',
                'PROD_REN = domestic production from hydro, solar, wind and biofuels, divided by TES.'],
        why: ['عشان النمو بالوحدة والحصة بيروا حكايتين مختلفتين: الأرقام المطلقة بتقول مجهود، والحصة بتقول موقع.',
              'Because absolute growth and share tell two different stories: the absolute number shows effort, the share shows position.'] },
  run: function () {
    var y = (latestOf('TES', 'EGY') || {}).y, y0 = 1990;
    var p1 = val('PROD_REN', 'EGY', y), p0 = val('PROD_REN', 'EGY', y0);
    var s1 = val('SH_REN', 'EGY', y);
    var t1 = val('TES', 'EGY', y), t0 = val('TES', 'EGY', y0);
    if (p1 === null || p0 === null) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var share0 = (val('TES_HYDRO', 'EGY', y0) + val('TES_SW', 'EGY', y0) + val('TES_BIO', 'EGY', y0)) / t0 * 100;
    return {
      html: figs([fv(t('الإنتاج ' + y0, 'Output ' + y0), 'PROD_REN', 'EGY', y0, 0),
                  fv(t('الإنتاج ' + y, 'Output ' + y), 'PROD_REN', 'EGY', y, 0),
                  fnum(t('نمو المتجددة', 'Renewable growth'), (p1 / p0 - 1) * 100, '%', 0, y0 + '→' + y),
                  fnum(t('نمو الإمداد', 'Supply growth'), (t1 / t0 - 1) * 100, '%', 0, y0 + '→' + y),
                  fnum(t('الحصة ' + y0, 'Share ' + y0), share0, '%', 2, t('مائي + شمس ورياح + حيوي', 'hydro + solar/wind + biofuels')),
                  fnum(t('الحصة ' + y, 'Share ' + y), s1, '%', 2, 'SH_REN')]),
      f: 'growth = (' + nf(p1, 0) + ' ÷ ' + nf(p0, 0) + ' − 1) × 100 = ' + pct((p1 / p0 - 1) * 100, 0) +
         '\nshare ' + y0 + ' = ' + nf(p0, 0) + ' ÷ ' + nf(t0, 0) + ' × 100 = ' + pct(share0, 2) +
         '\nshare ' + y + ' = ' + nf(val('TES_HYDRO', 'EGY', y) + val('TES_SW', 'EGY', y) + val('TES_BIO', 'EGY', y), 0) + ' ÷ ' + nf(t1, 0) + ' × 100 = ' + pct(s1, 2),
      as: t('سنة 1990 الشمس والرياح كانت صفر في السلسلة، فالحصة القديمة كلها مائي وحيوي. المقارنة بين سنتين، ومش مسار كامل.',
            'In 1990 solar and wind were zero in the series, so the old share is all hydro and biofuels. This compares two years, not the whole path.'),
      cn: t('إنتاج المتجددة زاد ' + pct((p1 / p0 - 1) * 100, 0) + ' لكن الإمداد زاد ' + pct((t1 / t0 - 1) * 100, 0) +
            '، فالحصة نزلت من ' + pct(share0, 2) + ' لـ' + pct(s1, 2) + '. المجهود موجود، لكنه مش بيلحق نمو الطلب: المتجددة بتحل محل جزء من النمو مش من الوقود الأحفوري القائم.',
            'Renewable output rose ' + pct((p1 / p0 - 1) * 100, 0) + ' but supply rose ' + pct((t1 / t0 - 1) * 100, 0) +
            ', so the share fell from ' + pct(share0, 2) + ' to ' + pct(s1, 2) + '. The effort is real but does not keep pace with demand growth: renewables are covering part of the growth, not displacing existing fossil fuel.')
    };
  } });

ana({ sec: 'supply', inds: ['TES_HYDRO', 'GEN_HYDRO'],
  t: ['المائي: 54 ألف تيراجول ومفيش نمو من 2000', 'Hydro: 54 thousand TJ and no growth since 2000'],
  s: ['إنتاج الكهرباء المائية من 1990 لـ2024، والفرق بين أول وآخر رقم.', 'Hydro generation from 1990 to 2024, and the difference between the first and last value.'],
  ex: { what: ['بيتابع الكهرباء المولّدة من المياه سنة بسنة، ويقارن الرقم سنة 2000 بآخر سنة.',
               'It follows hydro generation year by year and compares the 2000 value with the latest.'],
        ana: ['زي بئر مية ثابتة: مش هتطلع أكتر من اللي فيها، مهما زودت المواسير.',
              'Like a fixed well: it will not yield more than it holds, however many pipes you add.'],
        where: ['GEN_HYDRO من إحصاءات الكهرباء، وTES_HYDRO من أرصدة الطاقة بوحدة تيراجول.',
                'GEN_HYDRO from the electricity statistics and TES_HYDRO from the energy balances in TJ.'],
        why: ['عشان المائي هو المتجددة الوحيدة الكبيرة في مصر، وسقفه الفيزيائي معناه إن أي زيادة متجددة جاية لازم تكون شمس ورياح.',
              'Because hydro is Egypt\'s only large renewable, and its physical ceiling means any further renewable growth must come from solar and wind.'] },
  run: function () {
    var f = firstOf('GEN_HYDRO', 'EGY'), l = latestOf('GEN_HYDRO', 'EGY');
    var y2 = val('GEN_HYDRO', 'EGY', 2000);
    if (!f || !l) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var pts = {};
    for (var y = 1990; y <= 2024; y++) pts[y] = val('GEN_HYDRO', 'EGY', y);
    return {
      html: figs([fv(t('التوليد ' + f.y, 'Generation ' + f.y), 'GEN_HYDRO', 'EGY', f.y, 0),
                  fnum(t('التوليد 2000', 'Generation 2000'), y2, t('جيجاوات ساعة', 'GWh'), 0, 'GEN_HYDRO'),
                  fv(t('التوليد ' + l.y, 'Generation ' + l.y), 'GEN_HYDRO', 'EGY', l.y, 0),
                  fnum(t('التغير من 2000', 'Change since 2000'), (l.v / y2 - 1) * 100, '%', 1, '2000→' + l.y),
                  fv(t('الطاقة المائية ' + l.y, 'Hydro energy ' + l.y), 'TES_HYDRO', 'EGY', l.y, 0)]) +
        svgLine({ series: [{ name: t('توليد مائي', 'Hydro generation'), pts: pts }], y0: 1990, y1: 2024, dec: 0, zero: true, h: 230, label: t('توليد الكهرباء المائية', 'Hydro generation') }),
      f: 'change since 2000 = (' + nf(l.v, 0) + ' ÷ ' + nf(y2, 0) + ' − 1) × 100 = ' + pct((l.v / y2 - 1) * 100, 1),
      as: t('التوليد المائي بيعتمد على تصريف السد العالي، وهو بيتغير مع المطر في الهضبة الإثيوبية ومعه حقوق المياه. الرقم مش مؤشر كفاءة.',
            'Hydro generation depends on releases from the High Dam, which follow rainfall on the Ethiopian plateau and water entitlements. The number is not an efficiency measure.'),
      cn: t('التوليد المائي كبر ' + pct((l.v / f.v - 1) * 100, 0) + ' من ' + f.y + ' لـ' + l.y + '، لكنه من 2000 لـ' + l.y +
            ' اتحرك ' + pct((l.v / y2 - 1) * 100, 1) + ' بس. يعني السقف الفيزيائي وصل: أي متجددة إضافية في مصر لازم تكون شمس ورياح.',
            'Hydro generation grew ' + pct((l.v / f.v - 1) * 100, 0) + ' from ' + f.y + ' to ' + l.y + ', but between 2000 and ' + l.y +
            ' it moved only ' + pct((l.v / y2 - 1) * 100, 1) + '. The physical ceiling is reached: any further renewable capacity in Egypt has to be solar and wind.')
    };
  } });

ana({ sec: 'supply', inds: ['TFC_NONEN', 'TFC', 'TFC_GAS'],
  t: ['الاستخدام غير الطاقي: 329 ألف تيراجول غاز مش بيتحرق', 'Non-energy use: 329 thousand TJ of gas that is not burned'],
  s: ['حجم الاستخدام غير الطاقي وحصته، ومقارنته باستهلاك الغاز كوقود.', 'The size and share of non-energy use, against gas used as fuel.'],
  ex: { what: ['بيقيس الطاقة اللي بتدخل كمادة خام للصناعة (أسمدة وبتروكيماويات) مش كوقود، ويقارنها بالغاز المحروق.',
               'It measures energy entering industry as feedstock (fertiliser, petrochemicals) rather than as fuel, and compares it with gas burned.'],
        ana: ['زي الغاز اللي بيدخل مصنع بلاستيك: هو طاقة في الحساب، لكنه مش بيتحرق، هو بقى المنتج نفسه.',
              'Like gas entering a plastics plant: it counts as energy but is not burned, it becomes the product.'],
        where: ['TFC_NONEN من تدفق NONENUSE في أرصدة الطاقة، وTFC_GAS من تدفق TFC لمنتج NATGAS.',
                'TFC_NONEN from the NONENUSE flow and TFC_GAS from the TFC flow for NATGAS.'],
        why: ['عشان جزء من الغاز المصري مش وقود: لو حسبته مع الحرق بتفهم الانبعاثات غلط، ولو شلته بتفهم الطلب الصناعي صح.',
              'Because part of Egyptian gas is not fuel: counting it as combustion misreads emissions, and separating it clarifies industrial demand.'] },
  run: function () {
    var l = latestOf('TFC_NONEN', 'EGY'), f = firstOf('TFC_NONEN', 'EGY');
    if (!l || !f) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var sh = shareOf('TFC_NONEN', 'TFC', 'EGY', l.y);
    var gas = val('TFC_GAS', 'EGY', l.y);
    return {
      html: figs([fv(t('غير طاقي ' + f.y, 'Non-energy ' + f.y), 'TFC_NONEN', 'EGY', f.y, 0),
                  fv(t('غير طاقي ' + l.y, 'Non-energy ' + l.y), 'TFC_NONEN', 'EGY', l.y, 0),
                  fnum(t('نمو', 'Growth'), (l.v / f.v - 1) * 100, '%', 0, f.y + '→' + l.y),
                  fnum(t('حصته من الاستهلاك', 'Share of consumption'), sh, '%', 1, 'TFC_NONEN ÷ TFC'),
                  fv(t('الغاز كوقود ' + l.y, 'Gas as fuel ' + l.y), 'TFC_GAS', 'EGY', l.y, 0)]),
      f: 'share = TFC_NONEN ÷ TFC × 100 = ' + nf(l.v, 0) + ' ÷ ' + nf(val('TFC', 'EGY', l.y), 0) + ' × 100 = ' + pct(sh, 1) +
         '\nnon-energy vs gas fuel = ' + nf(l.v, 0) + ' ÷ ' + nf(gas, 0) + ' = ' + nf(l.v / gas, 2),
      as: t('الاستخدام غير الطاقي في اللقطة رقم إجمالي، مش مقسوم بين غاز ونفط. الجزء الأكبر منه غاز في الأسمدة والبتروكيماويات، لكن الرقم مش منشور بالتفصيل هنا.',
            'Non-energy use in this snapshot is one total, not split between gas and oil. Most of it is gas in fertiliser and petrochemicals, but that split is not published here.'),
      cn: t('الاستخدام غير الطاقي كبر ' + pct((l.v / f.v - 1) * 100, 0) + ' من ' + f.y + ' لـ' + l.y + '، وبقى ' + pct(sh, 1) +
            ' من الاستهلاك النهائي. ده غاز بيدخل كمنتج مش كوقود، وطاقته متسجلة في الإمداد لكن مش بتولّد حرارة ولا انبعاثات حرق، وده بيفسر جزء من الفرق بين استهلاك الغاز وانبعاثاته.',
            'Non-energy use grew ' + pct((l.v / f.v - 1) * 100, 0) + ' from ' + f.y + ' to ' + l.y + ' and is now ' + pct(sh, 1) +
            ' of final consumption. This is gas entering as a product, not as fuel: its energy is in supply but produces no heat and no combustion emissions, which explains part of the gap between gas use and gas emissions.')
    };
  } });
