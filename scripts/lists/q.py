#!/usr/bin/env python3
"""Query the tool-record snapshot (made by dump-records.ts). Light: plain JSON, no TypeScript loading.
  q.py cats                                  category tags with counts (reviewed, not cloud-only, not archived)
  q.py cat <tag> [--plat os] [--min-upd D]   one line per app on that tag
  q.py app <slug> [<slug> ...]               full facts of the apps (use these, never memory)
  q.py search <text>                         apps whose name, tagline or tags contain the text
os = mac | win | linux | ios | ipados | android | web | selfhosted | rpi ; D = YYYY-MM-DD"""
import json, sys, pathlib
P = pathlib.Path(__file__).resolve().parents[2] / 'node_modules/.cache/lists-records.json'
R = json.loads(P.read_text())
def ok(t): return bool(t['review']) and t['loc'] != 'cloud' and t['up'] != 'archived'
def line(t): return f"{t['slug']} | {t['name']} | {t['loc']} | {','.join(t['plat'])} | {t['price']} | {(t['lic'] or '')[:28]} | upd {t['upd']} | {','.join(t['cats'])} | {(t['tag'] or '')[:110]}"
a = sys.argv[1:]
if not a: print(__doc__); sys.exit()
cmd = a[0]
if cmd == 'cats':
    c = {}
    for t in R:
        if ok(t):
            for x in t['cats']: c[x] = c.get(x, 0) + 1
    for k, v in sorted(c.items(), key=lambda kv: -kv[1]): print(f'{v:4d}  {k}')
elif cmd == 'cat':
    plat = a[a.index('--plat') + 1] if '--plat' in a else None
    mu = a[a.index('--min-upd') + 1] if '--min-upd' in a else None
    rows = [t for t in R if ok(t) and a[1] in t['cats'] and (not plat or plat in t['plat']) and (not mu or (t['upd'] or '') >= mu)]
    print(len(rows), 'apps'); [print(line(t)) for t in sorted(rows, key=lambda t: t['name'].lower())]
elif cmd == 'app':
    for s in a[1:]:
        t = next((x for x in R if x['slug'] == s), None); print(json.dumps(t, ensure_ascii=False) if t else f'MISSING {s}')
elif cmd == 'search':
    q = a[1].lower(); [print(line(t)) for t in R if ok(t) and q in (t['name'] + ' ' + (t['tag'] or '') + ' ' + ' '.join(t['cats'])).lower()]
else: print(__doc__)
