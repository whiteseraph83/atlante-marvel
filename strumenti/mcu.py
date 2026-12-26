"""Cerca per ogni personaggio la versione MCU su Marvel Database (Earth-199999 e varianti apparse nell'MCU)."""
import json,re,time,pathlib,urllib.request,urllib.parse
D=pathlib.Path(__file__).parent
def api(**p):
    p.update(format='json',formatversion='2')
    for k in range(4):
        try: return json.load(urllib.request.urlopen(urllib.request.Request('https://marvel.fandom.com/api.php?'+urllib.parse.urlencode(p),headers={'User-Agent':'comics-fan-reference/1.0'}),timeout=40))
        except Exception as e: err=e; time.sleep(3*(k+1))
    raise err
T=[]; c={}
while True:
    r=api(action='query',list='categorymembers',cmtitle='Category:Earth-199999/Characters',cmnamespace='0',cmlimit='500',**c)
    T+=[x['title'] for x in r['query']['categorymembers']]
    if 'continue' not in r: break
    c=r['continue']
base=lambda t:re.sub(r'\s*\((?:Earth|Multiverse|Mojoverse).*','',t)
idx={}
for t in T: idx.setdefault(base(t).lower(),t)
P=[l.split('|') for l in (D/'personaggi.txt').read_text('utf-8').splitlines() if l and l[0]!='#']
md=json.loads((D/'fonti/marvel_database.json').read_text('utf-8'))
o={}; no=[]
for x in P:
    t=next((idx[k] for k in dict.fromkeys(base(s).lower() for s in (md[x[0]]['pagina'],x[3],x[2],x[1])) if k in idx),None)
    if t: o[x[0]]=t
    else: no.append(x[0])
(D/'fonti/mcu_trovati.json').write_text(json.dumps(o,ensure_ascii=False,indent=0),'utf-8')
print(len(T),'personaggi MCU in fonte; trovati',len(o)); print(o); print('NON TROVATI',len(no),no)
