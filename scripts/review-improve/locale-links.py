# Point internal links in non-EN blocks at the same-locale page.
import re,sys
for slug in sys.argv[1:]:
    p=f'src/lib/power-local-llm/articles/{slug}.ts'; s=open(p).read()
    st=[(m.group(1),m.start()) for m in re.finditer(r'^  "?(en|de|fr|es|pt|ja|zh|ar|ko)"?: \{',s,re.M)]
    if not st: continue
    out=s[:st[0][1]]; total=0
    for i,(l,a) in enumerate(st):
        blk=s[a:st[i+1][1] if i+1<len(st) else len(s)]
        if l!='en': blk,n=re.subn(r'\]\(/(local-llms|power-local-llm|prompt-engineering|directory)\b',rf'](/{l}/\1',blk); total+=n
        out+=blk
    open(p,'w').write(out); print(slug,total)
