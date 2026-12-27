#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
build_snapshot.py — IEA energy statistics (Energy Statistics Data Browser API)

Fetches the free IEA "World Energy Balances / World Energy Statistics" highlight
series from https://api.iea.org/stats, keeps the raw responses under data/raw/,
and derives the indicator series that the offline app embeds (data/snapshot.json).

No value is ever estimated, interpolated or filled. Every derived series is a
straight arithmetic combination of published cells, and its formula is recorded
in the snapshot metadata so the app and the verifier can print it.
"""
import json, os, sys, time, urllib.parse, urllib.request
from collections import defaultdict, OrderedDict

BASE = "https://api.iea.org/stats"
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = HERE
RAW = os.path.join(ROOT, "data", "raw")
Y0, Y1 = 1990, 2024          # 2025 is preliminary in the free highlights: excluded on purpose

COUNTRIES = [
    ("EGY", "مصر", "Egypt"),
    ("SAU", "السعودية", "Saudi Arabia"),
    ("MAR", "المغرب", "Morocco"),
    ("JOR", "الأردن", "Jordan"),
    ("TUR", "تركيا", "Türkiye"),
    ("ZAF", "جنوب أفريقيا", "South Africa"),
    ("DZA", "الجزائر", "Algeria"),
    ("LBY", "ليبيا", "Libya"),
    ("TUN", "تونس", "Tunisia"),
    ("ISR", "إسرائيل", "Israel"),
    ("ARE", "الإمارات", "United Arab Emirates"),
    ("QAT", "قطر", "Qatar"),
    ("KWT", "الكويت", "Kuwait"),
    ("IRQ", "العراق", "Iraq"),
    ("SDN", "السودان", "Sudan"),
    ("ETH", "إثيوبيا", "Ethiopia"),
    ("KEN", "كينيا", "Kenya"),
    ("NGA", "نيجيريا", "Nigeria"),
    ("GHA", "غانا", "Ghana"),
    ("WORLD", "العالم", "World"),
    ("AFRICA", "أفريقيا (تجميع الوكالة)", "Africa (IEA aggregate)"),
    ("WEOMIDEAST", "الشرق الأوسط (تجميع الوكالة)", "Middle East (IEA aggregate)"),
]
AGGREGATES = {"WORLD", "AFRICA", "WEOMIDEAST"}

# (file tag, query)
SERIES = [
    ("bal_tes",   {"series": "BALANCES", "flows": "TES"}),
    ("bal_tfc",   {"series": "BALANCES", "flows": "TFC"}),
    ("bal_prod",  {"series": "BALANCES", "flows": "INDPROD"}),
    ("bal_trade", {"series": "BALANCES", "flows": "IMPORTS,EXPORTS"}),
    ("bal_total", {"series": "BALANCES", "products": "TOTAL"}),
    ("bal_main",  {"series": "BALANCES", "flows": "MAINELEC"}),
    ("eh",        {"series": "ELECTRICITYANDHEAT"}),
    ("co2",       {"series": "CO2"}),
    ("ind",       {"series": "INDICATORS"}),
    ("prices",    {"series": "PRICES"}),
]


def fetch(params, tries=4):
    url = BASE + "?" + urllib.parse.urlencode(params)
    last = None
    for k in range(tries):
        try:
            with urllib.request.urlopen(url, timeout=90) as r:
                return json.loads(r.read().decode("utf-8")), url
        except Exception as e:                                    # noqa: BLE001
            last = e
            time.sleep(2 + 3 * k)
    raise SystemExit("fetch failed: %s -> %s" % (url, last))


OFFLINE = "--offline" in sys.argv


def main():
    os.makedirs(RAW, exist_ok=True)
    raw = {}          # raw[cty][tag] = list of rows
    requests = {}     # request urls for the sources screen
    if OFFLINE:
        # rebuild the snapshot from the stored API responses, with no network call
        prev = os.path.join(ROOT, "data", "snapshot.json")
        if os.path.exists(prev):
            requests = json.load(open(prev, encoding="utf-8"))["meta"].get("requests", {})
    codes = ",".join(c for c, _a, _e in COUNTRIES)
    for tag, q in SERIES:
        params = dict(q)
        params["countries"] = codes
        path = os.path.join(RAW, "%s.json" % tag)
        if OFFLINE:
            rows = json.load(open(path, encoding="utf-8"))
            url = requests.get(tag) or (BASE + "?" + urllib.parse.urlencode(params))
        else:
            rows, url = fetch(params)
        requests[tag] = url
        if not OFFLINE:
            with open(path, "w", encoding="utf-8") as f:
                json.dump(rows, f, ensure_ascii=False)
        seen = defaultdict(int)
        for r in rows:
            seen[r.get("country")] += 1
        raw[tag] = rows
        print("%-10s %7d rows  countries:%d" % (tag, len(rows), len(seen)))
        missing = [c for c, _a, _e in COUNTRIES if c not in seen]
        if missing:
            print("           no rows for:", missing)
        time.sleep(0.2)

    # ---------- index raw rows ----------
    # cell[cty][(tag, flow, product)][year] = value
    cell = {}
    units = {}
    labels = {}
    for code, _a, _e in COUNTRIES:
        cell[code] = defaultdict(dict)
    for tag, rows in raw.items():
        for r in rows:
            try:
                y = int(r["year"])
            except (KeyError, ValueError, TypeError):
                continue
            code = r.get("country")
            if code not in cell:
                continue
            key = (tag, r.get("flow"), r.get("product"))
            v = r.get("value")
            cell[code][key][y] = None if v is None else float(v)
            if v is not None:
                units[key] = r.get("units")
                labels[key] = (r.get("flowLabel"), r.get("productLabel"))

    def get(cty, tag, flow=None, product=None, y=None):
        d = cell[cty].get((tag, flow, product), {})
        if y is None:
            return d
        return d.get(y)

    years_all = list(range(Y0, Y1 + 1))

    # ---------- derived indicators ----------
    # each: code -> dict(ar, en, unit_ar, unit_en, dec, note_ar, note_en, formula_ar, formula_en, source, fn)
    IND = OrderedDict()

    def ind(code, ar, en, uar, uen, dec, note_ar, note_en, src_ar, src_en, fn):
        IND[code] = dict(code=code, ar=ar, en=en, unit_ar=uar, unit_en=uen, dec=dec,
                         note_ar=note_ar, note_en=note_en, src_ar=src_ar, src_en=src_en, fn=fn)

    def pick(tag, flow=None, product=None, scale=1.0):
        return lambda c, y: (None if get(c, tag, flow, product, y) is None else get(c, tag, flow, product, y) * scale)

    def total_series(c, tag, flow, product):
        """Series with the 'impossible zero' rule applied: a published 0 sitting between
        two positive published values in a total series is treated as a gap and logged."""
        d = get(c, tag, flow, product)
        out = {}
        for y in years_all:
            v = d.get(y)
            if v == 0:
                prev = d.get(y - 1); nxt = d.get(y + 1)
                if prev and nxt and prev > 0 and nxt > 0:
                    ZERO_GAPS.append((c, tag, flow, product, y))
                    out[y] = None
                    continue
            out[y] = v
        return out

    ZERO_GAPS = []
    MAIN_PRODUCTS = ["COAL", "MTOTOIL", "NATGAS", "COMRENEW", "NUCLEAR", "PEAT", "OILSHALE", "WASTE", "OTHER"]
    # MTOTOIL already contains CRNGFEED + TOTPRODS, and HYDRO/GEOTHERM are not fuels:
    # only these products are summed as fuel input to electricity plants.

    def ratio(num_fn, den_fn):
        def f(c, y):
            a = num_fn(c, y); b = den_fn(c, y)
            if a is None or b in (None, 0):
                return None
            return a / b
        return f

    def share(num_fn, den_fn, pct=True):
        r = ratio(num_fn, den_fn)
        return lambda c, y: (None if r(c, y) is None else r(c, y) * (100.0 if pct else 1.0))

    TES = lambda c, y: total_series(c, "bal_tes", "TES", "TOTAL").get(y)
    TFC = lambda c, y: total_series(c, "bal_tfc", "TFC", "TOTAL").get(y)
    PROD = lambda c, y: total_series(c, "bal_prod", "INDPROD", "TOTAL").get(y)
    IMP = lambda c, y: get(c, "bal_trade", "IMPORTS", "TOTAL", y)
    EXP = lambda c, y: get(c, "bal_trade", "EXPORTS", "TOTAL", y)
    POP = lambda c, y: get(c, "ind", "POP", None, y)
    GDP = lambda c, y: get(c, "ind", "GDP", None, y)
    GEN = lambda c, y: total_series(c, "eh", "EHINDPROD", "ELECTR").get(y)
    FINC = lambda c, y: get(c, "eh", "FINCONS", "ELECTR", y)
    CO2T = lambda c, y: total_series(c, "co2", "CO2FUEL", "TOTAL").get(y)

    # -- supply
    ind("TES", "إجمالي الإمداد بالطاقة (TES)", "Total energy supply (TES)", "تيراجول", "TJ", 0,
        "إجمالي الطاقة المتاحة للاقتصاد بعد الإنتاج والتجارة والمخزون، قبل التحويل.",
        "Total energy made available to the economy after production, trade and stock changes, before transformation.",
        "أرصدة الطاقة: تدفق TES، منتج TOTAL", "Energy balances: flow TES, product TOTAL", TES)
    ind("POP", "عدد السكان", "Population", "مليون نسمة", "million people", 2,
        "من سلسلة المؤشرات في متصفح إحصاءات الطاقة (نفس السكان المستخدمين في كل المؤشرات النسبية).",
        "From the indicators series in the Energy Statistics Data Browser (the same population used in every per-capita indicator).",
        "سلسلة المؤشرات: POP", "Indicators series: POP", POP)
    ind("GDP", "الناتج المحلي الإجمالي", "Gross domestic product", "مليار دولار بأسعار 2015", "billion USD at 2015 prices", 1,
        "ناتج محلي بأسعار 2015 وأسعار صرف السوق، من سلسلة المؤشرات. يُستخدم كمقام لمؤشرات الكثافة.",
        "GDP at 2015 prices and market exchange rates, from the indicators series. Used as the denominator for the intensity indicators.",
        "سلسلة المؤشرات: GDP", "Indicators series: GDP", GDP)
    ind("GDPPC", "الناتج المحلي للفرد", "GDP per person", "دولار 2015/فرد", "USD 2015 per person", 0,
        "الناتج المحلي ÷ السكان بأسعار 2015. مقياس لحجم الاقتصاد لكل شخص، وليس لدخل الفرد الفعلي.",
        "GDP ÷ population at 2015 prices. A measure of the size of the economy per person, not of actual household income.",
        "GDP (مليار دولار) × 1000 ÷ السكان (مليون)", "GDP (billion USD) × 1000 ÷ population (million)",
        lambda c, y: (None if GDP(c, y) is None or not POP(c, y) else GDP(c, y) * 1000.0 / POP(c, y)))
    ind("TESPC", "نصيب الفرد من إمداد الطاقة", "Energy supply per person", "جيجاجول/فرد", "GJ per person", 1,
        "TES مقسوماً على عدد السكان. مقياس لحجم استخدام الطاقة لكل شخص، وليس لمستوى الرفاهية.",
        "TES divided by population. A measure of how much energy the economy uses per person, not of wellbeing.",
        "TES ÷ السكان", "TES ÷ population", lambda c, y: (None if TES(c, y) is None or not POP(c, y) else TES(c, y) / 1000.0 / POP(c, y)))

    for code, prod, ar, en in [
        ("TES_COAL", "COAL", "الفحم ومنتجاته", "Coal and coal products"),
        ("TES_OIL", "MTOTOIL", "النفط ومنتجاته", "Oil and oil products"),
        ("TES_GAS", "NATGAS", "الغاز الطبيعي", "Natural gas"),
        ("TES_HYDRO", "HYDRO", "الطاقة المائية", "Hydropower"),
        ("TES_SW", "GEOTHERM", "الشمس والرياح وغيرها", "Solar, wind and other renewables"),
        ("TES_BIO", "COMRENEW", "الوقود الحيوي والنفايات", "Biofuels and waste"),
        ("TES_ELEC", "ELECTR", "الكهرباء (صافي)", "Electricity (net)"),
        ("TES_NUC", "NUCLEAR", "النووية", "Nuclear"),
    ]:
        ind(code, ar + " في الإمداد", ar + " in total energy supply", "تيراجول", "TJ", 0,
            "من تدفق TES في أرصدة الطاقة، لمنتج %s." % prod,
            "From flow TES in the energy balances, product %s." % prod,
            "أرصدة الطاقة: TES × %s" % prod, "Energy balances: TES × %s" % prod,
            pick("bal_tes", "TES", prod))

    for code, prod, ar, en in [
        ("SH_COAL", "COAL", "الفحم", "Coal"),
        ("SH_OIL", "MTOTOIL", "النفط", "Oil"),
        ("SH_GAS", "NATGAS", "الغاز", "Gas"),
        ("SH_NUC", "NUCLEAR", "النووية", "Nuclear"),
        ("SH_ELEC", "ELECTR", "الكهرباء (صافي)", "Electricity (net)"),
    ]:
        ind(code, "نصيب %s من الإمداد" % ar, "%s share of total energy supply" % en, "%", "%", 1,
            "حصة المنتج من إجمالي الإمداد في نفس السنة. الحصص لا تُجمع مع بعضها إذا غاب منتج.",
            "The product's share of total energy supply in the same year. Shares do not add to 100 when a product is missing.",
            "%s ÷ TES × 100" % prod, "%s ÷ TES × 100" % prod,
            share(pick("bal_tes", "TES", prod), TES))

    ind("SH_REN", "نصيب الطاقة المتجددة من الإمداد", "Renewables share of total energy supply", "%", "%", 1,
        "مائي + شمس ورياح + حيوي ونفايات، مقسومة على TES. لا تشمل النووية ولا الكهرباء المستوردة.",
        "Hydro + solar/wind + biofuels/waste, divided by TES. Excludes nuclear and imported electricity.",
        "(HYDRO + GEOTHERM + COMRENEW) ÷ TES × 100", "(HYDRO + GEOTHERM + COMRENEW) ÷ TES × 100",
        lambda c, y: (lambda a, b, d, t: None if None in (a, b, d, t) or t == 0 else (a + b + d) / t * 100)(
            get(c, "bal_tes", "TES", "HYDRO", y), get(c, "bal_tes", "TES", "GEOTHERM", y),
            get(c, "bal_tes", "TES", "COMRENEW", y), TES(c, y)))

    ind("PROD", "الإنتاج المحلي من الطاقة", "Domestic energy production", "تيراجول", "TJ", 0,
        "كل ما أُنتج داخل البلد: فحم ونفط وغاز ومائي وشمس ورياح وحيوي، قبل أي استيراد.",
        "Everything produced inside the country: coal, oil, gas, hydro, solar, wind, biofuels, before any imports.",
        "أرصدة الطاقة: INDPROD × TOTAL", "Energy balances: INDPROD × TOTAL", PROD)
    for code, prod, ar, en in [
        ("PROD_OIL", "MTOTOIL", "النفط ومنتجاته", "oil and oil products"),
        ("PROD_GAS", "NATGAS", "الغاز الطبيعي", "natural gas"),
        ("PROD_COAL", "COAL", "الفحم", "coal"),
    ]:
        ind(code, "الإنتاج المحلي من %s" % ar, "Domestic production of %s" % en, "تيراجول", "TJ", 0,
            "من تدفق الإنتاج المحلي (INDPROD) لمنتج %s." % prod,
            "From the indigenous production flow (INDPROD), product %s." % prod,
            "أرصدة الطاقة: INDPROD × %s" % prod, "Energy balances: INDPROD × %s" % prod,
            pick("bal_prod", "INDPROD", prod))
    ind("PROD_REN", "الإنتاج المحلي من المتجددة", "Domestic renewable production", "تيراجول", "TJ", 0,
        "مائي + شمس ورياح + حيوي ونفايات، من تدفق الإنتاج المحلي.",
        "Hydro + solar/wind + biofuels/waste, from the indigenous production flow.",
        "INDPROD: HYDRO + GEOTHERM + COMRENEW", "INDPROD: HYDRO + GEOTHERM + COMRENEW",
        lambda c, y: (lambda vs: None if not vs else sum(vs))(
            [get(c, "bal_prod", "INDPROD", p, y) for p in ("HYDRO", "GEOTHERM", "COMRENEW")
             if get(c, "bal_prod", "INDPROD", p, y) is not None]))
    ind("IMP_TOTAL", "الواردات (إجمالي)", "Imports (total)", "تيراجول", "TJ", 0,
        "كل ما دخل البلد من طاقة مستوردة، بكل المنتجات، قبل أي خصم للصادرات.",
        "Everything entering the country as imported energy, all products, before any deduction of exports.",
        "أرصدة الطاقة: IMPORTS × TOTAL", "Energy balances: IMPORTS × TOTAL", IMP)
    ind("EXP_TOTAL", "الصادرات (إجمالي)", "Exports (total)", "تيراجول", "TJ", 0,
        "كل ما خرج من البلد من طاقة مصدّرة، معروضاً بالموجب هنا. في الرصيد الأصلي مسجّل بالإشارة السالبة.",
        "Everything leaving the country as exported energy, shown positive here. The original balance records it with a negative sign.",
        "أرصدة الطاقة: EXPORTS × TOTAL (بإشارة موجبة)", "Energy balances: EXPORTS × TOTAL (made positive)",
        lambda c, y: (None if EXP(c, y) is None else -EXP(c, y)))
    ind("IMP_GAS", "واردات الغاز الطبيعي", "Natural gas imports", "تيراجول", "TJ", 0,
        "الغاز المستورد بأنابيب أو في صورة غاز مسال، من رصيد التجارة.",
        "Gas imported by pipeline or as LNG, from the trade balance.",
        "أرصدة الطاقة: IMPORTS × NATGAS", "Energy balances: IMPORTS × NATGAS",
        pick("bal_trade", "IMPORTS", "NATGAS"))
    ind("IMP_OIL", "واردات النفط ومنتجاته", "Oil and oil product imports", "تيراجول", "TJ", 0,
        "النفط الخام والمنتجات المستوردة معاً (MTOTOIL يشمل الاتنين بدون تكرار).",
        "Crude oil and refined products imported together (MTOTOIL covers both without double counting).",
        "أرصدة الطاقة: IMPORTS × MTOTOIL", "Energy balances: IMPORTS × MTOTOIL",
        pick("bal_trade", "IMPORTS", "MTOTOIL"))
    ind("EXP_OIL", "صادرات النفط ومنتجاته", "Oil and oil product exports", "تيراجول", "TJ", 0,
        "النفط الخام والمنتجات المصدّرة، معروضة بالموجب هنا.",
        "Crude oil and refined products exported, shown positive here.",
        "أرصدة الطاقة: EXPORTS × MTOTOIL (بإشارة موجبة)", "Energy balances: EXPORTS × MTOTOIL (made positive)",
        lambda c, y: (None if get(c, "bal_trade", "EXPORTS", "MTOTOIL", y) is None else -get(c, "bal_trade", "EXPORTS", "MTOTOIL", y)))
    ind("EXP_GAS", "صادرات الغاز الطبيعي", "Natural gas exports", "تيراجول", "TJ", 0,
        "الغاز المصدّر، معروضاً بالموجب هنا.",
        "Gas exported, shown positive here.",
        "أرصدة الطاقة: EXPORTS × NATGAS (بإشارة موجبة)", "Energy balances: EXPORTS × NATGAS (made positive)",
        lambda c, y: (None if get(c, "bal_trade", "EXPORTS", "NATGAS", y) is None else -get(c, "bal_trade", "EXPORTS", "NATGAS", y)))
    ind("NETIMP", "صافي واردات الطاقة", "Net energy imports", "تيراجول", "TJ", 0,
        "الواردات زائد الصادرات بالإشارة الأصلية (الصادرات مسجّلة بالسالب)، أي الواردات ناقص الصادرات فعلياً. الرقم السالب معناه أن البلد مصدّر صافٍ.",
        "Imports plus exports in their original signs (exports are stored negative), i.e. imports minus exports in effect. A negative number means the country is a net exporter.",
        "IMPORTS + EXPORTS (الصادرات سالبة في الرصيد)", "IMPORTS + EXPORTS (exports are negative in the balance)",
        lambda c, y: (None if IMP(c, y) is None or EXP(c, y) is None else IMP(c, y) + EXP(c, y)))
    ind("SELFR", "نسبة الاكتفاء الذاتي", "Self-sufficiency ratio", "%", "%", 1,
        "الإنتاج المحلي ÷ إجمالي الإمداد. أعلى من 100% يعني تصدير صافٍ.",
        "Domestic production ÷ total energy supply. Above 100% means net exports.",
        "INDPROD ÷ TES × 100", "INDPROD ÷ TES × 100", share(PROD, TES))
    ind("IMPDEP", "الاعتماد على صافي الواردات", "Net import dependence", "%", "%", 1,
        "صافي الواردات ÷ إجمالي الإمداد. سالب للدول المصدّرة صافياً، وموجب للمستوردة.",
        "Net imports ÷ total energy supply. Negative for net exporters, positive for net importers.",
        "(IMPORTS + EXPORTS) ÷ TES × 100", "(IMPORTS + EXPORTS) ÷ TES × 100",
        share(lambda c, y: (None if IMP(c, y) is None or EXP(c, y) is None else IMP(c, y) + EXP(c, y)), TES))

    # -- consumption
    ind("TFC", "إجمالي الاستهلاك النهائي (TFC)", "Total final consumption (TFC)", "تيراجول", "TJ", 0,
        "الطاقة التي وصلت للمستهلك النهائي فعلاً، بعد خسائر التحويل والنقل والتوزيع.",
        "Energy that actually reached final consumers, after transformation and network losses.",
        "أرصدة الطاقة: TFC × TOTAL", "Energy balances: TFC × TOTAL", TFC)
    for code, flow, ar, en in [
        ("TFC_IND", "TOTIND", "الصناعة", "Industry"),
        ("TFC_TRANS", "TOTTRANS", "النقل", "Transport"),
        ("TFC_RES", "RESIDENT", "المنازل", "Residential"),
        ("TFC_COMM", "COMMPUB", "التجاري والخدمات العامة", "Commercial and public services"),
        ("TFC_AGRI", "AGRICULT", "الزراعة والغابات", "Agriculture and forestry"),
        ("TFC_NONEN", "NONENUSE", "استخدام غير طاقي", "Non-energy use"),
    ]:
        ind(code, "الاستهلاك النهائي — %s" % ar, "Final consumption — %s" % en, "تيراجول", "TJ", 0,
            "من تدفق %s في أرصدة الطاقة." % flow,
            "From flow %s in the energy balances." % flow,
            "أرصدة الطاقة: %s × TOTAL" % flow, "Energy balances: %s × TOTAL" % flow,
            pick("bal_total", flow, "TOTAL"))
    for code, flow, ar, en in [
        ("SHT_IND", "TOTIND", "الصناعة", "Industry"),
        ("SHT_TRANS", "TOTTRANS", "النقل", "Transport"),
        ("SHT_RES", "RESIDENT", "المنازل", "Residential"),
        ("SHT_COMM", "COMMPUB", "التجاري والخدمات", "Commercial and public services"),
    ]:
        ind(code, "نصيب %s من الاستهلاك النهائي" % ar, "%s share of final consumption" % en, "%", "%", 1,
            "القطاع ÷ إجمالي الاستهلاك النهائي. المجموع أقل من 100% لأن الزراعة وغير المحدد وغير الطاقي خارج القائمة.",
            "The sector ÷ total final consumption. The shares total under 100% because agriculture, non-specified and non-energy use are outside this list.",
            "%s ÷ TFC × 100" % flow, "%s ÷ TFC × 100" % flow,
            share(pick("bal_total", flow, "TOTAL"), TFC))
    for code, prod, ar, en in [
        ("TFC_OIL", "MTOTOIL", "النفط ومنتجاته", "Oil and oil products"),
        ("TFC_GAS", "NATGAS", "الغاز الطبيعي", "Natural gas"),
        ("TFC_ELEC", "ELECTR", "الكهرباء", "Electricity"),
        ("TFC_BIO", "COMRENEW", "الوقود الحيوي والنفايات", "Biofuels and waste"),
        ("TFC_COAL", "COAL", "الفحم", "Coal"),
    ]:
        ind(code, "الاستهلاك النهائي من %s" % ar, "Final consumption of %s" % en, "تيراجول", "TJ", 0,
            "من تدفق TFC لمنتج %s." % prod, "From flow TFC, product %s." % prod,
            "أرصدة الطاقة: TFC × %s" % prod, "Energy balances: TFC × %s" % prod,
            pick("bal_tfc", "TFC", prod))
    ind("EFF", "نسبة ما يصل للمستهلك من الإمداد", "Share of supply reaching final consumers", "%", "%", 1,
        "الاستهلاك النهائي ÷ إجمالي الإمداد. الفرق يذهب لتحويل الكهرباء والمصافي وفقد الشبكات والاستخدام الذاتي.",
        "Final consumption ÷ total energy supply. The difference goes to power generation and refining losses, network losses and own use.",
        "TFC ÷ TES × 100", "TFC ÷ TES × 100", share(TFC, TES))
    def ELECINPUT_F(c, y):
        vs = [get(c, "bal_main", "MAINELEC", p, y) for p in MAIN_PRODUCTS]
        vs = [v for v in vs if v is not None]
        return None if not vs else -sum(vs)

    def ELEOUT_F(c, y):
        return get(c, "bal_main", "MAINELEC", "ELECTR", y)

    ind("ELECINPUT", "وقود محطات الكهرباء", "Fuel input to electricity plants", "تيراجول", "TJ", 0,
        "مجموع الوقود الداخل لمحطات الكهرباء (فحم ونفط وغاز وحيوي ونووي)، معروضاً بالموجب لأن الرصيد يسجله بالسالب. الطاقة المائية والرياح والشمس مش داخلة لأنها مش وقود.",
        "The sum of fuels entering electricity plants (coal, oil, gas, biomass, nuclear), shown positive because the balance records it negative. Hydro, wind and solar are excluded because they are not fuels.",
        "أرصدة الطاقة: مجموع MAINELEC للوقود فقط (بإشارة موجبة)",
        "Energy balances: sum of MAINELEC over fuels only (made positive)",
        ELECINPUT_F)
    ind("ELEOUT", "كهرباء خرجت من المحطات (بوحدة الطاقة)", "Electricity output of plants (in energy units)", "تيراجول", "TJ", 0,
        "كهرباء المحطات معروضة بوحدة الطاقة (تيراجول) من رصيد التحويل، وهي نفس التوليد بس بوحدة تانية (1 جيجاوات ساعة = 3.6 تيراجول).",
        "Plant electricity output expressed in energy units (TJ) from the transformation balance: the same generation in a different unit (1 GWh = 3.6 TJ).",
        "أرصدة الطاقة: MAINELEC × ELECTR", "Energy balances: MAINELEC × ELECTR", ELEOUT_F)
    ind("CONVEFF", "كفاءة تحويل الوقود لكهرباء", "Fuel-to-electricity conversion efficiency", "%", "%", 1,
        "الكهرباء الخارجة ÷ الوقود الداخل. الرقم ده بيقيس المحطات نفسها، مش الشبكة.",
        "Electricity out ÷ fuel in. This measures the plants themselves, not the grid.",
        "ELEOUT ÷ ELECINPUT × 100", "ELEOUT ÷ ELECINPUT × 100", share(ELEOUT_F, ELECINPUT_F))
    ind("LOSSES", "الاستخدام الذاتي وفقد الشبكات", "Own use and network losses", "تيراجول", "TJ", 0,
        "طاقة استهلكتها منظومة الطاقة نفسها (مصافي، محطات، حقول) أو ضاعت في النقل والتوزيع، قبل ما توصل للمستهلك.",
        "Energy consumed by the energy system itself (refineries, plants, fields) or lost in transmission and distribution before reaching consumers.",
        "−(OWNUSE + DISTLOSS)", "−(OWNUSE + DISTLOSS)",
        lambda c, y: (lambda a, b: None if a is None and b is None else -((a or 0) + (b or 0)))(
            get(c, "bal_total", "OWNUSE", "TOTAL", y), get(c, "bal_total", "DISTLOSS", "TOTAL", y)))

    # -- electricity
    ind("GEN", "إجمالي توليد الكهرباء", "Total electricity generation", "جيجاوات ساعة", "GWh", 0,
        "إنتاج المحطات من الكهرباء، بكل المصادر، ولا يشمل الاستيراد.",
        "Generation by all plants of every source. Excludes imports.",
        "إحصاءات الكهرباء: EHINDPROD", "Electricity statistics: EHINDPROD", GEN)
    for code, flow, ar, en in [
        ("GEN_GAS", "EHNATGAS", "الغاز", "Natural gas"),
        ("GEN_OIL", "EHOIL", "النفط ومنتجاته", "Oil and oil products"),
        ("GEN_COAL", "EHCOAL", "الفحم", "Coal"),
        ("GEN_NUC", "EHNUCLEAR", "النووية", "Nuclear"),
        ("GEN_HYDRO", "EHYDRO", "المائية", "Hydropower"),
        ("GEN_PV", "ESOLARPV", "الشمسية الكهروضوئية", "Solar PV"),
        ("GEN_WIND", "EWIND", "الرياح", "Wind"),
        ("GEN_BIO", "EHBIOMASS", "الكتلة الحيوية", "Biomass"),
        ("GEN_SOLARTH", "EHSOLARTH", "الشمسية الحرارية", "Solar thermal"),
        ("GEN_GEO", "EHGEOTHERM", "الحرارة الأرضية", "Geothermal"),
    ]:
        ind(code, "توليد الكهرباء من %s" % ar, "Electricity generation from %s" % en, "جيجاوات ساعة", "GWh", 0,
            "من تدفق %s في إحصاءات الكهرباء والحرارة." % flow,
            "From flow %s in the electricity and heat statistics." % flow,
            "إحصاءات الكهرباء: %s" % flow, "Electricity statistics: %s" % flow,
            pick("eh", flow, "ELECTR"))
    REN_FLOWS = ("EHYDRO", "ESOLARPV", "EHSOLARTH", "EWIND", "EHGEOTHERM", "EHBIOMASS")
    FOSSIL_FLOWS = ("EHCOAL", "EHOIL", "EHNATGAS")
    OTHER_FLOWS = ("EHWASTE", "EHOTHER")

    def sum_parts(c, y, flows):
        vals = [get(c, "eh", f, "ELECTR", y) for f in flows]
        vals = [v for v in vals if v is not None]
        return sum(vals) if vals else None

    ind("SHR_REN_GEN", "نصيب المتجددة من التوليد", "Renewables share of generation", "%", "%", 1,
        "مائي + شمس (كهرضوئية وحرارية) + رياح + حرارة أرضية + كتلة حيوية، مقسومة على إجمالي التوليد. لا تشمل النووية ولا حرق النفايات غير المتجددة.",
        "Hydro + solar (PV and thermal) + wind + geothermal + biomass, divided by total generation. Excludes nuclear and non-renewable waste.",
        "(HYDRO + PV + SOLARTH + WIND + GEO + BIO) ÷ GEN × 100",
        "(HYDRO + PV + SOLARTH + WIND + GEO + BIO) ÷ GEN × 100",
        lambda c, y: (lambda n, t: None if n is None or t in (None, 0) else n / t * 100)(sum_parts(c, y, REN_FLOWS), GEN(c, y)))
    ind("SHR_LOWC_GEN", "نصيب المصادر المنخفضة الكربون من التوليد", "Low-carbon share of generation", "%", "%", 1,
        "المتجددة + النووية، مقسومة على إجمالي التوليد.",
        "Renewables plus nuclear, divided by total generation.",
        "(REN + NUCLEAR) ÷ GEN × 100", "(REN + NUCLEAR) ÷ GEN × 100",
        lambda c, y: (lambda n, t: None if n is None or t in (None, 0) else n / t * 100)(
            (lambda a, b: None if a is None and b is None else (a or 0) + (b or 0))(sum_parts(c, y, REN_FLOWS), get(c, "eh", "EHNUCLEAR", "ELECTR", y)),
            GEN(c, y)))
    ind("SHR_FOSSIL_GEN", "نصيب الوقود الأحفوري من التوليد", "Fossil share of generation", "%", "%", 1,
        "غاز + نفط + فحم، مقسومة على إجمالي التوليد.",
        "Gas + oil + coal, divided by total generation.",
        "(GAS + OIL + COAL) ÷ GEN × 100", "(GAS + OIL + COAL) ÷ GEN × 100",
        lambda c, y: (lambda n, t: None if n is None or t in (None, 0) else n / t * 100)(sum_parts(c, y, FOSSIL_FLOWS), GEN(c, y)))
    ind("GEN_OTHER", "توليد من نفايات ووقود آخر", "Generation from waste and other fuels", "جيجاوات ساعة", "GWh", 0,
        "حرق النفايات والوقود غير المصنّف. صغير عادة، ويُعرض منفصلاً حتى لا يُحسب خطأً مع المتجددة أو الأحفورية.",
        "Waste incineration and unclassified fuel. Usually small, shown separately so it is not counted as renewables or fossil by mistake.",
        "EHWASTE + EHOTHER", "EHWASTE + EHOTHER", lambda c, y: sum_parts(c, y, OTHER_FLOWS))
    ind("ELECCONS", "استهلاك الكهرباء النهائي", "Final electricity consumption", "جيجاوات ساعة", "GWh", 0,
        "الكهرباء التي وصلت للمستهلكين فعلاً، بعد فقد الشبكات والاستخدام الذاتي.",
        "Electricity that actually reached consumers, after network losses and own use.",
        "إحصاءات الكهرباء: FINCONS", "Electricity statistics: FINCONS", FINC)
    ind("ELECPC", "نصيب الفرد من استهلاك الكهرباء", "Electricity consumption per person", "كيلووات ساعة/فرد", "kWh per person", 0,
        "الاستهلاك النهائي للكهرباء ÷ السكان.",
        "Final electricity consumption ÷ population.",
        "FINCONS (GWh) ÷ السكان (مليون) = kWh/فرد", "FINCONS (GWh) ÷ population (million) = kWh/person",
        lambda c, y: (None if FINC(c, y) is None or not POP(c, y) else FINC(c, y) / POP(c, y)))
    ind("ELECIMP", "استيراد الكهرباء", "Electricity imports", "جيجاوات ساعة", "GWh", 0,
        "كهرباء مستوردة من شبكات الدول المجاورة.",
        "Electricity imported over interconnections with neighbouring grids.",
        "إحصاءات الكهرباء: IMPORTS", "Electricity statistics: IMPORTS", pick("eh", "IMPORTS", "ELECTR"))
    ind("ELECEXP", "تصدير الكهرباء", "Electricity exports", "جيجاوات ساعة", "GWh", 0,
        "كهرباء مصدّرة إلى شبكات الدول المجاورة.",
        "Electricity exported over interconnections with neighbouring grids.",
        "إحصاءات الكهرباء: EXPORTS", "Electricity statistics: EXPORTS", pick("eh", "EXPORTS", "ELECTR"))

    # -- emissions
    ind("CO2", "انبعاثات ثاني أكسيد الكربون من حرق الوقود", "CO2 emissions from fuel combustion", "ميجاطن", "MtCO2", 1,
        "ثاني أكسيد الكربون من حرق الوقود فقط، محسوباً من أرصدة الطاقة بمنهجية IPCC 2006. لا يشمل غازات أخرى ولا احتجاز الكربون.",
        "CO2 from fuel combustion only, calculated from the energy balances with the 2006 IPCC guidelines. No other gases, no carbon capture.",
        "انبعاثات CO2: CO2FUEL × TOTAL", "CO2 series: CO2FUEL × TOTAL", CO2T)
    ind("CO2PC", "انبعاثات الفرد", "CO2 emissions per person", "طن/فرد", "tonnes per person", 2,
        "الانبعاثات ÷ السكان. رقم متوسط، لا يقول من انبعث منه كم.",
        "Emissions ÷ population. An average that does not say who emitted what.",
        "CO2 (Mt) ÷ السكان (مليون) = طن/فرد", "CO2 (Mt) ÷ population (million) = tonnes/person",
        lambda c, y: (None if CO2T(c, y) is None or not POP(c, y) else CO2T(c, y) / POP(c, y)))
    for code, flow, ar, en in [
        ("CO2_GAS", "GAS", "الغاز", "natural gas"),
        ("CO2_OIL", "OIL", "النفط", "oil"),
        ("CO2_COAL", "COAL", "الفحم", "coal"),
        ("CO2_OTHER", "OTHER", "وقود آخر", "other fuels"),
    ]:
        ind(code, "انبعاثات حرق %s" % ar, "CO2 from %s" % en, "ميجاطن", "MtCO2", 1,
            "من حرق %s فقط، من سلسلة الانبعاثات." % ar,
            "From combusting %s only, from the emissions series." % en,
            "انبعاثات CO2: CO2FUEL × %s" % flow, "CO2 series: CO2FUEL × %s" % flow,
            pick("co2", "CO2FUEL", flow))
    for code, flow, ar, en in [
        ("CO2_POWER", "ELECHEAT", "الكهرباء والحرارة", "electricity and heat"),
        ("CO2_IND", "TOTIND", "الصناعة", "industry"),
        ("CO2_TRANS", "TOTTRANS", "النقل", "transport"),
        ("CO2_RES", "RESIDENT", "المنازل", "residential"),
        ("CO2_COMM", "COMMPUB", "التجاري والخدمات", "commercial and public services"),
    ]:
        ind(code, "انبعاثات قطاع %s" % ar, "CO2 from %s" % en, "ميجاطن", "MtCO2", 1,
            "انبعاثات الحرق في هذا القطاع فقط، من سلسلة الانبعاثات.",
            "Combustion emissions in this sector only, from the emissions series.",
            "انبعاثات CO2: %s × TOTAL" % flow, "CO2 series: %s × TOTAL" % flow,
            pick("co2", flow, "TOTAL"))
    ind("CO2TES", "كثافة الكربون في الطاقة", "Carbon intensity of energy", "كجم/جيجاجول", "kg CO2 per GJ", 1,
        "الانبعاثات ÷ إجمالي الإمداد. تقول كم كربون يحمل كل جيجاجول تستخدمه الدولة.",
        "Emissions ÷ total energy supply. How much carbon each gigajoule the country uses carries.",
        "CO2 (Mt) × 1e6 ÷ TES (TJ)", "CO2 (Mt) × 1e6 ÷ TES (TJ)",
        lambda c, y: (None if CO2T(c, y) is None or not TES(c, y) else CO2T(c, y) * 1000000.0 / TES(c, y)))
    ind("CO2GDP", "كثافة الكربون في الاقتصاد", "Carbon per unit of GDP", "جم/دولار 2015", "g CO2 per USD (2015)", 0,
        "الانبعاثات ÷ الناتج المحلي بأسعار 2015. الرقم ينزل لو الاقتصاد أنتج أكثر بنفس الانبعاثات.",
        "Emissions ÷ GDP at 2015 prices. Falls when the economy produces more for the same emissions.",
        "CO2 (Mt) × 1000 ÷ GDP (مليار دولار 2015)", "CO2 (Mt) × 1000 ÷ GDP (billion USD 2015)",
        lambda c, y: (None if CO2T(c, y) is None or not GDP(c, y) else CO2T(c, y) * 1000.0 / GDP(c, y)))
    ind("ENINT", "كثافة الطاقة في الاقتصاد", "Energy intensity of the economy", "ميجاجول/دولار 2015", "MJ per USD (2015)", 2,
        "إجمالي الإمداد ÷ الناتج المحلي بأسعار 2015. كم طاقة تحتاج كل دولار من الناتج.",
        "Total energy supply ÷ GDP at 2015 prices. How much energy each dollar of output needs.",
        "TES (TJ) ÷ GDP (مليار دولار 2015)", "TES (TJ) ÷ GDP (billion USD 2015)",
        lambda c, y: (None if TES(c, y) is None or not GDP(c, y) else TES(c, y) / GDP(c, y)))

    # -- prices
    ind("GASPRICE", "سعر بنزين 95 (منتصف الأوكتان)", "Mid-grade gasoline price", "دولار/لتر", "USD per litre", 3,
        "سعر التجزئة الرسمي للبنزين متوسط الأوكتان بالدولار، من سلسلة أسعار الوكالة. يبدأ 2015.",
        "The official retail price of mid-grade gasoline in USD, from the IEA price series. Starts in 2015.",
        "الأسعار: GASOMID.TRANS", "Prices: GASOMID.TRANS", pick("prices", "PRICE", "GASOMID.TRANS"))

    # ---------- build series ----------
    series = OrderedDict()
    coverage = OrderedDict()
    for code, spec in IND.items():
        series[code] = {}
        for cty, _ar, _en in COUNTRIES:
            vals = {}
            for y in years_all:
                v = spec["fn"](cty, y)
                if v is None:
                    continue
                vals[str(y)] = round(v, 6)
            series[code][cty] = vals
        ys = sorted({int(y) for cty in series[code] for y in series[code][cty]})
        coverage[code] = {"y0": ys[0] if ys else None, "y1": ys[-1] if ys else None,
                          "cells": sum(len(v) for v in series[code].values())}

    # ---------- data-quality checks ----------
    issues = []
    # double counting guard: MTOTOIL must equal CRNGFEED + TOTPRODS where all three exist
    for cty, _a, _e in COUNTRIES:
        for y in years_all:
            m = get(cty, "bal_tes", "TES", "MTOTOIL", y)
            a = get(cty, "bal_tes", "TES", "CRNGFEED", y)
            b = get(cty, "bal_tes", "TES", "TOTPRODS", y)
            if None not in (m, a, b) and abs((a + b) - m) > max(1.0, abs(m) * 0.01):
                issues.append({"type": "oil_aggregate", "country": cty, "year": y, "mtotoil": m, "parts": a + b})
    # TES must equal the sum of its source products where they exist
    for cty, _a, _e in COUNTRIES:
        for y in years_all:
            t = get(cty, "bal_tes", "TES", "TOTAL", y)
            parts = [get(cty, "bal_tes", "TES", p, y) for p in
                     ("COAL", "MTOTOIL", "NATGAS", "HYDRO", "NUCLEAR", "GEOTHERM", "COMRENEW", "ELECTR")]
            if t is None or any(p is None for p in parts):
                continue
            if abs(sum(parts) - t) > max(1.0, abs(t) * 0.01):
                issues.append({"type": "tes_parts", "country": cty, "year": y, "tes": t, "parts": sum(parts)})
    # CO2 total vs fuel parts
    for cty, _a, _e in COUNTRIES:
        for y in years_all:
            t = get(cty, "co2", "CO2FUEL", "TOTAL", y)
            parts = [get(cty, "co2", "CO2FUEL", p, y) for p in ("COAL", "OIL", "GAS", "OTHER")]
            if t is None or any(p is None for p in parts):
                continue
            if abs(sum(parts) - t) > max(0.05, abs(t) * 0.01):
                issues.append({"type": "co2_parts", "country": cty, "year": y, "total": t, "parts": sum(parts)})
    # electricity generation vs fuel parts
    for cty, _a, _e in COUNTRIES:
        for y in years_all:
            t = GEN(cty, y)
            parts = [get(cty, "eh", f, "ELECTR", y) for f in
                     ("EHNATGAS", "EHOIL", "EHCOAL", "EHNUCLEAR", "EHYDRO", "ESOLARPV", "EWIND",
                      "EHBIOMASS", "EHSOLARTH", "EHGEOTHERM", "EHWASTE", "EHOTHER")]
            known = [p for p in parts if p is not None]
            if t is None or not known:
                continue
            if abs(sum(known) - t) > max(1.0, abs(t) * 0.01):
                issues.append({"type": "gen_parts", "country": cty, "year": y, "total": t, "parts": sum(known)})

    meta = {
        "app": "IEA energy statistics",
        "app_ar": "وكالة الطاقة الدولية — إحصاءات الطاقة",
        "app_en": "IEA energy statistics: Egypt and the world",
        "publisher_ar": "وكالة الطاقة الدولية — متصفح إحصاءات الطاقة (Energy Statistics Data Browser)",
        "publisher_en": "International Energy Agency — Energy Statistics Data Browser",
        "api": BASE,
        "portal": "https://www.iea.org/data-and-statistics/data-tools/energy-statistics-data-browser",
        "dataset": "World Energy Balances / World Energy Statistics — free highlights (July 2026 edition)",
        "licence": "CC BY 4.0 (free highlights, as stated on the data browser page) with IEA terms of use on top: no resale or commercial redistribution of IEA data without a licence",
        "licence_url": "https://www.iea.org/terms",
        "cc_url": "https://www.iea.org/terms/creative-commons-cc-licenses",
        "retrieved_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "years": [Y0, Y1],
        "note_preliminary": "2025 values are preliminary in the free highlights and are excluded here; every series ends at 2024 so all comparisons use one final vintage.",
        "countries": [{"code": c, "ar": a, "en": e, "aggregate": c in AGGREGATES} for c, a, e in COUNTRIES],
        "indicators": [{"code": k, "ar": v["ar"], "en": v["en"], "unit_ar": v["unit_ar"], "unit_en": v["unit_en"],
                        "dec": v["dec"], "note_ar": v["note_ar"], "note_en": v["note_en"],
                        "src_ar": v["src_ar"], "src_en": v["src_en"], "y0": coverage[k]["y0"], "y1": coverage[k]["y1"],
                        "cells": coverage[k]["cells"]} for k, v in IND.items()],
        "requests": requests,
        "zero_gaps": [{"country": c, "tag": t, "flow": f, "product": p, "year": y} for (c, t, f, p, y) in ZERO_GAPS],
        "issues": issues,
    }
    snap = {"meta": meta, "series": series}
    os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
    with open(os.path.join(ROOT, "data", "snapshot.json"), "w", encoding="utf-8") as f:
        json.dump(snap, f, ensure_ascii=False, separators=(",", ":"))
    print("\nindicators:", len(IND), "countries:", len(COUNTRIES))
    print("zero-gaps:", len(ZERO_GAPS), "issues:", len(issues))
    for i in issues[:20]:
        print("  issue", i)
    print("snapshot bytes:", os.path.getsize(os.path.join(ROOT, "data", "snapshot.json")))
    for k in ("TES", "TESPC", "GEN", "SHR_REN_GEN", "CO2", "CO2PC", "GASPRICE", "ELECPC"):
        s = series[k]["EGY"]
        print("  EGY", k, coverage[k]["y0"], coverage[k]["y1"], "latest", max(s.items())[0] if s else None,
              s.get(str(coverage[k]["y1"])) if s else None)


if __name__ == "__main__":
    main()
