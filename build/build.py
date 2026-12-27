#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Assemble the single offline HTML file from build parts."""
import json, os, glob

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

shell = open(os.path.join(HERE, 'shell.html'), encoding='utf-8').read()
css = open(os.path.join(HERE, 'app.css'), encoding='utf-8').read()
snap = open(os.path.join(ROOT, 'data', 'snapshot.json'), encoding='utf-8').read()

parts = ['10_engine.js', '12_registry.js', '15_helpers.js', '20_views.js']
ana_files = sorted(glob.glob(os.path.join(HERE, 'ana', '*.js')))
js_parts = [open(os.path.join(HERE, p), encoding='utf-8').read() for p in parts]
js_parts += [open(f, encoding='utf-8').read() for f in ana_files]
js_parts.append(open(os.path.join(HERE, '40_boot.js'), encoding='utf-8').read())
js = '\n\n'.join(js_parts)

out = shell.replace('/*__CSS__*/', css).replace('/*__DATA__*/', snap).replace('/*__APP__*/', js)
target = os.path.join(ROOT, 'IEA-Energy.html')
with open(target, 'w', encoding='utf-8') as f:
    f.write(out)
print('wrote', target, len(out), 'bytes;', len(ana_files), 'analysis files')
