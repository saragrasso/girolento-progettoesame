const URL_CSV = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQYEgiZmtUG6GUg5Mw8iuwf9RxDT54HLWO-JchNRR02HQMpioYvoz47icqNg7bIeBfx8qxcSK16BmNb/pub?gid=0&single=true&output=csv';

const contenitorePercorsi = document.getElementById('percorsi');
let tuttiIPercorsi = [];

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

function mostraPercorsi(categoriaSelezionata) {
  const filtrati = tuttiIPercorsi.filter(p => p.categoria === categoriaSelezionata);

  if (filtrati.length === 0) {
    contenitorePercorsi.innerHTML = '<p class="stato-vuoto">Nessun percorso trovato per questa categoria.</p>';
    return;
  }

  let htmlGriglia = '<div class="percorsi-grid">';
  filtrati.forEach(p => {
    const durata = p.durata_ore ? `${p.durata_ore} ore` : 'n.d.';
    htmlGriglia += `
      <article class="card">
        <img src="${p.immagine}" alt="${p.alt_immagine}" style="margin-bottom: 1rem;">
        <h3>${p.titolo}</h3>
        <p><strong>Categoria:</strong> ${p.categoria} | <strong>Difficoltà:</strong> ${p.difficolta}</p>
        <p><strong>Partenza:</strong> ${p.partenza}<br>
           <strong>Distanza:</strong> ${p.km} km | <strong>Dislivello:</strong> ${p.dislivello_m} m | <strong>Durata:</strong> ${durata}</p>
        <p>${p.descrizione}</p>
        <p style="font-size: 0.8rem; opacity: 0.75; margin-bottom: 0;">${p.fonte_immagine}</p>
      </article>
    `;
  });
  htmlGriglia += '</div>';

  contenitorePercorsi.innerHTML = htmlGriglia;
}

function collegaBottoniFiltro() {
  document.querySelectorAll('[data-categoria]').forEach(elemento => {
    elemento.addEventListener('click', () => {
      mostraPercorsi(elemento.dataset.categoria);
      contenitorePercorsi.scrollIntoView({ behavior: 'smooth' });
    });
  });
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