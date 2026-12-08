function descriviMeteo(codice) {
  if (codice === 0) return '☀️ Sereno';
  if (codice <= 3) return '⛅ Poco nuvoloso';
  if (codice <= 48) return '🌫️ Nebbia';
  if (codice <= 67) return '🌧️ Pioggia';
  if (codice <= 77) return '❄️ Neve';
  if (codice <= 82) return '🌦️ Rovesci';
  if (codice >= 95) return '⛈️ Temporale';
  return '🌤️ Variabile';
}

async function caricaMeteoGenerale() {
  const box = document.getElementById('meteo-box');
  if (!box) return;

  const url = 'https://api.open-meteo.com/v1/forecast?latitude=40.29&longitude=18.00&current=temperature_2m,wind_speed_10m,weather_code&timezone=auto';

  try {
    const risposta = await fetch(url);
    if (!risposta.ok) throw new Error('Errore risposta meteo');

    const dati = await risposta.json();
    const temp = Math.round(dati.current.temperature_2m);
    const vento = Math.round(dati.current.wind_speed_10m);
    const descrizione = descriviMeteo(dati.current.weather_code);

    box.innerHTML = `
      <p style="margin-bottom: 0.25rem;"><strong>Condizioni attuali:</strong> ${descrizione}</p>
      <p style="margin-bottom: 0;"><strong>Temperatura:</strong> ${temp}°C &nbsp;|&nbsp; <strong>Vento:</strong> ${vento} km/h</p>
    `;
  } catch (errore) {
    box.innerHTML = '<p class="stato-errore" style="margin: 0;">Meteo non disponibile al momento.</p>';
  }
}

caricaMeteoGenerale();