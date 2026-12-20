#!/usr/bin/env python3
"""Records how much of a page a refresh changed, in docs/seo-tracking/refresh-size.csv.

usage: python3 scripts/refresh-size-record.py <batch> <page-url> <base-ref> [end-ref=HEAD] [clicks-28d-before]

English block only. A hub is named by its URL (/local-llms). Counts words inside string literals. A rewritten sentence counts
as both removed and added. One row per batch and page; re-running replaces the row.
"""
import csv, datetime, difflib, os, re, subprocess, sys
sys.path.insert(0, 'scripts')
import hub_text

OUT = 'docs/seo-tracking/refresh-size.csv'
COLS = ['date', 'batch', 'page', 'words_before', 'words_after', 'words_added', 'words_removed',
        'added_pct', 'removed_pct', 'clicks_28d_before', 'base_commit', 'end_commit']

def git(*a):
    return subprocess.run(['git', *a], capture_output=True, text=True).stdout

def words(src):
    m = re.search(r'^\s{0,4}en:\s*\{', src, re.M)
    if not m:
        return None
    n = re.search(r'^\s{0,4}(de|fr|es|pt|ar|ja|zh|ko):\s*\{', src[m.end():], re.M)
    block = src[m.start():m.end() + n.start() if n else len(src)]
    out = []
    for x in re.finditer(r"'((?:\\.|[^'\\\n])*)'|\"((?:\\.|[^\"\\\n])*)\"|`((?:\\.|[^`\\])*)`", block):
        s = next(g for g in x.groups() if g is not None)
        if not re.match(r'^(https?:|/)\S*$', s):
            out += re.findall(r"[\w$€%.,'’-]*\w[\w$€%]*", s)
    return out

def article(url, ref):
    cluster, slug = url.strip('/').split('/')[-2:]
    path = f'src/lib/{cluster}/articles/{slug}.ts'
    if git('cat-file', '-t', f'{ref}:{path}'):
        return path
    k = re.search(r"'" + re.escape(slug) + r"':\s*'([^']+)'", git('show', f'{ref}:src/lib/{cluster}/slugs.ts'))
    return f'src/lib/{cluster}/articles/{k.group(1)}.ts' if k else path

def main():
    batch, url, base = sys.argv[1:4]
    end = sys.argv[4] if len(sys.argv) > 4 else 'HEAD'
    clicks = sys.argv[5] if len(sys.argv) > 5 else ''
    hub = url.strip('/')
    if hub in hub_text.CLUSTERS:
        a, b = hub_text.words(hub, base), hub_text.words(hub, end)
    else:
        path = article(url, end)
        a, b = words(git('show', f'{base}:{path}')), words(git('show', f'{end}:{path}'))
    if not a or not b:
        sys.exit(f'refresh-size: no English text for {url}')
    added = removed = 0
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if tag != 'equal':
            removed += i2 - i1
            added += j2 - j1
    row = dict(zip(COLS, [
        git('log', '-1', '--format=%cs', end).strip(), batch, url, len(a), len(b), added, removed,
        f'{100 * added / len(a):.1f}', f'{100 * removed / len(a):.1f}', clicks,
        git('rev-parse', '--short', base).strip(), git('rev-parse', '--short', end).strip()]))
    rows = list(csv.DictReader(open(OUT))) if os.path.exists(OUT) else []
    rows = [r for r in rows if (r['batch'], r['page']) != (batch, url)] + [row]
    with open(OUT, 'w', newline='') as f:
        w = csv.DictWriter(f, COLS, lineterminator='\n')
        w.writeheader()
        w.writerows(rows)
    print(f'refresh-size: {url} added {row["added_pct"]}% removed {row["removed_pct"]}%')

main()
