# CODE-GUIDE — شرح الكود جزءاً جزءاً | The code, part by part

## بالعربي

### الفكرة العامة
البرنامج ملف HTML واحد، جواه ثلاث طبقات: **البيانات** (لقطة JSON مدمجة)، **المحرك** (كود يقرأ اللقطة ويرسم ويحسب)، **المحتوى** (102 تحليل مكتوب كوداً). مفيش أي طلب شبكة وقت التشغيل: كل حاجة من اللقطة اللي جوه الملف.

### 1) `build_snapshot.py` — سحب البيانات وبناء اللقطة
- `COUNTRIES`: 22 كياناً (19 دولة + 3 تجميعات معلّمة).
- `SERIES`: 10 مجموعات طلب، كل واحدة بتجيب سلسلة كاملة لكل الدول مرة واحدة (بدل 220 طلباً منفصلاً).
- `fetch()`: بيعيد المحاولة 4 مرات مع انتظار متزايد، وبيفشل بصوت عالٍ لو فشل — مفيش بيانات ناقصة بصمت.
- `--offline`: بيعيد بناء اللقطة من الردود المخزنة في `data/raw/` بدون أي طلب شبكة، فكل معادلة تقدر تتراجع وتتكرر.
- `cell[country][(tag, flow, product)][year]`: فهرس في الذاكرة لكل قيمة خام.
- `ind(...)`: تعريف كل مؤشر: الاسم بالعربي والإنجليزي، الوحدة، عدد الخانات العشرية، الشرح، المصدر/المعادلة، ودالة حساب `fn(country, year)`.
- المعادلات كلها عمليات حسابية على خلايا منشورة: نسب، قسمة على السكان أو الناتج، جمع مكوّنات. **مفيش أي تقدير أو استكمال لسنة ناقصة**.
- `total_series()`: قاعدة «الصفر المستحيل» — صفر منشور بين قيمتين موجبين في سلسلة إجمالية بيتحول لفراغ وبيتسجل في `meta.zero_gaps`.
- `MAIN_PRODUCTS`: قائمة وقود المحطات فقط (بدون TOTPRODS المكرر، وبدون مائي/حرارة أرضية لأنهم مش وقود).
- قسم «فحوص الجودة»: مقارنة TES بمجموع مصادره، CO2 بمجموع وقوده، التوليد بمجموع مصادره، وMTOTOIL بأجزائه — كلها بتتكتب في `meta.issues` (وصلت لصفر بعد الإصلاحات).
- الناتج: `data/snapshot.json` = `{meta, series}`، و`meta` فيه الدول والمؤشرات وطلبات الواجهة البرمجية وتاريخ السحب.

### 2) `build/10_engine.js` — المحرك
- قراءة اللقطة من `<script id="iea-data" type="application/json">`.
- اللغة: `LANG` و`DEFLANG` في `localStorage`، و`t(ar, en)` بترجع النص حسب اللغة، و`document.documentElement.dir` بيتغير لـRTL/LTR.
- التنسيق: `nf(v, dec)` أرقام غربية دايماً مع فاصل آلاف، `sgn()` بإشارة، `pct()`.
- الوصول للبيانات: `val()`, `yearsOf()`, `firstOf()`, `latestOf()`, `gapsOf()`, `chg()` (تغير خطي), `cagr()` (نمو مركب), `shareOf()`, `rankAt()` (بيستثني التجميعات), `rankOf()`, `pearson()`, `median()`.
- الرسوم: `svgLine()` خطوط SVG مكتوبة بالإيد مع محور محسوب (`niceTicks`)، ونقاط مفصولة عند السنوات الناقصة، و`<title>` لكل نقطة؛ `svgBars()` أعمدة أفقية.
- `EX`: قاموس «الشرح المبسط» بأربعة حقول (بيقيس إيه / مثال / من أين الأرقام / ليه يهم) بالعربي والإنجليزي؛ `exFamily()` بتبني شرحاً لأي مؤشر مش مكتوب بالاسم حسب عائلته (وقود، حصة، قطاع، توليد، انبعاثات).
- `csvDownload()`: CSV بترميز UTF-8 مع BOM.

### 3) `build/12_registry.js` و`15_helpers.js`
- سجل بسيط: `sec()` بتضيف قسماً، `ana()` بتضيف تحليلاً وبتديله رقماً تسلسلياً.
- `fv()` بتطلع «رقم + وحدة + كود المؤشر والسنة» في شكل موحّد، و`fs()` للحصص، و`fnum()` للأرقام المحسوبة.

### 4) `build/20_views.js` — الشاشات الأربع الأولى
- `state`: كل اختيارات المستخدم (المؤشر، الدول، السنة، معدل المحاكاة، الأفق، الهدف).
- `viewOverview()`: 8 كروت من `latestOf`، جمل محسوبة من `chg`/`shareOf`، رسم الإمداد، مزيج التوليد، جدول التغطية.
- `viewSeries()`: قائمة 86 مؤشراً (اللي عندها بيانات لمصر أولاً)، شرائح الدول، رسم وجدول وقائمة سنوات ناقصة بالاسم.
- `viewCompare()`: `rankAt` بترتيب تنازلي، أعمدة، جدول بالفرق عن الأعلى والوسيط، والتجميعات مستثناة.
- `viewSimulate()`: `latestOf` + معدل (تاريخي افتراضياً) = `base × (1+r)^n`، والحساب العكسي `(target/base)^(1/n) − 1`، وجدول يفصل المقاس عن المُسقَط.

### 5) `build/ana/*.js` — 102 تحليل في 9 أقسام
كل تحليل كائن فيه: القسم، المؤشرات المستخدمة، العنوان والوصف بالعربي والإنجليزي، شرح مبسط، ودالة `run()` بترجع:
- `html`: الأرقام في كروت،
- `f`: المعادلة بالأرقام الحقيقية،
- `as`: الافتراض،
- `cn`: الخلاصة المكتوبة.
كل الأرقام بتتحسب وقت العرض من اللقطة، فالخلاصة ما بتفصلش عن البيانات أبداً.

### 6) `build/40_boot.js` — الفهرس والمصادر والتشغيل
- `anaCard()` بترسم كارت التحليل، `viewAnalyses()` الفهرس بالبحث والتصفية، `viewSources()` كل بيانات المصدر والترخيص والفحوص.
- موجّه الأحداث: أي زر أو قائمة بتتقرا من `data-ctl` وبتحدّث `state` وبتعيد الرسم.
- `selfTest()`: بيلف على الشاشات الست في اللغتين، بيفتح كل شرح، بيجرب كل قائمة وزر، وبيكتب النتيجة في `<pre id="selftest-out">` والعنوان.
- `auditDump()`: بيطبع كل قيمة يعرضها البرنامج في JSON عشان `verify.py` يقارنها بحساب مستقل.

### 7) `build/build.py` و`verify.py`
- `build.py` بيجمع: shell + CSS + snapshot + المحرك + التحليلات + التشغيل في ملف واحد.
- `verify.py` بيسيب كل ده ويقرأ **الردود الخام** في `data/raw/`، بيعيد حساب 27 رقماً بكود مختلف، وبيفتح الصفحة في Chrome بلا واجهة (`?audit=1`)، وبيقارن. النتيجة في `data/verification.json`.

---

## English

### The shape of it
One HTML file with three layers: **data** (an embedded JSON snapshot), **engine** (code that reads the snapshot, computes and draws), and **content** (the 53 analyses, written as code). No network call at run time: everything comes from the snapshot inside the file.

### 1) `build_snapshot.py` — fetching and building the snapshot
- `COUNTRIES`: 22 entities (19 countries + 3 aggregates, flagged as such).
- `SERIES`: ten request sets, each fetching a whole series for every country at once instead of 220 single requests.
- `fetch()` retries four times with growing waits and fails loudly; no data goes missing quietly.
- `cell[country][(tag, flow, product)][year]` indexes every raw value in memory.
- `ind(...)` defines each indicator: Arabic and English name, unit, decimals, explanation, source/formula, and a `fn(country, year)` computing it.
- Every derivation is arithmetic on published cells: ratios, division by population or GDP, sums of components. **No estimation, no filling of a missing year.**
- `total_series()` implements the impossible-zero rule: a published zero between two positive values in a total series becomes a gap and is logged.
- `MAIN_PRODUCTS` lists power-plant fuels only (no duplicate TOTPRODS, no hydro or geothermal, which are not fuels).
- The quality-checks block reconciles TES with its sources, CO2 with its fuels, generation with its sources and MTOTOIL with its parts, writing any discrepancy into `meta.issues` (zero after the fixes).
- Output: `data/snapshot.json` = `{meta, series}`.

### 2) `build/10_engine.js` — the engine
- Reads the snapshot from the embedded JSON script tag.
- Language: `LANG` and `DEFLANG` in localStorage, `t(ar, en)` picks the string, and `dir` flips between RTL and LTR.
- Formatting: `nf()` always Western digits with thousands separators; `sgn()`, `pct()`.
- Data access: `val`, `yearsOf`, `firstOf`, `latestOf`, `gapsOf`, `chg`, `cagr`, `shareOf`, `rankAt` (aggregates excluded), `rankOf`, `pearson`, `median`.
- Charts: hand-written SVG. `svgLine` computes its own axis (`niceTicks`), breaks the path at missing years, and gives every point a `<title>`; `svgBars` draws horizontal bars.
- `EX` holds the plain explanations in four fields (what it measures, analogy, where the numbers come from, why it matters) in both languages; `exFamily()` builds one for any indicator not written by name, from its family (fuel, share, sector, generation, emissions).
- `csvDownload()` writes UTF-8 CSV with a BOM.

### 3) `build/12_registry.js` and `15_helpers.js`
- A tiny registry: `sec()` adds a section, `ana()` adds an analysis and numbers it.
- `fv()` returns a figure in the standard shape (value, unit, indicator code and year), `fs()` for shares, `fnum()` for computed numbers.

### 4) `build/20_views.js` — the first four screens
- `state` holds every user choice.
- `viewOverview()`: eight cards from `latestOf`, computed sentences from `chg`/`shareOf`, the supply chart, the generation mix, the coverage table.
- `viewSeries()`: the 82-indicator list (Egypt-covered first), country chips, chart, table, and the missing years named.
- `viewCompare()`: `rankAt` sorted, bars, and a table of gaps to the top and the median, with aggregates excluded.
- `viewSimulate()`: `base × (1+r)^n` with the historical rate as the default, the reverse `(target/base)^(1/n) − 1`, and a table separating measured from projected.

### 5) `build/ana/*.js` — 53 analyses
Each is an object with a section, the indicators it uses, a bilingual title and subtitle, a plain explanation, and a `run()` returning `html` (figures), `f` (the formula with real numbers), `as` (the assumption) and `cn` (the written conclusion). Every figure is computed at render time from the snapshot, so a conclusion can never drift from the data.

### 6) `build/40_boot.js` — index, sources, boot, self-test
- `anaCard()` renders a card, `viewAnalyses()` the searchable index, `viewSources()` the source, licence, requests and checks.
- One delegated event handler reads `data-ctl` from controls, updates `state`, re-renders.
- `selfTest()` walks six screens in two languages, opens every explanation, exercises every select and button, and writes its result to `<pre id="selftest-out">` and the title.
- `auditDump()` prints every value the app renders as JSON so `verify.py` can compare it with an independent calculation.

### 7) `build/build.py` and `verify.py`
- `build.py` assembles shell + CSS + snapshot + engine + analyses + boot into one file.
- `verify.py` ignores all of that: it reads the **raw responses** in `data/raw/`, recomputes 27 figures with separate code, opens the page in headless Chrome (`?audit=1`) and compares. Result in `data/verification.json`.

### 7) التحليلات الجديدة (54–102)
- `build/ana/70_diversity.js`: قسم التركّز. دوال مساعدة `hhiOf(codes, cty, y)` (مؤشر هيرفندال = مجموع مربعات الحصص)، `effSources(h)` (1 ÷ HHI)، `countAbove(codes, cty, y, thr)`.
- `build/ana/72_trade.js`: قسم التجارة. `yoyVolatility()` (متوسط التغير السنوي المطلق)، `firstYearWhere()`، `sumSeries()`.
- `build/ana/74_econ.js`: قسم الاقتصاد (مرونات، كثافات، كفاءة، سعر وبنزين، فقد).
- `build/ana/76_supply2.js`, `78_power2.js`, `80_use2.js`, `82_emit2.js`, `84_fwd2.js`: تحليلات إضافية داخل الأقسام القائمة، ونفس العقد (`run()` بترجع `html` و`f` و`as` و`cn`).
- كل تحليل بياخد رقمه من ترتيب التحميل (`ana()` بتزود عداد)، فالأقسام القديمة حافظت على أرقامها 1–53 والجديد بدأ من 54.

### 8) شاشة السيناريوهات (`viewScenarios` في `20_views.js`)
- `state.scen` فيه المؤشر والدولة والتلات معدلات والأفق والهدف.
- `scenBaseRate()` بتحسب المعدل التاريخي لآخر 10 سنين كافتراضي، و`scenAt(base, r, years)` = `base × (1 + r)^years`.
- الجدول بيفصل المقاس (منشور) عن المُسقَط (كل خلية عليها شارة «إسقاط»)، والمعادلات مطبوعة لكل مسار، والحساب العكسي `(target ÷ base)^(1/n) − 1` مع سنة الوصول على المسار الأساسي.

### 9) أوضاع الفحص
- `?selftest=1`: بيمشي على كل الشاشات واللغتين، بيفتح كل شرح، بيجرّب كل قائمة وزر، بيفتح كل تحليل من الفهرس، وبيتحقق إن كل كارت فيه أرقام ومعادلة وخلاصة.
- `?audit=1`: بيدفن قيم المؤشرات الأربع سنين لكل دولة بصيغة JSON (للمقارنة مع `verify.py`).
- `?audit=2`: بيدفن **كل رقم مطبوع في كل تحليل** (العنوان والقيمة والمعادلة)، وده اللي بيخلي التحقق المستقل يقدر يقارن أرقام التحليلات نفسها.
- `?tab=` و`?sec=` و`?lang=` و`#aNN`: روابط مباشرة لشاشة أو قسم أو تحليل بلغة محددة.

## In English

### The same structure in English
- **One HTML file, three layers:** the data (an embedded JSON snapshot), the engine (language, formatting, accessors, charts, CSV) and the content (the analyses written as code). No network request at run time.
- **`build_snapshot.py`** fetches ten series for 22 entities in ten requests, derives 86 indicators by plain arithmetic on published cells, applies the impossible-zero rule, runs the reconciliation checks, and writes `data/snapshot.json`. With `--offline` it rebuilds everything from `data/raw/` without touching the network.
- **`build/10_engine.js`** reads the snapshot, holds language state (Arabic/English with a saved default and full RTL), formats numbers with Western digits, exposes `val`, `chg`, `cagr`, `shareOf`, `rankAt`, `pearson`, `median`, draws SVG line and bar charts, and prints the plain explanations.
- **`build/20_views.js`** holds overview, series, comparison, simulation and the new scenarios screen; **`build/ana/*.js`** holds the 102 analyses; **`build/40_boot.js`** holds the analyses index, the sources screen, routing, the self-test and the two audit dumps.
- **Every analysis** returns `html` (its figures), `f` (the formula with real numbers substituted), `as` (the assumption) and `cn` (the conclusion), all computed at render time from the snapshot, so no printed number can drift from the data.
- **New helper functions** in the added files: `hhiOf`/`effSources`/`countAbove` (concentration), `yoyVolatility`/`firstYearWhere`/`sumSeries` (trade), and `scenBaseRate`/`scenAt` (scenarios).
- **Checks:** `?selftest=1` walks every screen in both languages and every analysis, `?audit=1` dumps indicator values, `?audit=2` dumps every figure printed inside every analysis, and `verify.py` recomputes 57 of them from the raw responses with its own code.
