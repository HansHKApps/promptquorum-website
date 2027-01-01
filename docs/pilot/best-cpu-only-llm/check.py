import json,re,sys,os
P=os.path.dirname(os.path.abspath(__file__))
SAME={'id','type','theme','slug','component','codeBlock','codeLanguage','image','heroImage','url','href','designSkin','freshness_tier','publishDate','dateModified','next_refresh_due','last_full_refresh','next_seo_review_due','last_seo_review','anchor','position','nonAffiliate','affiliatePage','@type','@context'}
errs=[]
def nums(s): return sorted(re.findall(r'\d+',s))
def urls(s): return sorted(re.findall(r'\]\(([^)\s]+)\)',s)+re.findall(r'https?://[^\s)\]"]+',s))
def code(s): return sorted(re.findall(r'`([^`]+)`',s))
def walk(a,b,path,key):
    if type(a)!=type(b): return errs.append(f'{path}: type differs')
    if path.startswith('part0.quickAnswerTop.') and key!='en': return
    if key in SAME:
        if a!=b: errs.append(f'{path}: must stay identical to English')
        return
    if isinstance(a,dict):
        if list(a)!=list(b): return errs.append(f'{path}: keys differ')
        for k in a: walk(a[k],b[k],f'{path}.{k}',k)
    elif isinstance(a,list):
        if len(a)!=len(b): return errs.append(f'{path}: length {len(b)} != {len(a)}')
        for i,(x,y) in enumerate(zip(a,b)): walk(x,y,f'{path}[{i}]',key)
    elif isinstance(a,str):
        if urls(a)!=urls(b): errs.append(f'{path}: links differ')
        if code(a)!=code(b): errs.append(f'{path}: code spans differ')
        if nums(a)!=nums(b): errs.append(f'{path}: numbers differ {nums(a)} vs {nums(b)}')
        if len(a.split())>7 and a==b: errs.append(f'{path}: not translated')
    elif a!=b: errs.append(f'{path}: value differs')
for lang in sys.argv[1:]:
    errs=[]
    for i in range(4):
        f=f'{P}/out/{lang}/part{i}.json'
        if not os.path.exists(f): errs.append(f'missing {f}'); continue
        try: walk(json.load(open(f'{P}/src/part{i}.json')),json.load(open(f)),f'part{i}',None)
        except Exception as e: errs.append(f'part{i}: {e}')
    print(lang,'OK' if not errs else f'{len(errs)} problems'); [print(' ',e) for e in errs[:40]]
