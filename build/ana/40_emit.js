/* ============================================================================
   Section 4 — Emissions (28–36)
   ========================================================================== */
sec('emit', 'الانبعاثات', 'Emissions');

ana({ sec: 'emit', inds: ['CO2'],
  t: ['انبعاثات مصر: من 78 لـ236 مليون طن', 'Egypt\'s emissions: from 78 to 236 million tonnes'],
  s: ['التغير بين أول وآخر سنة، والمعدل السنوي، ونصيب كل سنة.', 'The change from first to last year, the annual rate, and the yearly share.'],
  ex: { what: ['بيحسب تغير الانبعاثات من أول سنة منشورة لآخر سنة، ومعدل النمو المركب.',
               'It computes the change in emissions from the first published year to the last, and the compound rate.'],
        ana: ['زي ما تقيس كمية الدخان الخارجة من مدخنة مصنع على مدى 30 سنة: الشكل أهم من رقم سنة واحدة.',
              'Like measuring the smoke from a factory chimney over 30 years: the shape matters more than one year\'s number.'],
        where: ['تدفق CO2FUEL منتج TOTAL من سلسلة الانبعاثات، محسوب من أرصدة الطاقة بمنهجية IPCC 2006.',
                'Flow CO2FUEL, product TOTAL, from the emissions series, computed from the energy balances with the 2006 IPCC guidelines.'],
        why: ['عشان ده الرقم اللي بتتفاوض عليه الدول، وفهم مساره بيقول هل الاتجاه بيقل ولا لسه صاعد.',
              'Because this is the number countries negotiate over; its path says whether the trend is falling or still rising.'] },
  run: function () {
    var c = cagr('CO2', 'EGY', 'first', 'latest');
    if (!c.ok) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    return {
      html: figs([fv(t('في ' + c.y0, 'In ' + c.y0), 'CO2', 'EGY', c.y0),
                  fv(t('في ' + c.y1, 'In ' + c.y1), 'CO2', 'EGY', c.y1),
                  fnum(t('التغير', 'Change'), c.b - c.a, t('ميجاطن', 'MtCO2'), 1, c.y0 + '→' + c.y1),
                  fnum(t('المعدل السنوي', 'Annual rate'), c.pc, '%', 2, c.n + t(' سنة', ' years') + ' CAGR')]),
      f: 'CAGR = (' + nf(c.b, 1) + ' ÷ ' + nf(c.a, 1) + ') ^ (1 ÷ ' + c.n + ') − 1 = ' + (c.r * 100).toFixed(2) + '%',
      as: t('الانبعاثات محسوبة من كمية الوقود المحروق، مش مقاسة من محطات قياس، فبتعتمد على دقة بيانات الطاقة نفسها.',
            'Emissions are computed from fuel burned, not measured by monitors, so they depend on the accuracy of the energy data themselves.'),
      cn: t('انبعاثات مصر زادت من ' + nf(c.a, 1) + ' لـ' + nf(c.b, 1) + ' مليون طن بين ' + c.y0 + ' و' + c.y1 +
            '، يعني ' + pct((c.b / c.a - 1) * 100, 0) + '، بمعدل ' + nf(c.pc, 2) + '% في السنة. النمو أسرع من نمو السكان، فانبعاثات الفرد زادت كمان.',
            'Egypt\'s emissions rose from ' + nf(c.a, 1) + ' to ' + nf(c.b, 1) + ' Mt between ' + c.y0 + ' and ' + c.y1 +
            ', ' + pct((c.b / c.a - 1) * 100, 0) + ', at ' + nf(c.pc, 2) + '% a year. Growth outpaced population, so emissions per person rose too.')
    };
  } });

ana({ sec: 'emit', inds: ['CO2PC'],
  t: ['انبعاثات الفرد: مصر والعالم', 'Emissions per person: Egypt and the world'],
  s: ['الطن لكل فرد في مصر والعالم، والفرق.', 'Tonnes per person in Egypt and the world, and the gap.'],
  ex: { what: ['بيقسم الانبعاثات على السكان في نفس السنة، ويقارن بالعالم.',
               'It divides emissions by population in the same year and compares with the world.'],
        ana: ['زي ما تقسم فاتورة الكهرباء على السكان: رقم متوسط، مش بيقول مين استهلك أكتر.',
              'Like dividing the electricity bill by the population: an average that does not say who used more.'],
        where: ['CO2 مقسوم على POP، والاتنين من نفس اللقطة.',
                'CO2 divided by POP, both from the same snapshot.'],
        why: ['عشان المقارنة الدولية بتتعمل بانبعاثات الفرد، مش بالإجمالي، وده اللي بيحدد موقع مصر في التفاوض.',
              'Because international comparison runs on per-person emissions, not totals, and that sets Egypt\'s negotiating position.'] },
  run: function () {
    var e = latestOf('CO2PC', 'EGY'), w = latestOf('CO2PC', 'WORLD');
    if (!e || !w) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var c = chg('CO2PC', 'EGY', 1990, e.y);
    return {
      html: figs([fv(t('مصر ' + e.y, 'Egypt ' + e.y), 'CO2PC', 'EGY', e.y),
                  fv(t('العالم ' + w.y, 'World ' + w.y), 'CO2PC', 'WORLD', w.y),
                  fnum(t('نسبة مصر من العالم', 'Egypt as share of world'), e.v / w.v * 100, '%', 0, e.y),
                  fnum(t('تغير مصر 1990→' + e.y, 'Egypt change 1990→' + e.y), c.ok ? c.d : null, t('طن/فرد', 't/person'), 2, '')]),
      f: 'per person = CO2 (Mt) ÷ population (million)\n' + e.y + ': ' + nf(e.v, 2) + ' t/person\nworld: ' + nf(w.v, 2) + ' t/person',
      as: t('المتوسط بيخفي التوزيع: الفرد اللي بيركب عربية خاصة أكتر من اللي بيمشي، والرقم واحد للكل.',
            'The average hides the distribution: someone driving a car emits more than someone walking, and the figure is one number for all.'),
      cn: t('المصري بينبعث منه ' + nf(e.v, 2) + ' طن في السنة، والعالمي ' + nf(w.v, 2) + ' طن، يعني ' + pct(e.v / w.v * 100, 0) +
            ' من المتوسط العالمي. الرقم ده أقل من العالم بكتير، وده بيفسر موقف مصر في المفاوضات.',
            'An Egyptian emits ' + nf(e.v, 2) + ' tonnes a year against a world average of ' + nf(w.v, 2) + ': ' + pct(e.v / w.v * 100, 0) +
            ' of the world figure. That is far below the world, which explains Egypt\'s position in negotiations.')
    };
  } });

ana({ sec: 'emit', inds: ['CO2_GAS', 'CO2_OIL', 'CO2_COAL'],
  t: ['الانبعاثات جاية من أي وقود', 'Which fuel the emissions come from'],
  s: ['حصة كل وقود من إجمالي الانبعاثات في آخر سنة.', 'Each fuel\'s share of total emissions in the latest year.'],
  ex: { what: ['بيعرض انبعاثات حرق الغاز والنفط والفحم وحصة كل واحد.',
               'It shows emissions from burning gas, oil and coal, and each one\'s share.'],
        ana: ['زي ما تعرف الدخان جاي من أنهي مدخنة في المصنع: كل وقود له بصمة مختلفة.',
              'Like knowing which chimney in the factory the smoke comes from: each fuel has a different footprint.'],
        where: ['تدفق CO2FUEL لكل منتج على حدة.',
                'Flow CO2FUEL for each product separately.'],
        why: ['عشان استبدال وقود بوقود تاني بيغيّر الرقم: الغاز أنضف من الفحم لكل وحدة طاقة.',
              'Because swapping one fuel for another changes the number: gas is cleaner than coal per unit of energy.'] },
  run: function () {
    var y = (latestOf('CO2', 'EGY') || {}).y;
    if (!y) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var total = val('CO2', 'EGY', y);
    var parts = [['CO2_GAS', t('غاز', 'Gas')], ['CO2_OIL', t('نفط', 'Oil')], ['CO2_COAL', t('فحم', 'Coal')], ['CO2_OTHER', t('وقود آخر', 'Other fuels')]];
    var items = parts.filter(function (p) { return val(p[0], 'EGY', y) !== null; }).map(function (p) {
      var v = val(p[0], 'EGY', y);
      return fnum(p[1], v, t('ميجاطن', 'Mt'), 1, p[0] + ' · ' + pct(v / total * 100, 1));
    });
    return {
      html: figs([fnum(t('الإجمالي ' + y, 'Total ' + y), total, t('ميجاطن', 'Mt'), 1, 'CO2')].concat(items)),
      f: 'share = fuel ÷ total × 100\ngas: ' + nf(val('CO2_GAS', 'EGY', y), 1) + ' ÷ ' + nf(total, 1) + ' × 100 = ' + pct(shareOf('CO2_GAS', 'CO2', 'EGY', y), 1),
      as: t('الانبعاثات من حرق الوقود فقط، ومش شاملة الميثان ولا احتجاز الكربون.',
            'Emissions from fuel combustion only; methane and carbon capture are outside this series.'),
      cn: t('سنة ' + y + ' الغاز مسؤول عن ' + pct(shareOf('CO2_GAS', 'CO2', 'EGY', y), 1) + ' من الانبعاثات، والنفط ' +
            pct(shareOf('CO2_OIL', 'CO2', 'EGY', y), 1) + '. يعني خفض الانبعاثات في مصر بيبدأ من الغاز والنفط مع بعض، مش من الفحم.',
            'In ' + y + ' gas caused ' + pct(shareOf('CO2_GAS', 'CO2', 'EGY', y), 1) + ' of emissions and oil ' +
            pct(shareOf('CO2_OIL', 'CO2', 'EGY', y), 1) + ': cutting emissions in Egypt starts with gas and oil together, not with coal.')
    };
  } });

ana({ sec: 'emit', inds: ['CO2_POWER', 'CO2_IND', 'CO2_TRANS', 'CO2_RES', 'CO2_COMM'],
  t: ['الانبعاثات حسب القطاع', 'Emissions by sector'],
  s: ['حصة الكهرباء والصناعة والنقل والمنازل من الانبعاثات.', 'The shares of power, industry, transport and households.'],
  ex: { what: ['بيعرض انبعاثات كل قطاع وحصته من الإجمالي في آخر سنة.',
               'It shows each sector\'s emissions and share of the total in the latest year.'],
        ana: ['زي ما تعرف البيت بيصرف على إيه أكتر: كهرباء ولا عربية ولا طبخ.',
              'Like knowing what the house spends most on: electricity, the car or cooking.'],
        where: ['تدفقات ELECHEAT وTOTIND وTOTTRANS وRESIDENT وCOMMPUB من سلسلة الانبعاثات.',
                'Flows ELECHEAT, TOTIND, TOTTRANS, RESIDENT and COMMPUB from the emissions series.'],
        why: ['عشان كل قطاع له أداة سياسة مختلفة: الكهرباء بتتحسن بمصادر التوليد، والنقل بالوقود والمواصلات.',
              'Because each sector needs a different policy tool: power improves through generation sources, transport through fuel and mobility.'] },
  run: function () {
    var y = (latestOf('CO2', 'EGY') || {}).y;
    if (!y) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var total = val('CO2', 'EGY', y);
    var parts = [['CO2_POWER', t('الكهرباء والحرارة', 'Power and heat')], ['CO2_IND', t('الصناعة', 'Industry')],
                 ['CO2_TRANS', t('النقل', 'Transport')], ['CO2_RES', t('المنازل', 'Households')], ['CO2_COMM', t('التجاري', 'Commercial')]];
    var items = parts.filter(function (p) { return val(p[0], 'EGY', y) !== null; }).map(function (p) {
      var v = val(p[0], 'EGY', y);
      return fnum(p[1], v, t('ميجاطن', 'Mt'), 1, p[0] + ' · ' + pct(v / total * 100, 1));
    });
    return {
      html: figs([fnum(t('الإجمالي ' + y, 'Total ' + y), total, t('ميجاطن', 'Mt'), 1, 'CO2')].concat(items)),
      f: 'share = sector ÷ total × 100\npower: ' + nf(val('CO2_POWER', 'EGY', y), 1) + ' ÷ ' + nf(total, 1) + ' × 100 = ' + pct(shareOf('CO2_POWER', 'CO2', 'EGY', y), 1),
      as: t('انبعاثات الكهرباء محسوبة عند المحطة (منتِج الكهرباء)، مش عند المستهلك. لو اتوزعت على المستهلكين، حصة المنازل والصناعة بتكبر.',
            'Power emissions are counted at the plant (the producer), not at the consumer. Allocated to consumers, the household and industry shares would be larger.'),
      cn: t('سنة ' + y + ' الكهرباء والحرارة كانت ' + pct(shareOf('CO2_POWER', 'CO2', 'EGY', y), 1) + ' من الانبعاثات، والنقل ' +
            pct(shareOf('CO2_TRANS', 'CO2', 'EGY', y), 1) + '، والصناعة ' + pct(shareOf('CO2_IND', 'CO2', 'EGY', y), 1) +
            '. يعني كهربة النقل والمصانع بتنقل الانبعاثات للقطاع اللي بيقدر ينضف نفسه.',
            'In ' + y + ' power and heat were ' + pct(shareOf('CO2_POWER', 'CO2', 'EGY', y), 1) + ' of emissions, transport ' +
            pct(shareOf('CO2_TRANS', 'CO2', 'EGY', y), 1) + ' and industry ' + pct(shareOf('CO2_IND', 'CO2', 'EGY', y), 1) +
            ': electrifying transport and factories moves emissions to the sector that can clean itself.')
    };
  } });

ana({ sec: 'emit', inds: ['CO2_POWER', 'GEN'],
  t: ['كثافة كربون الكهرباء: كل جيجاوات ساعة بتطلع كام طن', 'Carbon intensity of power: tonnes per GWh'],
  s: ['انبعاثات الكهرباء مقسومة على التوليد، أول وآخر سنة.', 'Power emissions divided by generation, first and last year.'],
  ex: { what: ['بيقسم انبعاثات الكهرباء والحرارة على التوليد، ويطلع كثافة الكربون لكل وحدة كهرباء.',
               'It divides power and heat emissions by generation to get the carbon intensity per unit of electricity.'],
        ana: ['زي ما تقيس كام شواية فحم محتاجة لكل كيلو لحم: النسبة بتقيس نظافة المصدر.',
              'Like measuring how much charcoal each kilo of meat needs: the ratio measures how clean the source is.'],
        where: ['CO2 × ELECHEAT مقسوم على EHINDPROD، مع تحويل الوحدات (1 جيجاوات ساعة = 3.6 تيراجول).',
                'CO2 × ELECHEAT divided by EHINDPROD, with units converted (1 GWh = 3.6 TJ).'],
        why: ['عشان ده الرقم اللي بيقيس أثر كهربة أي حاجة: لو الكهرباء نفسها قذرة، الكهربة مش بتنضف.',
              'Because this is the number that decides the benefit of electrifying anything: if the power itself is dirty, electrification does not clean up.'] },
  run: function () {
    var y = (latestOf('CO2_POWER', 'EGY') || {}).y;
    if (!y) return { html: note(t('مفيش بيانات.', 'No data.')) };
    function intensity(yy) {
      var e = val('CO2_POWER', 'EGY', yy), g = val('GEN', 'EGY', yy);
      return (e === null || !g) ? null : e * 1e6 / (g * 3.6);
    }
    var i0 = intensity(1990), i1 = intensity(y);
    return {
      html: figs([fnum(t('1990', '1990'), i0, t('كجم/ميجاوات ساعة', 'kg per MWh'), 0, 'CO2_POWER ÷ GEN'),
                  fnum(t(String(y), String(y)), i1, t('كجم/ميجاوات ساعة', 'kg per MWh'), 0, 'CO2_POWER ÷ GEN'),
                  fnum(t('التغير', 'Change'), (i1 / i0 - 1) * 100, '%', 1, '1990→' + y),
                  fv(t('انبعاثات الكهرباء ' + y, 'Power emissions ' + y), 'CO2_POWER', 'EGY', y)]),
      f: 'intensity = CO2_POWER (Mt) × 1e6 ÷ (GEN (GWh) × 3.6)  [kg/MWh]\n' + y + ': ' + nf(val('CO2_POWER', 'EGY', y), 2) + ' × 1e6 ÷ (' + nf(val('GEN', 'EGY', y), 0) + ' × 3.6) = ' + nf(i1, 0) + ' kg/MWh',
      as: t('الانبعاثات هنا للكهرباء والحرارة مع بعض، والتوليد كهرباء بس، فالنسبة فيها جزء صغير من الحرارة.',
            'The emissions here cover electricity and heat together, while generation is electricity only, so the ratio carries a small heat component.'),
      cn: t('كثافة كربون الكهرباء كانت ' + nf(i0, 0) + ' كجم لكل ميجاوات ساعة سنة 1990 وبقت ' + nf(i1, 0) + ' سنة ' + y +
            '. الكهرباء المصرية لسه معتمدة على الغاز، فأي عربية كهربائية بتشحن من الشبكة بتنقل الانبعاثات مش بتشيلها.',
            'Power carbon intensity was ' + nf(i0, 0) + ' kg per MWh in 1990 and ' + nf(i1, 0) + ' in ' + y +
            '. Egyptian power still runs on gas, so an electric car charging from the grid moves emissions rather than removing them.')
    };
  } });

ana({ sec: 'emit', inds: ['CO2TES'],
  t: ['كثافة الكربون في الطاقة: كام كربون في كل جيجاجول', 'Carbon intensity of energy: kilos per gigajoule'],
  s: ['الانبعاثات مقسومة على الإمداد، بين أول وآخر سنة، ومقارنة بالعالم.', 'Emissions over supply, first and last year, against the world.'],
  ex: { what: ['بيقسم الانبعاثات على إجمالي الإمداد، ويقارن مصر بالعالم في نفس السنة.',
               'It divides emissions by total supply and compares Egypt with the world in the same year.'],
        ana: ['زي ما تقيس نسبة السكر في كوب شاي: نفس الكوب، لكن كل ما السكر يزيد التركيز يزيد.',
              'Like measuring sugar in a glass of tea: same glass, but the more sugar, the higher the concentration.'],
        where: ['CO2 مقسوم على TES مع تحويل الوحدات (ميجاطن إلى كجم، تيراجول إلى جيجاجول).',
                'CO2 divided by TES with units converted (Mt to kg, TJ to GJ).'],
        why: ['عشان الرقم ده بيقيس نظافة مزيج الطاقة نفسه، مش حجمه: لو تحولت من نفط لغاز، الرقم بينزل بدون ما الاستهلاك ينزل.',
              'Because it measures how clean the energy mix is, not how big: switching from oil to gas lowers it without lowering consumption.'] },
  run: function () {
    var l = latestOf('CO2TES', 'EGY'), w = latestOf('CO2TES', 'WORLD');
    if (!l || !w) return { html: note(t('مفيش بيانات.', 'No data.')) };
    var f = firstOf('CO2TES', 'EGY');
    return {
      html: figs([fv(t('مصر ' + f.y, 'Egypt ' + f.y), 'CO2TES', 'EGY', f.y),
                  fv(t('مصر ' + l.y, 'Egypt ' + l.y), 'CO2TES', 'EGY', l.y),
                  fv(t('العالم ' + w.y, 'World ' + w.y), 'CO2TES', 'WORLD', w.y),
                  fnum(t('الفرق عن العالم', 'Gap to world'), l.v - w.v, t('كجم/جيجاجول', 'kg/GJ'), 1, l.y)]),
      f: 'intensity = CO2 (Mt) × 1e6 ÷ TES (TJ)  [kg/GJ]\n' + l.y + ': ' + nf(val('CO2', 'EGY', l.y), 1) + ' × 1e6 ÷ ' + nf(val('TES', 'EGY', l.y), 0) + ' = ' + nf(l.v, 1) + ' kg/GJ',
      as: t('الرقم بيتأثر بمزيج الوقود مش بكفاءة الاستخدام: تحول من فحم لغاز بينزل الرقم، واستخدام أكفأ مش بينزله.',
            'The figure depends on the fuel mix, not on efficiency: coal-to-gas lowers it, more efficient use does not.'),
      cn: t('كثافة الكربون في الطاقة المصريّة كانت ' + nf(f.v, 1) + ' كجم/جيجاجول سنة ' + f.y + ' وبقت ' + nf(l.v, 1) + ' سنة ' + l.y +
            '، والعالم ' + nf(w.v, 1) + '. يعني المزيج المصري ' + (l.v > w.v ? 'أكثف كربوناً' : 'أنظف') + ' من المتوسط العالمي بـ' + nf(Math.abs(l.v - w.v), 1) + ' كجم/جيجاجول.',
            'Egypt\'s energy carbon intensity was ' + nf(f.v, 1) + ' kg/GJ in ' + f.y + ' and ' + nf(l.v, 1) + ' in ' + l.y +
            ', against ' + nf(w.v, 1) + ' for the world: the Egyptian mix is ' + (l.v > w.v ? 'more' : 'less') + ' carbon-intensive than the world average by ' + nf(Math.abs(l.v - w.v), 1) + ' kg/GJ.')
    };
  } });

ana({ sec: 'emit', inds: ['CO2GDP'],
  t: ['كثافة الكربون في الاقتصاد: كام جرام لكل دولار', 'Carbon per dollar of output'],
  s: ['الانبعاثات لكل دولار ناتج، بين 2000 و2024.', 'Emissions per dollar of GDP, 2000 to 2024.'],
  ex: { what: ['بيقسم الانبعاثات على الناتج المحلي بأسعار ثابتة، ويقارن سنتين.',
               'It divides emissions by GDP at constant prices and compares two years.'],
        ana: ['زي ما تقيس استهلاك بنزين العربية لكل كيلومتر: الرقم بيقول الكفاءة، مش المسافة.',
              'Like petrol per kilometre: it measures efficiency, not distance.'],
        where: ['CO2 مقسوم على GDP بأسعار 2015 من سلسلة المؤشرات.',
                'CO2 divided by GDP at 2015 prices from the indicators series.'],
        why: ['عشان النزول في الرقم ده معناه إن الاقتصاد بينمو بأقل كربون، وده الفرق بين نمو وأنت بتدخن أقل ونمو وأنت بتدخن أكتر.',
              'Because a fall means the economy grows with less carbon: the difference between growing while smoking less and growing while smoking more.'] },
  run: function () {
    var l = latestOf('CO2GDP', 'EGY'), a = val('CO2GDP', 'EGY', 2000);
    if (!l) return { html: note(t('مفيش بيانات.', 'No data.')) };
    return {
      html: figs([fnum(t('2000', '2000'), a, t('جم/دولار', 'g/USD'), 0, 'CO2GDP'),
                  fv(t(String(l.y), String(l.y)), 'CO2GDP', 'EGY', l.y, 0),
                  fnum(t('التغير', 'Change'), (l.v / a - 1) * 100, '%', 1, '2000→' + l.y)]),
      f: 'intensity = CO2 (Mt) × 1000 ÷ GDP (billion USD 2015)\n' + l.y + ': ' + nf(val('CO2', 'EGY', l.y), 1) + ' × 1000 ÷ ' + nf(val('GDP', 'EGY', l.y), 1) + ' = ' + nf(l.v, 0) + ' g/USD',
      as: t('الناتج المحلي بأسعار 2015 وأسعار صرف السوق، فالنزول ممكن يكون من نمو حقيقي أو من تغير في تركيب الاقتصاد.',
            'GDP is at 2015 prices and market exchange rates, so a fall can come from real growth or from a change in the structure of the economy.'),
      cn: t('كثافة الكربون في الاقتصاد كانت ' + nf(a, 0) + ' جرام لكل دولار سنة 2000 وبقت ' + nf(l.v, 0) + ' سنة ' + l.y +
            '، يعني ' + sgn((l.v / a - 1) * 100, 1) + '%. ' + (l.v < a ? 'الاقتصاد بقى بينتج كل دولار بكربون أقل، وده تحسن حقيقي.' : 'الاقتصاد بيحتاج كربون أكتر لكل دولار، وده عكس المطلوب.'),
            'Carbon per dollar was ' + nf(a, 0) + ' g in 2000 and ' + nf(l.v, 0) + ' g in ' + l.y + ', a change of ' +
            sgn((l.v / a - 1) * 100, 1) + '%. ' + (l.v < a ? 'Each dollar of output now carries less carbon: a real improvement.' : 'Each dollar now needs more carbon: the opposite of what is wanted.'))
    };
  } });

ana({ sec: 'emit', inds: ['CO2', 'GDP'],
  t: ['هل الانبعاثات بتنمو أسرع من الاقتصاد؟', 'Are emissions growing faster than the economy?'],
  s: ['مقارنة نمو الانبعاثات بنمو الناتج بين 2000 و2024.', 'Emissions growth against GDP growth, 2000 to 2024.'],
  ex: { what: ['بيحسب نمو الانبعاثات ونمو الناتج بين نفس السنتين، ويقارن السرعتين.',
               'It computes emissions growth and GDP growth between the same two years and compares the speeds.'],
        ana: ['زي ما تقارن سرعة عربية بسرعة عربية تانية: لو الاتنين بيسيروا مع بعض، مفيش تحسن في الكفاءة.',
              'Like comparing two cars: if they move together, nothing has improved in efficiency.'],
        where: ['CO2 من سلسلة الانبعاثات، وGDP من سلسلة المؤشرات بأسعار 2015.',
                'CO2 from the emissions series and GDP from the indicators series at 2015 prices.'],
        why: ['عشان ده اللي بيحدد هل النمو بيتفصل عن الكربون فعلاً ولا لسه مربوط بيه.',
              'Because this decides whether growth is actually decoupling from carbon or still tied to it.'] },
  run: function () {
    var c = cagr('CO2', 'EGY', 2000, 'latest'), g = cagr('GDP', 'EGY', 2000, 'latest');
    if (!c.ok || !g.ok) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    return {
      html: figs([fnum(t('نمو الانبعاثات', 'Emissions growth'), (c.b / c.a - 1) * 100, '%', 0, '2000→' + c.y1),
                  fnum(t('نمو الناتج', 'GDP growth'), (g.b / g.a - 1) * 100, '%', 0, '2000→' + g.y1),
                  fnum(t('الفرق', 'Difference'), ((c.b / c.a) - (g.b / g.a)) * 100, t('نقطة مئوية', 'pp'), 0, ''),
                  fnum(t('مرونة الانبعاثات', 'Emissions elasticity'), c.pc / g.pc, '', 2, 'CAGR CO2 ÷ CAGR GDP')]),
      f: 'elasticity = CO2 growth rate ÷ GDP growth rate = ' + nf(c.pc, 2) + ' ÷ ' + nf(g.pc, 2) + ' = ' + nf(c.pc / g.pc, 2),
      as: t('المرونة أكبر من 1 معناها الانبعاثات بتزيد أسرع من الاقتصاد، وأقل من 1 معناها العكس. الاتنين مش سبب ونتيجة، ده وصف متزامن.',
            'Elasticity above 1 means emissions grow faster than the economy, below 1 the opposite. Neither is cause and effect: it is a simultaneous description.'),
      cn: t('بين 2000 و' + c.y1 + ' الانبعاثات كبرت ' + pct((c.b / c.a - 1) * 100, 0) + ' والناتج كبر ' + pct((g.b / g.a - 1) * 100, 0) +
            '، فالمرونة ' + nf(c.pc / g.pc, 2) + '. ' + (c.pc / g.pc > 1 ? 'الانبعاثات بتزيد أسرع من الاقتصاد، يعني مفيش فصل حقيقي بين النمو والكربون.' : 'الانبعاثات بتزيد أبطأ من الاقتصاد، يعني فيه فصل جزئي.'),
            'Between 2000 and ' + c.y1 + ' emissions grew ' + pct((c.b / c.a - 1) * 100, 0) + ' and GDP ' + pct((g.b / g.a - 1) * 100, 0) +
            ', an elasticity of ' + nf(c.pc / g.pc, 2) + '. ' + (c.pc / g.pc > 1 ? 'Emissions grow faster than the economy: no real decoupling yet.' : 'Emissions grow slower than the economy: partial decoupling.'))
    };
  } });

ana({ sec: 'emit', inds: ['CO2'],
  t: ['أكبر هبوط في الانبعاثات: إمتى وحصل إيه', 'The largest emissions fall: when, and what happened'],
  s: ['أكبر هبوط سنوي في الانبعاثات، والسنة اللي حصل فيها.', 'The largest one-year fall in emissions and the year it happened.'],
  ex: { what: ['بيدور على أكبر فرق سلبي بين سنة واللي قبلها في سلسلة الانبعاثات.',
               'It finds the largest negative step between a year and the one before in the emissions series.'],
        ana: ['زي ما تلاحظ إن فاتورة الكهرباء نزلت شهر: حاجة اتغيرت، والسؤال إيه هي.',
              'Like noticing the electricity bill dropped one month: something changed, and the question is what.'],
        where: ['من سلسلة الانبعاثات السنوية لمصر.',
                'From Egypt\'s annual emissions series.'],
        why: ['عشان الهبوط الحاد بيحصل في أزمات أو تحولات، ومش بالضرورة بسبب سياسة مناخ.',
              'Because sharp falls come from crises or shifts, not necessarily from climate policy.'] },
  run: function () {
    var ys = yearsOf('CO2', 'EGY'), drop = null;
    ys.forEach(function (y) {
      var p = val('CO2', 'EGY', y - 1), v = val('CO2', 'EGY', y);
      if (p === null || v === null) return;
      var d = v - p;
      if (drop === null || d < drop.d) drop = { y: y, d: d, p: p, v: v };
    });
    if (!drop) return { html: note(t('مفيش بيانات كافية.', 'Not enough data.')) };
    return {
      html: figs([fnum(t('أكبر هبوط', 'Largest fall'), drop.d, t('ميجاطن', 'Mt'), 2, drop.y - 1 + '→' + drop.y),
                  fnum(t('نسبته', 'As per cent'), drop.d / drop.p * 100, '%', 1, String(drop.y)),
                  fnum(t('قبل', 'Before'), drop.p, t('ميجاطن', 'Mt'), 1, String(drop.y - 1)),
                  fnum(t('بعد', 'After'), drop.v, t('ميجاطن', 'Mt'), 1, String(drop.y))]),
      f: 'step = CO2(' + drop.y + ') − CO2(' + (drop.y - 1) + ') = ' + nf(drop.v, 2) + ' − ' + nf(drop.p, 2) + ' = ' + nf(drop.d, 2) + ' Mt',
      as: t('الرقم بيوصف الحركة مش سببها. سنة الهبوط ممكن تكون سنة أزمة اقتصادية أو انقطاع غاز، والبيانات لوحدها مش بتقول.',
            'The figure describes the movement, not the cause. The year of the fall could be an economic crisis or a gas cut; the data alone do not say.'),
      cn: t('أكبر هبوط سنوي في الانبعاثات كان ' + nf(drop.d, 2) + ' مليون طن سنة ' + drop.y + ' (' + pct(drop.d / drop.p * 100, 1) +
            '). الهبوط ده مش دليل على سياسة ناجحة، لكنه مؤشر على حدث كبير حصل في السنة دي.',
            'The largest one-year fall was ' + nf(drop.d, 2) + ' Mt in ' + drop.y + ' (' + pct(drop.d / drop.p * 100, 1) +
            '). That is not evidence of a successful policy, but a signal of a large event in that year.')
    };
  } });
