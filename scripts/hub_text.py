#!/usr/bin/env python3
"""Visible text of the six cluster hubs, shared by the freshness report and the size record.

usage: python3 scripts/hub_text.py dates   -> JSON {cluster: {locale: ISO date of last text change}}

A hub has no dateModified, so its date is the newest commit that changed the words in that
locale. Read from the hub files below; page-helpers.tsx is left out (article page code).
Article titles listed on a hub come from the articles and are not counted.
"""
import collections, json, re, subprocess, sys

LOCALES = ['en', 'de', 'fr', 'es', 'ja', 'zh', 'pt', 'ar', 'ko']
CLUSTERS = ['local-llms', 'prompt-engineering', 'power-local-llm', 'prompt-bites', 'smart-home', 'balcony-solar']
COMPONENTS = {'local-llms': 'LocalLLMsHub', 'prompt-engineering': 'PromptEngineeringHub'}
CJK = '\u3040-\u30ff\u3400-\u9fff'
WORD = re.compile(rf"[{CJK}]|(?:(?![{CJK}])[\w$€%])(?:(?![{CJK}])[\w$€%.,'’-])*")

def git(*a):
    return subprocess.run(['git', *a], capture_output=True, text=True).stdout

def files(cluster):
    lib = f'src/lib/{cluster}'
    names = ['hub-content.ts', 'hub-data.ts', 'hub-deepdive.ts', 'hub-metadata.ts',
             'hub-practical-sections.ts', 'hub-template-copy.ts', 'hub-template.tsx', 'themes.ts']
    out = [f'{lib}/{n}' for n in names] + [f'src/app/(en)/{cluster}/page.tsx']
    if cluster in COMPONENTS:
        out.append(f'src/components/{COMPONENTS[cluster]}.tsx')
    return out

TOKEN = re.compile(r"""//[^\n]*|/\*.*?\*/|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`|[\[{(]|[\]})]""", re.S)

def strings(src, loc):
    """String literals that sit under a `loc:` key, whether its value is a string, object or array."""
    out, pos = [], 0
    for m in re.finditer(rf"""(?<![\w-])["']?{loc}["']?:\s*(?=['"`\[{{])""", src):
        if m.start() < pos:
            continue
        depth = 0
        for t in TOKEN.finditer(src, m.end()):
            s = t.group()
            if s[0] == '/':
                continue
            if s in '[{(':
                depth += 1
            elif s in ']})':
                depth -= 1
            else:
                out.append(s[1:-1])
            pos = t.end()
            if depth <= 0:
                break
    return out

def words(cluster, ref, loc='en'):
    out = []
    for path in files(cluster):
        src = git('show', f'{ref}:{path}')
        if not src and '/(en)/' in path:
            src = git('show', f"{ref}:{path.replace('/(en)/', '/')}")  # before the (en) route group
        for s in strings(src, loc):
            if not re.match(r'^(https?:|/)\S*$', s):
                out += WORD.findall(s)
    return out

def dates(ref='HEAD'):
    result = {}
    for c in CLUSTERS:
        found = {}
        for line in git('log', '--no-merges', '--date-order', '--format=%H %cs', ref, '--', *files(c)).split('\n'):
            if not line or len(found) == len(LOCALES):
                break
            sha, day = line.split()
            for loc in LOCALES:
                if loc not in found:
                    now = words(c, sha, loc)
                    if now and collections.Counter(now) != collections.Counter(words(c, sha + '^', loc)):
                        found[loc] = day
        result[c] = found
    return result

if __name__ == '__main__':
    print(json.dumps(dates(*sys.argv[2:3])))
