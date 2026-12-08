const meteoBox = document.getElementById('meteo-box');

// Coordinate del Salento (Lecce)
const URL_METEO = 'https://api.open-meteo.com/v1/forecast?latitude=40.3515&longitude=18.1750&current=temperature_2m,wind_speed_10m&timezone=Europe%2FRome';

function formattaDataOra(isoString) {
  const data = new Date(isoString);
  const giorno = data.toLocaleDateString('it-IT', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  const ora = data.toLocaleTimeString('it-IT', {
    hour: '2-digit',
    minute: '2-digit'
  });
  return { giorno, ora };
}

async function caricaMeteo() {
  if (!meteoBox) return;

  try {
    const risposta = await fetch(URL_METEO);
    if (!risposta.ok) throw new Error('Servizio meteo non disponibile');

    const dati = await risposta.json();
    const attuale = dati.current;
    const { giorno, ora } = formattaDataOra(attuale.time);

    meteoBox.innerHTML = `
      <div class="meteo-dati-principali">
        <div>
          <span class="meteo-etichetta">Temperatura</span>
          <span class="meteo-valore">${attuale.temperature_2m} °C</span>
        </div>
        <div>
          <span class="meteo-etichetta">Vento</span>
          <span class="meteo-valore">${attuale.wind_speed_10m} km/h</span>
        </div>
      </div>
      <p class="meteo-nota">Dato rilevato il ${giorno} alle ${ora}.</p>
      <p class="meteo-nota">Questo è il meteo attuale nel Salento, utile per valutare le condizioni prima di partire per un'escursione.</p>
      <p class="meteo-fonte">
        Dati meteo: <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>, 
        licenza <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.
      </p>
    `;
  } catch (errore) {
    meteoBox.innerHTML = '<p class="stato-errore">Impossibile caricare le previsioni meteo in questo momento. Il resto del sito continua a funzionare normalmente.</p>';
  }
}

caricaMeteo();