/* ============================================================================
   Section 2 — Electricity (10–18)
   ========================================================================== */
sec('power', 'الكهرباء', 'Electricity');

ana({ sec: 'power', inds: ['GEN', 'GEN_GAS', 'GEN_OIL', 'GEN_HYDRO', 'GEN_PV', 'GEN_WIND'],
  t: ['إزاي مصر بتولّد الكهرباء سنة 2024', 'How Egypt generates electricity in 2024'],
  s: ['توليد كل مصدر بالجيجاوات ساعة وحصته من الإجمالي.', 'Generation by source in GWh and each source\'s share.'],
  ex: { what: ['بيعرض توليد كل مصدر وحصته من إجمالي التوليد في آخر سنة منشورة.',
               'It shows generation by each source and its share of total generation in the latest published year.'],
        ana: ['زي ما تعرف كل محطة في الشبكة بتطلّع كام، وتحطهم جنب بعض.',
              'Like knowing how much each plant on the grid puts out, side by side.'],
        where: ['من سلسلة الكهرباء والحرارة (ELECTRICITYANDHEAT)، تدفق EHINDPROD للفروع وتدفق كل وقود على حدة.',
                'From the electricity and heat series: flow EHINDPROD for the total and each fuel flow separately.'],
        why: ['عشان تعرف الشبكة قائمة على إيه، وإيه أول حاجة بتتأثر لو وقود معين قلّ.',
              'So you know what the grid runs on and which fuel is the first to feel a shortage.'] },
  run: function () {
    var g = latestOf('GEN', 'EGY'); if (!g) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var y = g.y;
    var parts = [['GEN_GAS', t('غاز', 'Gas')], ['GEN_OIL', t('نفط', 'Oil')], ['GEN_HYDRO', t('مائي', 'Hydro')],
                 ['GEN_PV', t('شمسية', 'Solar PV')], ['GEN_WIND', t('رياح', 'Wind')], ['GEN_SOLARTH', t('شمسية حرارية', 'Solar thermal')]];
    var items = parts.filter(function (p) { return val(p[0], 'EGY', y) !== null; }).map(function (p) {
      var v = val(p[0], 'EGY', y);
      return fnum(p[1], v, 'GWh', 0, p[0] + ' · ' + pct(v / g.v * 100, 1));
    });
    var gasSh = shareOf('GEN_GAS', 'GEN', 'EGY', y), renSh = val('SHR_REN_GEN', 'EGY', y);
    return {
      html: figs([fnum(t('إجمالي التوليد', 'Total generation'), g.v, 'GWh', 0, 'GEN · ' + y)].concat(items)),
      f: 'share = source ÷ total × 100\ngas = ' + nf(val('GEN_GAS', 'EGY', y), 0) + ' ÷ ' + nf(g.v, 0) + ' × 100 = ' + pct(gasSh, 1) +
         '\nrenewables = ' + pct(renSh, 1) + ' (hydro + solar + wind + biomass)',
      as: t('التوليد مش الاستهلاك: الاستهلاك النهائي أقل من التوليد بفارق الفقد والاستخدام الذاتي. الفحم والنووي مش ظاهرين لأن مصر مفيش عندها توليد منشور منهم في السنة دي.',
            'Generation is not consumption: final consumption is lower by losses and own use. Coal and nuclear do not appear because Egypt has no published generation from them in that year.'),
      cn: t('سنة ' + y + ' الغاز ولّد ' + pct(gasSh, 1) + ' من كهرباء مصر، والمتجددة ' + pct(renSh, 1) +
            '، والنفط الباقي تقريباً. يعني الشبكة المصرية شبه معتمدة على الغاز، وأي نقص في الغاز بيوصل للنور في البيت مباشرة.',
            'In ' + y + ' gas produced ' + pct(gasSh, 1) + ' of Egypt\'s electricity and renewables ' + pct(renSh, 1) +
            ', with oil making up most of the rest. The grid is close to gas-only, so a gas shortfall reaches the household light directly.')
    };
  } });

ana({ sec: 'power', inds: ['GEN'],
  t: ['نمو توليد الكهرباء: من 41 ألف لـ228 ألف جيجاوات ساعة', 'Generation growth: from 41 thousand to 228 thousand GWh'],
  s: ['التغير الكلي، ومعدل النمو السنوي المركب، ومضاعفات الحجم.', 'The total change, the compound annual rate, and how many times the size grew.'],
  ex: { what: ['بيحسب التغير بين أول وآخر سنة، ومعدل النمو المركب اللي بيوصل من الأول للتاني.',
               'It computes the change between the first and last year, and the compound rate that carries one to the other.'],
        ana: ['زي فايدة مركبة على مدخرات: النمو السنوي الصغير بيبقى رقم ضخم بعد 30 سنة.',
              'Like compound interest on savings: a small annual rate becomes a huge number after 30 years.'],
        where: ['من سلسلة EHINDPROD لمصر، كل سنة منشورة.',
                'From Egypt\'s EHINDPROD series, every published year.'],
        why: ['عشان تعرف سرعة الطلب: الشبكة اللي بتكبر 4% في السنة بتحتاج ضعف الحجم كل 18 سنة.',
              'So you know how fast demand runs: a grid growing 4% a year needs to double every 18 years.'] },
  run: function () {
    var c = cagr('GEN', 'EGY', 'first', 'latest');
    if (!c.ok) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    return {
      html: figs([fv(t('في ' + c.y0, 'In ' + c.y0), 'GEN', 'EGY', c.y0, 0),
                  fv(t('في ' + c.y1, 'In ' + c.y1), 'GEN', 'EGY', c.y1, 0),
                  fnum(t('التغير', 'Change'), c.b - c.a, 'GWh', 0, c.y0 + '→' + c.y1),
                  fnum(t('المعدل السنوي المركب', 'Compound annual rate'), c.pc, '%', 2, c.n + t(' سنة', ' years')),
                  fnum(t('عدد المضاعفات', 'Doublings'), Math.log(c.b / c.a) / Math.LN2, t('مرة', 'times'), 2, 'ln(' + nf(c.b / c.a, 2) + ')/ln2')]),
      f: 'CAGR = (end ÷ start) ^ (1 ÷ years) − 1 = (' + nf(c.b, 0) + ' ÷ ' + nf(c.a, 0) + ') ^ (1 ÷ ' + c.n + ') − 1 = ' + (c.r * 100).toFixed(2) + '%',
      as: t('المعدل المركب بيفترض نمو ثابت، والواقع فيه طفرات: سنوات انقطاع وسنوات بناء محطات كبيرة.',
            'The compound rate assumes steady growth; reality has jumps: years of shortage and years of big plant additions.'),
      cn: t('توليد الكهرباء في مصر كبر من ' + nf(c.a, 0) + ' لـ' + nf(c.b, 0) + ' جيجاوات ساعة بين ' + c.y0 + ' و' + c.y1 +
            '، بمعدل ' + nf(c.pc, 2) + '% في السنة، يعني الحجم اتضاعف ' + nf(Math.log(c.b / c.a) / Math.LN2, 1) + ' مرة.',
            'Egypt\'s generation grew from ' + nf(c.a, 0) + ' to ' + nf(c.b, 0) + ' GWh between ' + c.y0 + ' and ' + c.y1 +
            ', ' + nf(c.pc, 2) + '% a year: the size doubled ' + nf(Math.log(c.b / c.a) / Math.LN2, 1) + ' times.')
    };
  } });

ana({ sec: 'power', inds: ['SHR_REN_GEN'],
  t: ['المتجددة في الكهرباء: صعود بعد هبوط', 'Renewables in electricity: a rise after a fall'],
  s: ['الحصة سنة 1990، وأدنى حصة، والحصة الأخيرة.', 'The 1990 share, the lowest share, and the latest share.'],
  ex: { what: ['بيتتبع حصة المتجددة من التوليد سنة بسنة، ويطلع أول قيمة وأدنى قيمة وآخر قيمة.',
               'It follows the renewables share of generation year by year and picks the first, lowest and latest value.'],
        ana: ['زي ما تلاحظ إن حصتك من الميراث قلت مش لأن الأرض قلت، لكن لأن إخوتك زادوا. الحصة بتقيس النسبة مش الحجم.',
              'Like noticing your share of an inheritance fell not because the land shrank but because the siblings grew. A share measures the ratio, not the size.'],
        where: ['مائي + شمس + رياح + حيوي مقسومة على إجمالي التوليد، من سلسلة الكهرباء.',
                'Hydro + solar + wind + biomass divided by total generation, from the electricity series.'],
        why: ['عشان تفصل بين حاجتين: المتجددة كبرت فعلاً، لكن التوليد الكلي كبر أسرع فالحصة نزلت.',
              'So you separate two things: renewables did grow, but total generation grew faster, so the share fell.'] },
  run: function () {
    var ys = yearsOf('SHR_REN_GEN', 'EGY');
    if (ys.length < 3) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var lo = null;
    ys.forEach(function (y) { var v = val('SHR_REN_GEN', 'EGY', y); if (lo === null || v < lo.v) lo = { y: y, v: v }; });
    var f = firstOf('SHR_REN_GEN', 'EGY'), l = latestOf('SHR_REN_GEN', 'EGY');
    var hydroThen = val('GEN_HYDRO', 'EGY', f.y), genThen = val('GEN', 'EGY', f.y);
    return {
      html: figs([fv(t('في ' + f.y, 'In ' + f.y), 'SHR_REN_GEN', 'EGY', f.y),
                  fnum(t('أدنى حصة', 'Lowest share'), lo.v, '%', 1, String(lo.y)),
                  fv(t('في ' + l.y, 'In ' + l.y), 'SHR_REN_GEN', 'EGY', l.y),
                  fnum(t('الفرق عن الأدنى', 'Recovery from the low'), l.v - lo.v, t('نقطة مئوية', 'pp'), 1, lo.y + '→' + l.y),
                  fnum(t('حصتها سنة ' + f.y, 'Share in ' + f.y), hydroThen / genThen * 100, '%', 1, t('المائي لوحده', 'hydro alone'))]),
      f: 'share = renewable generation ÷ total generation × 100\n' + l.y + ': ' + pct(l.v, 1) + '\nlow ' + lo.y + ': ' + pct(lo.v, 1) + '\nchange = ' + nf(l.v, 1) + ' − ' + nf(lo.v, 1) + ' = ' + sgn(l.v - lo.v, 1) + ' pp',
      as: t('الحصة بتقيس النسبة من التوليد الكلي، فبتنزل لو التوليد الكلي كبر أسرع من المتجددة حتى لو المتجددة نفسها زادت.',
            'The share measures the proportion of total generation, so it falls when total generation grows faster than renewables, even if renewables themselves grew.'),
      cn: t('حصة المتجددة كانت ' + pct(f.v, 1) + ' سنة ' + f.y + ' (معظمها مائي)، ونزلت لأدنى مستوى ' + pct(lo.v, 1) + ' سنة ' + lo.y +
            '، وبقت ' + pct(l.v, 1) + ' سنة ' + l.y + '. الهبوط مكانش تراجع في المتجددة، لكن نمو التوليد الكلي كان أسرع. ' +
            'التحليل اللي بعده بيوضح نمو الشمس والرياح بالأرقام.',
            'The renewables share was ' + pct(f.v, 1) + ' in ' + f.y + ' (mostly hydro), fell to a low of ' + pct(lo.v, 1) + ' in ' + lo.y +
            ' and is ' + pct(l.v, 1) + ' in ' + l.y + '. The fall was not a retreat in renewables; total generation grew faster. ' +
            'The next analysis shows solar and wind growth in numbers.')
    };
  } });

ana({ sec: 'power', inds: ['GEN_PV', 'GEN_WIND'],
  t: ['الشمس والرياح: من صفر تقريباً لـ14 ألف جيجاوات ساعة', 'Solar and wind: from almost nothing to 14 thousand GWh'],
  s: ['أول سنة فيها بيانات، وآخر سنة، والنمو بالمضاعفات.', 'The first year with data, the last year, and the growth in multiples.'],
  ex: { what: ['بيقارن توليد الشمس والرياح مع بعض في أول سنة ظهرت فيها بيانات بآخر سنة منشورة.',
               'It compares combined solar and wind generation in the first year they appear with the latest published year.'],
        ana: ['زي ما تتابع مشروع صغير من أول يوم: النسبة المئوية مش مهمة لما تبدأ من الصفر، المضاعفات هي اللي بتحكي.',
              'Like following a small project from day one: percentages are meaningless when you start from zero, multiples tell the story.'],
        where: ['تدفقا ESOLARPV وEWIND من سلسلة الكهرباء، بيُجمعوا لأنهما مصدرين مختلفين لنفس الناتج.',
                'Flows ESOLARPV and EWIND from the electricity series, added because they are two different sources of the same output.'],
        why: ['عشان تعرف هل التحول حقيقي ولا كلام: الرقم المطلق هو اللي بيقول كام فعلاً، والحصة بتقول بالنسببة لإيه.',
              'So you know whether the shift is real or rhetoric: the absolute number says how much, the share says relative to what.'] },
  run: function () {
    var y0 = null;
    for (var y = Y0; y <= Y1; y++) {
      var a = val('GEN_PV', 'EGY', y), b = val('GEN_WIND', 'EGY', y);
      if ((a !== null && a > 0) || (b !== null && b > 0)) { y0 = y; break; }
    }
    var l = latestOf('GEN', 'EGY');
    if (y0 === null || !l) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var y = l.y;
    var s0 = (val('GEN_PV', 'EGY', y0) || 0) + (val('GEN_WIND', 'EGY', y0) || 0);
    var s1 = (val('GEN_PV', 'EGY', y) || 0) + (val('GEN_WIND', 'EGY', y) || 0);
    return {
      html: figs([fnum(t('سنة ' + y0, 'Year ' + y0), s0, 'GWh', 0, t('شمس + رياح', 'solar + wind')),
                  fv(t('شمسية ' + y, 'Solar PV ' + y), 'GEN_PV', 'EGY', y, 0),
                  fv(t('رياح ' + y, 'Wind ' + y), 'GEN_WIND', 'EGY', y, 0),
                  fnum(t('المجموع ' + y, 'Total ' + y), s1, 'GWh', 0, t('شمس + رياح', 'solar + wind')),
                  fnum(t('حصة من التوليد', 'Share of generation'), s1 / l.v * 100, '%', 1, y)]),
      f: 'growth multiple = ' + nf(s1, 0) + ' ÷ ' + nf(s0, 0) + ' = ' + nf(s1 / s0, 1) + '×\nshare = ' + nf(s1, 0) + ' ÷ ' + nf(l.v, 0) + ' × 100 = ' + pct(s1 / l.v * 100, 1),
      as: t('الشمس والرياح متقطعتين: أرقامهم السنوية بتتأثر بالطقس، فالمقارنة بين سنة وسنة مش لازم تكون اتجاه. الاتجاه بيبان في 5 سنين أو أكتر.',
            'Solar and wind are variable: annual figures depend on weather, so a year-on-year comparison is not necessarily a trend. The trend needs five years or more.'),
      cn: t('الشمس والرياح مع بعض كبروا من ' + nf(s0, 0) + ' جيجاوات ساعة سنة ' + y0 + ' لـ' + nf(s1, 0) + ' سنة ' + y +
            '، يعني ' + nf(s1 / s0, 1) + ' ضعف، وبقوا ' + pct(s1 / l.v * 100, 1) + ' من التوليد. النمو حقيقي، لكنه لسه جزء صغير من الشبكة.',
            'Solar and wind together grew from ' + nf(s0, 0) + ' GWh in ' + y0 + ' to ' + nf(s1, 0) + ' in ' + y +
            ', ' + nf(s1 / s0, 1) + ' times, and are now ' + pct(s1 / l.v * 100, 1) + ' of generation. The growth is real but still a small part of the grid.')
    };
  } });

ana({ sec: 'power', inds: ['ELECPC'],
  t: ['استهلاك الفرد من الكهرباء: مصر مقابل العالم', 'Electricity per person: Egypt against the world'],
  s: ['الاستهلاك النهائي لكل شخص، والفرق عن المتوسط العالمي.', 'Final consumption per person, and the gap to the world average.'],
  ex: { what: ['بيقسم الاستهلاك النهائي للكهرباء على السكان، ويقارن بالعالم.',
               'It divides final electricity consumption by population and compares with the world.'],
        ana: ['زي ما تقارن عدد اللمبات في شقة بشقة تانية: مش مقياس للسعادة، لكنه مقياس لكهربة الحياة اليومية.',
              'Like comparing the number of light bulbs between two flats: not a happiness measure, but a measure of how electrified daily life is.'],
        where: ['FINCONS من سلسلة الكهرباء، والسكان من سلسلة المؤشرات.',
                'FINCONS from the electricity series, population from the indicators series.'],
        why: ['عشان تعرف هل الطلب في مصر لسه في بدايته ولا قرب من سقفه: الفرق عن العالم بيقول فيه مساحة نمو.',
              'So you know whether Egyptian demand is early or near its ceiling: the gap to the world says how much room is left.'] },
  run: function () {
    var e = latestOf('ELECPC', 'EGY'), w = latestOf('ELECPC', 'WORLD');
    if (!e || !w) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var c = cagr('ELECPC', 'EGY', 2000, e.y);
    return {
      html: figs([fv(t('مصر ' + e.y, 'Egypt ' + e.y), 'ELECPC', 'EGY', e.y, 0),
                  fv(t('العالم ' + w.y, 'World ' + w.y), 'ELECPC', 'WORLD', w.y, 0),
                  fnum(t('نسبة مصر من العالم', 'Egypt as share of world'), e.v / w.v * 100, '%', 0, e.y),
                  fnum(t('نمو مصر 2000→' + e.y, 'Egypt growth 2000→' + e.y), c.ok ? c.pc : null, '%', 2, 'CAGR')]),
      f: 'per person = FINCONS (GWh) ÷ population (million) = kWh/person\n' + e.y + ': ' + nf(e.v, 0) + ' kWh/person\nworld: ' + nf(w.v, 0) + ' kWh/person',
      as: t('الاستهلاك النهائي مش التوليد: مش شامل الفقد في الشبكة ولا الاستخدام الذاتي للمحطات.',
            'Final consumption, not generation: it excludes network losses and plants\' own use.'),
      cn: t('المصري بيستهلك ' + nf(e.v, 0) + ' كيلووات ساعة في السنة سنة ' + e.y + '، والعالمي ' + nf(w.v, 0) +
            '. يعني ' + pct(e.v / w.v * 100, 0) + ' من المتوسط العالمي. النمو المصري من 2000 كان ' + nf(c.ok ? c.pc : null, 2) +
            '% في السنة، ولو فضل بنفس المعدل الفرق مع العالم بيقل ببطء.',
            'An Egyptian used ' + nf(e.v, 0) + ' kWh in ' + e.y + ' against a world average of ' + nf(w.v, 0) + ': ' + pct(e.v / w.v * 100, 0) +
            ' of the world figure. Growth since 2000 was ' + nf(c.ok ? c.pc : null, 2) + '% a year, and at that rate the gap closes slowly.')
    };
  } });

ana({ sec: 'power', inds: ['LOSSES', 'TES'],
  t: ['الفقد والاستخدام الذاتي: طاقة بتتولد وبتضيع', 'Losses and own use: energy generated and lost'],
  s: ['حجم الفقد والاستخدام الذاتي، وحصته من الإمداد.', 'The size of own use and losses, and their share of supply.'],
  ex: { what: ['بيجمع الاستخدام الذاتي لمنظومة الطاقة مع فقد النقل والتوزيع، ويقسمهم على الإمداد.',
               'It adds the energy system\'s own use to transmission and distribution losses and divides by supply.'],
        ana: ['زي تسريب في خرطوم مياه: المياه اتدفعت فعلاً، لكنها مش وصلت للحنفية.',
              'Like a leak in a hose: the water was pumped, but it never reached the tap.'],
        where: ['تدفقا OWNUSE وDISTLOSS من أرصدة الطاقة، بإشارة موجبة.',
                'Flows OWNUSE and DISTLOSS from the energy balances, made positive.'],
        why: ['عشان كل تيراجول ضايع لازم يتعوّض بحرق وقود إضافي وانبعاثات إضافية، فالفقد ده فلوس ودخان.',
              'Because every lost terajoule has to be replaced by extra fuel and extra emissions: the loss is money and smoke.'] },
  run: function () {
    var l = latestOf('LOSSES', 'EGY'), t0 = latestOf('TES', 'EGY');
    if (!l || !t0) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var f = firstOf('LOSSES', 'EGY');
    return {
      html: figs([fv(t('الفقد ' + l.y, 'Losses ' + l.y), 'LOSSES', 'EGY', l.y, 0),
                  fnum(t('حصته من الإمداد', 'Share of supply'), l.v / t0.v * 100, '%', 1, l.y),
                  fnum(t('الفقد سنة ' + f.y, 'Losses in ' + f.y), f.v, t('تيراجول', 'TJ'), 0, String(f.y)),
                  fnum(t('الزيادة', 'Increase'), l.v - f.v, t('تيراجول', 'TJ'), 0, f.y + '→' + l.y)]),
      f: 'losses = −(OWNUSE + DISTLOSS)\nshare = ' + nf(l.v, 0) + ' ÷ ' + nf(t0.v, 0) + ' × 100 = ' + pct(l.v / t0.v * 100, 1),
      as: t('الفقد هنا يشمل الاستخدام الذاتي في الحقول والمصافي والمحطات، مش بس أسلاك الكهرباء، فمينفعش يتقارن مباشرة بنسب فقد الشبكة المعلنة.',
            'Losses here include own use in fields, refineries and plants, not just wires, so it cannot be compared directly with published grid loss rates.'),
      cn: t('سنة ' + l.y + ' الفقد والاستخدام الذاتي وصل ' + nf(l.v, 0) + ' تيراجول، يعني ' + pct(l.v / t0.v * 100, 1) +
            ' من إمداد مصر. الرقم زاد ' + nf(l.v - f.v, 0) + ' تيراجول من سنة ' + f.y + '.',
            'In ' + l.y + ' own use and losses reached ' + nf(l.v, 0) + ' TJ, ' + pct(l.v / t0.v * 100, 1) +
            ' of Egypt\'s supply. That is ' + nf(l.v - f.v, 0) + ' TJ more than in ' + f.y + '.')
    };
  } });

ana({ sec: 'power', inds: ['CONVEFF', 'ELECINPUT', 'ELEOUT'],
  t: ['كفاءة تحويل الوقود لكهرباء', 'Fuel-to-electricity conversion efficiency'],
  s: ['الكهرباء الخارجة كنسبة من الوقود الداخل، عبر الزمن.', 'Electricity out as a share of fuel in, over time.'],
  ex: { what: ['بيقسم الكهرباء الخارجة من المحطات (بوحدة الطاقة) على الوقود الداخل ليها.',
               'It divides the electricity leaving the plants (in energy units) by the fuel entering them.'],
        ana: ['زي ما تقيس كفاءة موتور: كام طاقة حركة خرجت من كام لتر بنزين.',
              'Like measuring an engine: how much motion came out of how many litres of petrol.'],
        where: ['MAINELEC من رصيد التحويل: مجموع الوقود الداخل بالسالب، والكهرباء الخارجة بالموجب.',
                'MAINELEC from the transformation balance: fuel in is negative, electricity out is positive.'],
        why: ['عشان كل نقطة كفاءة بتوفر وقود وانبعاثات من غير ما تحتاج محطة جديدة.',
              'Because every point of efficiency saves fuel and emissions without a new plant.'] },
  run: function () {
    var ys = yearsOf('CONVEFF', 'EGY');
    if (ys.length < 3) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var best = null, worst = null;
    ys.forEach(function (y) { var v = val('CONVEFF', 'EGY', y); if (best === null || v > best.v) best = { y: y, v: v }; if (worst === null || v < worst.v) worst = { y: y, v: v }; });
    var l = latestOf('CONVEFF', 'EGY');
    return {
      html: figs([fnum(t('أفضل سنة', 'Best year'), best.v, '%', 1, String(best.y)),
                  fnum(t('أسوأ سنة', 'Worst year'), worst.v, '%', 1, String(worst.y)),
                  fv(t('آخر سنة', 'Latest'), 'CONVEFF', 'EGY', l.y),
                  fv(t('الوقود الداخل ' + l.y, 'Fuel in ' + l.y), 'ELECINPUT', 'EGY', l.y, 0),
                  fv(t('الكهرباء الخارجة ' + l.y, 'Electricity out ' + l.y), 'ELEOUT', 'EGY', l.y, 0)]),
      f: 'efficiency = ELEOUT ÷ ELECINPUT × 100 = ' + nf(val('ELEOUT', 'EGY', l.y), 0) + ' ÷ ' + nf(val('ELECINPUT', 'EGY', l.y), 0) + ' × 100 = ' + pct(l.v, 1),
      as: t('الكفاءة دي للمحطات اللي بتحرق وقود بس. الطاقة المائية والشمس والرياح مش داخلة في المقام لأنها مش وقود، فلو حصتهم كبرت الرقم ده مش بيتحسن تلقائياً.',
            'This efficiency covers fuel-burning plants only. Hydro, solar and wind are not in the denominator because they are not fuel, so a bigger renewable share does not automatically improve this figure.'),
      cn: t('كفاءة التحويل في مصر كانت ' + pct(worst.v, 1) + ' سنة ' + worst.y + ' ووصلت ' + pct(best.v, 1) + ' سنة ' + best.y +
            '، وآخر رقم ' + pct(l.v, 1) + ' سنة ' + l.y + '. التحسن الكبير حصل مع دخول محطات الغاز المركبة، والاستقرار الحالي معناه إن مكاسب الكفاءة من المحطات القائمة شبه خلصت.',
            'Conversion efficiency was ' + pct(worst.v, 1) + ' in ' + worst.y + ', reached ' + pct(best.v, 1) + ' in ' + best.y +
            ' and stands at ' + pct(l.v, 1) + ' in ' + l.y + '. The big gain came with combined-cycle gas plants; the flat line since means the easy efficiency gains from existing plants are mostly used up.')
    };
  } });

ana({ sec: 'power', inds: ['GEN'],
  t: ['سنوات القفزات في توليد الكهرباء', 'The jump years in electricity generation'],
  s: ['أكبر زيادة سنوية وأكبر هبوط سنوي في التوليد.', 'The largest annual increase and the largest annual fall.'],
  ex: { what: ['بيحسب الفرق بين كل سنة واللي قبلها، ويطلع أكبر زيادة وأكبر هبوط.',
               'It computes the year-on-year difference and picks the largest rise and the largest fall.'],
        ana: ['زي ما تبص على رسم بياني للطلبات: القفزة المفاجئة بتقول إن حاجة كبيرة دخلت الخدمة أو خرجت.',
              'Like looking at a demand chart: a sudden jump says something big came online or went offline.'],
        where: ['من سلسلة التوليد السنوية لمصر، سنة بسنة.',
                'From Egypt\'s annual generation series, year by year.'],
        why: ['عشان سنة القفزة بتوضح قرار: محطة دخلت، أو أزمة قطعت الكهرباء.',
              'Because a jump year marks a decision: a plant came online, or a crisis cut supply.'] },
  run: function () {
    var ys = yearsOf('GEN', 'EGY');
    var up = null, down = null;
    ys.forEach(function (y) {
      var p = val('GEN', 'EGY', y - 1), v = val('GEN', 'EGY', y);
      if (p === null || v === null) return;
      var d = v - p;
      if (up === null || d > up.d) up = { y: y, d: d, p: p, v: v };
      if (down === null || d < down.d) down = { y: y, d: d, p: p, v: v };
    });
    if (!up) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    return {
      html: figs([fnum(t('أكبر زيادة', 'Largest rise'), up.d, 'GWh', 0, up.y - 1 + '→' + up.y),
                  fnum(t('نسبتها', 'As per cent'), up.d / up.p * 100, '%', 1, String(up.y)),
                  fnum(t('أكبر هبوط', 'Largest fall'), down.d, 'GWh', 0, down.y - 1 + '→' + down.y),
                  fnum(t('نسبته', 'As per cent'), down.d / down.p * 100, '%', 1, String(down.y))]),
      f: 'step = GEN(y) − GEN(y−1)\nlargest rise: ' + nf(up.v, 0) + ' − ' + nf(up.p, 0) + ' = +' + nf(up.d, 0) + ' GWh (' + up.y + ')\nlargest fall: ' + nf(down.v, 0) + ' − ' + nf(down.p, 0) + ' = ' + nf(down.d, 0) + ' GWh (' + down.y + ')',
      as: t('الزيادة ممكن تكون محطة جديدة، وممكن تكون سنة قبلها كانت شاذة. الأرقام بتقول الحجم، مش السبب.',
            'A rise can be a new plant, or a year before that was itself odd. The numbers give the size, not the cause.'),
      cn: t('أكبر زيادة سنوية في التوليد كانت ' + nf(up.d, 0) + ' جيجاوات ساعة سنة ' + up.y + ' (' + pct(up.d / up.p * 100, 1) +
            ')، وأكبر هبوط ' + nf(down.d, 0) + ' سنة ' + down.y + '.',
            'The largest one-year rise in generation was ' + nf(up.d, 0) + ' GWh in ' + up.y + ' (' + pct(up.d / up.p * 100, 1) +
            '), and the largest fall ' + nf(down.d, 0) + ' in ' + down.y + '.')
    };
  } });

ana({ sec: 'power', inds: ['ELECIMP', 'ELECEXP'],
  t: ['الكهرباء عبر الحدود: واردات وصادرات', 'Electricity across the border: imports and exports'],
  s: ['الواردات والصادرات وصافي التبادل في آخر سنة.', 'Imports, exports and the net exchange in the latest year.'],
  ex: { what: ['بيعرض الكهرباء المستوردة والمصدّرة والفرق بينهم في آخر سنة منشورة.',
               'It shows imported and exported electricity and the difference in the latest published year.'],
        ana: ['زي ما تشتري كهرباء من جارك في وقت الذروة وتبيعه في وقت تاني: الرصيد هو اللي بيهم.',
              'Like buying power from a neighbour at peak and selling at another time: the balance is what matters.'],
        where: ['تدفقا IMPORTS وEXPORTS في سلسلة الكهرباء، بالجيجاوات ساعة.',
                'Flows IMPORTS and EXPORTS in the electricity series, in GWh.'],
        why: ['عشان التبادل مع الجيران بديل أرخص من محطة جديدة، لكنه مرتبط بعلاقة سياسية.',
              'Because trade with neighbours is cheaper than a new plant, but it depends on a political relationship.'] },
  run: function () {
    var i = latestOf('ELECIMP', 'EGY'), e = latestOf('ELECEXP', 'EGY');
    if (!i && !e) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var y = i ? i.y : e.y;
    var iv = val('ELECIMP', 'EGY', y) || 0, ev = val('ELECEXP', 'EGY', y) || 0;
    var g = val('GEN', 'EGY', y);
    return {
      html: figs([fnum(t('واردات ' + y, 'Imports ' + y), iv, 'GWh', 0, 'ELECIMP'),
                  fnum(t('صادرات ' + y, 'Exports ' + y), ev, 'GWh', 0, 'ELECEXP'),
                  fnum(t('الصافي', 'Net'), iv - ev, 'GWh', 0, y),
                  fnum(t('كنسبة من التوليد', 'As share of generation'), g ? (iv - ev) / g * 100 : null, '%', 2, y)]),
      f: 'net = imports − exports = ' + nf(iv, 0) + ' − ' + nf(ev, 0) + ' = ' + nf(iv - ev, 0) + ' GWh',
      as: t('الواردات والصادرات هنا كهرباء فقط، مش وقود. الرقم ممكن يتغير سنوياً حسب توفر الغاز والطلب.',
            'These are electricity flows only, not fuel. The figure can swing year to year with gas availability and demand.'),
      cn: t('سنة ' + y + ' مصر استوردت ' + nf(iv, 0) + ' جيجاوات ساعة من الكهرباء وصدّرت ' + nf(ev, 0) +
            '، يعني صافي ' + nf(iv - ev, 0) + ' جيجاوات ساعة، وهي نسبة صغيرة من التوليد. يعني الشبكة المصرية شبه مستقلة، والتبادل تفاصيل مش عمود فقري.',
            'In ' + y + ' Egypt imported ' + nf(iv, 0) + ' GWh and exported ' + nf(ev, 0) + ', a net ' + nf(iv - ev, 0) +
            ' GWh: a small share of generation. The Egyptian grid is close to self-contained, and trade is a detail rather than a backbone.')
    };
  } });

ana({ sec: 'power', inds: ['GEN', 'ELECCONS'],
  t: ['من التوليد للاستهلاك: فين بيروح الفرق', 'From generation to consumption: where the difference goes'],
  s: ['التوليد، والاستهلاك النهائي، والفرق بينهم كنسبة.', 'Generation, final consumption, and the difference as a share.'],
  ex: { what: ['بيقارن الكهرباء المولّدة بالكهرباء اللي وصلت للمستهلكين فعلاً في نفس السنة.',
               'It compares electricity generated with electricity that actually reached consumers in the same year.'],
        ana: ['زي ما تقارن كمية اللبن اللي خرجت من المزرعة باللي وصل للبيت: الفرق في الطريق.',
              'Like comparing the milk that left the farm with what reached the house: the difference is on the way.'],
        where: ['GEN وELECCONS من سلسلة الكهرباء، والاتنين بنفس الوحدة.',
                'GEN and ELECCONS from the electricity series, both in the same unit.'],
        why: ['عشان تعرف حجم الفقد في الشبكة والاستخدام الذاتي، وهو أول مكان للتحسين قبل بناء محطات.',
              'So you know the size of network losses and own use, which is the first place to improve before building plants.'] },
  run: function () {
    var g = latestOf('GEN', 'EGY'), c = latestOf('ELECCONS', 'EGY');
    if (!g || !c) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var y = Math.min(g.y, c.y);
    var gv = val('GEN', 'EGY', y), cv = val('ELECCONS', 'EGY', y);
    return {
      html: figs([fnum(t('التوليد ' + y, 'Generation ' + y), gv, 'GWh', 0, 'GEN'),
                  fnum(t('الاستهلاك النهائي ' + y, 'Final consumption ' + y), cv, 'GWh', 0, 'ELECCONS'),
                  fnum(t('الفرق', 'Difference'), gv - cv, 'GWh', 0, y),
                  fnum(t('نسبة الفرق', 'Difference as share'), (gv - cv) / gv * 100, '%', 1, y)]),
      f: 'difference = GEN − ELECCONS = ' + nf(gv, 0) + ' − ' + nf(cv, 0) + ' = ' + nf(gv - cv, 0) + ' GWh\nshare = ' + nf(gv - cv, 0) + ' ÷ ' + nf(gv, 0) + ' × 100 = ' + pct((gv - cv) / gv * 100, 1),
      as: t('الفرق يشمل فقد الشبكة والاستخدام الذاتي للمحطات، وكمان فرق بين استيراد وتصدير الكهرباء. مش كله فقد.',
            'The difference covers network losses and plants\' own use, plus the net of imports and exports. It is not all loss.'),
      cn: t('سنة ' + y + ' الفرق بين التوليد والاستهلاك النهائي كان ' + nf(gv - cv, 0) + ' جيجاوات ساعة، يعني ' +
            pct((gv - cv) / gv * 100, 1) + ' من التوليد. كل نقطة من الفرق دي وقود محروق من غير فايدة.',
            'In ' + y + ' the gap between generation and final consumption was ' + nf(gv - cv, 0) + ' GWh, ' +
            pct((gv - cv) / gv * 100, 1) + ' of generation. Every point of that gap is fuel burned for nothing.')
    };
  } });
