const soleBox = document.getElementById('sole-box');

// Coordinate del Salento (Lecce) con formato ISO per gestire automaticamente l'ora italiana
const URL_SOLE = 'https://api.sunrise-sunset.org/json?lat=40.3515&lng=18.1750&formatted=0';

function formattaOraItaliana(isoString) {
  const data = new Date(isoString);
  return data.toLocaleTimeString('it-IT', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Rome'
  });
}

async function caricaOrariSole() {
  if (!soleBox) return;

  try {
    const risposta = await fetch(URL_SOLE);
    if (!risposta.ok) throw new Error('Servizio alba e tramonto non disponibile');

    const dati = await risposta.json();
    if (dati.status !== 'OK') throw new Error('Dati non validi');

    const alba = formattaOraItaliana(dati.results.sunrise);
    const tramonto = formattaOraItaliana(dati.results.sunset);

    soleBox.innerHTML = `
      <div class="meteo-dati-principali">
        <div>
          <span class="meteo-etichetta">Alba</span>
          <span class="meteo-valore">${alba}</span>
        </div>
        <div>
          <span class="meteo-etichetta">Tramonto</span>
          <span class="meteo-valore">${tramonto}</span>
        </div>
      </div>
      <p class="meteo-nota">Orari di luce solare previsti oggi nel Salento, utili per organizzare le uscite all'alba, al tramonto o in notturna.</p>
      <p class="meteo-fonte">
        Dati astronomici: <a href="https://sunrise-sunset.org/" target="_blank" rel="noopener noreferrer">Sunrise-Sunset.org</a> (uso gratuito con attribuzione).
      </p>
    `;
  } catch (errore) {
    soleBox.innerHTML = '<p class="stato-errore">Impossibile caricare gli orari di alba e tramonto in questo momento. Il resto del sito continua a funzionare normalmente.</p>';
  }
}

caricaOrariSole();