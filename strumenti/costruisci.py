"""Unisce testi originali e dati fattuali e scrive ../dati.js. Uso: python costruisci.py [all.json di superhero-api]"""
import json,re,sys,pathlib,statistics as st
D=pathlib.Path(__file__).parent; J=lambda p:json.loads((D/p).read_text('utf-8'))
rows=lambda f:[l.split('|') for l in (D/f).read_text('utf-8').splitlines() if l and l[0]!='#']
P=rows('personaggi.txt'); PR={r[0]:r for r in rows('profili.txt')}; md=J('fonti/marvel_database.json'); vs=J('fonti/vsbattles.json')
ALIAS={'green-goblin':'Green Goblin','harry-osborn':'Green Goblin II','kraven':'Kraven the Hunter','scarlet-spider':'Scarlet Spider II','spider-gwen':'Spider-Gwen','ant-man':'Ant-Man II','kate-bishop':'Hawkeye II','jean-grey':'','rachel-summers':'Marvel Girl','madelyne-pryor':'Goblin Queen','modok':'MODOK','drax':'Drax the Destroyer','watcher':'Watcher','adam-warlock':'Warlock','x-23':'X-23','thing':'Thing','cyclops':'Cyclops','one-above-all':'One-Above-All','venom':'','red-hulk':'Red Hulk','nova':'Nova','echo':'','angel':''}
if len(sys.argv)>1:
    A=[x for x in json.load(open(sys.argv[1],encoding='utf-8')) if x['biography']['publisher']=='Marvel Comics' and x['powerstats']['power'] is not None]
    n=lambda s:re.sub('[^a-z0-9]','',s.lower()); by={}
    for x in A: by.setdefault(n(x['name']),x)
    o={}
    for r in P:
        x=by.get(n(ALIAS.get(r[0],r[0]))) if ALIAS.get(r[0],r[0]) else None
        if x: o[r[0]]=x['powerstats']
    (D/'fonti/superhero_api.json').write_text(json.dumps(o,indent=0),'utf-8')
sh=J('fonti/superhero_api.json')
POT="""Superhuman Strength=Superforza;Superhuman Durability=Resistenza sovrumana;Regeneration=Rigenerazione;Martial Arts=Arti marziali;Superhuman Speed=Supervelocità;Superhuman Stamina=Vigore sovrumano;Superhuman Reflexes=Riflessi sovrumani;Superhuman Agility=Agilità sovrumana;Weapons Expert=Maestria con le armi;Force Field=Campi di forza;Energy Projection=Proiezione di energia;Telepathy=Telepatia;Flight,Self-Propelled Flight,Winged Flight,Telekinetic Flight,Gravitational Flight,Sonic Flight=Volo;Energy Manipulation=Controllo dell'energia;Telepathic Immunity=Immunità telepatica;Telekinesis=Telecinesi;Superhuman Senses,Superhuman Hearing,Superhuman Smelling,Superhuman Vision=Sensi sovrumani;Teleportation,Interdimensional Teleportation,Remote Teleportation=Teletrasporto;Energy Absorption=Assorbimento di energia;Magicians,Asgardian Magic=Magia;Concussive Blasts,Optic Blasts=Raggi d'impatto;Mind Control=Controllo mentale;Illusions=Illusioni;Immortality,True Immortals,Virtual Immortals=Immortalità;Advanced Longevity=Longevità;Claws=Artigli;Matter Manipulation=Controllo della materia;Shapeshifting,Limited Shapeshifting,Appearance Alteration=Mutaforma;Portal Creation=Creazione di portali;Reality Warping=Alterazione della realtà;Astral Projection=Proiezione astrale;Armor Users=Armatura;Size Increase,Size Decrease,Size Alteration=Cambio di dimensioni;Cosmic Awareness=Consapevolezza cosmica;Invulnerability,Virtually Indestructible=Invulnerabilità;Transmutation=Trasmutazione;Wallcrawling=Aderenza alle pareti;Healing=Guarigione degli altri;Self-Resurrection,Resurrection=Resurrezione;Fire Generation,Fire Manipulation=Controllo del fuoco;Summoning=Evocazione;Intangibility=Intangibilità;Precognition,Clairvoyance=Precognizione;Electricity Generation,Electricity Manipulation=Controllo dell'elettricità;Power Bestowal=Conferire poteri;Invisibility=Invisibilità;Energy Construct Creation=Costrutti di energia;Superhuman Leaping=Supersalto;Extrasensory Perception=Percezione extrasensoriale;Possession=Possessione;Light Generation,Light Manipulation=Controllo della luce;Power Cosmic=Potere cosmico;Time Manipulation,Time Traveling=Controllo del tempo;Web-Slinging,Organic Webbing=Ragnatele;Omnipotence=Onnipotenza;Technopathy=Tecnopatia;Hypnosis=Ipnosi;Camouflage=Mimetismo;Power Negation=Annullamento dei poteri;Empathy,Emotion Perception,Emotion Manipulation=Empatia;Soul Manipulation=Controllo delle anime;Power Amplification=Potenziamento dei poteri;Archery=Tiro con l'arco;Necromancy=Necromanzia;Photographic Memory=Memoria fotografica;Chi Manipulation=Controllo del chi;Danger Sense=Senso del pericolo;Radar Sense=Senso radar;Weather Manipulation,Wind Manipulation,Precipitation Manipulation=Controllo del clima;Stretching=Elasticità;Earth Manipulation,Earthquake Generation=Controllo della terra;Duplication=Duplicazione;Zoopathy,Entomopathy=Comunicazione con gli animali;Magnetism Manipulation=Magnetismo;Plant Manipulation=Controllo delle piante;Water Manipulation=Controllo dell'acqua;Pym Particles=Particelle Pym;Disintegration=Disintegrazione;Power Absorption=Assorbimento dei poteri;Power Mimicry=Imitazione dei poteri;Memory Manipulation,Memory Erasure=Controllo della memoria;Probability Manipulation=Controllo della probabilità;Hellfire Manipulation,Hellfire Generation=Fuoco infernale;Sound Generation,Sound Manipulation,Sonic Scream=Controllo del suono;Gravity Manipulation=Controllo della gravità;Plasma Generation=Generazione di plasma;Ice Generation,Ice Manipulation,Cold Generation=Controllo del ghiaccio;Biological Manipulation=Controllo biologico;Life-Force Absorption=Assorbimento vitale;Darkness Manipulation=Controllo dell'oscurità;Fear Inducement=Induzione della paura;Super-Genius Intelligence,Genius Intelligence,Gifted Intelligence,Power Grid/Intelligence/Super-Genius,Power Grid/Intelligence/Genius,Power Grid/Intelligence/Omniscient=Intelligenza geniale;Omnilingual=Onnilinguismo;Omniscience=Onniscienza;Fencing=Scherma;Shooting=Tiro di precisione;Acrobats,Gymnasts=Acrobazia;Espionage=Spionaggio;Thrown Weapon Mastery=Armi da lancio;Underwater Breathing=Respirazione subacquea;Metal Manipulation=Controllo dei metalli;Density Manipulation=Controllo della densità;Adaptation=Adattamento;Vibration Generation=Generazione di vibrazioni;Psychic Weapon=Arma psichica;Inventors,Engineers,Robotics=Genio inventivo;Strategists=Strategia"""
SQ=[("avengers","Avengers","Avengers (Earth-616)"),("xmen","X-Men","X-Men (Earth-616)"),("guardiani","Guardiani della Galassia","Guardians of the Galaxy (Earth-616)|Guardians of the Galaxy (Earth-691)"),("f4","Fantastici Quattro","Fantastic Four (Earth-616)"),("difensori","Difensori","Defenders (Earth-616)"),("thunderbolts","Thunderbolts","Thunderbolts (Earth-616)"),("shield","S.H.I.E.L.D.","Strategic Homeland Intervention, Enforcement and Logistics Division (Earth-616)"),("newavengers","Nuovi Vendicatori","New Avengers (Earth-616)"),("giovani","Giovani Vendicatori","Young Avengers (Earth-616)"),("illuminati","Illuminati","Illuminati (Earth-616)"),("xforce","X-Force","X-Force (Earth-616)|X-Force (Strike Team) (Earth-616)"),("xfactor","X-Factor","X-Factor (Earth-616)|X-Factor (Government) (Earth-616)|X-Factor Investigations (Earth-616)"),("nuovimutanti","Nuovi Mutanti","New Mutants (Earth-616)"),("excalibur","Excalibur","Excalibur (Earth-616)"),("confraternita","Confraternita dei Mutanti","Brotherhood of Evil Mutants (Earth-616)"),("hellfire","Club Infernale","Hellfire Club (Earth-616)"),("cavalieri","Cavalieri di Apocalisse","Horsemen of Apocalypse (Earth-616)"),("inumani","Inumani","House of Agon (Earth-616)"),("asgard","Asgard","@Asgardians"),("wakanda","Wakanda","@Wakandans"),("heroesforhire","Eroi in vendita","Heroes for Hire (Knight & Wing) (Earth-616)|Heroes for Hire (Oracle Inc.) (Earth-616)"),("mezzanotte","Figli della Mezzanotte","Midnight Sons (Earth-616)"),("champions","Champions","Champions (Earth-616)"),("nova","Nova Corps","Nova Corps (Earth-616)"),("cosmici","Entità cosmiche","@Cosmic Beings"),("simbionti","Simbionti","Hive (Symbiotes) (Earth-616)"),("sinistri6","Sinistri Sei","Sinister Six (Earth-616)"),("maestri","Signori del Male","Masters of Evil (Earth-616)"),("hydra","Hydra","Hydra (Earth-616)"),("aim","A.I.M.","Advanced Idea Mechanics (Earth-616)"),("hand","La Mano","Hand (Earth-616)")]
STIMA={} # personaggi assenti da tutte le fonti numeriche: valore redazionale
ids={r[0] for r in P}; OP={'n':'n','f':'f','a':'a','l':'l'}
T=['11-C','11-B','11-A','10-C','10-B','10-A','9-C','9-B','9-A','8-C','High 8-C','8-B','8-A','Low 7-C','7-C','High 7-C','Low 7-B','7-B','7-A','High 7-A','6-C','High 6-C','Low 6-B','6-B','High 6-B','6-A','High 6-A','5-C','Low 5-B','5-B','5-A','High 5-A','Low 4-C','4-C','High 4-C','4-B','4-A','3-C','3-B','3-A','High 3-A','Low 2-C','2-C','2-B','2-A','Low 1-C','1-C','High 1-C','1-B','High 1-B','Low 1-A','1-A','High 1-A','0']
LV={'Strength':{'Weak':1,'Normal':2,'Peak Human':3,'Superhuman (800 lbs-25 ton)':4,'Superhuman (25-75 ton)':5,'Superhuman (75-100 ton)':6,'Incalculable':7},'Speed':{'Below Normal':1,'Normal':2,'Superhuman':3,'Speed of Sound':4,'Supersonic':5,'Speed of Light':6,'Warp':7},'Durability':{'Weak':1,'Normal':2,'Enhanced':3,'Regenerative':4,'Bulletproof':5,'Superhuman':6,'Virtually Indestructible':7},'Intelligence':{'Slow or Impaired':1,'Normal':2,'Learned':3,'Gifted':4,'Genius':5,'Super-Genius':6,'Omniscient':7},'Energy Projection':{'None':1,'On Contact':2,'Single Type: Short Range':3,'Single Type: Medium Range':4,'Single Type: Long Range':5,'Multiple Types':6,'Virtually Unlimited':7},'Fighting Skills':{'Poor':1,'Normal':2,'Some Training':3,'Experienced Fighter':4,'Master: Single Form of Combat':5,'Master: Several Forms of Combat':6,'Master: All Forms of Combat':7}}
IT={'Strength':'Forza','Speed':'Velocità','Durability':'Resistenza','Intelligence':'Intelligenza','Energy Projection':'Energia','Fighting Skills':'Combattimento'}
pw=[(set(a.split(',')),b) for a,b in (x.split('=') for x in POT.split(';'))]
def base(id,gr,c):
    """Caratteristiche 0-100: media tra Superhero Database e Power Grid (1-7). L'agilita' e' stimata dai poteri."""
    M=[('Forza','strength','Forza'),('Velocità','speed','Velocità'),('Resistenza','durability','Resistenza'),('Intelligenza','intelligence','Intelligenza'),('Combattimento','combat','Combattimento'),('Energia e poteri','power','Energia')]
    o={}
    for n,s,g in M:
        v=([sh[id][s]] if id in sh else [])+([(gr[g]-1)/6*100] if g in gr else [])
        o[n]=round(st.mean(v)) if v else None
    o['Agilità']=min(100,20+sum(p for k,p in {'Superhuman Agility':35,'Superhuman Reflexes':20,'Acrobats':10,'Gymnasts':5,'Superhuman Equilibrium':10,'Superhuman Speed':5,'Wallcrawling':5,'Martial Arts':5}.items() if k in c))
    return {k:o[k] for k in ('Forza','Agilità','Velocità','Resistenza','Intelligenza','Combattimento','Energia e poteri')}
MCU=J('fonti/mcu_auto.json')
for l in (D/'mcu.txt').read_text('utf-8').splitlines():
    r=l[2:].split('|')
    if l[:2]=='+ ': MCU[r[0]]={'pagina':r[1],'titolo':r[2],'nota':r[3]}
    elif l[:2]=='- ': MCU.pop(r[0],None)
TD=dict(rows('team.txt')); assert set(TD)=={a for a,_,_ in SQ} and set(MCU)<=ids
SEC={r[0]:set(r[1].split()) for r in rows('secondari.txt')}; assert set(SEC)<={a for a,_,_ in SQ}; occ=[]; usati=set()
IN=dict(rows('ingressi.txt')); q0={i for i,r in PR.items() if r[1]!='-' and i in ids}; assert set(IN)==q0,(q0-set(IN),set(IN)-q0)
out=[]; rel=[]; warn=[]
for id,nome,vero,pag,desc,rs in P:
    c=set(md[id]['cat']); _,team,fam,voce=PR[id]
    sq=[t for t,_,q in SQ if any((k[1:] in c) if k[0]=='@' else (k+'/Members' in c) for k in q.split('|'))]
    occ+=[f'{id}>{t}' for t in sq if t!=team and id not in SEC.get(t,())]; sq=[t for t in sq if t==team or id in SEC.get(t,())]; usati|={(t,id) for t in sq if t!=team}
    if team!='-':
        if team not in sq: warn.append(f'{id}>{team}')
        sq=[team]+[t for t in sq if t!=team]
    gr={}
    for k,L in LV.items():
        v=[L[z.split('/',2)[2]] for z in c if z.startswith(f'Power Grid/{k}/') and z.split('/',2)[2] in L]
        if v: gr[IT[k]]=round(st.mean(v))
    f=[]
    if id in sh: f.append(('s',.40,st.mean(sh[id].values())/100))
    if id in vs:
        lv=sorted(T.index(t) for t in vs[id]['livelli'] if t in T)
        if lv: f.append(('v',.35,st.mean([lv[0],st.median(lv),lv[-1]])/(len(T)-1))) # forma base, mediana e massima
    if gr: f.append(('g',.25,(st.mean(gr.values())-1)/6))
    if not f:
        warn.append('STIMA '+id); f=[('e',1,STIMA.get(id,.25))]
    manca=(1-min(1,sum(w for _,w,_ in f)))*.6 # meno fonti: il valore si avvicina a quello di un eroe medio
    val=(sum(w*x for _,w,x in f)+manca*.35)/(sum(w for _,w,_ in f)+manca)
    q=next((z for z in md[id]['cat'] if z.endswith('/Quotes')),None)
    out.append(dict(id=id,nome=nome,vero=vero,desc=desc,voce=voce,fam=fam,team=None if team=='-' else team,squadre=sq,poteri=[b for a,b in pw if a&c],punti=max(1,min(1000,round(1+999*val))),fonti={k:round(x*100) for k,_,x in f},griglia=gr,base=base(id,gr,c),pagina=md[id]['pagina'],vsb=vs.get(id,{}).get('pagina'),citazioni=q,mcu=MCU.get(id),ingresso=IN.get(id)))
    for r in filter(None,rs.strip().split(',')):
        k,o=r.split(':'); assert o in ids,(id,o); rel.append([id,o,k])
seen=set(); rel=[r for r in rel if not (frozenset(r[:2]) in seen or seen.add(frozenset(r[:2])))]
out.sort(key=lambda x:-x['punti'])
for i,x in enumerate(out): x['pos']=i+1
data=dict(squadre=[dict(id=a,nome=b,desc=TD[a]) for a,b,_ in SQ],personaggi=out,relazioni=rel)
(D.parent/'dati.js').write_text('window.DATI='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';','utf-8')
print('MCU',len(MCU),'| fuori MCU',[x['id'] for x in out if not x['mcu']])
print(len(out),'relazioni',len(rel),'copertura',{k:sum(k in x['fonti'] for x in out) for k in 'svg'})
assert not (m:={(t,i) for t in SEC for i in SEC[t]}-usati),m # refusi o appartenenze assenti dalla fonte
print('occasionali escluse',len(occ),'secondarie tenute',len(usati))
print('team non presenti nella fonte:',warn)
print('senza poteri',[x['id'] for x in out if len(x['poteri'])<2],'senza griglia',[x['id'] for x in out if len(x['griglia'])<6],'una fonte',[x['id'] for x in out if len(x['fonti'])<2])
print(' '.join(f"{x['id']}:{x['punti']}{x['fonti']}" if i<40 else f"{x['id']}:{x['punti']}" for i,x in enumerate(out)))
import collections; print(collections.Counter(s for x in out for s in x['squadre']))
