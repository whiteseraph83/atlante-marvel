(() => {
'use strict';
const {squadre, personaggi, relazioni} = window.DATI, LOGHI = window.LOGHI || {}, AVATAR = window.AVATAR || {};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const P = new Map(personaggi.map(p => [p.id, p])), T = new Map(squadre.map(s => [s.id, s]));
const fermo = matchMedia('(prefers-reduced-motion:reduce)'), vista = $('#vista');
const mem = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
const wiki = (sito, t) => `https://${sito}.fandom.com/wiki/${encodeURIComponent(t.replace(/ /g, '_')).replace(/%2F/g,'/').replace(/%3A/g,':')}`;

/* Emblemi originali: una sagoma + un motivo geometrico + due colori per squadra */
const pol = (n, r, a = -90, r2) => Array.from({length: r2 ? n * 2 : n}, (_, i) => { const k = (a + i * 360 / (r2 ? n * 2 : n)) * Math.PI / 180, q = r2 && i % 2 ? r2 : r; return `${(32 + q * Math.cos(k)).toFixed(1)},${(32 + q * Math.sin(k)).toFixed(1)}`; }).join(' ');
const SAG = {esa:`<polygon points="${pol(6,30)}"/>`, otto:`<polygon points="${pol(8,30,-67.5)}"/>`, rombo:`<polygon points="${pol(4,31)}"/>`, quad:'<rect x="5" y="5" width="54" height="54"/>', tondo:'<circle cx="32" cy="32" r="29"/>', scudo:'<path d="M5 6h54v28L32 61 5 34Z"/>', goccia:'<path d="M32 3 59 30a27 27 0 1 1-54 0Z"/>', penta:`<polygon points="${pol(5,31)}"/>`};
const barre = (n, a) => `<g transform="rotate(${a} 32 32)">${Array.from({length:n},(_,i)=>`<rect x="${32-(n*9-3)/2+i*9}" y="17" width="6" height="30"/>`).join('')}</g>`;
const MOT = {
 punte:`<path d="M16 30 32 16l16 14v8L32 24 16 38Zm0 14 16-14 16 14v6L32 37 16 50Z"/>`, meta:'<path d="M29 12v40L13 32Zm6 0 16 20-16 20Z"/>', orbite:'<circle cx="32" cy="32" r="7"/><g fill="none" stroke="currentColor" stroke-width="3.5"><ellipse cx="32" cy="32" rx="21" ry="8" transform="rotate(-28 32 32)"/></g><circle cx="50" cy="22" r="4"/>', tessere:'<path d="M15 15h15v15H15zM34 19h15v11H34zM19 34h11v15H19zM34 34h15v15H34z"/>',
 archi:'<g fill="none" stroke="currentColor" stroke-width="5"><path d="M14 44a18 18 0 0 1 36 0M23 45a9 9 0 0 1 18 0"/></g>', saetta:'<path d="M36 12 18 35h12l-3 17 19-24H33Z"/>', serratura:'<circle cx="32" cy="26" r="9"/><path d="M28 32h8l4 18H24Z"/>', stella4:`<polygon points="${pol(4,22,-90,7)}"/>`, stella6:`<polygon points="${pol(6,21,-90,10)}"/>`, stella8:`<polygon points="${pol(8,22,-90,13)}"/>`, stella3:`<polygon points="${pol(3,24,-90,7)}"/>`,
 b3:barre(3,0), b3d:barre(3,45), b2:barre(2,-30), b4:barre(4,90), onde:'<g fill="none" stroke="currentColor" stroke-width="5"><path d="M12 24q10-10 20 0t20 0M12 34q10-10 20 0t20 0M12 44q10-10 20 0t20 0"/></g>', luna:'<path d="M42 13a20 20 0 1 0 8 30A17 17 0 0 1 42 13Z"/>', occhio:'<path d="M10 32q22-22 44 0-22 22-44 0Z"/>', scala:'<path d="M14 48V38h12V28h12V18h12v30Z"/>', nodi:'<path d="M20 20 44 26 30 46Z" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="20" cy="20" r="6"/><circle cx="44" cy="26" r="6"/><circle cx="30" cy="46" r="6"/>', petali:Array.from({length:5},(_,i)=>`<ellipse cx="32" cy="21" rx="5" ry="10" transform="rotate(${i*72} 32 32)"/>`).join(''), clessidra:'<path d="M17 15h30L36 32l11 17H17l11-17Z"/>', torre:'<path d="M18 50V24l6-8 8 8 8-8 6 8v26H36V38h-8v12Z"/>', spirale:'<path d="M32 32a5 5 0 0 1 9 3 12 12 0 0 1-22 3 17 17 0 0 1 27-20" fill="none" stroke="currentColor" stroke-width="5"/>', croce:'<path d="M26 13h12v13h13v12H38v13H26V38H13V26h13Z"/>', gradi:'<path d="M14 18h36L32 30ZM14 32h36L32 44Z"/>'};
const STILE = {
 avengers:['#3d63e0','#1b2170','esa','punte'], xmen:['#f0b400','#8a3d00','rombo','meta'], guardiani:['#8d3fe0','#15207a','tondo','orbite'], f4:['#1f9bff','#073f9e','quad','tessere'], difensori:['#14a06f','#073f4d','scudo','archi'], thunderbolts:['#d9d2c0','#54484a','otto','saetta'], shield:['#6f86a8','#1c2a45','penta','serratura'], newavengers:['#e0442f','#5c1030','esa','stella4'], giovani:['#ff5aa5','#6b1d8f','scudo','stella6'], illuminati:['#d6b25a','#2f2550','tondo','occhio'], xforce:['#8d939f','#23252f','rombo','b3d'], xfactor:['#f07b1a','#1b3b8a','quad','clessidra'], nuovimutanti:['#ffcf2e','#2a2a66','penta','petali'], excalibur:['#2f6fd0','#8a1533','scudo','croce'], confraternita:['#b3203a','#4a0f52','otto','gradi'], hellfire:['#c0183a','#22060f','rombo','goccia'], cavalieri:['#4f7fc4','#1a1038','penta','b4'], inumani:['#19b3b3','#23306b','goccia','spirale'], asgard:['#e8b43a','#234a8f','otto','torre'], wakanda:['#7a4be0','#111018','esa','stella3'], heroesforhire:['#e9a51c','#0e5e3a','tondo','b2'], mezzanotte:['#5663c9','#10102e','tondo','luna'], champions:['#ff7043','#1d6a86','esa','scala'], nova:['#ffc21f','#17307d','penta','stella8'], cosmici:['#c24bff','#1a0a4a','tondo','nodi'], simbionti:['#5d6377','#0c0d16','goccia','onde'], sinistri6:['#4fae2c','#4b1a6b','esa','stella6'], maestri:['#8f2d86','#2a0d2e','scudo','gradi'], hydra:['#2f9e4a','#0f3a1f','otto','petali'], aim:['#f2d21b','#7a6400','quad','b3'], hand:['#d8262c','#3a0509','goccia','b4'],
 teamavengers:['#3d6bff','#152066','esa','punte'], teamdoom:['#17a55b','#062c1c','scudo','clessidra']};
MOT.goccia = '<path d="M32 12q14 16 9 27a10 10 0 0 1-18 0q-5-11 9-27Z"/>';
let nid = 0;
const emblema = t => { if (!t) return ''; if (LOGHI[t]) return `<img src="loghi/${esc(LOGHI[t])}" alt="">`;
  const [a, b, s, m] = STILE[t], id = 'g' + nid++;
  return `<svg viewBox="0 0 64 64" aria-hidden="true" color="#fff"><defs><linearGradient id="${id}" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><g fill="url(#${id})" stroke="#fff" stroke-width="3" stroke-linejoin="round">${SAG[s]}</g><g fill="#fff">${MOT[m]}</g></svg>`; };
const tinte = t => t ? `--c1:${STILE[t][0]};--c2:${STILE[t][1]}` : '';
const sigla = n => { const p = n.replace(/[^\p{L}\p{N} -]/gu, '').split(/[ -]+/).filter(x => x.length > 2 || /^[A-Z]/.test(x)); return (p.length > 1 ? p[0][0] + p[1][0] : (p[0] || n).slice(0, 2)).toUpperCase(); };
const segno = p => AVATAR[p.id] ? `<img class="tondo" src="avatar/${esc(AVATAR[p.id])}" alt="">` : p.team ? emblema(p.team) : `<b>${sigla(p.nome)}</b>`;

const FAM = {forza:'Forza', energia:'Energia', mente:'Mente', tecnologia:'Tecnologia', magia:'Magia', agilita:'Agilità e combattimento', cosmico:'Cosmico', natura:'Natura'};
const box = (p, team = p.team, sotto) => `<a class="box ${p.fam}" href="#/personaggio/${p.id}" style="${tinte(team)}"><div class="trama"></div>${AVATAR[p.id] ? `<img class="ritratto" src="avatar/${esc(AVATAR[p.id])}" alt="" loading="lazy">` : `<span class="sigla" aria-hidden="true">${sigla(p.nome)}</span>`}${team ? `<span class="emblema">${emblema(team)}</span>` : ''}<span class="voto"><span class="sr">Punteggio </span>${p.punti}</span><span class="nome" lang="en">${esc(p.nome)}</span><span class="sotto">${esc(sotto ?? (team ? (T.get(team)?.nome || '') : 'Senza team'))}</span></a>`;

/* anima le trame solo quando il box è sullo schermo */
const occhio = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('viva', e.isIntersecting)));
const osserva = r => $$('.box', r).forEach(b => occhio.observe(b));
let pulisci = [];

/* ---------- Homepage ---------- */
const stato = {q:'', team:'', ord:'punti', fam:''}; let scrollHome = 0;
/* Filtro MCU: `attivi` è l'unico elenco da usare per mostrare personaggi, così il filtro vale in tutto il sito */
let soloMcu = mem('mcu') === 'si', attivi, conta, teamOrd;
const visibile = p => !soloMcu || !!p.mcu;
function filtra(on) {
  soloMcu = on; attivi = personaggi.filter(visibile); conta = {}; attivi.forEach(p => p.squadre.forEach(s => conta[s] = (conta[s] || 0) + 1));
  teamOrd = squadre.filter(s => conta[s.id]).sort((a, b) => conta[b.id] - conta[a.id]); if (!conta[stato.team]) stato.team = '';
}
filtra(soloMcu);
const cambiaMcu = on => { filtra(on); mem('mcu', on ? 'si' : 'no'); };
document.addEventListener('click', e => { if (e.target.closest('[data-tutti]')) { cambiaMcu(false); vai(); } });
function home() {
  document.title = 'Atlante 616: personaggi Marvel e legami';
  vista.innerHTML = `<section class="apertura"><canvas aria-hidden="true"></canvas><div><h1>Universo Marvel</h1><p><span data-tot></span> con punteggio da 1 a 1000, poteri e team. Aprine uno per vedere alleati, nemici e famiglia.</p><button class="btn" data-caso>Apri un personaggio a caso</button></div></section>
  <section class="filtri" aria-label="Filtri"><div class="riga"><label><span class="sr">Cerca</span><input type="search" placeholder="Cerca per nome o potere" value="${esc(stato.q)}"></label>
  <label><span class="sr">Ordina</span><select data-k="ord"><option value="punti">Più potenti</option><option value="punti-">Meno potenti</option><option value="nome">Nome A-Z</option><option value="team">Per team</option></select></label>
  <label><span class="sr">Tipo di potere</span><select data-k="fam"><option value="">Tutti i tipi</option>${Object.entries(FAM).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
  <label class="mcu"><input type="checkbox" role="switch" ${soloMcu ? 'checked' : ''}><i aria-hidden="true"></i><span>Solo personaggi MCU</span></label></div>
  <div class="team" role="group" aria-label="Team"></div></section>
  <section class="elenco" aria-label="Personaggi"></section>`;
  const el = $('.elenco');
  const intesta = () => { $('[data-tot]').textContent = `${attivi.length} personaggi ${soloMcu ? 'del Marvel Cinematic Universe' : 'Marvel'}`;
    $('.team').innerHTML = `<button data-t="">Tutti i team</button>${teamOrd.map(s => `<button data-t="${s.id}">${emblema(s.id)}${s.nome}<small>${conta[s.id]}</small></button>`).join('')}`; };
  const disegna = () => {
    const q = norm(stato.q.trim());
    let L = attivi.filter(p => (!stato.team || p.squadre.includes(stato.team)) && (!stato.fam || p.fam === stato.fam) && (!q || norm([p.nome, p.vero, p.id.replace(/-/g, ' '), ...p.poteri].join('|')).includes(q)));
    if (stato.ord === 'punti-') L.reverse();
    if (stato.ord === 'nome') L.sort((a, b) => a.nome.localeCompare(b.nome, 'it'));
    const filtrato = stato.q || stato.team || stato.fam;
    const sq = T.get(stato.team), info = sq ? `<div class="info-team" style="${tinte(sq.id)}">${emblema(sq.id)}<div><h2>${sq.nome}</h2><p>${esc(sq.desc)}</p></div></div>` : '';
    let h = `${info}<div class="conto"><span role="status">${L.length === 1 ? '1 personaggio' : L.length + ' personaggi'}</span>${filtrato ? '<button class="btn" data-azzera>Togli i filtri</button>' : ''}</div>`;
    if (!L.length) h = `${info}<div class="vuoto"><h2>Nessun personaggio trovato</h2><p>${soloMcu ? 'Stai vedendo solo i personaggi MCU: quello che cerchi potrebbe esistere solo nei fumetti.' : 'Prova con un altro nome oppure togli i filtri.'}</p><button class="btn" data-azzera>Togli i filtri</button>${soloMcu ? ' <button class="btn" data-anche>Cerca anche fuori dall\'MCU</button>' : ''}</div>`;
    else if (stato.ord === 'team' && !stato.team) h += [...teamOrd.map(s => s.id), null].map(t => { const g = L.filter(p => p.team === t); return g.length ? `<h2 class="gruppo">${emblema(t)}<span>${t ? T.get(t).nome : 'Senza team'} <small>${g.length}</small></span></h2>${t ? `<p class="gruppo-desc">${esc(T.get(t).desc)}</p>` : ''}<div class="griglia">${g.map(p => box(p)).join('')}</div>` : ''; }).join('');
    else h += `<div class="griglia">${L.map(p => box(p, stato.team || p.team)).join('')}</div>`;
    occhio.disconnect(); el.innerHTML = h; osserva(el);
    $$('.team button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === stato.team));
    $$('select').forEach(s => s.value = stato[s.dataset.k]);
  };
  let att;
  $('.mcu input').onchange = e => { cambiaMcu(e.target.checked); intesta(); disegna(); };
  $('input[type=search]').oninput = e => { stato.q = e.target.value; clearTimeout(att); att = setTimeout(disegna, 140); };
  $$('select', vista).forEach(s => s.onchange = () => { stato[s.dataset.k] = s.value; disegna(); });
  const suGriglia = () => { const y = el.getBoundingClientRect().top - (innerWidth > 600 ? $('.filtri').offsetHeight + 56 : 56); if (y < 0) scrollBy(0, y); };
  $('.team').onclick = e => { const b = e.target.closest('button'); if (b) { stato.team = stato.team === b.dataset.t ? '' : b.dataset.t; disegna(); suGriglia(); } };
  el.onclick = e => { if (e.target.closest('[data-anche]')) $('.mcu input').click(); if (e.target.closest('[data-azzera]')) { stato.q = stato.team = stato.fam = ''; $('input[type=search]').value = ''; disegna(); suGriglia(); } };
  $('[data-caso]').onclick = () => location.hash = '#/personaggio/' + attivi[Math.random() * attivi.length | 0].id;
  intesta(); disegna(); retino($('.apertura canvas'));
  $('.team [aria-pressed=true]')?.scrollIntoView({block:'nearest', inline:'center'});
}

/* Retino di stampa che reagisce al puntatore */
function retino(cv) {
  const c = cv.getContext('2d'); let w, h, raf, vis = true, mx = .78, my = .35, tx = mx, ty = my, prima = 0;
  const misura = () => { const d = Math.min(devicePixelRatio, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0); dis(0); };
  const dis = t => { c.clearRect(0, 0, w, h); const g = w < 600 ? 15 : 20, R = Math.max(w, h);
    c.fillStyle = '#7d0720'; c.beginPath();
    for (let y = 0, r = 0; y < h + g; y += g * .87, r++) for (let x = r % 2 * g / 2; x < w + g; x += g) { const dd = Math.hypot(x - mx * w, y - my * h), s = Math.max(0, Math.min(1, dd / R * 1.15 + .16 * Math.sin(dd / 46 - t / 520))) * g * .47; if (s > .6) { c.moveTo(x + s, y); c.arc(x, y, s, 0, 6.3); } }
    c.fill(); };
  const giro = t => { raf = requestAnimationFrame(giro); if (!vis || t - prima < 32) return; prima = t; mx += (tx - mx) * .07; my += (ty - my) * .07; dis(t); };
  const ro = new ResizeObserver(misura); ro.observe(cv); const io = new IntersectionObserver(e => vis = e[0].isIntersecting); io.observe(cv);
  cv.parentElement.onpointermove = e => { const r = cv.getBoundingClientRect(); tx = (e.clientX - r.left) / w; ty = (e.clientY - r.top) / h; };
  if (!fermo.matches) raf = requestAnimationFrame(giro);
  pulisci.push(() => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); });
}

/* ---------- Dettaglio ---------- */
const TIPI = {n:'Nemico', f:'Famiglia', a:'Alleato', l:'Legame sentimentale', t:'Stesso team'};
const vicini = new Map(personaggi.map(p => [p.id, []])); relazioni.forEach(([a, b, k]) => { vicini.get(a).push([b, k]); vicini.get(b).push([a, k]); });
const affini = p => attivi.filter(o => o !== p).map(o => [o, o.squadre.reduce((s, t) => s + (p.squadre.includes(t) ? 1 / conta[t] + (p.team === t && o.team === t ? .5 : 0) : 0), 0)]).filter(x => x[1]).sort((a, b) => b[1] - a[1] || b[0].punti - a[0].punti).map(x => x[0]);
function dettaglio(p) {
  document.title = p.nome + ', Atlante 616';
  const barra = (n, v, m) => `<div><span>${n}</span><meter min="0" max="${m}" value="${v}">${v}</meter><span>${v}</span></div>`;
  const diretti = vicini.get(p.id).map(([id, k]) => [P.get(id), k]).filter(d => visibile(d[0]));
  vista.innerHTML = `<header class="testa ${p.fam} viva" style="${tinte(p.team)}"><div class="trama"></div><div><div class="azioni"><button class="indietro">Torna ai personaggi</button><a class="indietro" href="#/confronto/${p.id}">Confronta</a></div><div><h1 lang="en">${esc(p.nome)}</h1><p class="vero">${p.vero === 'Sconosciuto' ? 'Vero nome sconosciuto' : p.vero !== p.nome ? 'Vero nome: ' + esc(p.vero) : ''}</p></div>${p.team ? `<div class="emblema" title="${T.get(p.team).nome}">${emblema(p.team)}</div>` : ''}</div></header>
  <div class="scheda">
   <section class="legami"><h2>Legami</h2><div class="scelte" role="group" aria-label="Personaggi da collegare">${diretti.length ? '<button data-g="">Legami principali</button>' : ''}${p.squadre.filter(s => conta[s] > 1).map(s => `<button data-g="${s}">${T.get(s).nome}</button>`).join('')}</div><div class="fili"></div><div class="sotto-fili"><div class="legenda">${Object.entries(TIPI).map(([k, v]) => `<span style="--k:var(--${k})">${v}</span>`).join('')}</div><button class="btn" data-altri hidden></button></div></section>
   <section class="s-desc"><h2>Descrizione</h2><p>${esc(p.desc)}</p></section>
   ${p.ingresso ? `<section class="ingresso" style="${tinte(p.team)}"><h2>Ingresso nel team</h2><div>${emblema(p.team)}<p><strong>${T.get(p.team).nome}</strong>${esc(p.ingresso.replace(/^\?/, ''))}</p></div><p class="nota">${p.ingresso[0] === '?' ? 'La fonte non chiarisce come sia avvenuto. ' : ''}Si riferisce ai fumetti e al team principale.</p></section>` : ''}
   <section><h2>Nell'MCU</h2><p>${p.mcu ? `Compare in <cite lang="en">${esc(p.mcu.titolo)}</cite>.${p.mcu.nota ? ' ' + esc(p.mcu.nota) : ''}` : 'Non è presente nei film e nelle serie del Marvel Cinematic Universe.'}</p>${p.mcu ? '<p class="nota">È solo uno dei titoli, non per forza il primo.</p>' : ''}</section>
   <section><h2>Poteri e abilità</h2>${p.poteri.length ? `<ul class="poteri">${p.poteri.map(x => `<li><button data-potere="${esc(x)}">${x}<small>${possiede(x).length}</small></button></li>`).join('')}</ul><p class="nota">Tocca un potere per vedere chi altro lo possiede. L'elenco segue Marvel Database e include poteri temporanei o perduti.</p>` : '<p>Nessun potere registrato nella fonte.</p>'}</section>
   <section><h2>Citazioni</h2><p class="voce">${esc(p.voce)}</p><p class="nota">Descrizione originale di come parla il personaggio, non una battuta tratta dai fumetti.</p>${p.citazioni ? `<p style="margin-top:10px"><a class="link" target="_blank" rel="noopener" href="${wiki('marvel', 'Category:' + p.citazioni)}">Leggi le citazioni più famose su Marvel Database</a></p>` : ''}</section>
   <section><h2>Punteggio</h2><div class="punteggio"><strong data-num="${p.punti}">${p.punti}</strong><span>su 1000, ${attivi.indexOf(p) + 1}° su ${attivi.length}${soloMcu ? ' nell\'MCU' : ''}</span></div><div class="barre">${p.fonti.s != null ? barra('Superhero Database', p.fonti.s, 100) : ''}${p.fonti.v != null ? barra('VS Battles', p.fonti.v, 100) : ''}${p.fonti.g != null ? barra('Marvel Database', p.fonti.g, 100) : ''}</div><p class="nota">${p.fonti.e != null ? 'Stima nostra: nessuna delle fonti riporta valori numerici.' : 'Media pesata nostra delle fonti disponibili (40%, 35%, 25%). Con meno fonti il valore si avvicina a quello di un eroe medio.'}</p></section>
   ${Object.keys(p.griglia).length ? `<section><h2>Caratteristiche da 1 a 7</h2><div class="barre">${Object.entries(p.griglia).map(([k, v]) => barra(k, v, 7)).join('')}</div></section>` : ''}
   ${p.squadre.length ? `<section><h2>Team</h2><div class="squadre">${p.squadre.map(s => `<a href="#/" data-team="${s}">${emblema(s)}${T.get(s).nome}</a>`).join('')}</div><p class="nota">Include team del passato, ma non le presenze solo occasionali.</p></section>` : ''}
   <section><h2>Fonti</h2><p><a class="link" target="_blank" rel="noopener" href="${wiki('marvel', p.pagina)}">Marvel Database</a>${p.vsb ? ` e <a class="link" target="_blank" rel="noopener" href="${wiki('vsbattles', p.vsb)}">VS Battles Wiki</a>` : ''}</p></section>
  </div>`;
  $('button.indietro').onclick = () => location.hash = '#/';
  $$('[data-team]').forEach(a => a.onclick = () => { stato.team = a.dataset.team; stato.q = stato.fam = ''; scrollHome = 0; });
  numero($('[data-num]')); grafo(p, diretti);
}
function nascosto(p) {
  document.title = p.nome + ', Atlante 616';
  vista.innerHTML = `<div class="vuoto"><h1>${esc(p.nome)} non è nell'MCU</h1><p>Hai scelto di vedere solo i personaggi del Marvel Cinematic Universe, quindi questa scheda è nascosta.</p><button class="btn" data-tutti>Mostra tutti i personaggi</button> <a class="btn" href="#/">Torna ai personaggi MCU</a></div>`;
}
function numero(el) { if (fermo.matches) return; const n = +el.dataset.num, t0 = performance.now(); const f = t => { const k = Math.min(1, (t - t0) / 900); el.textContent = Math.max(1, Math.round(n * (1 - (1 - k) ** 3))); if (k < 1 && el.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); }

function grafo(p, diretti) {
  const area = $('.fili'), altri = $('[data-altri]'); let gruppo = diretti.length ? '' : p.squadre[0], pagina = 0, raf, vis = true;
  const max = () => area.clientWidth < 520 ? 12 : 15;
  const tipoDi = o => (diretti.find(d => d[0] === o) || [0, 't'])[1];
  const lista = () => { if (gruppo) return affini(p).filter(o => o.squadre.includes(gruppo)).map(o => [o, tipoDi(o)]);
    const D = [...diretti], gia = new Set(D.map(d => d[0])); affini(p).filter(o => !gia.has(o)).slice(0, Math.max(0, max() - D.length)).forEach(o => D.push([o, 't'])); return D; };
  function disegna() {
    cancelAnimationFrame(raf); const L = gruppo !== undefined ? lista() : [], M = max(), tot = Math.ceil(L.length / M) || 1; pagina %= tot; const V = L.slice(pagina * M, pagina * M + M);
    $$('.scelte button').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === gruppo));
    altri.hidden = tot < 2; altri.textContent = `Mostra altri (${pagina + 1} di ${tot})`;
    const W = area.clientWidth, H = area.clientHeight, cx = W / 2, cy = H / 2 - 6, stretto = W < 520;
    /* telefono: righe sfalsate attorno al centro; schermo largo: due anelli alternati */
    const x3 = [50, W - 50], RIGHE = [[x3[0], .5], [x3[1], .5], [x3[0], .29], [x3[1], .71], [x3[1], .29], [x3[0], .71], [cx, .09], [cx, .89], [x3[0], .09], [x3[1], .89], [x3[1], .09], [x3[0], .89]];
    const dentro = V.length > 8 ? Math.floor(V.length / 3) : 0, fuori = V.length - dentro, passoA = 2 * Math.PI / fuori;
    const pos = V.map((_, i) => { if (stretto) return [RIGHE[i][0], RIGHE[i][1] * H, i * 1.7];
      const int = i < dentro, a = -Math.PI / 2 + (int ? (Math.floor(i * fuori / dentro) + .5) : i - dentro) * passoA;
      return [cx + (int ? W * .225 : W / 2 - 62) * Math.cos(a), cy + (int ? H * .235 : H / 2 - 62) * Math.sin(a), i * 1.7]; });
    area.innerHTML = `<svg aria-hidden="true">${V.map(([, k]) => `<line stroke="var(--${k})" x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy}"/>`).join('')}</svg><div class="nodo centro" style="${tinte(p.team)}"><i>${segno(p)}</i><span>${esc(p.nome)}</span></div>${V.map(([o, k]) => `<a class="nodo" href="#/personaggio/${o.id}" style="${tinte(o.team)};--tipo:var(--${k})"><i>${segno(o)}</i><span>${esc(o.nome)}<em>${k === 'l' ? 'Sentimentale' : k === 't' ? 'Team' : TIPI[k]}</em></span></a>`).join('')}`;
    if (!V.length) area.insertAdjacentHTML('beforeend', '<p style="position:absolute;bottom:20px;width:100%;text-align:center">Nessun legame registrato.</p>');
    const N = $$('a.nodo', area), S = $$('line', area); $('.centro', area).style.transform = `translate(${cx}px,${cy}px)`; const t0 = performance.now();
    const passo = t => { if (vis || t === Infinity) pos.forEach(([x, y, f], i) => { const s = t === Infinity ? 1 : Math.max(0, Math.min(1, (t - t0 - i * 45) / 520)), e = s >= 1 ? 1 : 1 + 2.2 * (s - 1) ** 3 + 1.2 * (s - 1) ** 2, o = t === Infinity ? 0 : 4 * s;
        const X = cx + (x - cx) * e + o * Math.sin(t / 1300 + f), Y = cy + (y - cy) * e + o * Math.cos(t / 1600 + f); N[i].style.transform = `translate(${X}px,${Y}px)`; N[i].style.opacity = Math.min(1, s * 2); S[i].setAttribute('x2', X); S[i].setAttribute('y2', Y); });
      if (t !== Infinity) raf = requestAnimationFrame(passo); };
    fermo.matches ? (o => pos.forEach(([x, y], i) => { N[i].style.transform = `translate(${x}px,${y}px)`; S[i].setAttribute('x2', x); S[i].setAttribute('y2', y); }))() : raf = requestAnimationFrame(passo);
  }
  $('.scelte').onclick = e => { const b = e.target.closest('button'); if (b) { gruppo = b.dataset.g; pagina = 0; disegna(); } };
  altri.onclick = () => { pagina++; disegna(); };
  let lw = 0; const ro = new ResizeObserver(() => { if (area.clientWidth !== lw) { lw = area.clientWidth; disegna(); } }); ro.observe(area);
  const io = new IntersectionObserver(e => vis = e[0].isIntersecting); io.observe(area);
  pulisci.push(() => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); });
}

/* ---------- Popup poteri ---------- */
const possiede = x => attivi.filter(p => p.poteri.includes(x)), pop = $('#popup');
document.addEventListener('click', e => { const b = e.target.closest('[data-potere]'); if (!b) return; const x = b.dataset.potere, L = possiede(x);
  pop.innerHTML = `<header><div><h2 id="pt">${x}</h2><p>${L.length === 1 ? '1 personaggio' : L.length + ' personaggi, dal punteggio più alto'}</p></div><button>Chiudi</button></header><ul>${L.map(p => `<li><a href="#/personaggio/${p.id}" style="${tinte(p.team)}"><i>${segno(p)}</i>${esc(p.nome)}<small>${p.punti}</small></a></li>`).join('')}</ul>`;
  pop.showModal(); $('ul', pop).scrollTop = 0; });
pop.onclick = e => { if (e.target === pop || e.target.closest('button,a')) pop.close(); };

/* ---------- Doomsday ---------- */
/* il terzo valore di chi non ha scheda indica che non è presente nell'MCU */
const DD = {
 fumetti:{nome:'Nei fumetti', intro:'One World Under Doom (2025): Destino diventa imperatore del mondo e gli eroi si uniscono per fermarlo.',
  av:[['Avengers','captain-america captain-marvel iron-man thor scarlet-witch vision storm falcon black-widow'],['Fantastici Quattro','mister-fantastic invisible-woman human-torch thing valeria-richards'],['X-Men','cyclops wolverine magik emma-frost x-23 juggernaut'],['Altri eroi','spider-man squirrel-girl beta-ray-bill miles-morales'],['Alleati di convenienza','doctor-octopus modok']],
  dm:[['Al comando','doctor-doom'],['Superior Avengers, versioni dal futuro',[['Abominio','forza'],['Killmonger','agilita'],['Malekith','magia'],['Onslaught','mente',1],['Ghost','tecnologia'],['Dottor Octopus','tecnologia']]],['Fedeli a Destino',[['Kristoff Vernard','tecnologia',1],['Doombot','tecnologia',1]]]],
  nota:'Non risulta un evento a fumetti intitolato Doomsday: questo è lo scontro più vicino tra Destino e gli Avengers. Le formazioni riuniscono chi compare nei nove numeri della serie principale e la squadra Superior Avengers creata da Kristoff Vernard, quindi non tutti combattono nello stesso momento.', fonti:[['One World Under Doom','One World Under Doom'],['Superior Avengers','Superior Avengers (Earth-616)']]},
 film:{nome:'Nel film', intro:'Avengers: Doomsday (dicembre 2026): eroi di universi diversi contro il Dottor Destino. Qui trovi solo gli schieramenti, senza anticipazioni sulla trama.',
  av:[['Avengers','captain-america thor ant-man shang-chi',{falcon:'Captain America (Sam Wilson)'},'falcon',[['Falcon (Joaquín Torres)','agilita']]],['Nuovi Vendicatori','yelena-belova winter-soldier sentry',[['U.S. Agent','forza'],['Ghost','tecnologia'],['Red Guardian','forza']]],['Fantastici Quattro','mister-fantastic invisible-woman human-torch thing'],['X-Men','professor-x magneto cyclops mystique beast nightcrawler gambit'],['Wakanda e Talokan','shuri mbaku namor']],
  dm:[['Al comando','doctor-doom'],['Le tre Haazareth',[['Haazareth Emerald','magia'],['Haazareth Heliodor','magia'],['Haazareth Amethyst','magia']]]],
  nota:'Le schede collegate descrivono le versioni a fumetti, che possono differire da quelle del film.', fonti:[['Avengers: Doomsday','Avengers: Doomsday']]}
};
let modoD = 'fumetti';
function doomsday() {
  document.title = 'Doomsday, Atlante 616';
  const finto = (n, f, t) => `<div class="box ${f}" style="${tinte(t)}"><div class="trama"></div><span class="sigla" aria-hidden="true">${sigla(n)}</span><span class="emblema">${emblema(t)}</span><span class="nome">${n}</span><span class="sotto">Senza scheda</span></div>`;
  let tolti = 0; const tieni = x => { if (x) return true; tolti++; return false; };
  const fronte = (t, nome, G) => `<section class="fronte" style="${tinte(t)}"><header>${emblema(t)}<h2>${nome}</h2></header>${G.map(([g, ...x]) => { let alias = {};
    const B = x.map(v => typeof v === 'string' ? v.split(' ').filter(id => tieni(visibile(P.get(id)))).map(id => { const p = P.get(id); return box(alias[id] ? {...p, nome: alias[id]} : p, t, p.vero !== p.nome ? p.vero : ''); }).join('') : Array.isArray(v) ? v.filter(f => tieni(!soloMcu || !f[2])).map(([n, f]) => finto(n, f, t)).join('') : (alias = v, '')).join('');
    return B && `<h3>${g}</h3><div class="griglia">${B}</div>`; }).join('')}</section>`;
  vista.innerHTML = `<section class="scontro"><div><h1>Doomsday</h1><p></p></div></section><div class="modi" role="group" aria-label="Versione dello scontro">${Object.entries(DD).map(([k, d]) => `<button data-m="${k}">${d.nome}</button>`).join('')}</div><div class="corpo"></div>`;
  const dis = () => { const d = DD[modoD]; tolti = 0; $('.scontro p').textContent = d.intro; $$('.modi button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === modoD));
    occhio.disconnect(); $('.corpo').innerHTML = `<div class="fronti">${fronte('teamavengers', 'Team Avengers', d.av)}${fronte('teamdoom', 'Team Doom', d.dm)}</div><div class="fonte-d"><p class="nota">${tolti ? `${tolti === 1 ? 'Un personaggio non presente' : tolti + ' personaggi non presenti'} nell'MCU ${tolti === 1 ? 'è nascosto' : 'sono nascosti'} dal filtro. ` : ''}${d.nota} Fonte: ${d.fonti.map(([n, t]) => `<a class="link" target="_blank" rel="noopener" href="${wiki('marvel', t)}">${n}</a>`).join(', ')}.</p></div>`; osserva(vista); };
  $('.modi').onclick = e => { const b = e.target.closest('button'); if (b) { modoD = b.dataset.m; dis(); } }; dis();
}

/* ---------- Confronto ---------- */
const chiave = s => norm(s).replace(/[^a-z0-9]/g, '');
const nomi = personaggi.map(p => [p, [...new Set([p.nome, p.id, p.vero === 'Sconosciuto' ? '' : p.vero].filter(Boolean))]]);
const lev = (a, b) => { let r = Array.from({length: b.length + 1}, (_, i) => i); for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(r[j] + 1, n[j - 1] + 1, r[j - 1] + (a[i - 1] !== b[j - 1])); r = n; } return r[b.length]; };
function cerca(testo) { const q = chiave(testo), Q = norm(testo).split(/[^a-z0-9]+/).filter(Boolean); if (!q) return [];
  return nomi.filter(([p]) => visibile(p)).map(([p, N]) => [p, Math.max(...N.map((n, i) => { const k = chiave(n), W = norm(n).split(/[^a-z0-9]+/), m = i === 2 ? 4 : 0;
    if (k === q) return 100 - m; if (W.includes(q)) return 80 - m - k.length / 10; if (k.startsWith(q)) return 70 - m - k.length / 10; if (W.some(w => w.startsWith(q))) return 60 - m - k.length / 10; if (q.length > 2 && k.includes(q)) return 45 - m; if (Q.length > 1 && Q.every(x => W.some(w => w.startsWith(x)))) return 55 - m;
    const d = q.length > 3 ? Math.min(lev(q, k), ...W.map(w => lev(q, w))) : 9; return d <= (q.length > 6 ? 2 : 1) ? 35 - d * 5 - m : 0; }))]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1] || b[0].punti - a[0].punti).map(x => x[0]); }
const ATTR = Object.keys(personaggi[0].base), media = p => { const v = ATTR.map(k => p.base[k]).filter(x => x != null); return v.reduce((a, b) => a + b, 0) / v.length; };
/* Curva di tipo Elo: 60% punteggio, 30% caratteristiche, 10% numero di poteri; un distacco del 25% vale circa 10 a 1 */
const maxPot = Math.max(...personaggi.map(p => p.poteri.length));
const favore = (a, b) => { const d = .6 * (a.punti - b.punti) / 1000 + .3 * (media(a) - media(b)) / 100 + .1 * (a.poteri.length - b.poteri.length) / maxPot; return Math.max(3, Math.min(97, Math.round(100 / (1 + 10 ** (-d / .25))))); };
function confronto(ia, ib) {
  document.title = 'Confronto, Atlante 616';
  const vis = id => { const p = P.get(id); return p && visibile(p) ? p : null; }, persi = [ia, ib].map(i => P.get(i)).filter(p => p && !visibile(p));
  let A = vis(ia) || P.get('doctor-doom'), B = vis(ib) || (A.id === 'spider-man' ? P.get('doctor-doom') : P.get('spider-man'));
  const campo = (l, p, c) => `<div class="campo ${c}"><label for="c${l}">${l === 'a' ? 'Primo' : 'Secondo'} personaggio</label><input id="c${l}" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="l${l}" aria-autocomplete="list" value="${esc(p.nome)}"><ul id="l${l}" role="listbox" hidden></ul></div>`;
  vista.innerHTML = `<section class="sfida"><h1>Chi vince?</h1><form>${campo('a', A, 'lato-a')}<button type="button" class="scambia" aria-label="Scambia i due personaggi">VS</button>${campo('b', B, 'lato-b')}</form><p class="nota" role="alert"></p></section><div class="esito" aria-live="polite"></div>`;
  const avviso = $('.sfida [role=alert]');
  function mostra() {
    history.replaceState(null, '', `#/confronto/${A.id}/${B.id}`); document.title = `${A.nome} contro ${B.nome}, Atlante 616`; avviso.textContent = '';
    const f = favore(A, B), v = f >= 50 ? A : B, q = Math.max(f, 100 - f), com = A.poteri.filter(x => B.poteri.includes(x)), solo = (x, y) => x.poteri.filter(k => !y.poteri.includes(k));
    const giudizio = A === B ? 'Hai scelto lo stesso personaggio' : q < 55 ? 'Scontro in equilibrio' : `${v.nome} è ${q < 70 ? 'leggermente favorito' : q < 88 ? 'favorito' : 'nettamente favorito'}`;
    const chips = L => L.length ? `<ul class="poteri">${L.map(x => `<li><button data-potere="${esc(x)}">${x}</button></li>`).join('')}</ul>` : '<p class="nota">Nessuno</p>';
    const vinte = [0, 0]; ATTR.forEach(k => { const a = A.base[k], b = B.base[k]; if (a != null && b != null && a !== b) vinte[a > b ? 0 : 1]++; });
    $('.esito').innerHTML = `<div class="duello">${box(A)}<div class="verdetto"><h2>${esc(giudizio)}</h2><div class="ago" role="img" aria-label="${esc(A.nome)} ${f}%, ${esc(B.nome)} ${100 - f}%"><i style="--w:${f}%"></i></div><div class="percento"><span>${f}%</span><span>${100 - f}%</span></div><p>Caratteristiche vinte: ${vinte[0]} a ${vinte[1]}</p></div>${box(B)}</div>
    <section class="stat"><h2>Caratteristiche base</h2>${ATTR.map(k => { const a = A.base[k], b = B.base[k], c = x => x == null ? 'n.d.' : x; return `<div class="riga-s"><b class="${a > b ? 'su' : ''}">${c(a)}</b><i class="sx" style="--w:${a || 0}%"></i><span>${k}${k === 'Agilità' ? '*' : ''}</span><i class="dx" style="--w:${b || 0}%"></i><b class="${b > a ? 'su' : ''}">${c(b)}</b></div>`; }).join('')}</section>
    <section class="abil"><div class="lato-a"><h2>Solo ${esc(A.nome)}</h2>${chips(solo(A, B))}</div><div><h2>In comune</h2>${chips(com)}</div><div class="lato-b"><h2>Solo ${esc(B.nome)}</h2>${chips(solo(B, A))}</div></section>
    <p class="nota metodo">La barra è una stima nostra, non un verdetto ufficiale: pesa punteggio (60%), caratteristiche (30%) e numero di poteri (10%) e li traduce in percentuale con una curva simile all'Elo degli scacchi. Non tiene conto di strategia, preparazione o debolezze. Le caratteristiche, da 0 a 100, vengono da Superhero Database e Marvel Database. *L'agilità non è misurata dalle fonti: la stimiamo dai poteri registrati.</p>`;
    $$('.esito .box').forEach(b => b.classList.add('viva'));
  }
  const lato = (l, set) => { const inp = $('#c' + l), ul = $('#l' + l); let L = [], sel = -1;
    const chiudi = () => { ul.hidden = true; inp.setAttribute('aria-expanded', 'false'); inp.removeAttribute('aria-activedescendant'); sel = -1; };
    const scegli = p => { set(p); inp.value = p.nome; chiudi(); mostra(); };
    const apri = () => { L = cerca(inp.value).slice(0, 6); ul.innerHTML = L.map((p, i) => `<li role="option" id="o${l}${i}" aria-selected="${i === sel}" data-i="${i}" style="${tinte(p.team)}"><i>${segno(p)}</i><span>${esc(p.nome)}${p.vero !== p.nome && p.vero !== 'Sconosciuto' ? `<small>${esc(p.vero)}</small>` : ''}</span></li>`).join(''); ul.hidden = !L.length; inp.setAttribute('aria-expanded', !!L.length); };
    const conferma = () => { const p = L[sel] || cerca(inp.value)[0]; if (p) { scegli(p); return true; } chiudi(); avviso.textContent = `Nessun personaggio${soloMcu ? ' MCU' : ''} corrisponde a "${inp.value}". ${soloMcu ? 'Prova con un altro nome o mostra tutti i personaggi.' : 'Prova con un altro nome.'}`; };
    inp.onfocus = () => inp.select();
    inp.oninput = () => { const m = inp.value.split(/\s+(?:vs\.?|contro)\s+/i); if (l === 'a' && m.length === 2 && m[1].length > 1) { const x = cerca(m[0])[0], y = cerca(m[1])[0]; if (x && y) { B = y; $('#cb').value = y.nome; L = [x]; sel = 0; ul.hidden = true; return; } } sel = -1; apri(); };
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); conferma(); } else if (e.key === 'Escape') chiudi(); else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !ul.hidden) { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + L.length) % L.length; $$('li', ul).forEach((x, i) => x.setAttribute('aria-selected', i === sel)); inp.setAttribute('aria-activedescendant', `o${l}${sel}`); } };
    ul.onpointerdown = e => { e.preventDefault(); }; ul.onclick = e => { const li = e.target.closest('li'); if (li) scegli(L[li.dataset.i]); };
    inp.onblur = () => { const corr = l === 'a' ? A : B; if (inp.value !== corr.nome) conferma(); else chiudi(); }; };
  lato('a', p => A = p); lato('b', p => B = p); $('form').onsubmit = e => e.preventDefault();
  $('.scambia').onclick = () => { [A, B] = [B, A]; $('#ca').value = A.nome; $('#cb').value = B.nome; mostra(); };
  mostra(); if (persi.length) avviso.textContent = `${persi.map(p => p.nome).join(' e ')}: ${persi.length > 1 ? 'non presenti' : 'non presente'} nell'MCU, quindi il filtro ha proposto un altro confronto.`;
}

/* ---------- Navigazione ---------- */
let corrente = null; if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
addEventListener('scroll', () => { if (corrente === 'home') scrollHome = scrollY; }, {passive:true});
function vai(prima) {
  const [, r = '', id, id2] = location.hash.split('/'), y = scrollHome; if (location.hash === '#vista') return;
  pulisci.forEach(f => f()); pulisci = []; occhio.disconnect(); if (pop.open) pop.close();
  const p = r === 'personaggio' && P.get(id), nuovo = p ? 'dettaglio' : r === 'doomsday' || r === 'confronto' ? r : 'home'; corrente = null;
  $('.solo-mcu').hidden = !soloMcu || nuovo === 'home' || (p && !visibile(p));
  p ? (visibile(p) ? dettaglio(p) : nascosto(p)) : nuovo === 'doomsday' ? doomsday() : nuovo === 'confronto' ? confronto(id, id2) : home();
  $$('.barra nav a').forEach(a => a.dataset.tab === (nuovo === 'dettaglio' ? 'home' : nuovo) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  scrollTo({top: nuovo === 'home' ? y : 0, behavior:'instant'}); corrente = nuovo; if (prima !== true) vista.focus({preventScroll:true});
}
addEventListener('hashchange', vai); vai(true);

/* ---------- Musica: parte al primo gesto, perché i browser bloccano l'audio automatico ---------- */
const au = $('audio'), mu = $('.musica'), bt = $('button', mu), vo = $('input', mu);
vo.value = mem('volume') ?? 35; const vol = () => { au.volume = vo.value / 100; mem('volume', vo.value); }; vol(); vo.oninput = vol;
const segna = () => { const s = !au.paused; mu.classList.toggle('suona', s); bt.setAttribute('aria-pressed', s); $('span', bt).textContent = s ? 'Ferma musica' : 'Attiva musica'; };
au.onplay = au.onpause = segna; au.onerror = () => mu.hidden = true;
const primo = e => { removeEventListener('click', primo, true); if (mem('musica') !== 'no' && !mu.contains(e.target)) au.play().catch(() => {}); };
addEventListener('click', primo, true);
bt.onclick = () => { if (au.paused) { mem('musica', 'si'); au.play().catch(() => {}); } else { mem('musica', 'no'); au.pause(); } };
document.addEventListener('visibilitychange', () => { if (document.hidden) { mu.dataset.r = au.paused ? '' : 1; au.pause(); } else if (mu.dataset.r) au.play().catch(() => {}); });
})();
