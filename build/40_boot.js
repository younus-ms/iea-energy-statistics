/* ============================================================================
   Analyses index and cards, sources screen, boot, self-test
   ========================================================================== */

Object.assign(EX, {
  'chart:tes': {
    what: ['خط واحد بيمثل إجمالي الإمداد بالطاقة في مصر سنة بسنة من 1990 لـ2024.',
           'A single line showing Egypt\'s total energy supply year by year from 1990 to 2024.'],
    ana: ['زي رسم بياني لوزن شخص على مدى 30 سنة: الشكل بيقول الاتجاه، والأرقام تحت بتقول القيم.',
          'Like a weight chart over 30 years: the shape gives the trend, the numbers underneath give the values.'],
    where: ['كل نقطة سنة منشورة من الوكالة. لو سنة ناقصة، الخط بيقف ويبدأ تاني بعديها.',
            'Every point is a published IEA year. If a year is missing, the line stops and resumes after it.'],
    why: ['عشان تشوف الاتجاه كله مرة واحدة بدل ما تقارن رقمين وتفوّت اللي بينهم.',
          'So you see the whole path at once instead of comparing two numbers and missing what lies between.']
  },
  'chart:genmix': {
    what: ['أعمدة أفقية لتوليد الكهرباء من كل مصدر في آخر سنة منشورة، بالجيجاوات ساعة.',
           'Horizontal bars for electricity generated from each source in the latest published year, in GWh.'],
    ana: ['زي ما تحط مكعبات بناء جنب بعض: أطول عمود هو المصدر اللي الشبكة متكية عليه.',
          'Like laying building blocks side by side: the longest bar is the source the grid leans on.'],
    where: ['من سلسلة الكهرباء والحرارة، كل مصدر بتدفقه. المصادر الغايبة معناها مفيش توليد منشور منها.',
            'From the electricity and heat series, each source with its own flow. An absent source means no published generation from it.'],
    why: ['عشان تعرف على إيه الشبكة قائمة، وإيه أول حاجة تتأثر لو مصدر قلّ.',
          'So you know what the grid rests on and what feels a shortage first.']
  },
  'chart:line': {
    what: ['خط لكل دولة مختارة على نفس المحور، عشان المقارنة تبقى على نفس المقياس.',
           'One line per selected country on the same axis, so the comparison uses one scale.'],
    ana: ['زي ما تحط مساطر جنب بعض على نفس الحيطة: الفرق بيبان فوراً.',
          'Like holding rulers against the same wall: the difference shows immediately.'],
    where: ['كل خط من سلسلة دولته المنشورة، والسنوات الناقصة بتعمل فراغ في الخط.',
            'Each line comes from that country\'s published series; missing years leave a gap in the line.'],
    why: ['عشان تشوف هل الفرق في المستوى ولا في السرعة، والاتنين مش حاجة واحدة.',
          'So you see whether countries differ in level or in speed, which are not the same thing.']
  },
  'chart:bars': {
    what: ['أعمدة مرتبة من الأعلى للأقل، وعمود مصر بلون مختلف.',
           'Bars sorted high to low, with Egypt in a different colour.'],
    ana: ['زي ترتيب الفصل على السبورة: الترتيب بيوضح الموقع بسرعة.',
          'Like a class ranking on the board: the order shows position quickly.'],
    where: ['كل عمود قيمة دولة في آخر سنة عندها، مكتوبة في الجدول تحته.',
            'Each bar is a country\'s value at its own latest year, listed in the table below.'],
    why: ['عشان تعرف موقع مصر في لمحة، بدل ما تقرا 19 رقم.',
          'So you see Egypt\'s position at a glance instead of reading 19 numbers.']
  },
  'tbl:coverage': {
    what: ['جدول بيقول لكل مؤشر: أول سنة، آخر سنة، عدد السنوات المنشورة، وعدد السنوات الناقصة لمصر.',
           'A table giving, for each indicator: first year, last year, published years and missing years for Egypt.'],
    ana: ['زي فهرس كتاب: بيقول كل فصل من صفحة كام لصفحة كام، وفين صفحات ناقصة.',
          'Like a book index: which chapter runs from which page, and where pages are missing.'],
    where: ['محسوب من اللقطة المخزنة، مش مكتوب بالإيد.',
            'Computed from the stored snapshot, not typed by hand.'],
    why: ['عشان تعرف قبل ما تقارن: مؤشر عنده 35 سنة مش زي مؤشر عنده 10.',
          'So you know before comparing: an indicator with 35 years is not the same as one with 10.']
  },
  'tbl:series': {
    what: ['كل سنة في صف، وكل دولة في عمود، والفراغ معناها سنة مش منشورة.',
           'One row per year, one column per country; a dash means a year that was not published.'],
    ana: ['زي كشف حساب: كل سطر بتاريخه ورقمه، والفراغ مكتوب إنه فراغ.',
          'Like a statement: every line with its date and number, and a gap marked as a gap.'],
    where: ['من نفس السلسلة المرسومة فوق، بدون أي تعديل.',
            'From the same series plotted above, with no adjustment.'],
    why: ['عشان تقدر تنقل رقم بعينه أو تراجعه، مش تعتمد على الرسم بس.',
          'So you can copy or check one specific number instead of trusting the chart alone.']
  },
  'tbl:missing': {
    what: ['قائمة بتسمّي كل سنة ناقصة لكل دولة مختارة.',
           'A list naming every missing year for each selected country.'],
    ana: ['زي ما تقول: الفاتورة ناقصة شهر مارس وأغسطس، مش "فيها شهور ناقصة".',
          'Like saying: the bill is missing March and August, not "some months are missing".'],
    where: ['محسوبة من أول وآخر سنة منشورة لكل دولة.',
            'Computed between the first and last published year of each country.'],
    why: ['عشان تعرف الفراغ ده نقص في النشر ولا صفر حقيقي: إحنا بنسيبه فراغ، مش بنحسبه صفر.',
          'So you know the gap is missing publication rather than a real zero: it stays a gap, never a zero.']
  },
  'tbl:compare': {
    what: ['جدول بالترتيب والسنة والقيمة والفرق عن الأعلى والفرق عن الوسيط.',
           'A table with rank, year, value, gap to the top and gap to the median.'],
    ana: ['زي جدول مباريات: الترتيب والنقاط والفرق عن المتصدر في سطر واحد.',
          'Like a league table: rank, points and gap to the leader on one line.'],
    where: ['محسوب من نفس الأرقام المرسومة فوق.',
            'Computed from the same numbers plotted above.'],
    why: ['عشان الفرق يبقى واضح بالوحدة الأصلية، مش بالنسبة بس.',
          'So the gap is clear in the original unit, not only as a percentage.']
  },
  'tbl:sim': {
    what: ['السنوات المقاسة والمُسقَطة جنب بعض، وكل رقم مُسقَط معلَّم بكلمة «إسقاط».',
           'Measured and projected years side by side, with every projected value marked.'],
    ana: ['زي ما تفصل في كشف الحساب بين الحركات اللي حصلت والحركات المتوقعة.',
          'Like separating movements that happened from movements expected in a statement.'],
    where: ['المقاس من اللقطة، والمُسقَط من المعادلة المكتوبة فوق.',
            'Measured values from the snapshot; projected values from the formula above.'],
    why: ['عشان مفيش رقم إسقاط يتلبس على حد إنه رقم منشور.',
          'So no projected number can pass for a published one.']
  },
  'facts:overview': {
    what: ['أربع جمل مبنية على أرقام اللقطة، كل واحدة بتقارن رقمين أو تحسب نسبة.',
           'Four sentences built from the snapshot, each comparing two numbers or computing a ratio.'],
    ana: ['زي ملخص في أول تقرير: أربع جمل بتقول الصورة قبل التفاصيل.',
          'Like the summary at the top of a report: four sentences that give the picture before the detail.'],
    where: ['كل رقم فيها محسوب وقت العرض من نفس اللقطة، والكود والسنة في صفحة السلاسل.',
            'Every number is computed at render time from the same snapshot; codes and years are on the series screen.'],
    why: ['عشان تاخد الصورة في نص دقيقة، وتقدر تنزل للتفاصيل لو حبيت.',
          'So you get the picture in half a minute and can drop into the detail if you want.']
  },
  'screen:scenarios': {
    what: ['الصفحة دي بتاخد آخر رقم مقاس لمؤشر وتشغّل عليه تلات معدلات نمو في نفس الوقت: منخفض وأساسي ومرتفع، وتطلع لكل مسار رقمه في سنة الأفق ومعادلته، وتحتها جدول بيفصل المقاس عن المُسقَط سنة بسنة.',
           'This screen takes the last measured value of an indicator, runs three growth rates on it at once (low, base, high), gives each path its value at the horizon year and its formula, and below that a table separating measured from projected year by year.'],
    ana: ['زي ما تحسب مصاريفك الشهرية بتلات سيناريوهات: لو زادت 1% ولا 3% ولا 5%. الرقم اللي يهمك هو الفرق بينهم، مش دقة أي واحد فيهم.',
          'Like running your monthly costs under three scenarios: up 1%, 3% or 5%. What matters is the spread between them, not the accuracy of any one.'],
    where: ['الرقم الأساسي منشور من الوكالة، والمعدلات اختيارك أنت، والمعدل الأساسي الافتراضي محسوب من آخر 10 سنين. مفيش أي رقم إسقاط منسوب للوكالة.',
            'The starting value is published by the IEA; the rates are your choice, and the default base rate is computed from the last ten years. No projected value is attributed to the IEA.'],
    why: ['عشان القرار بيتاخد على مدى، ومش على رقم واحد: الفرق بين مسار 1% ومسار 5% بعد عشر سنين هو الفرق بين محطة ومحطتين، وده اللي يستاهل التخطيط.',
          'Because decisions are made on a range, not a single number: the gap between a 1% and a 5% path after ten years is the difference between one plant and two, and that is what deserves planning.']
  },
  'ctl:scenrates': {
    what: ['التلات خانات دول بيحددوا المعدلات اللي المسارات التلاتة بتمشي عليها. المعدل الأساسي بيفضل افتراضياً على المعدل التاريخي المحسوب، وتقدر تغيّره.',
           'These three fields set the rates the three paths follow. The base rate defaults to the computed historical rate and can be changed.'],
    ana: ['زي ما تحدد سرعات مختلفة على الكروز كنترول وتشوف كل واحدة بتوصل امتى.',
          'Like setting three cruise-control speeds and seeing when each arrives.'],
    where: ['المعدل التاريخي محسوب بمعادلة النمو المركب من السلاسل المنشورة لآخر 10 سنين، والباقي اختيارك.',
            'The historical rate is computed with the compound-growth formula from the published series over the last ten years; the rest are your choice.'],
    why: ['عشان تجرب بنفسك: غيّر معدل وشوف الفرق في الأفق قد إيه، من غير ما تعيد أي حساب بالإيد.',
          'So you can test it yourself: change a rate and see the difference at the horizon without redoing any arithmetic by hand.']
  },
  'ctl:search': {
    what: ['بحث نصي في عناوين التحليلات وشرحها، بيفلتر الكروت فوراً.',
           'A text search over analysis titles and explanations that filters the cards immediately.'],
    ana: ['زي البحث في فهرس: بتكتب كلمة وتلاقي الفصل.',
          'Like searching an index: type a word and find the chapter.'],
    where: ['البحث في نص التحليلات نفسه، مش في البيانات.',
            'It searches the analysis text, not the data.'],
    why: ['عشان توصل للتحليل اللي محتاجه من غير ما تقرا 52 عنوان.',
          'So you reach the analysis you need without reading 52 titles.']
  }
});

/* ---------- analyses screen ---------- */
function anaCard(a) {
  var r = a.run();
  var h = '<section class="ana" id="a' + a.n + '" data-n="' + a.n + '" data-sec="' + a.sec + '">';
  h += '<div class="ana-h"><span class="ana-n">' + a.n + '</span><div><div class="ana-t">' + esc(isAr() ? a.t[0] : a.t[1]) + '</div>' +
    '<div class="ana-s">' + esc(isAr() ? a.s[0] : a.s[1]) + '</div></div></div>';
  h += '<div class="ana-b">' + (r.html || '') + '</div>';
  if (r.f) h += formula(r.f);
  if (r.as) h += '<div class="assump"><ul><li><span class="k">' + t('الافتراض', 'Assumption') + '</span>' + r.as + '</li></ul></div>';
  if (r.cn) h += concl(r.cn);
  var ex = a.ex ? { what: a.ex.what, ana: a.ex.ana, where: a.ex.where || [t('كل رقم في التحليل مكتوب تحته كوده وسنته، ومن نفس اللقطة المخزنة.', 'Every figure carries its code and year, from the same stored snapshot.'), t('كل رقم في التحليل مكتوب تحته كوده وسنته، ومن نفس اللقطة المخزنة.', 'Every figure carries its code and year, from the same stored snapshot.')], why: a.ex.why } : null;
  h += explainHtml('ana:' + a.n, ex);
  return h + '</section>';
}
function viewAnalyses() {
  var h = '<h2>' + t('التحليلات المرقّمة', 'Numbered analyses') + '</h2>';
  h += '<p class="lede">' + t(ANA.length + ' تحليلاً في ' + SECS.length + ' أقسام. كل واحد بيحسب أرقامه من اللقطة، وبيعرض المعادلة بأرقامها، والافتراض، والخلاصة.',
    ANA.length + ' analyses in ' + SECS.length + ' sections. Each computes its figures from the snapshot and shows the formula with real numbers, the assumption and the conclusion.') + '</p>';
  h += explainHtml('screen:analyses');
  h += '<div class="card"><div class="idx-head"><h3>' + t('الفهرس', 'Index') + '</h3><span class="m">' + ANA.length + ' ' + t('تحليل', 'analyses') + '</span></div>';
  h += '<div class="idx-search"><input type="search" id="anaQ" data-ctl="anaQ" placeholder="' + t('ابحث في العناوين…', 'Search titles…') + '" value="' + esc(state.anaQ) + '">' +
    '<button type="button" class="btn-sm" id="anaClear" data-ctl="anaClear">' + t('مسح', 'Clear') + '</button></div>';
  h += explainHtml('ctl:search');
  h += '<div class="chips" id="anaSecChips"><button type="button" class="chip" data-sec-filter="all" aria-pressed="' + (state.anaSec === 'all') + '">' + t('كل الأقسام', 'All sections') + '</button>';
  SECS.forEach(function (s) {
    h += '<button type="button" class="chip" data-sec-filter="' + s.id + '" aria-pressed="' + (state.anaSec === s.id) + '">' + esc(isAr() ? s.ar : s.en) + '</button>';
  });
  h += '</div>';
  h += '<div class="idx-grid">' + ANA.map(function (a) {
    return '<a class="idx-item" href="#a' + a.n + '" data-jump="' + a.n + '"><span class="idx-n">' + a.n + '</span><span class="idx-t">' + esc(isAr() ? a.t[0] : a.t[1]) + '</span><span class="idx-i">' + esc(secName(a.sec)) + '</span></a>';
  }).join('') + '</div></div>';

  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    h += '<div class="sec-block" data-sec-block="' + s.id + '"><div class="sec-h"><h3>' + esc(isAr() ? s.ar : s.en) + '</h3><span>' + list.length + ' ' + t('تحليل', 'analyses') + '</span></div>';
    h += list.map(anaCard).join('');
    h += '</div>';
  });
  return h;
}

/* ---------- sources screen ---------- */
function viewSources() {
  var T = META;
  var h = '<h2>' + t('المصادر والمنهج', 'Sources and method') + '</h2>';
  h += '<p class="lede">' + t('الصفحة دي بتقول كل حاجة عن الأصل: الجهة، وقاعدة البيانات، والواجهة البرمجية، وكل طلب، والترخيص، والتغطية، والحدود.',
    'This screen states everything about the origin: publisher, database, API, every request, the licence, coverage and limits.') + '</p>';
  h += explainHtml('screen:sources');

  h += '<div class="card"><h3>' + t('المصدر', 'The source') + '</h3><ul class="plain">';
  h += '<li><b>' + t('الجهة', 'Publisher') + ':</b> ' + esc(isAr() ? T.publisher_ar : T.publisher_en) + '</li>';
  h += '<li><b>' + t('قاعدة البيانات', 'Dataset') + ':</b> ' + esc(T.dataset) + '</li>';
  h += '<li><b>' + t('الواجهة البرمجية', 'API') + ':</b> <span class="srcline">' + esc(T.api) + '</span></li>';
  h += '<li><b>' + t('الصفحة الرسمية', 'Product page') + ':</b> <span class="srcline">' + esc(T.portal) + '</span></li>';
  h += '<li><b>' + t('تاريخ سحب البيانات', 'Download date') + ':</b> ' + esc(T.retrieved_utc) + '</li>';
  h += '<li><b>' + t('السنوات في اللقطة', 'Years in the snapshot') + ':</b> ' + T.years[0] + '–' + T.years[1] + '</li>';
  h += '<li><b>' + t('مصر', 'Egypt') + ':</b> ' + t('البيانات بتغطي مصر بالكامل، وهي أول دولة في كل شاشة وفي كل ترتيب.', 'The data cover Egypt fully; Egypt is first on every screen and in every ranking.') + '</li>';
  h += '</ul>' + explainHtml('src:origin') + '</div>';

  h += '<div class="licbox"><h4>' + t('الترخيص وشروط الاستخدام', 'Licence and terms of use') + '</h4>';
  h += '<p>' + t('صفحة متصفح إحصاءات الطاقة على موقع الوكالة مكتوب عليها <b>CC BY 4.0</b> (اتشاف بتاريخ 26 ديسمبر 2026؛ آخر تحديث للصفحة 28 سبتمبر 2026).',
    'The IEA Energy Statistics Data Browser page carries a <b>CC BY 4.0</b> notice (seen 26 December 2026; page last updated 28 September 2026).') + '</p>';
  h += '<p>' + t('لكن شروط الاستخدام العامة للوكالة (iea.org/terms) بتستثني صريح «قواعد البيانات ومستكشفات البيانات المستقلة» من CC BY 4.0 وتعتبرها مادة مش مغطاة بالرخصة المفتوحة. وصفحة منتج World Energy Balances Highlights مكتوب عليها «Free» من غير أي رخصة مفتوحة معلنة.',
    'However the IEA\'s own Open Use Terms (iea.org/terms) explicitly exclude "standalone datasets, data explorers and databases" from CC BY 4.0 and treat them as non-CC material, and the World Energy Balances Highlights product page says "Free" without stating an open licence.') + '</p>';
  h += '<p>' + t('الخلاصة العملية: الأرقام مجانية للعرض والاستخدام التحليلي مع نسبة العمل للوكالة. أي استخدام تجاري أو إعادة نشر لقاعدة البيانات نفسها محتاج موافقة من الوكالة (Rights@iea.org). البرنامج ده عمل مشتق، ومش معتمد من الوكالة ولا بيمثلها، وممنوع أي إيحاء بذلك.',
    'Practical position: the figures are free to view and use analytically with attribution to the IEA. Commercial use or redistribution of the dataset itself needs the IEA\'s permission (Rights@iea.org). This app is a derived work; it is not endorsed by the IEA and does not represent it, and no such impression may be given.') + '</p>';
  h += '<p><b>' + t('صيغة النسبة المفضلة عند الوكالة', 'The attribution the IEA prefers') + ':</b> IEA 2026; World Energy Balances Highlights, https://www.iea.org/data-and-statistics/data-product/world-energy-balances-highlights, License: CC BY 4.0</p>';
  h += explainHtml('src:licence') + '</div>';

  h += '<div class="card"><h3>' + t('الطلبات اللي اتنفذت فعلاً', 'The requests actually made') + '</h3>';
  h += '<p class="muted tiny">' + t('كل صف هو طلب واحد لجلب سلسلة كاملة لكل الدول الـ22 مرة واحدة. مفيش أي تعديل على الأرقام بعد السحب غير الحسابات المشروحة في جدول المؤشرات.',
    'Each row is one request that fetched a whole series for all 22 countries at once. Nothing was changed after download except the arithmetic described in the indicator table.') + '</p><ul class="plain">';
  Object.keys(T.requests).forEach(function (k) {
    h += '<li><b>' + esc(k) + '</b><br><span class="srcline">' + esc(T.requests[k]) + '</span></li>';
  });
  h += '</ul>' + explainHtml('src:requests') + '</div>';

  h += '<div class="card"><h3>' + t('المؤشرات ومعادلاتها', 'Indicators and their formulas') + '</h3>';
  var rows = IND_ORDER.map(function (c) {
    var i = IND[c], ys = yearsOf(c, 'EGY'), g = gapsOf(c, 'EGY');
    return ['<code>' + c + '</code>', esc(isAr() ? i.ar : i.en), esc(isAr() ? i.unit_ar : i.unit_en),
      esc(isAr() ? i.src_ar : i.src_en), ys.length ? ys[0] : '—', ys.length ? ys[ys.length - 1] : '—', ys.length, g.length];
  });
  h += tbl([t('الكود', 'Code'), t('المؤشر', 'Indicator'), t('الوحدة', 'Unit'), t('المصدر/المعادلة', 'Source / formula'), t('أول سنة', 'First'), t('آخر سنة', 'Last'), t('سنوات', 'Years'), t('ناقص', 'Missing')], rows, 'inds');
  h += explainHtml('src:inds') + '</div>';

  h += '<div class="card"><h3>' + t('فحوص الجودة اللي اتعملت على البيانات', 'Data checks performed') + '</h3><ul class="plain">';
  h += '<li>' + t('مفتاح مكرر: صفر. كل صف (دولة، تدفق، منتج، سنة) ظهر مرة واحدة بس في كل طلب، فمفيش صف غلب صف.',
    'Duplicate keys: zero. Every (country, flow, product, year) row appeared once per request, so no row overwrote another.') + '</li>';
  h += '<li>' + t('مجاميع الطاقة: إجمالي TES يساوي مجموع مصادره (فحم + نفط + غاز + نووي + مائي + شمس ورياح + حيوي + كهرباء) في كل دولة وسنة، بفارق أقل من 1%.',
    'Energy totals: TES equals the sum of its sources (coal + oil + gas + nuclear + hydro + solar/wind + biofuels + electricity) for every country and year, within 1%.') + '</li>';
  h += '<li>' + t('انبعاثات: إجمالي CO2 يساوي مجموع (فحم + نفط + غاز + وقود آخر) في كل دولة وسنة، بفارق أقل من 1%.',
    'Emissions: total CO2 equals the sum of (coal + oil + gas + other fuels) for every country and year, within 1%.') + '</li>';
  h += '<li>' + t('كهرباء: إجمالي التوليد يساوي مجموع المصادر (فحم + نفط + غاز + نووي + مائي + شمس + رياح + حيوي + حرارة أرضية + نفايات + وقود آخر) في كل دولة وسنة، بفارق أقل من 1%.',
    'Electricity: total generation equals the sum of sources (coal + oil + gas + nuclear + hydro + solar + wind + biomass + geothermal + waste + other) for every country and year, within 1%.') + '</li>';
  h += '<li>' + t('النفط: MTOTOIL اتأكد إنه = CRNGFEED + TOTPRODS، فمفيش جمع مزدوج للنفط مع أجزائه.',
    'Oil: MTOTOIL was verified to equal CRNGFEED + TOTPRODS, so oil is never summed with its own parts.') + '</li>';
  h += '<li>' + t('أصفار مستحيلة: ' + (META.zero_gaps.length ? META.zero_gaps.length + ' حالة اتلقطت' : 'مفيش صفر منشور بين قيمتين موجبين في أي سلسلة إجمالية') + '، والقاعدة مطبقة: الصفر اللي مستحيل كقياس بيتحول لفراغ ومكتوب.',
    'Impossible zeros: ' + (META.zero_gaps.length ? META.zero_gaps.length + ' cases caught' : 'no published zero sits between two positive values in any total series') + ', and the rule is applied: a zero that is impossible as a measurement becomes a named gap.') + '</li>';
  h += '<li>' + t('2025 مستثناة: قيم 2025 في الهايلايتس أولية، فكل السلاسل بتنتهي عند 2024 عشان المقارنة تبقى على طبعة نهائية واحدة.',
    '2025 excluded: 2025 values in the free highlights are preliminary, so every series ends at 2024 so all comparisons use one final vintage.') + '</li>';
  h += '</ul>' + explainHtml('src:checks') + '</div>';

  h += '<div class="card"><h3>' + t('الحدود', 'Limits') + '</h3><ul class="plain">';
  h += '<li>' + t('الانبعاثات محسوبة من كمية الوقود بمنهجية IPCC، مش مقاسة من محطات رصد.',
    'Emissions are calculated from fuel quantities with the IPCC method, not measured by monitoring stations.') + '</li>';
  h += '<li>' + t('السكان والناتج المحلي من سلسلة مؤشرات الوكالة نفسها، وبتتحدث مع كل طبعة.',
    'Population and GDP come from the IEA\'s own indicators series and are revised with each edition.') + '</li>';
  h += '<li>' + t('التبادلات عبر الحدود (كهرباء ووقود) ممكن تختلف بين إحصاءات البلدين المصدّر والمستورد، والوكالة بتوازن بينهم.',
    'Cross-border flows can differ between exporter and importer statistics; the IEA reconciles them.') + '</li>';
  h += '<li>' + t('مفيش تفصيل دون وطني، ولا تفصيل حسب نوع السيارة أو الصناعة الفرعية، ولا تكاليف ولا أسعار إلا البنزين.',
    'No sub-national detail, no breakdown by vehicle type or sub-industry, and no costs or prices other than petrol.') + '</li>';
  h += '<li>' + t('التحليلات بتحسب ارتباطات، ومفيش أي ادعاء سببي من تحرك رقمين مع بعض.',
    'The analyses compute correlations; no causal claim is made from two numbers moving together.') + '</li>';
  h += '</ul>' + explainHtml('src:limits') + '</div>';

  h += '<div class="card"><h3>' + t('تنزيل كل البيانات', 'Download all the data') + '</h3>';
  h += '<div class="controls"><button type="button" class="btn-sm" data-csv="all">' + t('تنزيل اللقطة كاملة CSV', 'Download the whole snapshot as CSV') + '</button></div>';
  h += explainHtml('ctl:csv') + '</div>';
  return h;
}

/* ---------- CSV builders ---------- */
function csvRows(kind) {
  var rows = [], code, i, y, c;
  if (kind === 'tes') {
    rows.push(['year', 'value_tj', 'indicator', 'country']);
    for (y = Y0; y <= Y1; y++) rows.push([y, val('TES', 'EGY', y) === null ? '' : val('TES', 'EGY', y), 'TES', 'EGY']);
  } else if (kind === 'series') {
    code = state.ind;
    rows.push(['year'].concat(state.cty.map(function (x) { return cname(x); })));
    for (y = Y1; y >= Math.max(Y0, state.from); y--) {
      rows.push([y].concat(state.cty.map(function (x) { var v = val(code, x, y); return v === null ? '' : v; })));
    }
  } else if (kind === 'compare') {
    code = state.cmpInd;
    rows.push(['rank', 'country', 'year', 'value', 'unit', 'gap_to_top']);
    var r = rankAt(code, state.cmpYear), top = r.rows.length ? r.rows[0].v : 0;
    r.rows.forEach(function (x) { rows.push([x.rank, cname(x.c), x.y, x.v, isAr() ? iunit(code) : iunit(code), x.v - top]); });
  } else if (kind === 'sim') {
    code = state.simInd;
    var base = latestOf(code, state.simCty);
    rows.push(['year', 'measured', 'projected', 'rate_pct', 'indicator', 'country']);
    if (base) {
      var rr = (state.simRate === null ? 0 : state.simRate) / 100;
      for (y = Math.max(Y0, base.y - 5); y <= state.simHorizon; y++) {
        rows.push([y, val(code, state.simCty, y) === null ? '' : val(code, state.simCty, y),
          y > base.y ? base.v * Math.pow(1 + rr, y - base.y) : '', state.simRate === null ? '' : state.simRate, code, state.simCty]);
      }
    }
  } else if (kind === 'scen') {
    code = state.scen.ind;
    var sc = state.scen;
    var sbase = latestOf(code, sc.cty);
    rows.push(['year', 'measured', 'low_pct', 'low', 'base_pct', 'base', 'high_pct', 'high', 'indicator', 'country']);
    if (sbase) {
      var autoB = scenBaseRate(code, sc.cty);
      var br = (sc.base === null || sc.base === undefined) ? (autoB === null ? 0 : autoB) : sc.base;
      for (y = Math.max(Y0, sbase.y - 4); y <= sc.horizon; y++) {
        var mv = val(code, sc.cty, y);
        var nn = y - sbase.y;
        rows.push([y, mv === null ? '' : mv, sc.lo, nn > 0 ? scenAt(sbase.v, sc.lo, nn) : '', br, nn > 0 ? scenAt(sbase.v, br, nn) : '',
          sc.hi, nn > 0 ? scenAt(sbase.v, sc.hi, nn) : '', code, sc.cty]);
      }
    }
  } else if (kind === 'all') {
    rows.push(['indicator', 'name_ar', 'name_en', 'unit_ar', 'unit_en', 'country', 'year', 'value']);
    IND_ORDER.forEach(function (cd) {
      var ii = IND[cd];
      COUNTRY_CODES.forEach(function (cc) {
        yearsOf(cd, cc).forEach(function (yy) {
          rows.push([cd, ii.ar, ii.en, ii.unit_ar, ii.unit_en, cc, yy, val(cd, cc, yy)]);
        });
      });
    });
  }
  return rows;
}
function doCsv(kind) {
  var names = { tes: 'iea-egypt-tes.csv', series: 'iea-series.csv', compare: 'iea-compare.csv', sim: 'iea-simulation.csv', all: 'iea-snapshot-all.csv' };
  csvDownload(names[kind] || 'iea.csv', csvRows(kind));
}

/* ---------- render ---------- */
var ERRORS = [];
function render() {
  var v = el('view');
  var h = '';
  try {
    if (state.tab === 'overview') h = viewOverview();
    else if (state.tab === 'series') h = viewSeries();
    else if (state.tab === 'compare') h = viewCompare();
    else if (state.tab === 'simulate') h = viewSimulate();
    else if (state.tab === 'scenarios') h = viewScenarios();
    else if (state.tab === 'analyses') h = viewAnalyses();
    else if (state.tab === 'sources') h = viewSources();
    else h = viewOverview();
  } catch (e) {
    ERRORS.push(String(e && e.stack || e));
    h = '<div class="card"><h3>' + t('حصل خطأ في العرض', 'A rendering error occurred') + '</h3><pre class="srcline">' + esc(String(e)) + '</pre></div>';
  }
  v.innerHTML = h;
  renderTabs();
  renderFoot();
  renderPos();
  applyAnaFilter();
}
function renderFoot() {
  var f = el('foot');
  f.innerHTML = '<div class="foot-in"><div class="foot-set"><span>' + t('اللغة الافتراضية', 'Default language') + '</span>' +
    '<select data-deflang><option value="ar">العربية</option><option value="en">English</option></select>' + explainHtml('ctl:deflang') + '</div>' +
    '<div class="muted tiny">' + esc(isAr() ? META.app_ar : META.app_en) + ' · ' + esc(isAr() ? META.publisher_ar : META.publisher_en) +
    ' · ' + t('لقطة', 'snapshot') + ' ' + esc(META.retrieved_utc.slice(0, 10)) + ' · ' + t('كل البيانات مدمجة في الملف، مفيش أي طلب إنترنت', 'all data embedded, no network request') + '</div></div>';
  var sel = f.querySelector('[data-deflang]');
  if (sel) { sel.value = DEFLANG; sel.addEventListener('change', function () { setDefLang(sel.value); }); }
}
function renderPos() {
  var bar = el('posbar');
  var m = /^a(\d+)$/.test((location.hash || '').replace('#', '')) ? parseInt(location.hash.replace('#a', ''), 10) : null;
  if (state.tab !== 'analyses' || !m) { bar.classList.remove('on'); return; }
  var a = ANA.filter(function (x) { return x.n === m; })[0];
  if (!a) { bar.classList.remove('on'); return; }
  bar.classList.add('on');
  el('posTxt').innerHTML = '<b>' + a.n + '</b> / ' + ANA.length;
  el('posSec').textContent = secName(a.sec);
  el('posFill').style.width = (a.n / ANA.length * 100) + '%';
  var pv = el('posPrev'), nx = el('posNext');
  pv.disabled = a.n <= 1; nx.disabled = a.n >= ANA.length;
  pv.onclick = function () { if (a.n > 1) location.hash = 'a' + (a.n - 1); };
  nx.onclick = function () { if (a.n < ANA.length) location.hash = 'a' + (a.n + 1); };
  el('posLink').onclick = function () {
    var url = location.href.split('#')[0] + '#a' + a.n;
    try { navigator.clipboard.writeText(url); toast(t('تم نسخ الرابط.', 'Link copied.')); } catch (e) { toast(url); }
  };
}
function applyAnaFilter() {
  if (state.tab !== 'analyses') return;
  var q = (state.anaQ || '').toLowerCase().trim();
  document.querySelectorAll('.idx-item').forEach(function (it) {
    var n = parseInt(it.getAttribute('data-jump'), 10);
    var a = ANA.filter(function (x) { return x.n === n; })[0];
    var txt = (a.t[0] + ' ' + a.t[1] + ' ' + a.s[0] + ' ' + a.s[1]).toLowerCase();
    var secOk = state.anaSec === 'all' || a.sec === state.anaSec;
    it.hidden = !(secOk && (!q || txt.indexOf(q) >= 0));
  });
  document.querySelectorAll('[data-sec-block]').forEach(function (b) {
    var id = b.getAttribute('data-sec-block');
    var show = state.anaSec === 'all' || state.anaSec === id;
    b.hidden = !show;
    if (q) {
      var any = false;
      b.querySelectorAll('.ana').forEach(function (card) {
        var n = parseInt(card.getAttribute('data-n'), 10);
        var a = ANA.filter(function (x) { return x.n === n; })[0];
        var txt = (a.t[0] + ' ' + a.t[1] + ' ' + a.s[0] + ' ' + a.s[1]).toLowerCase();
        var on = txt.indexOf(q) >= 0;
        card.hidden = !on;
        if (on) any = true;
      });
      if (!any) b.hidden = true;
    } else {
      b.querySelectorAll('.ana').forEach(function (card) { card.hidden = false; });
    }
  });
}

/* ---------- events ---------- */
document.addEventListener('click', function (ev) {
  var b = ev.target.closest ? ev.target.closest('[data-tab],[data-lang],[data-cty],[data-csv],[data-jump],[data-sec-filter],[data-ctl="anaClear"]') : null;
  if (!b) return;
  if (b.hasAttribute('data-tab')) {
    ev.preventDefault();
    state.tab = b.getAttribute('data-tab');
    setHash(state.tab);
    render();
    window.scrollTo(0, 0);
    return;
  }
  if (b.hasAttribute('data-lang')) { setLang(b.getAttribute('data-lang')); return; }
  if (b.hasAttribute('data-cty')) {
    var c = b.getAttribute('data-cty'), i = state.cty.indexOf(c);
    if (i >= 0) state.cty.splice(i, 1); else state.cty.push(c);
    render(); return;
  }
  if (b.hasAttribute('data-csv')) { doCsv(b.getAttribute('data-csv')); return; }
  if (b.hasAttribute('data-sec-filter')) { state.anaSec = b.getAttribute('data-sec-filter'); render(); return; }
  if (b.hasAttribute('data-jump')) {
    ev.preventDefault();
    var n = b.getAttribute('data-jump');
    location.hash = 'a' + n;
    return;
  }
  if (b.getAttribute('data-ctl') === 'anaClear') { state.anaQ = ''; render(); return; }
});
document.addEventListener('change', function (ev) {
  var t0 = ev.target;
  if (!t0 || !t0.getAttribute) return;
  if (t0.hasAttribute('data-deflang')) { setDefLang(t0.value); return; }
  var ctl = t0.getAttribute('data-ctl');
  if (!ctl) return;
  var v = t0.value;
  if (ctl === 'ind') state.ind = v;
  else if (ctl === 'from') state.from = parseInt(v, 10);
  else if (ctl === 'cmpInd') state.cmpInd = v;
  else if (ctl === 'cmpYear') state.cmpYear = v === 'latest' ? 'latest' : parseInt(v, 10);
  else if (ctl === 'simInd') { state.simInd = v; state.simRate = null; state.simTarget = null; }
  else if (ctl === 'simCty') { state.simCty = v; state.simRate = null; }
  else if (ctl === 'simRate') state.simRate = v === '' ? null : parseFloat(v);
  else if (ctl === 'simHorizon') state.simHorizon = parseInt(v, 10);
  else if (ctl === 'simTarget') state.simTarget = v === '' ? null : parseFloat(v);
  else if (ctl === 'scenInd') { state.scen.ind = v; state.scen.base = null; state.scen.target = null; }
  else if (ctl === 'scenCty') { state.scen.cty = v; state.scen.base = null; }
  else if (ctl === 'scenLo') state.scen.lo = v === '' ? 0 : parseFloat(v);
  else if (ctl === 'scenBase') state.scen.base = v === '' ? null : parseFloat(v);
  else if (ctl === 'scenHi') state.scen.hi = v === '' ? 0 : parseFloat(v);
  else if (ctl === 'scenHorizon') state.scen.horizon = parseInt(v, 10);
  else if (ctl === 'scenTarget') state.scen.target = v === '' ? null : parseFloat(v);
  else if (ctl === 'anaQ') { state.anaQ = v; applyAnaFilter(); return; }
  render();
});
document.addEventListener('input', function (ev) {
  var t0 = ev.target;
  if (t0 && t0.getAttribute && t0.getAttribute('data-ctl') === 'anaQ') {
    state.anaQ = t0.value;
    applyAnaFilter();
  }
});
window.addEventListener('hashchange', function () {
  var old = state.tab;
  readHash();
  if (state.tab !== old) render();
  renderPos();
  if (/^a\d+$/.test((location.hash || '').replace('#', ''))) {
    var id = 'a' + location.hash.replace('#a', '');
    var node = document.getElementById(id);
    if (node) node.scrollIntoView({ block: 'start' });
  }
});
window.addEventListener('error', function (e) { ERRORS.push(String(e.message || e.error)); });

/* ---------- boot ---------- */
function boot() {
  var q = location.search || '';
  var ml = /[?&]lang=(ar|en)/.exec(q);
  if (ml) { LANG = ml[1]; }
  var mt = /[?&]tab=([a-z]+)/.exec(q);
  if (mt) { state.tab = mt[1]; }
  var ms = /[?&]sec=([a-z]+)/.exec(q);
  if (ms) { state.anaSec = ms[1]; }
  document.documentElement.lang = LANG;
  document.documentElement.dir = isAr() ? 'rtl' : 'ltr';
  readHash();
  renderHead();
  render();
  /* a deep link to one analysis should land on that analysis, not at the top */
  if (/^#a\d+$/.test(location.hash || '')) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) setTimeout(function () { target.scrollIntoView({ block: 'start' }); }, 30);
  }
  if (/[?&]selftest=1/.test(location.search)) { setTimeout(function () { selfTest(); }, 60); }
  if (/[?&]audit=1/.test(location.search)) { setTimeout(function () { auditDump(); }, 60); }
  if (/[?&]audit=2/.test(location.search)) { setTimeout(function () { auditFigures(); }, 60); }
}

/* Machine-readable dump of what the app actually renders, for the independent check.
   It prints the same numbers the screens show, read back from the stored series. */
function auditDump() {
  var rows = [];
  IND_ORDER.forEach(function (code) {
    COUNTRY_CODES.forEach(function (cty) {
      [1990, 2000, 2010, 2024].forEach(function (y) {
        var v = val(code, cty, y);
        if (v !== null) rows.push({ ind: code, cty: cty, y: y, v: v, dec: idec(code) });
      });
    });
  });
  var pre = document.createElement('pre');
  pre.id = 'audit';
  pre.textContent = JSON.stringify({ rows: rows, analyses: ANA.length, explanations: document.querySelectorAll('details.explain').length });
  document.body.appendChild(pre);
  document.title = 'AUDIT ' + rows.length;
}

/* Machine-readable dump of every analysis card as the page renders it, for the
   independent check: each figure's label and printed value, plus its formula. */
function auditFigures() {
  var out = [];
  ANA.forEach(function (a) {
    var box = document.createElement('div');
    box.innerHTML = anaCard(a);
    var figsOut = [];
    box.querySelectorAll('.fig').forEach(function (f) {
      var l = f.querySelector('.fl'), v = f.querySelector('.fv');
      figsOut.push({ l: l ? l.textContent : '', v: v ? v.textContent.trim() : '' });
    });
    var fm = box.querySelector('.formula');
    out.push({ n: a.n, sec: a.sec, title: a.t ? a.t[1] : '', figs: figsOut, formula: fm ? fm.textContent : '' });
  });
  var pre = document.createElement('pre');
  pre.id = 'audit';
  pre.textContent = JSON.stringify({ analyses: ANA.length, sections: SECS.length, cards: out });
  document.body.appendChild(pre);
  document.title = 'AUDIT2 ' + ANA.length;
}

/* ---------- self-test ---------- */
function selfTest() {
  var rep = { errors: [], screens: 0, analyses: 0, explanations: 0, controls: 0, langs: [], ok: true };
  var startErrors = ERRORS.length;
  ['ar', 'en'].forEach(function (lang) {
    setLang(lang);
    rep.langs.push(lang);
    TABS.forEach(function (tab) {
      state.tab = tab.id;
      render();
      rep.screens++;
      var view = el('view');
      if (!view || view.textContent.length < 200) rep.errors.push('empty screen ' + tab.id + ' (' + lang + ')');
      /* open every explanation on this screen */
      view.querySelectorAll('details.explain').forEach(function (d) { d.open = true; rep.explanations++; });
      /* exercise every select: walk a few options */
      view.querySelectorAll('select').forEach(function (s) {
        var opts = Array.prototype.slice.call(s.options).slice(0, 4);
        opts.forEach(function (o) {
          s.value = o.value;
          s.dispatchEvent(new Event('change', { bubbles: true }));
          rep.controls++;
        });
      });
      /* exercise every button except CSV (which would download) */
      view.querySelectorAll('button').forEach(function (b) {
        if (b.hasAttribute('data-csv')) { rep.controls++; return; }
        try { b.click(); rep.controls++; } catch (e) { rep.errors.push('button ' + (b.textContent || '').slice(0, 20) + ': ' + e); }
      });
      /* restore tab after controls may have changed state */
      state.tab = tab.id; render();
    });
    /* analyses: render every card in this language */
    state.tab = 'analyses'; render();
    rep.analyses = document.querySelectorAll('.ana').length;
    rep.anaMissing = 0;
    document.querySelectorAll('.ana').forEach(function (a) {
      a.querySelectorAll('details.explain').forEach(function (d) { d.open = true; rep.explanations++; });
      var body = a.querySelector('.ana-b');
      var hasFig = a.querySelector('.fig') || a.querySelector('table') || a.querySelector('svg');
      if (!body || body.textContent.trim().length < 20 || !hasFig) { rep.anaMissing++; rep.errors.push('analysis ' + a.getAttribute('data-n') + ' has no computed body (' + lang + ')'); }
      if (!a.querySelector('.formula')) rep.errors.push('analysis ' + a.getAttribute('data-n') + ' has no formula (' + lang + ')');
      if (!a.querySelector('.concl')) rep.errors.push('analysis ' + a.getAttribute('data-n') + ' has no conclusion (' + lang + ')');
    });
    /* open every analysis by hash, as a reader would */
    document.querySelectorAll('.idx-item').forEach(function (it) {
      try { it.click(); rep.controls++; } catch (e) { rep.errors.push('index item: ' + e); }
    });
    state.tab = 'analyses'; render();
    /* simulate: change rate and target */
    state.tab = 'simulate'; render();
    var rate = document.getElementById('simRate');
    if (rate) { rate.value = '3.5'; rate.dispatchEvent(new Event('change', { bubbles: true })); rep.controls++; }
    var tgt = document.getElementById('simTarget');
    if (tgt) { tgt.value = '6000000'; tgt.dispatchEvent(new Event('change', { bubbles: true })); rep.controls++; }
    if (!document.querySelector('.simout')) rep.errors.push('simulation output missing (' + lang + ')');
    /* scenarios: change all three rates and add a target */
    state.tab = 'scenarios'; render();
    var scLo = document.getElementById('scenLo'), scHi = document.getElementById('scenHi'), scTg = document.getElementById('scenTarget');
    if (scLo) { scLo.value = '0.5'; scLo.dispatchEvent(new Event('change', { bubbles: true })); rep.controls++; }
    if (scHi) { scHi.value = '6'; scHi.dispatchEvent(new Event('change', { bubbles: true })); rep.controls++; }
    if (scTg) { scTg.value = '6000000'; scTg.dispatchEvent(new Event('change', { bubbles: true })); rep.controls++; }
    if (!document.querySelector('.simout')) rep.errors.push('scenario output missing (' + lang + ')');
    if (!document.querySelector('[data-csv="scen"]')) rep.errors.push('scenario CSV button missing (' + lang + ')');
    /* compare: switch to a fixed year */
    state.tab = 'compare'; render();
    var cy = document.getElementById('cmpYear');
    if (cy) { cy.value = '2010'; cy.dispatchEvent(new Event('change', { bubbles: true })); rep.controls++; }
    /* series: pick a different indicator */
    state.tab = 'series'; render();
    var isel = document.getElementById('indSel');
    if (isel) { isel.value = 'CO2PC'; isel.dispatchEvent(new Event('change', { bubbles: true })); rep.controls++; }
    /* sources */
    state.tab = 'sources'; render();
    if (!document.querySelector('.licbox')) rep.errors.push('licence block missing (' + lang + ')');
  });
  setLang(DEFLANG);
  state.tab = 'overview'; render();
  rep.errors = rep.errors.concat(ERRORS.slice(startErrors));
  rep.ok = rep.errors.length === 0;
  var out = document.createElement('pre');
  out.id = 'selftest-out';
  out.textContent = JSON.stringify(rep, null, 1);
  document.body.appendChild(out);
  document.title = (rep.ok ? 'SELFTEST OK ' : 'SELFTEST FAIL ') + rep.analyses + ' analyses / ' + rep.explanations + ' explanations / ' + rep.controls + ' controls';
  return rep;
}
window.__selftest = selfTest;
window.__errors = ERRORS;

boot();
