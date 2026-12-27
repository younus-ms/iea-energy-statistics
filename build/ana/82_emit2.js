/* ============================================================================
   Emissions and comparisons, second pass (93–98)
   ========================================================================== */

ana({ sec: 'emit', inds: ['CO2', 'POP', 'GDPPC', 'ENINT', 'CO2TES'],
  t: ['تحليل كايا: مين المسؤول عن زيادة الانبعاثات', 'Kaya decomposition: what drove the emissions increase'],
  s: ['تفكيك نمو الانبعاثات إلى أربعة عوامل مضروبة في بعض.', 'Breaking emissions growth into four multiplied factors.'],
  ex: { what: ['بيفكك الانبعاثات لأربعة عوامل: عدد السكان، الناتج لكل شخص، الطاقة لكل دولار، والكربون لكل وحدة طاقة. حاصل ضربهم = الانبعاثات.',
               'It splits emissions into four factors: population, output per person, energy per dollar, and carbon per unit of energy. Multiplied together they give emissions.'],
        ana: ['زي ما تحلل زيادة فاتورة البنزين لأربعة أسباب: مشاوير أكتر، عربية أقل كفاءة، سعر أعلى، وطريق أطول. كل عامل بمساهمته.',
              'Like breaking a petrol bill increase into four causes: more trips, a less efficient car, a higher price, a longer route. Each factor with its contribution.'],
        where: ['السكان والناتج من سلسلة المؤشرات، والطاقة والانبعاثات من الأرصدة. الأربعة منشورين أو محسوبين بنفس الطريقة.',
                'Population and output from the indicators series; energy and emissions from the balances. All four are published or computed the same way.'],
        why: ['عشان تعرف أي عامل تكبر معالجته: لو السكان هو المحرك، مفيش سياسة طاقة هتوقف الانبعاثات؛ ولو الكثافة، فيه أمل.',
              'So you know which factor to attack: if population is the driver, no energy policy stops emissions; if intensity is, there is hope.'] },
  run: function () {
    var f = firstOf('CO2', 'EGY'), l = latestOf('CO2', 'EGY');
    if (!f || !l) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var popR = val('POP', 'EGY', l.y) / val('POP', 'EGY', f.y);
    var gpcR = val('GDPPC', 'EGY', l.y) / val('GDPPC', 'EGY', f.y);
    var intR = val('ENINT', 'EGY', l.y) / val('ENINT', 'EGY', f.y);
    var carbR = val('CO2TES', 'EGY', l.y) / val('CO2TES', 'EGY', f.y);
    var totR = l.v / f.v;
    return {
      html: figs([fnum(t('نمو السكان', 'Population growth'), popR, '×', 2, f.y + '→' + l.y),
                  fnum(t('نمو الناتج للفرد', 'Output per person'), gpcR, '×', 2, f.y + '→' + l.y),
                  fnum(t('كثافة الطاقة', 'Energy intensity'), intR, '×', 3, f.y + '→' + l.y),
                  fnum(t('كثافة الكربون', 'Carbon intensity'), carbR, '×', 3, f.y + '→' + l.y),
                  fnum(t('حاصل الضرب', 'Product'), popR * gpcR * intR * carbR, '×', 2, t('لازم يساوي نمو الانبعاثات', 'must equal emissions growth')),
                  fnum(t('نمو الانبعاثات', 'Emissions growth'), totR, '×', 2, nf(f.v, 1) + ' → ' + nf(l.v, 1) + ' Mt')]),
      f: 'CO2 = POP × (GDP ÷ POP) × (TES ÷ GDP) × (CO2 ÷ TES)\n' +
         nf(totR, 2) + ' = ' + nf(popR, 2) + ' × ' + nf(gpcR, 2) + ' × ' + nf(intR, 3) + ' × ' + nf(carbR, 3) +
         '\ncheck: ' + nf(popR * gpcR * intR * carbR, 3) + ' vs actual ' + nf(totR, 3),
      as: t('التفكيك ضربي، فالمساهمة نسبية مش جمع. الناتج للفرد هنا حجم الاقتصاد لكل شخص مش دخل الأسرة، وكثافة الكربون محسوبة على كل الطاقة مش على الكهرباء.',
            'The decomposition is multiplicative, so contributions are relative, not additive. Output per person is the size of the economy per head, not household income, and carbon intensity is per unit of all energy, not electricity.'),
      cn: t('الانبعاثات كبرت ' + nf(totR, 2) + ' مرة بين ' + f.y + ' و' + l.y + '. السكان ضربوا ' + nf(popR, 2) + '، والناتج للفرد ' + nf(gpcR, 2) +
            '، وكثافة الطاقة نزلت لـ' + nf(intR, 2) + ' من قيمتها، وكثافة الكربون فضلت تقريباً زي ما هي (' + nf(carbR, 2) +
            '). يعني الزيادة جاية من حجم الاقتصاد والسكان، والكفاءة مسكت جزء منها بس، ومفيش تحول حقيقي في مزيج الوقود.',
            'Emissions grew ' + nf(totR, 2) + ' times between ' + f.y + ' and ' + l.y + '. Population multiplied by ' + nf(popR, 2) + ', output per person by ' + nf(gpcR, 2) +
            ', energy intensity fell to ' + nf(intR, 2) + ' of its level, and carbon intensity stayed roughly flat (' + nf(carbR, 2) +
            '). The increase comes from the size of the economy and the population; efficiency held back part of it, and there was no real shift in the fuel mix.')
    };
  } });

ana({ sec: 'emit', inds: ['CO2_POWER', 'CO2', 'GEN'],
  t: ['الكهرباء: 38% من الانبعاثات و392 طن لكل جيجاوات ساعة', 'Electricity: 38% of emissions and 392 tonnes per GWh'],
  s: ['حصة الكهرباء من الانبعاثات، وكثافتها لكل وحدة كهرباء.', 'Electricity\'s share of emissions, and its carbon per unit of electricity.'],
  ex: { what: ['بيقسم انبعاثات الكهرباء والحرارة على إجمالي الانبعاثات، ويحسب الانبعاثات لكل جيجاوات ساعة مولّدة.',
               'It divides emissions from electricity and heat by total emissions and computes emissions per GWh generated.'],
        ana: ['زي ما تحسب دخان مدخنة المحطة بالنسبة لدخان البلد كله: النسبة بتقول أولوية العمل.',
              'Like counting a plant chimney against the whole country\'s smoke: the share says where to act first.'],
        where: ['CO2_POWER من تدفق ELECHEAT في سلسلة الانبعاثات، وGEN من إحصاءات الكهرباء.',
                'CO2_POWER from the ELECHEAT flow in the emissions series and GEN from the electricity statistics.'],
        why: ['عشان الكهرباء هي أكبر مصدر انبعاثات مفرد في مصر، وكثافتها هي الرقم اللي بيتحسن لو دخلت متجددة أو محطات أكفأ.',
              'Because electricity is Egypt\'s largest single emissions source, and its intensity is the number that improves when renewables or more efficient plants come in.'] },
  run: function () {
    var l = latestOf('CO2_POWER', 'EGY'), f = firstOf('CO2_POWER', 'EGY');
    if (!l || !f) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var sh = l.v / val('CO2', 'EGY', l.y) * 100, sh0 = f.v / val('CO2', 'EGY', f.y) * 100;
    var inten = l.v * 1e6 / val('GEN', 'EGY', l.y);
    var inten0 = f.v * 1e6 / val('GEN', 'EGY', f.y);
    return {
      html: figs([fv(t('كهرباء ' + l.y, 'Power ' + l.y), 'CO2_POWER', 'EGY', l.y),
                  fnum(t('الحصة ' + l.y, 'Share ' + l.y), sh, '%', 1, t('من الانبعاثات', 'of emissions')),
                  fnum(t('الحصة ' + f.y, 'Share ' + f.y), sh0, '%', 1, t('من الانبعاثات', 'of emissions')),
                  fnum(t('طن/جيجاوات ساعة ' + l.y, 't per GWh ' + l.y), inten, '', 0, t('شدة كربون الكهرباء', 'carbon intensity of power')),
                  fnum(t('طن/جيجاوات ساعة ' + f.y, 't per GWh ' + f.y), inten0, '', 0, t('شدة كربون الكهرباء', 'carbon intensity of power'))]),
      f: 'share = CO2_POWER ÷ CO2 × 100 = ' + nf(l.v, 1) + ' ÷ ' + nf(val('CO2', 'EGY', l.y), 1) + ' × 100 = ' + pct(sh, 1) +
         '\nintensity = CO2_POWER × 1e6 ÷ GEN = ' + nf(l.v * 1e6, 0) + ' ÷ ' + nf(val('GEN', 'EGY', l.y), 0) + ' = ' + nf(inten, 0) + ' t/GWh',
      as: t('انبعاثات الكهرباء والحرارة مع بعض، وفيهم حرارة مبيعة للمصانع. الكثافة محسوبة على التوليد مش على الاستهلاك، فالفقد مش داخل.',
            'These are emissions from electricity and heat together, including heat sold to factories. Intensity is computed on generation, not consumption, so losses are outside.'),
      cn: t('الكهرباء والحرارة بيمثلوا ' + pct(sh, 1) + ' من الانبعاثات سنة ' + l.y + ' بعد ما كانوا ' + pct(sh0, 1) + ' سنة ' + f.y +
            '، وكثافة الكربون ' + nf(inten, 0) + ' طن لكل جيجاوات ساعة. يعني كل تحسين في كفاءة المحطات أو دخول متجددة بيحرك أكبر رقم في المنظومة.',
            'Electricity and heat are ' + pct(sh, 1) + ' of emissions in ' + l.y + ', up from ' + pct(sh0, 1) + ' in ' + f.y +
            ', at ' + nf(inten, 0) + ' tonnes per GWh. Every efficiency gain or new renewable unit moves the largest single number in the system.')
    };
  } });

ana({ sec: 'emit', inds: ['CO2_TRANS', 'CO2', 'TFC_TRANS'],
  t: ['انبعاثات النقل: 30% من الانبعاثات وزيادة 342%', 'Transport emissions: 30% of the total and a 342% increase'],
  s: ['انبعاثات النقل من 1990 لـ2024 وحصتها، ومقارنتها باستهلاك النقل.', 'Transport emissions from 1990 to 2024, their share, and the comparison with transport consumption.'],
  ex: { what: ['بيتابع انبعاثات النقل، ويطلع نسبتها من الإجمالي، ويقارن معدل نموها بمعدل نمو استهلاك النقل نفسه.',
               'It follows transport emissions, their share of the total, and compares their growth with the growth of transport consumption.'],
        ana: ['زي ما تلاحظ إن عربيتك بتاكل بنزين أكتر وبتطلع دخان أكتر بنفس النسبة: النقل هو القطاع اللي انبعاثاته بتكبر مع استهلاكه مباشرة.',
              'Like noticing your car burns more petrol and smokes proportionally more: transport emissions grow directly with its consumption.'],
        where: ['CO2_TRANS من تدفق TOTTRANS في سلسلة الانبعاثات، وTFC_TRANS من أرصدة الطاقة.',
                'CO2_TRANS from the TOTTRANS flow in the emissions series and TFC_TRANS from the energy balances.'],
        why: ['عشان النقل هو أصعب قطاع في إزالة الكربون: مش محطة كبيرة تقدر تحوّلها، لكن ملايين مركبات.',
              'Because transport is the hardest sector to decarbonise: no single big plant can convert it, only millions of vehicles.'] },
  run: function () {
    var l = latestOf('CO2_TRANS', 'EGY'), f = firstOf('CO2_TRANS', 'EGY');
    if (!l || !f) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var sh = l.v / val('CO2', 'EGY', l.y) * 100, sh0 = f.v / val('CO2', 'EGY', f.y) * 100;
    var cT = cagr('CO2_TRANS', 'EGY', f.y, l.y), cE = cagr('TFC_TRANS', 'EGY', f.y, l.y);
    return {
      html: figs([fv(t('النقل ' + f.y, 'Transport ' + f.y), 'CO2_TRANS', 'EGY', f.y),
                  fv(t('النقل ' + l.y, 'Transport ' + l.y), 'CO2_TRANS', 'EGY', l.y),
                  fnum(t('النمو', 'Growth'), (l.v / f.v - 1) * 100, '%', 0, f.y + '→' + l.y),
                  fnum(t('الحصة ' + l.y, 'Share ' + l.y), sh, '%', 1, t('من الانبعاثات', 'of emissions')),
                  fnum(t('الحصة ' + f.y, 'Share ' + f.y), sh0, '%', 1, t('من الانبعاثات', 'of emissions')),
                  fnum(t('نمو الطاقة', 'Energy growth'), cE.ok ? cE.pc : null, '%', 2, t('سنوياً', 'per year'))]),
      f: 'growth = (' + nf(l.v, 1) + ' ÷ ' + nf(f.v, 1) + ' − 1) × 100 = ' + pct((l.v / f.v - 1) * 100, 0) +
         '\nshare = ' + nf(l.v, 1) + ' ÷ ' + nf(val('CO2', 'EGY', l.y), 1) + ' × 100 = ' + pct(sh, 1) +
         '\nemissions CAGR = ' + (cT.ok ? nf(cT.pc, 2) : '—') + '% vs energy CAGR ' + (cE.ok ? nf(cE.pc, 2) : '—') + '%',
      as: t('انبعاثات النقل محسوبة من الوقود اللي اتحرق في القطاع، مش من عدد المركبات. لو النقل الكهربائي كبر، الانبعاثات هتتنقل للكهرباء مش تختفي.',
            'Transport emissions are computed from fuel burned in the sector, not from the number of vehicles. If electric transport grows, emissions move to electricity rather than disappearing.'),
      cn: t('انبعاثات النقل زادت ' + pct((l.v / f.v - 1) * 100, 0) + ' بين ' + f.y + ' و' + l.y + ' وبقت ' + pct(sh, 1) +
            ' من انبعاثات مصر. معدل نموها (' + (cT.ok ? nf(cT.pc, 2) : '—') + '% سنوياً) قريب من نمو استهلاك النقل (' + (cE.ok ? nf(cE.pc, 2) : '—') +
            '%)، يعني مفيش تحسن في كثافة كربون النقل: كل زيادة في الحركة بزيادة انبعاثات بنفس النسبة.',
            'Transport emissions rose ' + pct((l.v / f.v - 1) * 100, 0) + ' between ' + f.y + ' and ' + l.y + ' and are now ' + pct(sh, 1) +
            ' of Egypt\'s emissions. Their growth (' + (cT.ok ? nf(cT.pc, 2) : '—') + '% a year) tracks transport energy growth (' + (cE.ok ? nf(cE.pc, 2) : '—') +
            '%), so the carbon intensity of transport has not improved: each extra trip adds emissions in the same proportion.')
    };
  } });

ana({ sec: 'emit', inds: ['CO2'],
  t: ['الانبعاثات التراكمية: 5,304 مليون طن في 34 سنة', 'Cumulative emissions: 5,304 million tonnes in 34 years'],
  s: ['مجموع الانبعاثات من 1990 لـ2024، ومتوسط السنة، ونصيب الفرد التراكمي.', 'Total emissions from 1990 to 2024, the yearly average, and the cumulative amount per person.'],
  ex: { what: ['بيجمع الانبعاثات السنوية كلها من 1990 لـ2024، ويطلع المتوسط السنوي ونصيب الفرد التراكمي.',
               'It adds every annual emissions figure from 1990 to 2024, then gives the yearly average and the cumulative amount per person.'],
        ana: ['زي ما تجمع فواتير سنة كاملة: الرقم السنوي لوحده بيخفي الحجم الحقيقي اللي اتحمل على المدى الطويل.',
              'Like adding a year of bills: the annual figure hides the real load carried over time.'],
        where: ['مجموع CO2 المنشور لكل سنة من 1990 لـ2024. مفيش أي تقدير لسنين ناقصة لأن كل السنين موجودة.',
                'The sum of published CO2 for every year from 1990 to 2024. No year is estimated because none is missing.'],
        why: ['عشان المناخ بيتأثر بالتراكم مش بالمعدل السنوي: 5.3 مليار طن هي الحجم اللي مصر ساهمت بيه في الغلاف الجوي في الفترة دي.',
              'Because the climate responds to the stock, not the annual rate: 5.3 billion tonnes is what Egypt contributed to the atmosphere over this period.'] },
  run: function () {
    var ys = yearsOf('CO2', 'EGY'), tot = 0, i;
    for (i = 0; i < ys.length; i++) tot += val('CO2', 'EGY', ys[i]);
    var l = latestOf('CO2', 'EGY'), f = firstOf('CO2', 'EGY');
    if (!l) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    var perCap = tot / val('POP', 'EGY', l.y);
    var perCapYear = tot / (l.y - f.y + 1);
    return {
      html: figs([fnum(t('التراكمي ' + f.y + '–' + l.y, 'Cumulative ' + f.y + '–' + l.y), tot, t('ميجاطن', 'MtCO2'), 0, t('مجموع سنوي', 'sum of years')),
                  fnum(t('المتوسط السنوي', 'Yearly average'), perCapYear, t('ميجاطن', 'MtCO2'), 1, ''),
                  fnum(t('نصيب الفرد التراكمي', 'Cumulative per person'), perCap, t('طن', 'tonnes'), 1, t('على سكان آخر سنة', 'on the latest population')),
                  fv(t('آخر سنة', 'Latest year'), 'CO2', 'EGY', l.y),
                  fnum(t('التراكمي ÷ آخر سنة', 'Cumulative ÷ latest year'), tot / l.v, '×', 1, t('كام سنة من معدل اليوم', 'years at today\'s rate'))]),
      f: 'cumulative = Σ CO2(y) for y = ' + f.y + '…' + l.y + ' = ' + nf(tot, 1) + ' MtCO2' +
         '\nyearly average = ' + nf(tot, 1) + ' ÷ ' + (l.y - f.y + 1) + ' = ' + nf(perCapYear, 1) + ' MtCO2' +
         '\nper person = ' + nf(tot, 1) + ' ÷ ' + nf(val('POP', 'EGY', l.y), 2) + ' (million people) = ' + nf(perCap, 1) + ' tonnes',
      as: t('القسمة على سكان آخر سنة مش دقيقة تماماً: الناس اللي انبعثت عنهم الكميات اتغيروا على 34 سنة. الرقم تقريبي للتوضيح، مش قياس.',
            'Dividing by the latest population is not exact: the people behind those emissions changed over 34 years. The per-person figure is indicative, not a measurement.'),
      cn: t('مصر بعثت ' + nf(tot, 0) + ' مليون طن ثاني أكسيد كربون بين ' + f.y + ' و' + l.y + '، بمتوسط ' + nf(perCapYear, 1) +
            ' مليون في السنة. الرقم ده ' + nf(tot / l.v, 1) + ' ضعف انبعاثات سنة ' + l.y + ' لوحدها، وده بيوضح إن الحكم على الأداء المناخي بمعدل سنة واحدة بيخفي أغلب الصورة.',
            'Egypt emitted ' + nf(tot, 0) + ' million tonnes of CO2 between ' + f.y + ' and ' + l.y + ', averaging ' + nf(perCapYear, 1) +
            ' million a year. That is ' + nf(tot / l.v, 1) + ' times the emissions of ' + l.y + ' alone, which shows how judging climate performance by a single year hides most of the picture.')
    };
  } });

ana({ sec: 'cmp', inds: ['TESPC', 'CO2PC', 'ELECPC', 'SHR_REN_GEN', 'ENINT', 'CONVEFF'],
  t: ['مصر مقابل تركيا: نفس الحجم السكاني تقريباً، نتائج مختلفة', 'Egypt against Türkiye: similar population, different results'],
  s: ['ستة مؤشرات جنب بعض للبلدين سنة 2024.', 'Six indicators side by side for the two countries in 2024.'],
  ex: { what: ['بيقارن مصر وتركيا في ستة مؤشرات سنة 2024: نصيب الفرد من الطاقة والانبعاثات والكهرباء، وحصة المتجددة، وكثافة الطاقة، وكفاءة المحطات.',
               'It compares Egypt and Türkiye on six 2024 indicators: energy, emissions and electricity per person, renewable share, energy intensity and plant efficiency.'],
        ana: ['زي ما تقارن مصنعين بنفس عدد العمال: الفرق في التنظيم والتقنية بيبان في الإنتاج، مش في عدد الناس.',
              'Like comparing two factories with the same headcount: the difference shows in output, not in the number of workers.'],
        where: ['نفس اللقطة ونفس السنة لكل مؤشر، والبلدين دولتين مش تجميع.',
                'Same snapshot, same year for each indicator, and both are countries, not aggregates.'],
        why: ['عشان تركيا أقرب مقارنة لمصر من الخليج: عدد سكان قريب، دخل أعلى، ونفس الضغط على الطاقة.',
              'Because Türkiye is a closer comparison for Egypt than the Gulf: similar population, higher income, the same pressure on energy.'] },
  run: function () {
    var codes = [['TESPC', t('طاقة/فرد', 'Energy per person'), 'GJ'], ['CO2PC', t('انبعاثات/فرد', 'Emissions per person'), 't'],
      ['ELECPC', t('كهرباء/فرد', 'Electricity per person'), 'kWh'], ['SHR_REN_GEN', t('متجددة من التوليد', 'Renewables of generation'), '%'],
      ['ENINT', t('كثافة الطاقة', 'Energy intensity'), 'MJ/USD'], ['CONVEFF', t('كفاءة المحولات', 'Plant efficiency'), '%']];
    var rows = codes.map(function (c) {
      var e = val(c[0], 'EGY', 2024), u = val(c[0], 'TUR', 2024);
      return [c[1], nf(e, idec(c[0])), nf(u, idec(c[0])), e !== null && u !== null && u !== 0 ? sgn((e / u - 1) * 100, 0) : '—', c[2]];
    });
    return {
      html: tbl([t('المؤشر', 'Indicator'), t('مصر', 'Egypt'), t('تركيا', 'Türkiye'), t('الفرق %', 'Gap %'), t('الوحدة', 'Unit')], rows, 'peer') +
        '<p class="muted tiny">' + t('كل الأرقام سنة 2024 من نفس اللقطة. الفرق محسوب كنسبة مصر من تركيا ناقص 1.', 'All values are 2024 from the same snapshot. The gap is Egypt against Türkiye minus 1.') + '</p>',
      f: 'gap % = (Egypt ÷ Türkiye − 1) × 100\n' + t('مثال الطاقة للفرد', 'example, energy per person') + ': (' + nf(val('TESPC', 'EGY', 2024), 1) + ' ÷ ' + nf(val('TESPC', 'TUR', 2024), 1) + ' − 1) × 100 = ' + sgn((val('TESPC', 'EGY', 2024) / val('TESPC', 'TUR', 2024) - 1) * 100, 0) + '%',
      as: t('المقارنة على سنة واحدة، ومش بتقول حاجة عن جودة الحياة. تركيا اقتصاد أكبر للفرد، فاستهلاك أعلى متوقع. المهم هو الفرق في الكفاءة والمزيج مش في الحجم.',
            'The comparison is one year and says nothing about quality of life. Türkiye has a larger economy per person, so higher consumption is expected. What matters is the gap in efficiency and mix, not in size.'),
      cn: t('مصر بتستهلك ' + nf(val('TESPC', 'EGY', 2024), 1) + ' جيجاجول للفرد مقابل ' + nf(val('TESPC', 'TUR', 2024), 1) +
            ' في تركيا، وانبعاثاتها للفرد ' + nf(val('CO2PC', 'EGY', 2024), 2) + ' مقابل ' + nf(val('CO2PC', 'TUR', 2024), 2) +
            ' طن. الفرق الأكبر في كفاءة المحطات (' + nf(val('CONVEFF', 'EGY', 2024), 1) + '% مقابل ' + nf(val('CONVEFF', 'TUR', 2024), 1) +
            '%)، وده تحدي تقني مش موارد.',
            'Egypt uses ' + nf(val('TESPC', 'EGY', 2024), 1) + ' GJ per person against ' + nf(val('TESPC', 'TUR', 2024), 1) +
            ' in Türkiye, and emits ' + nf(val('CO2PC', 'EGY', 2024), 2) + ' against ' + nf(val('CO2PC', 'TUR', 2024), 2) +
            ' tonnes per person. The largest gap is plant efficiency (' + nf(val('CONVEFF', 'EGY', 2024), 1) + '% against ' + nf(val('CONVEFF', 'TUR', 2024), 1) +
            '%), which is a technical challenge rather than a resource one.')
    };
  } });

ana({ sec: 'cmp', inds: ['TESPC', 'CO2PC', 'ELECPC', 'ENINT', 'SHR_REN_GEN'],
  t: ['الفجوة عن الوسيط: مصر بتقرب في الكهرباء وبتبعد في الطاقة', 'The gap to the median: closing on electricity, falling behind on energy'],
  s: ['موقع مصر من وسيط 19 دولة سنة 1990 مقابل 2024.', 'Where Egypt sits against the 19-country median in 1990 and in 2024.'],
  ex: { what: ['بيحسب وسيط 19 دولة لكل مؤشر في سنتين، ويقارن نسبة مصر من الوسيط في كل مرة.',
               'It computes the 19-country median for each indicator in two years and compares Egypt\'s ratio to that median each time.'],
        ana: ['زي ما تقارن درجاتك بمتوسط الفصل في سنتين: مش درجتك اللي بتفرق، لكن موقعك من المتوسط.',
              'Like comparing your marks with the class average in two years: your position against the average matters more than the mark itself.'],
        where: ['الوسيط محسوب من الدول الـ19 الحقيقية فقط، والتجميعات مستثناة. نفس المؤشر ونفس السنة لكل دولة.',
                'The median uses the 19 real countries only, with aggregates excluded, each at the same indicator and year.'],
        why: ['عشان الأرقام المطلقة بتكبر مع الوقت في كل الدول: المقارنة بالوسيط هي اللي بتقول إن كانت مصر بتتقدم ولا بتتأخر.',
              'Because absolute numbers grow everywhere over time: only the comparison with the median says whether Egypt is gaining or losing ground.'] },
  run: function () {
    var codes = [['TESPC', t('طاقة/فرد', 'Energy per person')], ['CO2PC', t('انبعاثات/فرد', 'Emissions per person')],
      ['ELECPC', t('كهرباء/فرد', 'Electricity per person')], ['ENINT', t('كثافة الطاقة', 'Energy intensity')],
      ['SHR_REN_GEN', t('متجددة من التوليد', 'Renewables of generation')]];
    var rows = codes.map(function (c) {
      var out = [c[1]];
      [1990, 2024].forEach(function (y) {
        var vals = [], i;
        for (i = 0; i < COUNTRY_REAL.length; i++) { var vv = val(c[0], COUNTRY_REAL[i], y); if (vv !== null) vals.push(vv); }
        var med = median(vals), e = val(c[0], 'EGY', y);
        out.push(nf(med, idec(c[0])));
        out.push(e === null || med === null || !med ? '—' : nf(e / med, 2) + '×');
      });
      return out;
    });
    return {
      html: tbl([t('المؤشر', 'Indicator'), t('وسيط 1990', 'Median 1990'), t('مصر ÷ الوسيط 1990', 'Egypt ÷ median 1990'),
      t('وسيط 2024', 'Median 2024'), t('مصر ÷ الوسيط 2024', 'Egypt ÷ median 2024')], rows, 'peer'),
      f: 'ratio = Egypt ÷ median of the 19 real countries\n' + t('مثال الكهرباء', 'example, electricity') + ': ' + nf(val('ELECPC', 'EGY', 2024), 0) + ' ÷ ' + nf(median(COUNTRY_REAL.map(function (c) { return val('ELECPC', c, 2024); })), 0) + ' = ' + nf(val('ELECPC', 'EGY', 2024) / median(COUNTRY_REAL.map(function (c) { return val('ELECPC', c, 2024); })), 2) + '×',
      as: t('الوسيط مش متوسط: دولة واحدة كبيرة مش بتحركه. المقارنة بنسبة مش بفرق، فمؤشر بنفس الوحدة بيبقى مفهوم عبر السنين.',
            'The median is not the mean: one large country does not move it. The comparison is a ratio rather than a difference, so an indicator stays readable across years.'),
      cn: t('مصر كانت عند ' + nf(val('ELECPC', 'EGY', 1990) / median(COUNTRY_REAL.map(function (c) { return val('ELECPC', c, 1990); })), 2) +
            ' من وسيط الدول في الكهرباء سنة 1990، وبقت ' + nf(val('ELECPC', 'EGY', 2024) / median(COUNTRY_REAL.map(function (c) { return val('ELECPC', c, 2024); })), 2) +
            ' سنة 2024، يعني اقتربت من المتوسط. لكن في الطاقة للفرد نزلت من ' + nf(val('TESPC', 'EGY', 1990) / median(COUNTRY_REAL.map(function (c) { return val('TESPC', c, 1990); })), 2) +
            ' لـ' + nf(val('TESPC', 'EGY', 2024) / median(COUNTRY_REAL.map(function (c) { return val('TESPC', c, 2024); })), 2) +
            '. الكهرباء بتقرب والطاقة الكلية بتبعد، وده يفسر ليه الكهربة هي محور السياسة.',
            'Egypt was at ' + nf(val('ELECPC', 'EGY', 1990) / median(COUNTRY_REAL.map(function (c) { return val('ELECPC', c, 1990); })), 2) +
            ' of the median on electricity in 1990 and ' + nf(val('ELECPC', 'EGY', 2024) / median(COUNTRY_REAL.map(function (c) { return val('ELECPC', c, 2024); })), 2) +
            ' in 2024, so it has moved towards the average. On energy per person it fell from ' + nf(val('TESPC', 'EGY', 1990) / median(COUNTRY_REAL.map(function (c) { return val('TESPC', c, 1990); })), 2) +
            ' to ' + nf(val('TESPC', 'EGY', 2024) / median(COUNTRY_REAL.map(function (c) { return val('TESPC', c, 2024); })), 2) +
            '. Electricity is converging while total energy diverges, which is why electrification sits at the centre of policy.')
    };
  } });
