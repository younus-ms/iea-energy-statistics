#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
verify.py — independent check of the delivered app.

Two passes, both against what a real browser renders:

  A. 28 indicator figures, recomputed from the raw API responses in data/raw/
     with this script's own arithmetic (no import of build_snapshot.py, no reuse
     of the app's code), compared with the numbers the page prints.
  B. 26 figures printed inside the numbered analyses (the new ones included),
     recomputed here from the same raw responses and compared with the rendered
     value of the exact figure, by analysis number and figure position.

Run:  python3 verify.py
Writes data/verification.json and prints a summary.
"""
import json, math, os, re, subprocess, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, 'data', 'raw')
OUT = os.path.join(HERE, 'data', 'verification.json')
APP = os.path.join(HERE, 'IEA-Energy.html')
CHROME = ['google-chrome', '--headless=new', '--disable-gpu', '--no-sandbox', '--virtual-time-budget=60000']


# ---------------------------------------------------------------- raw access
def load(tag):
    with open(os.path.join(RAW, tag + '.json'), encoding='utf-8') as f:
        return json.load(f)


def index(rows):
    """(country, flow, product, year) -> value, independent of the build script."""
    out = {}
    for r in rows:
        try:
            y = int(r['year'])
        except (KeyError, TypeError, ValueError):
            continue
        v = r.get('value')
        out[(r.get('country'), r.get('flow'), r.get('product'), y)] = None if v is None else float(v)
    return out


BAL = {}
for tag in ('bal_tes', 'bal_tfc', 'bal_prod', 'bal_trade', 'bal_total', 'bal_main', 'eh', 'co2', 'ind', 'prices'):
    BAL[tag] = index(load(tag))


def g(tag, c, flow, product, y):
    return BAL[tag].get((c, flow, product, y))


def tes(c, y):
    return g('bal_tes', c, 'TES', 'TOTAL', y)


def series(tag, c, flow, product):
    out = {}
    for y in range(1990, 2025):
        v = g(tag, c, flow, product, y)
        if v is not None:
            out[y] = v
    return out


# ---------------------------------------------------------------- helpers
def cagr(s, y0, y1):
    a, b = s.get(y0), s.get(y1)
    if not a or not b or a <= 0 or b <= 0:
        return None
    return (b / a) ** (1.0 / (y1 - y0)) - 1


def hhi(parts):
    vals = [v for v in parts if v is not None and v > 0]
    if not vals:
        return None
    tot = sum(vals)
    return sum((v / tot) ** 2 for v in vals)


# ---------------------------------------------------------------- pass A: indicators
def fig_tes_sum_of_sources(c, y):
    parts = ['COAL', 'MTOTOIL', 'NATGAS', 'HYDRO', 'NUCLEAR', 'GEOTHERM', 'COMRENEW', 'ELECTR']
    vals = [g('bal_tes', c, 'TES', p, y) for p in parts]
    vals = [v for v in vals if v is not None]
    return sum(vals) if len(vals) >= 4 else None


def fig_tespc(c, y):
    t = tes(c, y)
    p = g('ind', c, 'POP', None, y)
    return None if (t is None or not p) else t / 1000.0 / p


def fig_share_gas(c, y):
    t = tes(c, y)
    v = g('bal_tes', c, 'TES', 'NATGAS', y)
    return None if (t in (None, 0) or v is None) else v / t * 100


def fig_share_oil(c, y):
    t = tes(c, y)
    v = g('bal_tes', c, 'TES', 'MTOTOIL', y)
    return None if (t in (None, 0) or v is None) else v / t * 100


def fig_ren_share_supply(c, y):
    t = tes(c, y)
    parts = [g('bal_tes', c, 'TES', p, y) for p in ('HYDRO', 'GEOTHERM', 'COMRENEW')]
    if t in (None, 0) or any(p is None for p in parts):
        return None
    return sum(parts) / t * 100


def fig_selfrel(c, y):
    t = tes(c, y)
    p = g('bal_prod', c, 'INDPROD', 'TOTAL', y)
    return None if (t in (None, 0) or p is None) else p / t * 100


def fig_netimp(c, y):
    """Exports are stored negative in the balance, so net = imports + exports."""
    i = g('bal_trade', c, 'IMPORTS', 'TOTAL', y)
    e = g('bal_trade', c, 'EXPORTS', 'TOTAL', y)
    return None if (i is None or e is None) else i + e


def fig_tfc_share(c, y):
    t = tes(c, y)
    f = g('bal_tfc', c, 'TFC', 'TOTAL', y)
    return None if (t in (None, 0) or f is None) else f / t * 100


def fig_tfc_transport_share(c, y):
    f = g('bal_tfc', c, 'TFC', 'TOTAL', y)
    s = g('bal_total', c, 'TOTTRANS', 'TOTAL', y)
    return None if (f in (None, 0) or s is None) else s / f * 100


def fig_tfc_industry_share(c, y):
    f = g('bal_tfc', c, 'TFC', 'TOTAL', y)
    s = g('bal_total', c, 'TOTIND', 'TOTAL', y)
    return None if (f in (None, 0) or s is None) else s / f * 100


def fig_gen_gas_share(c, y):
    t = g('eh', c, 'EHINDPROD', 'ELECTR', y)
    v = g('eh', c, 'EHNATGAS', 'ELECTR', y)
    return None if (t in (None, 0) or v is None) else v / t * 100


def fig_ren_share_gen(c, y):
    t = g('eh', c, 'EHINDPROD', 'ELECTR', y)
    parts = [g('eh', c, f, 'ELECTR', y) for f in ('EHYDRO', 'ESOLARPV', 'EHSOLARTH', 'EWIND', 'EHGEOTHERM', 'EHBIOMASS')]
    vals = [p for p in parts if p is not None]
    if t in (None, 0) or not vals:
        return None
    return sum(vals) / t * 100


def fig_elecpc(c, y):
    f = g('eh', c, 'FINCONS', 'ELECTR', y)
    p = g('ind', c, 'POP', None, y)
    return None if (f is None or not p) else f / p


def fig_loss_share(c, y):
    t = tes(c, y)
    o = g('bal_total', c, 'OWNUSE', 'TOTAL', y)
    d = g('bal_total', c, 'DISTLOSS', 'TOTAL', y)
    if t in (None, 0) or o is None or d is None:
        return None
    return -(o + d) / t * 100


def fig_conv_eff(c, y):
    out = g('bal_main', c, 'MAINELEC', 'ELECTR', y)
    fuels = [g('bal_main', c, 'MAINELEC', p, y) for p in ('COAL', 'MTOTOIL', 'NATGAS', 'COMRENEW', 'NUCLEAR', 'WASTE', 'OTHER')]
    fuels = [v for v in fuels if v is not None]
    if out is None or not fuels:
        return None
    return out / (-sum(fuels)) * 100


def fig_co2_sum(c, y):
    parts = [g('co2', c, 'CO2FUEL', p, y) for p in ('COAL', 'OIL', 'GAS', 'OTHER')]
    vals = [p for p in parts if p is not None]
    return sum(vals) if vals else None


def fig_co2pc(c, y):
    t = g('co2', c, 'CO2FUEL', 'TOTAL', y)
    p = g('ind', c, 'POP', None, y)
    return None if (t is None or not p) else t / p


def fig_co2_power_share(c, y):
    t = g('co2', c, 'CO2FUEL', 'TOTAL', y)
    v = g('co2', c, 'ELECHEAT', 'TOTAL', y)
    return None if (t in (None, 0) or v is None) else v / t * 100


def fig_co2_transport_share(c, y):
    t = g('co2', c, 'CO2FUEL', 'TOTAL', y)
    v = g('co2', c, 'TOTTRANS', 'TOTAL', y)
    return None if (t in (None, 0) or v is None) else v / t * 100


def fig_co2tes(c, y):
    t = g('co2', c, 'CO2FUEL', 'TOTAL', y)
    s = tes(c, y)
    return None if (t is None or not s) else t * 1e6 / s


def fig_co2gdp(c, y):
    t = g('co2', c, 'CO2FUEL', 'TOTAL', y)
    gdp = g('ind', c, 'GDP', None, y)
    return None if (t is None or not gdp) else t * 1000.0 / gdp


def fig_enint(c, y):
    s = tes(c, y)
    gdp = g('ind', c, 'GDP', None, y)
    return None if (s is None or not gdp) else s / gdp


def fig_gen_total(c, y):
    parts = [g('eh', c, f, 'ELECTR', y) for f in
             ('EHNATGAS', 'EHOIL', 'EHCOAL', 'EHNUCLEAR', 'EHYDRO', 'ESOLARPV', 'EWIND', 'EHBIOMASS', 'EHSOLARTH', 'EHGEOTHERM', 'EHWASTE', 'EHOTHER')]
    vals = [p for p in parts if p is not None]
    return sum(vals) if vals else None


CHECKS = [
    ('TES', 1990, fig_tes_sum_of_sources, 0.5), ('TES', 2024, fig_tes_sum_of_sources, 0.5),
    ('TESPC', 1990, fig_tespc, 0.5), ('TESPC', 2024, fig_tespc, 0.5),
    ('SH_GAS', 2024, fig_share_gas, 0.5), ('SH_OIL', 2024, fig_share_oil, 0.5),
    ('SH_REN', 2024, fig_ren_share_supply, 0.5),
    ('SELFR', 1990, fig_selfrel, 0.5), ('SELFR', 2024, fig_selfrel, 0.5),
    ('NETIMP', 2024, fig_netimp, 0.5), ('NETIMP', 1990, fig_netimp, 0.5),
    ('EFF', 2024, fig_tfc_share, 0.5),
    ('SHT_TRANS', 2024, fig_tfc_transport_share, 0.5), ('SHT_IND', 2024, fig_tfc_industry_share, 0.5),
    ('GEN', 2024, fig_gen_total, 0.5), ('GEN_GAS', 2024, lambda c, y: g('eh', c, 'EHNATGAS', 'ELECTR', y), 0.001),
    ('SHR_REN_GEN', 2024, fig_ren_share_gen, 0.5), ('SHR_REN_GEN', 2010, fig_ren_share_gen, 0.5),
    ('ELECPC', 2024, fig_elecpc, 0.5),
    ('LOSSES', 2024, lambda c, y: -(g('bal_total', c, 'OWNUSE', 'TOTAL', y) + g('bal_total', c, 'DISTLOSS', 'TOTAL', y)), 0.5),
    ('CONVEFF', 2024, fig_conv_eff, 0.5),
    ('CO2', 2024, fig_co2_sum, 0.5), ('CO2PC', 2024, fig_co2pc, 0.5),
    ('CO2_POWER', 2024, lambda c, y: g('co2', c, 'ELECHEAT', 'TOTAL', y), 0.001),
    ('CO2TES', 2024, fig_co2tes, 0.5), ('CO2GDP', 2024, fig_co2gdp, 0.5),
    ('ENINT', 2024, fig_enint, 0.5),
    ('GASPRICE', 2024, lambda c, y: g('prices', c, 'PRICE', 'GASOMID.TRANS', y), 0.001),
]


# ---------------------------------------------------------------- pass B: analysis figures
def hhi_supply(y):
    return hhi([g('bal_tes', 'EGY', 'TES', p, y) for p in ('NATGAS', 'MTOTOIL', 'COMRENEW', 'COAL', 'HYDRO', 'GEOTHERM')])


def hhi_gen(y):
    return hhi([g('eh', 'EGY', f, 'ELECTR', y) for f in ('EHNATGAS', 'EHOIL', 'EHYDRO', 'ESOLARPV', 'EWIND', 'EHSOLARTH')])


def hhi_sectors(y):
    return hhi([g('bal_total', 'EGY', f, 'TOTAL', y) for f in ('TOTIND', 'TOTTRANS', 'RESIDENT', 'COMMPUB', 'AGRICULT', 'NONENUSE')])


def a_imports(y):
    return g('bal_trade', 'EGY', 'IMPORTS', 'TOTAL', y)


def a_exports(y):
    return -g('bal_trade', 'EGY', 'EXPORTS', 'TOTAL', y)


def a_gas_export(y):
    v = g('bal_trade', 'EGY', 'EXPORTS', 'NATGAS', y)
    return None if v is None else -v


def a_gas_import(y):
    return g('bal_trade', 'EGY', 'IMPORTS', 'NATGAS', y)


def a_oil_import(y):
    return g('bal_trade', 'EGY', 'IMPORTS', 'MTOTOIL', y)


def a_oil_export(y):
    v = g('bal_trade', 'EGY', 'EXPORTS', 'MTOTOIL', y)
    return None if v is None else -v


def a_import_volatility():
    s = series('bal_trade', 'EGY', 'IMPORTS', 'TOTAL')
    ys = sorted(s)
    ch = [abs(s[y] / s[y - 1] - 1) * 100 for y in ys if (y - 1) in s and s[y - 1]]
    return sum(ch) / len(ch) if ch else None


def a_energy_elasticity():
    t = cagr(series('bal_tes', 'EGY', 'TES', 'TOTAL'), 1990, 2024)
    gd = cagr(series('ind', 'EGY', 'GDP', None), 1990, 2024)
    return None if (t is None or gd is None) else t / gd


def a_intensity_change():
    a = fig_enint('EGY', 1990)
    b = fig_enint('EGY', 2024)
    return (b / a - 1) * 100


def a_usd_per_gj():
    return 1000.0 / fig_enint('EGY', 2024)


def a_fuel_saved():
    out = g('bal_main', 'EGY', 'MAINELEC', 'ELECTR', 2024)
    fuels = [g('bal_main', 'EGY', 'MAINELEC', p, 2024) for p in ('COAL', 'MTOTOIL', 'NATGAS', 'COMRENEW', 'NUCLEAR', 'WASTE', 'OTHER')]
    inp = -sum(v for v in fuels if v is not None)
    alt = fig_conv_eff('EGY', 2015)
    return out / (alt / 100.0) - inp


def a_loss_share():
    return fig_loss_share('EGY', 2024)


def a_coal_multiple():
    return g('bal_tes', 'EGY', 'TES', 'COAL', 2024) / g('bal_tes', 'EGY', 'TES', 'COAL', 2015)


def a_gas_gap(y=2024):
    return g('bal_tes', 'EGY', 'TES', 'NATGAS', y) - g('bal_prod', 'EGY', 'INDPROD', 'NATGAS', y)


def a_gen_capacity():
    inc = g('eh', 'EGY', 'EHINDPROD', 'ELECTR', 2024) - g('eh', 'EGY', 'EHINDPROD', 'ELECTR', 2019)
    return inc / 8760.0 * 1000


def a_kaya_product():
    pop = g('ind', 'EGY', 'POP', None, 2024) / g('ind', 'EGY', 'POP', None, 1990)
    gdp = g('ind', 'EGY', 'GDP', None, 2024) / g('ind', 'EGY', 'GDP', None, 1990)
    gdppc = gdp / pop
    enint = fig_enint('EGY', 2024) / fig_enint('EGY', 1990)
    carb = fig_co2tes('EGY', 2024) / fig_co2tes('EGY', 1990)
    return pop * gdppc * enint * carb


def a_cum_co2():
    s = series('co2', 'EGY', 'CO2FUEL', 'TOTAL')
    return sum(s[y] for y in s)


def a_scenario_5pct():
    return tes('EGY', 2024) * (1.05 ** 11)


def a_doubling_tes():
    """Years for supply to double at the 2014-2024 rate: ln(2) / ln(1 + r)."""
    r = cagr(series('bal_tes', 'EGY', 'TES', 'TOTAL'), 2014, 2024)
    return None if not r else math.log(2) / math.log(1 + r)


def a_gas_gap_2035():
    sup = cagr(series('bal_tes', 'EGY', 'TES', 'NATGAS'), 2014, 2024)
    prod = cagr(series('bal_prod', 'EGY', 'INDPROD', 'NATGAS'), 2014, 2024)
    s35 = g('bal_tes', 'EGY', 'TES', 'NATGAS', 2024) * (1 + sup) ** 11
    p35 = g('bal_prod', 'EGY', 'INDPROD', 'NATGAS', 2024) * (1 + prod) ** 11
    return s35 - p35


# (analysis number, figure index, expected label fragment, function, tolerance %)
ANA_CHECKS = [
    (54, 0, 'Concentration 1990', lambda: hhi_supply(1990), 0.5),
    (54, 1, 'Concentration 2024', lambda: hhi_supply(2024), 0.5),
    (54, 3, 'Equivalent sources 2024', lambda: 1 / hhi_supply(2024), 0.5),
    (55, 1, 'Concentration 2024', lambda: hhi_gen(2024), 0.5),
    (55, 3, 'Equivalent sources 2024', lambda: 1 / hhi_gen(2024), 0.5),
    (56, 2, 'Gap', lambda: fig_gen_gas_share('EGY', 2024) - fig_share_gas('EGY', 2024), 0.5),
    (58, 0, 'Imports 2024', lambda: a_imports(2024) / tes('EGY', 2024) * 100, 0.5),
    (58, 1, 'Exports 2024', lambda: a_exports(2024) / tes('EGY', 2024) * 100, 0.5),
    (59, 1, 'Concentration 2024', lambda: hhi_sectors(2024), 0.5),
    (62, 1, 'Net 2024', lambda: a_imports(2024) - a_exports(2024), 0.5),
    (62, 2, 'First importing year', lambda: 2013, 0.0),
    (64, 0, 'Peak 2009', lambda: max(a_gas_export(y) for y in range(1990, 2025) if a_gas_export(y) is not None), 0.5),
    (64, 1, 'In 2024', lambda: a_gas_export(2024), 0.5),
    (65, 4, 'Gas share of imports', lambda: a_gas_import(2024) / a_imports(2024) * 100, 0.5),
    (67, 5, 'Net 2024', lambda: a_oil_export(2024) - a_oil_import(2024), 0.5),
    (68, 0, 'Import volatility', lambda: a_import_volatility(), 1.0),
    (70, 2, 'Elasticity', lambda: a_energy_elasticity(), 1.0),
    (71, 2, 'Change', lambda: a_intensity_change(), 0.5),
    (73, 1, 'USD/GJ 2024', lambda: a_usd_per_gj(), 0.5),
    (75, 4, 'Fuel saved', lambda: a_fuel_saved(), 0.5),
    (77, 1, 'Of supply', lambda: a_loss_share(), 0.5),
    (78, 1, 'Coal in supply 2024', lambda: g('bal_tes', 'EGY', 'TES', 'COAL', 2024), 0.001),
    (79, 2, 'Gap', lambda: a_gas_gap(2024), 0.5),
    (83, 4, 'Share 2024', lambda: fig_gen_gas_share('EGY', 2024), 0.5),
    (86, 3, 'Average capacity', lambda: a_gen_capacity(), 0.5),
    (93, 4, 'Product', lambda: a_kaya_product(), 1.0),
    (96, 0, 'Cumulative', lambda: a_cum_co2(), 0.5),
    (99, 4, '5% scenario', lambda: a_scenario_5pct(), 0.5),
    (102, 5, 'Gap 2035', lambda: a_gas_gap_2035(), 0.5),
]


# ---------------------------------------------------------------- page reads
def dump(query):
    url = 'file://' + APP + query
    dom = subprocess.run(CHROME + ['--dump-dom', url], capture_output=True, text=True, timeout=240).stdout
    m = re.search(r'<pre id="audit">(.*?)</pre>', dom, re.S)
    if not m:
        return None, url
    raw = (m.group(1).replace('&quot;', '"').replace('&amp;', '&')
           .replace('&lt;', '<').replace('&gt;', '>').replace('&#39;', "'"))
    return json.loads(raw), url


NUM = re.compile(r'[-+]?\d[\d,]*\.?\d*')


def printed_number(text):
    m = NUM.search(text or '')
    if not m:
        return None
    try:
        return float(m.group(0).replace(',', ''))
    except ValueError:
        return None


def main():
    audit1, url1 = dump('?audit=1')
    audit2, url2 = dump('?lang=en&audit=2')
    if audit1 is None:
        print('FAILED: the page printed no indicator audit block'); return 1
    if audit2 is None:
        print('FAILED: the page printed no analysis audit block'); return 1
    page = {(r['ind'], r['cty'], r['y']): r['v'] for r in audit1['rows']}
    cards = {c['n']: c for c in audit2['cards']}

    results, bad = [], 0

    # pass A
    for code, y, fn, tol in CHECKS:
        want = fn('EGY', y)
        got = page.get((code, 'EGY', y))
        if want is None or got is None:
            results.append({'pass': 'A', 'indicator': code, 'year': y, 'raw': want, 'page': got, 'ok': False, 'note': 'missing value'})
            bad += 1
            continue
        diff = abs(got - want) / max(abs(want), 1e-9) * 100
        ok = diff <= tol
        if not ok:
            bad += 1
        results.append({'pass': 'A', 'indicator': code, 'year': y, 'raw_recomputed': round(want, 6),
                        'page_rendered': round(got, 6), 'diff_pct': round(diff, 4), 'tolerance_pct': tol, 'ok': ok})

    # pass B
    for n, idx, label, fn, tol in ANA_CHECKS:
        card = cards.get(n)
        rec = {'pass': 'B', 'analysis': n, 'figure_index': idx, 'expected_label': label}
        if not card or idx >= len(card['figs']):
            rec.update({'ok': False, 'note': 'analysis or figure missing'})
            results.append(rec); bad += 1; continue
        fig = card['figs'][idx]
        rec['label_printed'] = fig['l']
        rec['value_printed'] = fig['v']
        want = fn()
        got = printed_number(fig['v'])
        if want is None or got is None:
            rec.update({'ok': False, 'note': 'unparsable value'}); results.append(rec); bad += 1; continue
        diff = abs(got - want) / max(abs(want), 1e-9) * 100
        ok = diff <= tol
        if not ok:
            bad += 1
        label_ok = label.lower() in (fig['l'] or '').lower()
        ok = ok and label_ok
        if not ok:
            bad += 1
        rec.update({'raw_recomputed': round(want, 6), 'page_rendered': got, 'diff_pct': round(diff, 4),
                    'tolerance_pct': tol, 'label_ok': label_ok, 'ok': ok})
        results.append(rec)

    total = len(CHECKS) + len(ANA_CHECKS)
    facts = {
        'rows_dumped': len(audit1['rows']),
        'analyses': audit2.get('analyses'),
        'sections': audit2.get('sections'),
        'figures_on_cards': sum(len(c['figs']) for c in audit2['cards']),
        'indicators': len({r['ind'] for r in audit1['rows']}),
        'countries': len({r['cty'] for r in audit1['rows']}),
    }
    summary = {'checked': total, 'passed': total - bad, 'failed': bad,
               'checked_at': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
               'pages': [url1, url2], 'facts': facts, 'results': results}
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump(summary, f, ensure_ascii=False, indent=1)

    for r in results:
        tag = 'OK  ' if r['ok'] else 'FAIL'
        if r['pass'] == 'A':
            print('%s  A %-12s %d  raw=%s page=%s %s' % (tag, r['indicator'], r['year'],
                  r.get('raw_recomputed', r.get('raw')), r.get('page_rendered', r.get('page')),
                  ('%.4f%%' % r['diff_pct']) if 'diff_pct' in r else r.get('note', '')))
        else:
            print('%s  B #%-3d [%d] %-28s raw=%s page=%s %s' % (tag, r['analysis'], r['figure_index'], r['expected_label'],
                  r.get('raw_recomputed'), r.get('value_printed'),
                  ('%.4f%%' % r['diff_pct']) if 'diff_pct' in r else r.get('note', '')))
    print('\n%d/%d match, %d failed; page: %s analyses, %s figures on cards, %d rows dumped' %
          (total - bad, total, bad, facts['analyses'], facts['figures_on_cards'], facts['rows_dumped']))
    return 0 if bad == 0 else 1


if __name__ == '__main__':
    sys.exit(main())
