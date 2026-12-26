"""Scarica dalle API pubbliche solo dati fattuali: categorie (poteri, squadre, griglia) e livelli."""
import json,re,sys,time,urllib.request,urllib.parse,pathlib
D=pathlib.Path(__file__).parent; out=D/'fonti'; out.mkdir(exist_ok=True)
UA={'User-Agent':'comics-fan-reference/1.0'}
def api(site,**p):
    p.update(format='json',formatversion='2')
    for k in range(4):
        try:
            r=urllib.request.Request(f'https://{site}.fandom.com/api.php?'+urllib.parse.urlencode(p),headers=UA)
            return json.load(urllib.request.urlopen(r,timeout=40))
        except Exception as e:
            err=e; time.sleep(3*(k+1))
    raise err
P=[l.split('|') for l in (D/'personaggi.txt').read_text('utf-8').splitlines() if l and l[0]!='#']
assert all(len(x)==6 for x in P),[x[0] for x in P if len(x)!=6]
def resolve(q,t):
    for k in ('normalized','redirects'):
        for m in q.get(k,[]):
            if m['from']==t: t=m['to']
    return t
md={}
for i in range(0,len(P),20):
    T=[x[3] for x in P[i:i+20]]; cats={}; cont={}
    while True:
        r=api('marvel',action='query',titles='|'.join(T),prop='categories',cllimit='500',redirects='1',**cont)
        q=r['query']
        if not cont: q0=q
        for p in q['pages']: 
            if not p.get('missing'): cats.setdefault(p['title'],[]).extend(c['title'][9:] for c in p.get('categories',[]))
        if 'continue' not in r: break
        cont=r['continue']
    for x in P[i:i+20]:
        t=resolve(q0,x[3]); md[x[0]]={'pagina':t,'cat':cats.get(t,[])}
    time.sleep(.4)
print('marvel senza pagina:',[k for k,v in md.items() if len(v['cat'])<5])
(out/'marvel_database.json').write_text(json.dumps(md,ensure_ascii=False,indent=0),'utf-8')
EN=json.loads((D/'vsb_nomi.json').read_text('utf-8')) if (D/'vsb_nomi.json').exists() else {}
vs={}; cand={}
for x in P:
    base=re.sub(r' \(.*','',x[3]); auto=x[0].replace('-',' ').title()
    cand[x[0]]=EN.get(x[0]) or [f'{n} (Marvel Comics)' for n in dict.fromkeys([auto,x[1],x[2],base])]+[auto]
allt=list(dict.fromkeys(t for v in cand.values() for t in v)); txt={}
for i in range(0,len(allt),25):
    q=api('vsbattles',action='query',titles='|'.join(allt[i:i+25]),prop='revisions',rvprop='content',rvslots='main',redirects='1')['query']
    pg={p['title']:p['revisions'][0]['slots']['main']['content'] for p in q['pages'] if p.get('revisions')}
    for t in allt[i:i+25]:
        r=resolve(q,t)
        if r in pg: txt[t]=(r,pg[r])
    time.sleep(.4)
for k,v in cand.items():
    for t in v:
        if t in txt and 'Marvel' in txt[t][1]:
            m=re.search(r'Tier(?:ing System)?[^\n]*?\]\][^\n]*|\'\'\'Tier[^\n]*',txt[t][1])
            if m:
                tiers=re.findall(r'(?:High |Low )?(?:\d{1,2}-[ABC]|\b0\b)',m[0])
                if tiers: vs[k]={'pagina':txt[t][0],'livelli':tiers}; break
print('vsb trovati',len(vs),'mancano',[k for k in cand if k not in vs])
(out/'vsbattles.json').write_text(json.dumps(vs,ensure_ascii=False,indent=0),'utf-8')
