import json,glob,os
S='/Users/hanskuepper/.claude/projects/-Users-hanskuepper/30927f45-bcb5-4751-83e3-60e8d5298f3d'
seen={}
for f in [S+'.jsonl']+glob.glob(S+'/**/*.jsonl',recursive=True):
  for l in open(f,errors='ignore'):
    try: d=json.loads(l)
    except: continue
    m=d.get('message') or {}; u=m.get('usage')
    if u: seen[(f,m.get('id'))]=u
t={k:sum(u.get(k,0) or 0 for u in seen.values()) for k in ['input_tokens','cache_creation_input_tokens','cache_read_input_tokens','output_tokens']}
print(t,'total',sum(t.values()))
