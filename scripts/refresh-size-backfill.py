#!/usr/bin/env python3
"""Adds earlier refreshes to docs/seo-tracking/refresh-size.csv: one row per page per commit day.

usage: python3 scripts/refresh-size-backfill.py [since=2026-11-07]
batch is "hist-<date>". New articles and commits already counted in batch1/batch2 are skipped.
clicks_28d_before stays empty (not looked up).
"""
import collections, csv, difflib, importlib.util, sys

spec = importlib.util.spec_from_file_location('r', 'scripts/refresh-size-record.py')
src = open('scripts/refresh-size-record.py').read().replace('\nmain()\n', '\n')
r = {}
exec(compile(src, 'record', 'exec'), r)
git, words, OUT, COLS = r['git'], r['words'], r['OUT'], r['COLS']
since = sys.argv[1] if len(sys.argv) > 1 else '2026-11-07'

rows = [x for x in csv.DictReader(open(OUT)) if not x['batch'].startswith('hist-')]
done = set()
for x in rows:
    if x['page'].count('/') > 1:
        done |= set(git('log', '--format=%H', f"{x['base_commit']}..{x['end_commit']}", '--',
                        f"src/lib/{x['page'].split('/')[-2]}/articles").split())

days = collections.defaultdict(list)
log = git('log', '--no-merges', '--reverse', '--date-order', f'--since={since}T00:00:00',
          '--format=@%H %cs', '--name-only', '--diff-filter=M', '--', 'src/lib/*/articles/*.ts')
for line in log.splitlines():
    if line.startswith('@'):
        sha, day = line[1:].split()
    elif line.endswith('.ts') and sha not in done:
        days[(day, line)].append(sha)

for (day, path), shas in sorted(days.items()):
    base, end = shas[0] + '^', shas[-1]
    a, b = words(git('show', f'{base}:{path}')), words(git('show', f'{end}:{path}'))
    if not a or not b:
        continue
    added = removed = 0
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if tag != 'equal':
            removed += i2 - i1
            added += j2 - j1
    if not added and not removed:
        continue
    cluster, slug = path.split('/')[2], path.split('/')[-1][:-3]
    rows.append(dict(zip(COLS, [day, f'hist-{day}', f'/{cluster}/{slug}', len(a), len(b), added, removed,
        f'{100 * added / len(a):.1f}', f'{100 * removed / len(a):.1f}', '',
        git('rev-parse', '--short', base).strip(), git('rev-parse', '--short', end).strip()])))

for hub in r['hub_text'].CLUSTERS:
    hubdays = collections.defaultdict(list)
    for line in git('log', '--no-merges', '--reverse', '--date-order', f'--since={since}T00:00:00',
                    '--format=%H %cs', '--', *r['hub_text'].files(hub)).splitlines():
        sha, day = line.split()
        hubdays[day].append(sha)
    for day, shas in sorted(hubdays.items()):
        base, end = shas[0] + '^', shas[-1]
        a, b = r['hub_text'].words(hub, base), r['hub_text'].words(hub, end)
        if not a or not b:
            continue
        added = removed = 0
        for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
            if tag != 'equal':
                removed += i2 - i1
                added += j2 - j1
        if added or removed:
            rows.append(dict(zip(COLS, [day, f'hist-{day}', f'/{hub}', len(a), len(b), added, removed,
                f'{100 * added / len(a):.1f}', f'{100 * removed / len(a):.1f}', '',
                git('rev-parse', '--short', base).strip(), git('rev-parse', '--short', end).strip()])))

with open(OUT, 'w', newline='') as f:
    w = csv.DictWriter(f, COLS, lineterminator='\n')
    w.writeheader()
    w.writerows(rows)
h = [x for x in rows if x['batch'].startswith('hist-')]
big = collections.Counter()
for x in h:
    p = float(x['added_pct'])
    big['under 2%' if p < 2 else '2-10%' if p < 10 else '10-25%' if p < 25 else '25% and more'] += 1
print('history rows', len(h), '| pages', len({x['page'] for x in h}), '| batch rows', len(rows) - len(h))
print('by added share', dict(big))
