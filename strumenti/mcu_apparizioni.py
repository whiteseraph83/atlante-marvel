"""Legge gli elenchi delle apparizioni nei film e nelle serie MCU e cerca ogni nostro personaggio, anche in versioni di altri universi."""
import json,re,time,pathlib,collections
from mcu import api,base,P,md,o as TROV
D=pathlib.Path(__file__).parent
FILM="""Iron Man (film);The Incredible Hulk (film);Iron Man 2 (film);Thor (film);Captain America: The First Avenger;Marvel's The Avengers;Iron Man 3;Thor: The Dark World;Captain America: The Winter Soldier;Guardians of the Galaxy (film);Avengers: Age of Ultron;Ant-Man (film);Captain America: Civil War;Doctor Strange (film);Guardians of the Galaxy Vol. 2 (film);Guardians of the Galaxy Vol. 2;Spider-Man: Homecoming;Thor: Ragnarok;Black Panther (film);Avengers: Infinity War;Ant-Man and the Wasp;Captain Marvel (film);Avengers: Endgame;Spider-Man: Far From Home;Black Widow (film);Shang-Chi and the Legend of the Ten Rings;Eternals (film);Spider-Man: No Way Home;Doctor Strange in the Multiverse of Madness;Thor: Love and Thunder;Black Panther: Wakanda Forever;Ant-Man and the Wasp: Quantumania;Guardians of the Galaxy Vol. 3 (film);Guardians of the Galaxy Vol. 3;The Marvels (film);Deadpool & Wolverine;Captain America: Brave New World;Thunderbolts*;The Fantastic Four: First Steps;Spider-Man: Brand New Day;Avengers: Doomsday;Werewolf by Night (TV special);The Guardians of the Galaxy Holiday Special""".split(';')
SER="WandaVision;The Falcon and the Winter Soldier;Loki (TV series);What If...? (TV series);What If...?;Hawkeye (TV series);Moon Knight (TV series);Ms. Marvel (TV series);She-Hulk: Attorney at Law;I Am Groot;Secret Invasion (TV series);Echo (TV series);Agatha All Along;Daredevil: Born Again;Ironheart (TV series);Eyes of Wakanda;Marvel Zombies (TV series);Wonder Man (TV series);VisionQuest;Marvel's Agents of S.H.I.E.L.D.;Marvel's Inhumans;Marvel's Daredevil;Marvel's Jessica Jones;Marvel's Luke Cage;Marvel's Iron Fist;Marvel's The Defenders;Marvel's The Punisher;Marvel's Runaways;Marvel's Cloak & Dagger;Marvel's Agent Carter;Your Friendly Neighborhood Spider-Man;The Punisher: One Last Kill".split(';')
ep=[]
for s in SER:
    c={}
    while True:
        r=api(action='query',list='allpages',apprefix=s+' Season',aplimit='500',apfilterredir='nonredirects',**c); ep+=[x['title'] for x in r['query']['allpages']]
        if 'continue' not in r: break
        c=r['continue']
print('episodi',len(ep),collections.Counter(re.sub(r' Season.*','',e) for e in ep))
tit=list(dict.fromkeys(FILM+ep)); app=collections.defaultdict(list); miss=[]
WK=re.compile(r'\{\{(?:[^{}|]*)(Mention|Photo|Referenced|OnScreenOnly|Named|Invoked|Statue|Symbolic|Drawing|Hallucination|Disguise|Impersonat|Video|Poster|Voice|Cameo|FlashOnly|Flashback)',re.I)
for i in range(0,len(tit),25):
    r=api(action='query',titles='|'.join(tit[i:i+25]),prop='revisions',rvprop='content',rvslots='main',redirects='1')['query']
    for p in r['pages']:
        if not p.get('revisions'): miss.append(p['title']); continue
        t=p['revisions'][0]['slots']['main']['content']
        for l in t.splitlines():
            if not l.startswith('*'): continue
            pre=re.split(r"\{\{Impersonat",l)[0]
            m=re.search(r'\[\[([^\]|]+\((?:[^\[\]|]*)\))(?:\|[^\]]*)?\]\]',pre)
            if m: app[m[1]].append((p['title'],','.join(sorted({w.capitalize() for w in WK.findall(pre)}))))
    time.sleep(.2)
print('pagine mancanti',miss)
kb=collections.defaultdict(list)
for t in app: kb[base(re.sub(r' \((?!Earth)[^)]*\)(?= \(Earth)','',t)).lower()].append(t)
res={}
for x in P:
    ks={base(re.sub(r' \((?!Earth)[^)]*\)(?= \(Earth)','',s)).lower() for s in (md[x[0]]['pagina'],x[3],x[2],TROV.get(x[0],x[2]))}
    v=[(t,a) for k in ks for t in kb.get(k,[]) for a in [app[t]]]
    res[x[0]]={t:a for t,a in v}
json.dump(res,open(D/'fonti/mcu_apparizioni.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
debole=re.compile(r'Mention|Photo|Referenced|Onscreenonly|Named|Invoked|Statue|Symbolic|Drawing|Poster|Video',re.I)
for x in P:
    r=res[x[0]]; forti=[(t.split('(')[-1][:-1],f) for t,a in r.items() for f,w in a if not debole.search(w)]
    if len(forti)>=2 and x[0] in TROV: continue
    print(x[0],'| FORTI',forti[:4],'| deboli',[(t.split('(')[-1][:-1],f[:34],w) for t,a in r.items() for f,w in a if debole.search(w)][:3],'' if x[0] in TROV else '| non in 199999')
