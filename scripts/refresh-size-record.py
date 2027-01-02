#!/usr/bin/env python3
"""Records how much of a page a refresh changed, in docs/seo-tracking/refresh-size.csv.

usage: python3 scripts/refresh-size-record.py <batch> <page-url> <base-ref> [end-ref=HEAD] [clicks-28d-before]
           [--gap-status added|no_gap|not_run|no_gsc] [--gap-queries N] [--gap-items N] [--gap-note "text"]

Competitor-gap fields (owner rule 2026-12-24, PAGE_UPDATER.md Step 0.5): record, per page, whether the Step 0.5 competitor
gap check ran and what it did, so the rule can be measured against the size of the edit and later clicks/positions.
  --gap-status  added   = at least one gap found and content added from it
                no_gap  = check ran, queries selected, no real gap (nothing added)
                not_run = no query at position 4-15 with 50+ impressions (nothing to check)
                no_gsc  = no GSC data, data-free review mode
  --gap-queries number of queries the check ran on (0-3)
  --gap-items   number of sections/table rows/FAQ entries/examples added because of the gap
  --gap-note    short free text (the queries, one line)
Blank gap_status in the CSV = recorded before this field existed (unknown). Re-running without gap flags keeps earlier values.

English block only. A hub is named by its URL (/local-llms). Counts words inside string literals. A rewritten sentence counts
as both removed and added. One row per batch and page; re-running replaces the row.
"""
import csv, datetime, difflib, os, re, subprocess, sys
sys.path.insert(0, 'scripts')
import hub_text

OUT = 'docs/seo-tracking/refresh-size.csv'
COLS = ['date', 'batch', 'page', 'words_before', 'words_after', 'words_added', 'words_removed',
        'added_pct', 'removed_pct', 'clicks_28d_before', 'base_commit', 'end_commit',
        'gap_status', 'gap_queries', 'gap_items', 'gap_note']
GAP_STATUS = ('added', 'no_gap', 'not_run', 'no_gsc')

def git(*a):
    return subprocess.run(['git', *a], capture_output=True, text=True).stdout

def words(src):
    m = re.search(r'^\s{0,4}["\']?en["\']?:\s*\{', src, re.M)
    if not m:
        return None
    n = re.search(r'^\s{0,4}["\']?(de|fr|es|pt|ar|ja|zh|ko)["\']?:\s*\{', src[m.end():], re.M)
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
    args, gap, i = [], {}, 1
    while i < len(sys.argv):
        a = sys.argv[i]
        if a.startswith('--gap-'):
            if i + 1 >= len(sys.argv):
                sys.exit(f'refresh-size: {a} needs a value')
            gap[a[2:].replace('-', '_')] = sys.argv[i + 1]
            i += 2
        else:
            args.append(a)
            i += 1
    if len(args) < 3:
        sys.exit(__doc__)
    if gap.get('gap_status') and gap['gap_status'] not in GAP_STATUS:
        sys.exit(f'refresh-size: --gap-status must be one of {GAP_STATUS}')
    for k in ('gap_queries', 'gap_items'):
        if k in gap and not gap[k].isdigit():
            sys.exit(f'refresh-size: --{k.replace("_", "-")} must be a number')
    batch, url, base = args[0:3]
    end = args[3] if len(args) > 3 else 'HEAD'
    clicks = args[4] if len(args) > 4 else ''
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
    old = next((r for r in rows if (r['batch'], r['page']) == (batch, url)), {})
    for k in ('gap_status', 'gap_queries', 'gap_items', 'gap_note'):
        row[k] = gap.get(k, old.get(k) or '')
    rows = [r for r in rows if (r['batch'], r['page']) != (batch, url)] + [row]
    # Rows without gap data keep the original 12 fields (no trailing commas), so adding a gap column never rewrites old lines
    # and parallel branches that append rows do not conflict.
    with open(OUT, 'w', newline='') as f:
        w = csv.writer(f, lineterminator='\n')
        w.writerow(COLS)
        for r in rows:
            vals = ['' if r.get(k) is None else r[k] for k in COLS]
            while len(vals) > 12 and vals[-1] == '':
                vals.pop()
            w.writerow(vals)
    print(f'refresh-size: {url} added {row["added_pct"]}% removed {row["removed_pct"]}% gap {row["gap_status"] or "unrecorded"}')

main()
