/* ============================================================================
   Section 6 — Forward (46–52)
   ========================================================================== */
sec('fwd', 'إلى الأمام', 'Forward');

function projAt(code, cty, to, span) {
  var l = latestOf(code, cty);
  if (!l) return null;
  var from = Math.max(Y0, l.y - (span || 14));
  var c = cagr(code, cty, from, l.y);
  if (!c.ok) return null;
  var n = to - l.y;
  return { base: l, rate: c, n: n, value: l.v * Math.pow(1 + c.r, n) };
}

ana({ sec: 'fwd', inds: ['TES'],
  t: ['إسقاط الإمداد لسنة 2035', 'Projecting supply to 2035'],
  s: ['آخر رقم مقاس، المعدل التاريخي، والقيمة في 2035.', 'The last measured value, the historical rate, and the 2035 value.'],
  ex: { what: ['بياخد آخر رقم مقاس ويطبّق عليه معدل النمو التاريخي لآخر 14 سنة لحد 2035.',
               'It takes the last measured value and applies the growth rate of the last 14 years up to 2035.'],
        ana: ['زي ما تحسب إيجار سنين قدام على زيادة سنوية معروفة: الرقم مفيد للتخطيط، مش نبوءة.',
              'Like projecting rent forward at a known annual increase: useful for planning, not a prophecy.'],
        where: ['TES المنشور، ومعدل النمو المركب المحسوب منه. الرقم الناتج إسقاط مش منشور من الوكالة.',
                'Published TES and the compound rate computed from it. The result is a projection, not an IEA figure.'],
        why: ['عشان تعرف حجم البنية اللي هتحتاجها: لو الإمداد وصل الرقم ده، لازم محطات وشبكات بحجمه.',
              'So you know the size of the infrastructure needed: if supply reaches that number, plants and grids must match it.'] },
  run: function () {
    var p = projAt('TES', 'EGY', 2035, 14);
    if (!p) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    return {
      html: figs([fv(t('آخر مقاس ' + p.base.y, 'Last measured ' + p.base.y), 'TES', 'EGY', p.base.y, 0),
                  fnum(t('المعدل التاريخي', 'Historical rate'), p.rate.pc, '%', 2, p.rate.y0 + '→' + p.rate.y1 + ' CAGR'),
                  fnum(t('إسقاط 2035', 'Projection 2035'), p.value, t('تيراجول', 'TJ'), 0, t('إسقاط', 'projection')),
                  fnum(t('الزيادة عن آخر مقاس', 'Increase over last measured'), p.value - p.base.v, t('تيراجول', 'TJ'), 0, '')]),
      f: 'projection = ' + nf(p.base.v, 0) + ' × (1 + ' + p.rate.r.toFixed(4) + ') ^ ' + p.n + ' = ' + nf(p.value, 0) + ' TJ\nrate = (' + nf(p.rate.b, 0) + ' ÷ ' + nf(p.rate.a, 0) + ') ^ (1 ÷ ' + p.rate.n + ') − 1 = ' + p.rate.pc.toFixed(2) + '%',
      as: t('المعدل ثابت، والواقع فيه تغيرات في السياسة والسعر والتكنولوجيا. الرقم ده سيناريو "لو كل حاجة فضلت زي ما هي"، مش توقع.',
            'The rate is held constant; reality has policy, price and technology changes. This is a "if everything stays as it is" scenario, not a forecast.'),
      cn: t('لو الإمداد كمل بنفس معدل ' + nf(p.rate.pc, 2) + '% في السنة، هيوصل ' + nf(p.value, 0) + ' تيراجول سنة 2035، ' +
            'زيادة ' + nf(p.value - p.base.v, 0) + ' تيراجول عن ' + p.base.y + '. ده حجم البنية التحتية المطلوبة لو مفيش تغيير في الكفاءة.',
            'At the same ' + nf(p.rate.pc, 2) + '% a year, supply reaches ' + nf(p.value, 0) + ' TJ in 2035, ' +
            nf(p.value - p.base.v, 0) + ' TJ above ' + p.base.y + '. That is the infrastructure scale required if efficiency does not change.')
    };
  } });

ana({ sec: 'fwd', inds: ['GEN'],
  t: ['إسقاط توليد الكهرباء ومحطات إضافية مطلوبة', 'Projecting generation and the extra plants needed'],
  s: ['التوليد في 2035، والزيادة المطلوبة بالميجاوات لو اشتغلت بنفس الحمل.', 'Generation in 2035 and the extra capacity implied.'],
  ex: { what: ['بيسقط التوليد لمعدل تاريخي، ويحوّل الزيادة السنوية لقدرة بالميجاوات على أساس معامل حمل 50%.',
               'It projects generation at the historical rate and converts the yearly increase into megawatts at a 50% capacity factor.'],
        ana: ['زي ما تحوّل عدد ساعات تشغيل مولد لقدرته: نفس الطاقة ممكن تطلع من مولد صغير شغال كتير أو كبير شغال قليل.',
              'Like converting generator running hours into capacity: the same energy can come from a small unit running long or a big one running short.'],
        where: ['GEN المنشور، والتحويل رياضي بمعامل حمل معلن (50%)، مش رقم من الوكالة.',
                'Published GEN, converted arithmetically with a stated 50% capacity factor: not an IEA figure.'],
        why: ['عشان تعرف حجم الاستثمار: كل جيجاوات ساعة زيادة معناها محطات لازم تتبني أو كفاءة تتحسن.',
              'So you know the investment scale: every extra GWh means plants to build or efficiency to gain.'] },
  run: function () {
    var p = projAt('GEN', 'EGY', 2035, 14);
    if (!p) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var addedGWh = p.value - p.base.v;
    var mw = addedGWh * 1000 / (8760 * 0.5);
    return {
      html: figs([fv(t('آخر مقاس ' + p.base.y, 'Last measured ' + p.base.y), 'GEN', 'EGY', p.base.y, 0),
                  fnum(t('إسقاط 2035', 'Projection 2035'), p.value, 'GWh', 0, t('إسقاط', 'projection')),
                  fnum(t('الزيادة', 'Increase'), addedGWh, 'GWh', 0, ''),
                  fnum(t('قدرة مطلوبة بمعامل حمل 50%', 'Capacity at 50% load factor'), mw, 'MW', 0, t('حساب', 'arithmetic'))]),
      f: 'projection = ' + nf(p.base.v, 0) + ' × (1 + ' + p.rate.r.toFixed(4) + ') ^ ' + p.n + ' = ' + nf(p.value, 0) + ' GWh\ncapacity = ' + nf(addedGWh, 0) + ' GWh × 1000 ÷ (8760 × 0.5) = ' + nf(mw, 0) + ' MW',
      as: t('معامل الحمل 50% افتراض حسابي معلن، مش قياس. لو الحمل أعلى، القدرة المطلوبة أقل، والعكس.',
            'The 50% load factor is a stated arithmetic assumption, not a measurement. Higher load means less capacity needed, and the reverse.'),
      cn: t('الزيادة المتوقعة في التوليد ' + nf(addedGWh, 0) + ' جيجاوات ساعة تعادل نحو ' + nf(mw, 0) +
            ' ميجاوات قدرة لو اشتغلت بنص الوقت. ده حجم الاستثمار اللي السياسة لازم تخطط له.',
            'The expected generation increase of ' + nf(addedGWh, 0) + ' GWh equals about ' + nf(mw, 0) +
            ' MW of capacity running half the time. That is the investment scale policy has to plan for.')
    };
  } });

ana({ sec: 'fwd', inds: ['SHR_REN_GEN'],
  t: ['إيه المعدل المطلوب للمتجددة عشان توصل 42% سنة 2030', 'The rate renewables need to reach 42% by 2030'],
  s: ['المعدل السنوي المطلوب من آخر رقم مقاس لهدف 42% في 2030.', 'The annual rate needed from the last measured value to a 42% target in 2030.'],
  ex: { what: ['بيحسب المعدل المركب المطلوب عشان الحصة توصل 42% سنة 2030 بداية من آخر رقم مقاس.',
               'It computes the compound rate needed for the share to reach 42% in 2030 from the last measured value.'],
        ana: ['زي ما تسأل: لو عايز أوصل 100 كيلو في ساعة، لازم أمشي بسرعة كام؟',
              'Like asking: to cover 100 km in an hour, how fast must I go?'],
        where: ['آخر رقم منشور لحصة المتجددة، والهدف 42% رقم سياسي مصري معلن، مش رقم الوكالة.',
                'The last published renewables share; the 42% target is a stated Egyptian policy figure, not an IEA number.'],
        why: ['عشان تحوّل هدف سياسي لرقم تنفيذي: النسبة المطلوبة كل سنة بتقول هل الهدف واقعي ولا محتاج تسريع.',
              'So a policy target becomes an execution number: the annual rate says whether the target is realistic or needs acceleration.'] },
  run: function () {
    var l = latestOf('SHR_REN_GEN', 'EGY');
    if (!l) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var target = 42, horizon = 2030, n = horizon - l.y;
    var need = Math.pow(target / l.v, 1 / n) - 1;
    var hist = cagr('SHR_REN_GEN', 'EGY', 2015, l.y);
    return {
      html: figs([fv(t('آخر مقاس ' + l.y, 'Last measured ' + l.y), 'SHR_REN_GEN', 'EGY', l.y),
                  fnum(t('الهدف 2030', 'Target 2030'), target, '%', 0, t('هدف سياسي', 'policy target')),
                  fnum(t('المعدل المطلوب', 'Required rate'), need * 100, '%', 1, t('في السنة', 'per year')),
                  fnum(t('المعدل التاريخي', 'Historical rate'), hist.ok ? hist.pc : null, '%', 2, '2015→' + l.y)]),
      f: 'required = (' + target + ' ÷ ' + nf(l.v, 1) + ') ^ (1 ÷ ' + n + ') − 1 = ' + (need * 100).toFixed(2) + '% / year\nhistorical: ' + (hist.ok ? hist.pc.toFixed(2) + '% / year' : '—'),
      as: t('الحساب على الحصة نفسها، مش على كمية الكهرباء: لو التوليد الكلي كبر، الحصة ممكن تنزل حتى لو المتجددة زادت. الرقم بيقول السرعة المطلوبة للحصة، مش للكمية.',
            'The calculation is on the share, not on the volume: if total generation grows, the share can fall even when renewables rise. The number gives the speed needed for the share, not the volume.'),
      cn: t('عشان الحصة توصل 42% سنة 2030 بداية من ' + pct(l.v, 1) + ' سنة ' + l.y + '، محتاجة تكبر ' + nf(need * 100, 1) +
            '% في السنة. المعدل التاريخي كان ' + nf(hist.ok ? hist.pc : null, 2) + '%. الفرق بين الرقمين هو حجم التسريع المطلوب.',
            'To reach 42% in 2030 from ' + pct(l.v, 1) + ' in ' + l.y + ', the share must grow ' + nf(need * 100, 1) +
            '% a year. The historical rate was ' + nf(hist.ok ? hist.pc : null, 2) + '%. The difference is the acceleration required.')
    };
  } });

ana({ sec: 'fwd', inds: ['CO2', 'CO2PC'],
  t: ['إسقاط الانبعاثات لسنة 2035 وانبعاثات الفرد', 'Projecting emissions to 2035 and per person'],
  s: ['الانبعاثات في 2035، وانبعاثات الفرد لو السكان كملوا بنفس المعدل.', 'Emissions in 2035, and per-person emissions if population keeps its rate.'],
  ex: { what: ['بيسقط الانبعاثات والسكان كل واحد بمعدله التاريخي، ويقسم الناتج.',
               'It projects emissions and population each at its historical rate, then divides one by the other.'],
        ana: ['زي ما تحسب نصيب كل فرد من فاتورة كبيرة بعد ما تعرف الفاتورة هتكبر قد إيه والناس هيزيدوا قد إيه.',
              'Like working out each person\'s share of a big bill once you know how much the bill and the household will grow.'],
        where: ['CO2 وPOP المنشورين، ومعدلاتهم المحسوبة. الناتج إسقاط رياضي.',
                'Published CO2 and POP with their computed rates. The result is an arithmetic projection.'],
        why: ['عشان تعرف هل انبعاثات الفرد هتقل ولا هتزيد، وده الرقم اللي بيتقارن بين الدول.',
              'So you know whether per-person emissions fall or rise, and that is the number compared between countries.'] },
  run: function () {
    var pc = projAt('CO2', 'EGY', 2035, 14), pp = projAt('POP', 'EGY', 2035, 14);
    if (!pc || !pp) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var per = pc.value / pp.value;
    return {
      html: figs([fv(t('آخر مقاس ' + pc.base.y, 'Last measured ' + pc.base.y), 'CO2', 'EGY', pc.base.y),
                  fnum(t('إسقاط الانبعاثات 2035', 'Emissions 2035'), pc.value, t('ميجاطن', 'Mt'), 1, t('إسقاط', 'projection')),
                  fnum(t('إسقاط السكان 2035', 'Population 2035'), pp.value, t('مليون', 'million'), 1, t('إسقاط', 'projection')),
                  fnum(t('انبعاثات الفرد 2035', 'CO2 per person 2035'), per, t('طن/فرد', 't/person'), 2, t('قسمة', 'division'))]),
      f: 'emissions 2035 = ' + nf(pc.base.v, 1) + ' × (1 + ' + pc.rate.r.toFixed(4) + ') ^ ' + pc.n + ' = ' + nf(pc.value, 1) + ' Mt\npopulation 2035 = ' + nf(pp.base.v, 2) + ' × (1 + ' + pp.rate.r.toFixed(4) + ') ^ ' + pp.n + ' = ' + nf(pp.value, 1) + ' million\nper person = ' + nf(pc.value, 1) + ' ÷ ' + nf(pp.value, 1) + ' = ' + nf(per, 2),
      as: t('المعدلين ثابتين، ومفيش تغيير في مزيج الطاقة. لو الغاز حل محل الفحم أو المتجددة كبرت، الرقم ينزل من غير ما الاستهلاك ينزل.',
            'Both rates are held constant and the energy mix does not change. If gas replaces coal or renewables grow, the number falls without consumption falling.'),
      cn: t('لو المعدلات كملت زي ما هي، الانبعاثات هتوصل ' + nf(pc.value, 1) + ' مليون طن سنة 2035، وانبعاثات الفرد ' +
            nf(per, 2) + ' طن مقابل ' + nf(pc.base.v / pp.base.v, 2) + ' سنة ' + pc.base.y + '.',
            'If the rates hold, emissions reach ' + nf(pc.value, 1) + ' Mt in 2035 and per-person emissions ' + nf(per, 2) +
            ' tonnes against ' + nf(pc.base.v / pp.base.v, 2) + ' in ' + pc.base.y + '.')
    };
  } });

ana({ sec: 'fwd', inds: ['TES'],
  t: ['حساسية الإسقاط: إيه اللي يحصل لو المعدل اتغير نقطة', 'Sensitivity: what one point of rate does'],
  s: ['إسقاط 2035 بثلاثة معدلات: التاريخي، وأقل بنقطة، وأعلى بنقطة.', 'The 2035 projection at three rates: historical, one point lower, one point higher.'],
  ex: { what: ['بيعيد نفس الإسقاط ثلاث مرات بمعدلات مختلفة بفارق نقطة مئوية واحدة.',
               'It repeats the same projection three times with rates one percentage point apart.'],
        ana: ['زي ما تجرب طريق بسنتين مختلفتين: الفرق بيبان في الوصول مش في أول كيلومتر.',
              'Like trying two speeds on a trip: the difference shows at arrival, not in the first kilometre.'],
        where: ['آخر رقم منشور، ومعدلات حسابية. مفيش سيناريو منشور من الوكالة هنا.',
                'Last published value and arithmetic rates; no IEA published scenario is used.'],
        why: ['عشان تعرف حجم أثر سياسة: نقطة واحدة في السنة بتفرق قد إيه بعد 10 سنين.',
              'So you know the weight of policy: how much one point a year matters after ten years.'] },
  run: function () {
    var p = projAt('TES', 'EGY', 2035, 14);
    if (!p) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var r = p.rate.r, b = p.base.v, n = p.n;
    var lo = b * Math.pow(1 + r - 0.01, n), mid = b * Math.pow(1 + r, n), hi = b * Math.pow(1 + r + 0.01, n);
    var rows = [[t('أقل بنقطة', 'One point lower'), pct((r - 0.01) * 100, 1), nf(lo, 0), nf(lo - mid, 0)],
                [t('التاريخي', 'Historical'), pct(r * 100, 1), nf(mid, 0), '0'],
                [t('أعلى بنقطة', 'One point higher'), pct((r + 0.01) * 100, 1), nf(hi, 0), sgn(hi - mid, 0)]];
    return {
      html: tbl([t('السيناريو', 'Scenario'), t('المعدل', 'Rate'), t('إسقاط 2035 (تيراجول)', '2035 projection (TJ)'), t('الفرق عن التاريخي', 'Gap to historical')], rows, 'sens'),
      f: 'value = ' + nf(b, 0) + ' × (1 + rate) ^ ' + n + '\nlow: ' + nf(b, 0) + ' × (1 + ' + (r - 0.01).toFixed(4) + ') ^ ' + n + ' = ' + nf(lo, 0) + '\nhigh: ' + nf(b, 0) + ' × (1 + ' + (r + 0.01).toFixed(4) + ') ^ ' + n + ' = ' + nf(hi, 0),
      as: t('الفرق بين السيناريوهين ' + nf(hi - lo, 0) + ' تيراجول، وده أكبر من إمداد دولة صغيرة زي الأردن سنة 2024. الفرق ده مش تفصيلة.',
            'The gap between the low and high scenarios is ' + nf(hi - lo, 0) + ' TJ, more than the whole supply of a small country such as Jordan in 2024. That is not a detail.'),
      cn: t('نقطة مئوية واحدة في السنة بتعمل فرق ' + nf(hi - lo, 0) + ' تيراجول سنة 2035 بين السيناريو الأقل والأعلى. ' +
            'ده معناه إن قرار الكفاءة أو النمو السنوي أهم من أي إجراء لمرة واحدة.',
            'One percentage point a year makes a ' + nf(hi - lo, 0) + ' TJ difference in 2035 between the low and high cases. ' +
            'The efficiency or growth decision matters more than any one-off measure.')
    };
  } });

ana({ sec: 'fwd', inds: ['SH_GAS', 'TES_GAS'],
  t: ['الغاز في 2035: حصة ثابتة ولا اتجاه مستمر', 'Gas in 2035: fixed share or continued trend'],
  s: ['حصة الغاز الآن، والاتجاه من 1990، والقيمتان في 2035.', 'The gas share now, its trend since 1990, and both 2035 values.'],
  ex: { what: ['بيقارن نتيجتين: حصة الغاز تفضل زي ما هي، أو تكمل بنفس اتجاهها التاريخي.',
               'It compares two outcomes: the gas share staying where it is, or continuing its historical trend.'],
        ana: ['زي ما تسأل: هل هفضل أشتري نفس الكمية، ولا الحصة اللي بتزيد كل سنة هتكمل؟',
              'Like asking: will I keep buying the same amount, or does the share that rises every year keep rising?'],
        where: ['TES_GAS وTES المنشورين، ومعدلاتهم المحسوبة. النتيجتين إسقاط.',
                'Published TES_GAS and TES with their computed rates. Both outcomes are projections.'],
        why: ['عشان الحصة الثابتة والاتجاه المستمر بيرسموا صورتين مختلفتين تماماً للإمداد المستقبلي.',
              'Because a fixed share and a continuing trend draw completely different pictures of future supply.'] },
  run: function () {
    var l = latestOf('SH_GAS', 'EGY'), pg = projAt('TES_GAS', 'EGY', 2035, 14), pt = projAt('TES', 'EGY', 2035, 14);
    if (!l || !pg || !pt) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var fixedShare = l.v / 100 * pt.value;
    var trend = val('SH_GAS', 'EGY', 1990);
    var trendRate = Math.pow(l.v / trend, 1 / (l.y - 1990)) - 1;
    var trendShare = l.v * Math.pow(1 + trendRate, 2035 - l.y);
    return {
      html: figs([fv(t('حصة الغاز ' + l.y, 'Gas share ' + l.y), 'SH_GAS', 'EGY', l.y),
                  fnum(t('حصة ثابتة 2035', 'Fixed share 2035'), fixedShare, t('تيراجول', 'TJ'), 0, pct(l.v, 1) + ' × ' + nf(pt.value, 0)),
                  fnum(t('حصة بالاتجاه 2035', 'Trend share 2035'), trendShare, '%', 1, '1990→' + l.y + ' CAGR ' + nf(trendRate * 100, 2) + '%'),
                  fnum(t('الفرق', 'Difference'), trendShare - l.v, t('نقطة مئوية', 'pp'), 1, '')]),
      f: 'fixed: ' + pct(l.v, 1) + ' × ' + nf(pt.value, 0) + ' = ' + nf(fixedShare, 0) + ' TJ\ntrend share = ' + nf(l.v, 1) + ' × (1 + ' + trendRate.toFixed(4) + ') ^ ' + (2035 - l.y) + ' = ' + nf(trendShare, 1) + '%',
      as: t('الاتجاه المستمر ممكن يوصل لقيم مستحيلة (أكبر من 100% أو سالبة) لو كمل طويل، وده نفسه دليل إن الاتجاه مش خط مستقيم.',
            'A continued trend can reach impossible values (above 100% or negative) if pushed far enough, which itself shows the trend is not a straight line.'),
      cn: t('لو الحصة فضلت ' + pct(l.v, 1) + '، الغاز في 2035 يبقى ' + nf(fixedShare, 0) + ' تيراجول. لو الاتجاه كمل، الحصة تبقى ' +
            pct(trendShare, 1) + '. الفرق ' + sgn(trendShare - l.v, 1) + ' نقطة هو الفرق بين سيناريو تثبيت وسيناريو استمرار.',
            'At a fixed ' + pct(l.v, 1) + ' share, gas in 2035 is ' + nf(fixedShare, 0) + ' TJ. On the trend, the share becomes ' +
            pct(trendShare, 1) + ': a difference of ' + sgn(trendShare - l.v, 1) + ' points between holding and continuing.')
    };
  } });

ana({ sec: 'fwd', inds: ['GASPRICE', 'TES_OIL'],
  t: ['سعر البنزين والاستهلاك: اللي البيانات مش بتقوله', 'Petrol price and consumption: what the data do not say'],
  s: ['مقارنة اتجاه السعر واتجاه استهلاك النفط، مع تنبيه على الحدود.', 'The price path against oil consumption, with a plain limit statement.'],
  ex: { what: ['بيعرض سعر البنزين واستهلاك النفط جنب بعض، ويحسب ارتباطهم، ويقول صريح إن ده مش دليل سبب.',
               'It shows the petrol price and oil consumption side by side, computes their correlation, and says plainly that this is not proof of cause.'],
        ana: ['زي ما تلاحظ إن الناس بتشتري مظلات أكتر في الشتا: الارتباط موجود، لكن المظلة مش سبب المطر.',
              'Like noticing people buy more umbrellas in winter: the link exists, but the umbrella does not cause the rain.'],
        where: ['GASPRICE من سلسلة الأسعار (تبدأ 2015 لمصر)، وTFC_OIL من أرصدة الطاقة.',
                'GASPRICE from the price series (starts 2015 for Egypt) and TFC_OIL from the energy balances.'],
        why: ['عشان تفصل بين اللي البيانات بتقدر تقوله واللي محتاج دراسة تانية: السعر عامل واحد من عوامل كتير.',
              'So you separate what the data can say from what needs another study: price is one factor among many.'] },
  run: function () {
    var ys = yearsOf('GASPRICE', 'EGY');
    if (!ys.length) return { html: note(t('مفيش بيانات أسعار لمصر.', 'No price data for Egypt.')) };
    var pairs = ys.map(function (y) { return [val('GASPRICE', 'EGY', y), val('TFC_OIL', 'EGY', y)]; });
    var p = pearson(pairs);
    var f = firstOf('GASPRICE', 'EGY'), l = latestOf('GASPRICE', 'EGY');
    return {
      html: figs([fv(t('السعر ' + f.y, 'Price ' + f.y), 'GASPRICE', 'EGY', f.y, 3),
                  fv(t('السعر ' + l.y, 'Price ' + l.y), 'GASPRICE', 'EGY', l.y, 3),
                  fnum(t('ارتباط السعر بالاستهلاك', 'Price-consumption correlation'), p.ok ? p.r : null, '', 2, 'n = ' + p.n),
                  fnum(t('عدد سنين الأسعار', 'Years with prices'), ys.length, '', 0, f.y + '→' + l.y)]),
      f: 'r = correlation between GASPRICE and TFC_OIL over ' + p.n + ' common years = ' + (p.ok ? nf(p.r, 3) : '—'),
      as: t('الأسعار بالدولار والسنة قصيرة (10 سنين)، والاستهلاك بيتأثر بالدعم والدخل وعدد السكان والبدائل. الارتباط مش بيقيس أي من دول.',
            'Prices are in dollars and the series is short (10 years), while consumption responds to subsidies, income, population and substitutes. The correlation measures none of those.'),
      cn: t('الارتباط بين سعر البنزين واستهلاك النفط ' + (p.ok ? nf(p.r, 2) : '—') + ' على ' + p.n + ' سنة. ' +
            'ده مش دليل إن السعر هو اللي بيحرك الاستهلاك، ولا العكس: الرقم بيوصف حركة متزامنة، والسبب محتاج دراسة تانية.',
            'The correlation between the petrol price and oil consumption is ' + (p.ok ? nf(p.r, 2) : '—') + ' over ' + p.n +
            ' years. That is not evidence that price drives consumption or the reverse: it describes simultaneous movement, and the cause needs another study.')
    };
  } });
