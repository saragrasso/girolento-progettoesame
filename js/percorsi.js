const URL_CSV = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQYEgiZmtUG6GUg5Mw8iuwf9RxDT54HLWO-JchNRR02HQMpioYvoz47icqNg7bIeBfx8qxcSK16BmNb/pub?gid=0&single=true&output=csv';

const contenitorePercorsi = document.getElementById('percorsi');
let tuttiIPercorsi = [];
let percorsiFiltrati = [];
let indiceCorrente = 0;

const descrizioniCategorie = {
  Corti: `
    <div class="categoria-descrizione">
      <h2>I Corti</h2>
      <p><strong>I corti</strong> sono le nostre proposte di cicloescursioni per quando il tempo per la <strong>pedalata lenta</strong> è poco, ma si ha ugualmente voglia di fare un giro e conoscere almeno una piccola parte di territorio.</p>
      <p>Oppure possono diventare le <strong>proposte per i mesi estivi di luglio e agosto</strong>, quando è opportuno non sfidare i caldi raggi e l'afa della tarda mattinata o del primo pomeriggio; si può scegliere di pedalare lentamente godendo della frescura e della luce nelle prime ore del mattino o del tardo pomeriggio, fermandosi ad ammirare il sorgere del sole sui filari della vigna o gustandosi un bel tramonto dalle piccole alture che guardano il mare.</p>
      <p>Oppure ancora possono essere le proposte di <strong>cicloescursioni notturne</strong>; quelle fatte dopo il tramonto percorrendo (sempre in piena sicurezza) strade illuminate solo dalla luce dei fari della bici che ci porteranno a pedalare in una atmosfera particolarmente affascinante tra l'ascolto del canto di un assiolo e lo scorgere di una stella cadente.</p>
    </div>
  `,
  Lunghi: `
    <div class="categoria-descrizione">
      <h2>I Lunghi</h2>
      <p>Con <strong>I Lunghi</strong> vi proponiamo delle cicloescursioni che coprono un'intera giornata, con percorsi facili che arrivano <strong>al massimo a 70 – 80 chilometri</strong> e che comunque prevedono numerose soste, perché noi siamo lenti, no?</p>
      <p>A volte il pranzo sarà autogestito, altre volte magari, verrà proposto un pranzo leggero in qualche struttura caratteristica che incontreremo lungo il tragitto; sosta che permette di completare la conoscenza visiva e olfattiva che la pedalata regala, con quella gustativa delle ricette locali che ci verranno proposte, magari ulteriormente arricchita dall'ascolto di qualche <strong>racconto di vita</strong> di chi abita da sempre i luoghi che attraverseremo.</p>
    </div>
  `
};

function parseRigaCSV(riga) {
  const risultato = [];
  let valoreCorrente = '';
  let dentroVirgolette = false;

  for (let i = 0; i < riga.length; i++) {
    const char = riga[i];
    if (char === '"') {
      dentroVirgolette = !dentroVirgolette;
    } else if (char === ',' && !dentroVirgolette) {
      risultato.push(valoreCorrente.trim());
      valoreCorrente = '';
    } else {
      valoreCorrente += char;
    }
  }
  risultato.push(valoreCorrente.trim());
  return risultato;
}

function parseCSV(testoCSV) {
  const righe = testoCSV.trim().split(/\r?\n/);
  if (righe.length < 2) return [];

  const intestazioni = parseRigaCSV(righe[0]);
  const percorsi = [];

  for (let i = 1; i < righe.length; i++) {
    if (!righe[i].trim()) continue;
    const valori = parseRigaCSV(righe[i]);
    const percorso = {};
    intestazioni.forEach((chiave, indice) => {
      percorso[chiave] = valori[indice] || '';
    });
    percorsi.push(percorso);
  }
  return percorsi;
}

function renderizzaCarosello(categoriaSelezionata) {
  const htmlIntro = descrizioniCategorie[categoriaSelezionata] || '';

  if (percorsiFiltrati.length === 0) {
    contenitorePercorsi.innerHTML = htmlIntro + '<p class="stato-vuoto">Nessun percorso trovato per questa categoria.</p>';
    return;
  }

  const p = percorsiFiltrati[indiceCorrente];
  const durata = p.durata_ore ? `${p.durata_ore} h` : 'n.d.';

  const htmlCarosello = `
    <div class="carosello-wrapper">
      <article class="card carosello-card">
        <img src="${p.immagine}" alt="${p.alt_immagine}">
        <h3>${p.titolo}</h3>

        <div class="percorso-badge-grid">
          <div class="percorso-badge">
            <span class="percorso-badge-label">Categoria</span>
            <span class="percorso-badge-valore">${p.categoria}</span>
          </div>
          <div class="percorso-badge">
            <span class="percorso-badge-label">Difficoltà</span>
            <span class="percorso-badge-valore">${p.difficolta}</span>
          </div>
          <div class="percorso-badge">
            <span class="percorso-badge-label">Durata</span>
            <span class="percorso-badge-valore">${durata}</span>
          </div>
          <div class="percorso-badge">
            <span class="percorso-badge-label">Partenza</span>
            <span class="percorso-badge-valore">${p.partenza}</span>
          </div>
          <div class="percorso-badge">
            <span class="percorso-badge-label">Distanza</span>
            <span class="percorso-badge-valore">${p.km} km</span>
          </div>
          <div class="percorso-badge">
            <span class="percorso-badge-label">Dislivello</span>
            <span class="percorso-badge-valore">${p.dislivello_m} m</span>
          </div>
        </div>

        <p>${p.descrizione}</p>
        <p style="font-size: 0.8rem; opacity: 0.75; margin-bottom: 0;">${p.fonte_immagine}</p>

        <div class="carosello-controlli">
          <button type="button" class="carosello-btn" id="btn-prev" aria-label="Percorso precedente">&#10094;</button>
          <span class="carosello-contatore">${indiceCorrente + 1} / ${percorsiFiltrati.length}</span>
          <button type="button" class="carosello-btn" id="btn-next" aria-label="Percorso successivo">&#10095;</button>
        </div>
      </article>
    </div>
  `;

  contenitorePercorsi.innerHTML = htmlIntro + htmlCarosello;

  document.getElementById('btn-prev').addEventListener('click', () => {
    indiceCorrente = (indiceCorrente - 1 + percorsiFiltrati.length) % percorsiFiltrati.length;
    renderizzaCarosello(categoriaSelezionata);
  });

  document.getElementById('btn-next').addEventListener('click', () => {
    indiceCorrente = (indiceCorrente + 1) % percorsiFiltrati.length;
    renderizzaCarosello(categoriaSelezionata);
  });
}

function mostraPercorsi(categoriaSelezionata) {
  percorsiFiltrati = tuttiIPercorsi.filter(p => p.categoria === categoriaSelezionata);
  indiceCorrente = 0;
  renderizzaCarosello(categoriaSelezionata);
}

function collegaBottoniFiltro() {
  const bottoni = document.querySelectorAll('[data-categoria]');
  bottoni.forEach(elemento => {
    elemento.addEventListener('click', () => {
      bottoni.forEach(b => b.classList.remove('attiva'));
      elemento.classList.add('attiva');
      mostraPercorsi(elemento.dataset.categoria);
    });
  });

  // Cliccando su "Tutti i percorsi" si torna allo stato iniziale
  const titoloTutti = document.getElementById('elenco-percorsi');
  if (titoloTutti) {
    titoloTutti.style.cursor = 'pointer';
    titoloTutti.addEventListener('click', () => {
      bottoni.forEach(b => b.classList.remove('attiva'));
      contenitorePercorsi.innerHTML = '';
    });
  }
}

async function inizializza() {
  try {
    const risposta = await fetch(URL_CSV);
    if (!risposta.ok) throw new Error('Impossibile caricare i dati');

    const testo = await risposta.text();
    tuttiIPercorsi = parseCSV(testo);
    collegaBottoniFiltro();
  } catch (errore) {
    contenitorePercorsi.innerHTML = '<p class="stato-errore">Si è verificato un errore nel caricamento dei percorsi. Riprova più tardi.</p>';
  }
}

inizializza();