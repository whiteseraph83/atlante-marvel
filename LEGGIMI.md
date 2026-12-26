# Atlante 616

Apri `index.html` con un doppio clic (serve internet solo per il carattere tipografico).

- `strumenti/personaggi.txt`: nome, descrizione e relazioni di ogni personaggio
- `strumenti/profili.txt`: team principale, tipo di potere e modo di parlare
- `strumenti/team.txt`: descrizione dei team
- `strumenti/secondari.txt`: team secondari da mostrare; le presenze occasionali restano fuori
- `strumenti/ingressi.txt`: come ogni personaggio è entrato nel team principale (`?` iniziale = la fonte non lo chiarisce)
- `strumenti/mcu.txt`: correzioni a mano su chi è presente nell'MCU (`+` presente, `-` escluso)
- `strumenti/fonti/`: dati fattuali raccolti dalle fonti
- `dati.js`: file generato, da non modificare a mano
- `loghi/elenco.js` e `avatar/elenco.js`: per collegare immagini che sei autorizzato a usare

Dopo una modifica ai testi: `python strumenti/costruisci.py`.
Se aggiungi personaggi, prima: `python strumenti/raccogli.py`.
