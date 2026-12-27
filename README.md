# وكالة الطاقة الدولية — إحصاءات الطاقة | IEA energy statistics: Egypt and the world

**أسئلة يجيبها:** هل انخفضت كثافة الطاقة في مصر؟ وأي الوقود يحمل العبء الأكبر؟
**Questions it answers:** Did Egypt's energy intensity fall, and which fuel carries the largest share?

> **البيانات غير مضمّنة في هذا المستودع** — ترخيص المصدر لا يسمح بإعادة توزيع البيانات. الكود وسكربتات البناء والتحليلات موجودة كاملة، وطريقة تنزيل البيانات من المصدر مشروحة في قسم تحديث البيانات أدناه.
> **The data is not included in this repository** — the source licence does not permit redistribution. The code, build scripts and analyses are complete; how to fetch the data yourself is described in the data-refresh section below.


![لقطة من البرنامج / Screenshot](shots/overview-ar.png)

### تطبيق تحليل ومحاكاة من بيانات الوكالة — ملف HTML واحد يعمل بدون إنترنت
### One offline HTML file: analysis and simulation on IEA energy data

---

## بالعربي

### إيه ده؟
ملف واحد (`IEA-Energy.html`) بيفتح بالدبل كليك، بدون إنترنت وبدون تثبيت، وجواه لقطة بيانات من **وكالة الطاقة الدولية — متصفح إحصاءات الطاقة** (أرصدة الطاقة العالمية، الهايلايتس المجانية): **86 مؤشراً** لـ**22 دولة وتجميع** من 1990 لـ2024، بمصر أولاً في كل شاشة وكل ترتيب.

**الملف:** `IEA-Energy.html` (حوالي 1.4 ميجابايت، البيانات والكود جواه).

### الشاشات
| الشاشة | فيها إيه |
|---|---|
| نظرة عامة | 8 كروت بآخر رقم لمصر، 4 جمل محسوبة، رسم الإمداد 1990–2024، مزيج توليد الكهرباء، وجدول تغطية البيانات |
| السلاسل الزمنية | مؤشر تختاره + دول تختارها + سنة بداية، رسم وجدول وكل سنة ناقصة بالاسم |
| مقارنة الدول | نفس المؤشر في 19 دولة (والتجميعات مستثناة)، أعمدة + ترتيب + الفرق عن الأعلى والوسيط |
| محاكاة | آخر رقم مقاس + معدل تختاره = إسقاط بمعادلة ظاهرة، وحساب عكسي للمعدل المطلوب لهدف |
| سيناريوهات | تلات مسارات نمو (منخفض/أساسي/مرتفع) على نفس المؤشر، كل مسار بمعادلته، جدول مقاس مقابل مُسقَط، وحساب عكسي لهدف |
| التحليلات | **102 تحليل مرقّم** في 9 أقسام، كل واحد بأرقامه ومعادلته وافتراضه وخلاصته |
| المصادر والمنهج | المصدر، الترخيص وشروطه، كل طلب اتنفذ، 86 مؤشراً بمعادلاتهم وتغطيتهم، فحوص الجودة، الحدود، وتنزيل كل البيانات |

### اللي مطلوب وموجود
- **ملف واحد أوفلاين**، البيانات مدمجة، مفيش أي طلب شبكة وقت التشغيل.
- **عربي وإنجليزي** بزر تبديل + **لغة افتراضية قابلة للتحديد** بتتحفظ، و**RTL كامل**.
- **«شرح مبسط» مطوي** على **كل شاشة وكل رسم وكل جدول وكل مؤشر وكل تحليل وكل زر تحكم**: بيقيس إيه، مثال من الحياة، من أين تأتي الأرقام، وليه يهم. (458 بلوك شرح في الاختبار الذاتي.)
- **كل رقم بيسمّي مؤشره وسنته ووحدته** تحت الرقم مباشرة.
- **السنوات الناقصة فراغ مش صفر**، ومكتوبة بالاسم.
- **الإسقاطات معلّمة «إسقاط»** ومعادلتها ظاهرة، ومفيش رقم إسقاط منسوب للوكالة.
- **مفيش جمع مزدوج**: النفط يُستخدم كمجموع MTOTOIL ومش بيتجمع مع أجزائه، والتجميعات الإقليمية معلّمة كتجميع ومستثناة من الترتيب.
- **تصدير CSV** من كل شاشة + تنزيل اللقطة كاملة (6,196 قيمة).

### التحليلات (102)
1. **الإمداد (1–9 و78–82):** من كام لكام، نصيب الفرد مقابل العالم، مزيج 2024، تغير المزيج، الاكتفاء الذاتي، الاعتماد على الاستيراد، أكبر سنة وأكبر هبوط، موقع مصر، الغاز إنتاج مقابل استخدام، ثم الفحم من باب الصناعة، فجوة الغاز، المتجددة اللي كبرت وحصتها نزلت، المائي المتوقف، والاستخدام غير الطاقي.
2. **الكهرباء (10–19 و83–87):** المزيج، النمو، المتجددة، الشمس والرياح، كهرباء الفرد، الفقد، كفاءة التحويل، سنوات القفزات، التبادل عبر الحدود، من التوليد للاستهلاك، ثم الغاز في التوليد، الشمس والرياح بالتفصيل، توليد النفط كوقود توازن، القدرة المكافئة، وكهرباء الفرد مقابل أفريقيا والعالم.
3. **الاستهلاك النهائي (20–28 و88–92):** الحجم، القطاعات، مين كبر أسرع، النقل، المنازل، كثافة الصناعة، غير الطاقي، التركيبة، الكهربة، ثم النقل كأكبر مساهم في الزيادة، المنازل اللي نزلت، الصناعة، قفزة التجاري 1996، والغاز اللي وقف.
4. **الانبعاثات (29–37 و93–96):** من 78 لـ236، انبعاثات الفرد، الوقود، القطاعات، كثافة الكهرباء، كثافة الطاقة، كثافة الاقتصاد، الفصل عن النمو، أكبر هبوط، ثم تحليل كايا، الكهرباء 38%، النقل، والتراكمي.
5. **المقارنات (38–46 و97–98):** خمسة ترتيبات، مصر مقابل السعودية والمغرب، الدخل والكهرباء، وسيط 19 دولة، ثم مصر مقابل تركيا، والفجوة عن الوسيط 1990 مقابل 2024.
6. **إلى الأمام (47–53 و99–102):** إسقاط الإمداد، التوليد والقدرة، معدل المتجددة لـ42%، الانبعاثات، الحساسية، الغاز 2035، السعر والاستهلاك، ثم ثلاثة سيناريوهات، الحساب العكسي لكثافة الكربون، زمن التضاعف، وفجوة الغاز 2035.
7. **التركّز والتنوّع (54–61):** هيرفندال للإمداد وللتوليد، الغاز في مكانين، عدد المصادر الحقيقية، الانكشاف الإجمالي، تركّز القطاعات، ترتيب مصر، والكهربة.
8. **التجارة عبر الحدود (62–69):** من مصدّر لمستورد، الواردات الإجمالية، صادرات الغاز، واردات الغاز، ميزان الغاز، النفط، تقلّب التجارة، والاعتماد مقابل 19 دولة.
9. **الطاقة والاقتصاد (70–77):** مرونة الطاقة للناتج، كثافة الطاقة، فصل الكربون، الناتج لكل جيجاجول، نصيب الفرد، كفاءة المحطات، سعر البنزين، والفقد.

### البيانات والمنهج
- **المصدر:** IEA — Energy Statistics Data Browser، `https://api.iea.org/stats`، منتج World Energy Balances Highlights (طبعة يوليو 2026 النهائية، ملف 14 أكتوبر 2026).
- **تاريخ السحب:** 26 ديسمبر 2026 (مكتوب في البرنامج وفي اللقطة).
- **الترخيص:** صفحة المتصفح مكتوب عليها **CC BY 4.0**، لكن شروط الاستخدام العامة للوكالة بتستثني «قواعد البيانات ومستكشفات البيانات المستقلة» من CC BY 4.0، وصفحة المنتج مكتوب عليها «Free» من غير رخصة مفتوحة. الأرقام مجانية للاستخدام التحليلي مع نسبة العمل للوكالة، وأي استخدام تجاري أو إعادة نشر للقاعدة محتاج موافقة الوكالة (Rights@iea.org). البرنامج عمل مشتق ومش معتمد من الوكالة.
- **2025 مستثناة:** القيم الأولية في الهايلايتس اتشالت، وكل السلاسل بتنتهي 2024 عشان المقارنة على طبعة نهائية واحدة.
- **الفحوص:** صفر مفاتيح مكررة؛ مجاميع TES وانبعاثات CO2 والتوليد تطابق مجموع مكوناتها في كل دولة وسنة بفارق أقل من 1%؛ MTOTOIL = CRNGFEED + TOTPRODS؛ قاعدة الصفر المستحيل مطبقة.

### التحقق
- **57 رقماً** أعيد حسابها بسكربت مستقل (`verify.py`) من **الردود الخام** للواجهة البرمجية بكود مختلف عن كود البرنامج، ومقارنتها بما يعرضه الصفحة فعلاً في Chrome بلا واجهة: **57/57 مطابق**. منها 28 رقماً على مستوى المؤشرات و29 رقماً من داخل التحليلات الجديدة (تركّز، تجارة، مرونات، كايا، تراكمي، سيناريوهات). التفاصيل في `data/verification.json`.
- **اختبار ذاتي** (`?selftest=1`): 7 شاشات × لغتين، 102 تحليل، 458 بلوك شرح، 380 عنصر تحكم، وكل تحليل اتفتح من الفهرس، **صفر أخطاء JavaScript**.
- **مراجعة بصرية** لـ16 صورة حقيقية (8 شاشات × عربي/إنجليزي) وتصحيح ما ظهر: محور رأسي كان بينزل تحت الصفر في رسوم موجبة، وترتيب حقول التحكم، وحقل سنة اتنسّق كرقم فيه فاصلة آلاف.

### الملفات
```
IEA-Energy.html            التطبيق (افتحه بالدبل كليك)
shots/                     12 صورة حقيقية من التطبيق
build/shell.html           الهيكل
build/app.css              التنسيق
build/10_engine.js         المحرك: البيانات، اللغة، المساعدات، الرسوم، الشرح، CSV
build/12_registry.js       سجل التحليلات
build/15_helpers.js        مساعدات الأرقام
build/20_views.js          شاشات النظرة العامة والسلاسل والمقارنة والمحاكاة
build/ana/*.js             53 تحليلاً في 6 ملفات
build/40_boot.js           شاشة التحليلات والمصادر والتشغيل والاختبار الذاتي
build/build.py             تجميع الملف الواحد
build_snapshot.py          سحب البيانات من الواجهة وبناء اللقطة
data/snapshot.json         اللقطة (نفسها المدمجة)
data/raw/*.json            الردود الخام من الواجهة (للمراجعة المستقلة)
data/verification.json     نتيجة التحقق المستقل
verify.py                  سكربت التحقق
CODE-GUIDE.md              شرح الكود جزءاً جزءاً
LOG.md                     سجل المشروع
```

---

## English

### What this is
One file (`IEA-Energy.html`) that opens with a double click, works fully offline with no installation, and carries a snapshot of the **IEA Energy Statistics Data Browser** (World Energy Balances Highlights): **86 indicators** for **22 countries and aggregates**, 1990–2024, with Egypt first on every screen and in every ranking.

**File:** `IEA-Energy.html` (~1.4 MB, data and code embedded).

### Screens
| Screen | What it holds |
|---|---|
| Overview | 8 cards with Egypt's latest values, four computed sentences, the 1990–2024 supply chart, the generation mix, and a coverage table |
| Series | Pick an indicator, countries and a start year; chart, table and every missing year named |
| Comparison | The same indicator across 19 countries (aggregates excluded), bars, rank, gap to top and median |
| Simulation | Last measured value + a rate you choose = a projection with the formula shown, plus the reverse calculation for a target |
| Scenarios | Three growth paths (low, base, high) on one indicator, each with its formula, a measured-versus-projected table, and a reverse calculation for a target |
| Analyses | **102 numbered analyses** in nine sections, each with its figures, formula, assumption and conclusion |
| Sources & method | Source, licence and its conditions, every request made, all 86 indicators with formulas and coverage, the data checks, the limits, and a full data download |

### What was asked for, and is here
- **One offline file**; data embedded; no network request at run time.
- **Arabic and English** with a switch, a **configurable default language** that is remembered, and **full RTL**.
- **A collapsed "Plain explanation"** on **every screen, chart, table, indicator, analysis and control**: what it measures, an everyday analogy, where the numbers come from, why it matters. (458 blocks in the self-test.)
- **Every figure names its indicator, year and unit** directly under the number.
- **Missing years stay gaps, never zero**, and are named.
- **Projections are labelled** with the formula shown; no projected value is attributed to the IEA.
- **No double counting**: oil is the MTOTOIL aggregate and is never summed with its own parts; regional aggregates are labelled and excluded from rankings.
- **CSV export** from every screen, plus the whole snapshot (6,196 values).

### Analyses (102)
1. **Supply (1–9, 78–82):** first to last, per person against the world, the 2024 mix, the shift since 1990, self-sufficiency, import dependence, the peak year and largest fall, Egypt in Africa and the world, gas output against use, then coal entering through industry, the gas gap, renewables growing while their share fell, hydro at its ceiling, and non-energy use.
2. **Electricity (10–19, 83–87):** the generation mix, growth, renewables, solar and wind, electricity per person, losses, conversion efficiency, the jump years, cross-border trade, generation to consumption, then gas in generation, solar and wind in detail, oil as the balancing fuel, the capacity implied, and electricity per person against Africa and the world.
3. **Final consumption (20–28, 88–92):** size, sectors, who grew fastest, transport, households, industrial intensity, non-energy use, the fuel mix, electrification, then transport as the largest contributor to the increase, households falling, industry, the 1996 commercial jump, and gas flattening.
4. **Emissions (29–37, 93–96):** 78 to 236 Mt, per person, the responsible fuel, the sectors, carbon intensity of power, of energy, of the economy, decoupling, the largest fall, then the Kaya decomposition, power at 38%, transport, and the cumulative total.
5. **Comparisons (38–46, 97–98):** five rankings, Egypt against Saudi Arabia and Morocco, income and electricity, the 19-country median, then Egypt against Türkiye and the gap to the median in 1990 against 2024.
6. **Forward (47–53, 99–102):** supply to 2035, generation and the capacity implied, the rate renewables need for 42%, emissions, sensitivity, gas in 2035, price against consumption, then three scenarios, the reverse calculation for carbon intensity, doubling time, and the 2035 gas gap.
7. **Concentration and diversity (54–61):** Herfindahl for supply and for generation, gas in two places, the number of real sources, gross exposure, sector concentration, Egypt's rank, and electrification.
8. **Cross-border trade (62–69):** exporter to importer, gross imports, gas exports, gas imports, the gas balance, oil, trade volatility, and dependence against 19 countries.
9. **Energy and the economy (70–77):** energy elasticity of output, energy intensity, carbon decoupling, output per gigajoule, per person, plant efficiency, the petrol price, and losses.

### Data and method
- **Source:** IEA — Energy Statistics Data Browser, `https://api.iea.org/stats`, World Energy Balances Highlights (July 2026 final edition, file dated 14 October 2026).
- **Downloaded:** 26 December 2026 (recorded in the app and in the snapshot).
- **Licence:** the browser page carries **CC BY 4.0**, but the IEA's own Open Use Terms exclude "standalone datasets, data explorers and databases" from CC BY 4.0, and the product page says "Free" without an open licence. The figures are free for analytical use with attribution to the IEA; commercial use or redistribution of the dataset needs the IEA's permission (Rights@iea.org). This app is a derived work and is not endorsed by the IEA.
- **2025 excluded:** preliminary values in the highlights were dropped so every series ends at 2024 and all comparisons use one final vintage.
- **Checks:** zero duplicate keys; TES, CO2 and generation each reconcile with their own components for every country and year within 1%; MTOTOIL = CRNGFEED + TOTPRODS; the impossible-zero rule is applied.

### Verification
- **57 figures** recomputed by an independent script (`verify.py`) from the **raw API responses** with code separate from the app, compared with what the page actually renders in headless Chrome: **57/57 match**. 28 are indicator-level and 29 are figures printed inside the new analyses (concentration, trade, elasticities, Kaya, cumulative, scenarios). Details in `data/verification.json`.
- **Self-test** (`?selftest=1`): seven screens × two languages, 102 analyses, 458 explanation blocks, 380 controls, every analysis opened from the index, **zero JavaScript errors**.
- **Visual review** of 16 real screenshots (eight screens × Arabic/English), with what they showed fixed: a chart axis dipping below zero on positive data, control-field ordering, and a year printed with a thousands separator.

### Files
See the Arabic file list above; `CODE-GUIDE.md` explains the code part by part in both languages.

### Running notes
- Opens in any current Chrome, Edge or Firefox. Nothing to install.
- Numbers are always Western digits (1234.5) in both languages so they paste into Excel correctly.
- The CSV download is UTF-8 with a BOM so Arabic opens correctly in Excel.

## لينكس / Linux

```bash
bash run.sh
```

البيانات غير مضمّنة هنا، فالسكربت يتأكد من بايثون ويترجم سكربتات البناء ويطبع أمر البناء `python3 build/build.py` بعد تنزيل البيانات من المصدر.

```bash
bash run.sh
```

The data is not included, so the script checks python3, compiles the build scripts and prints the build command `python3 build/build.py` to run after fetching the data from the source.
