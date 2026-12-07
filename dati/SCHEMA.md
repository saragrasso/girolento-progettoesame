# Scheda dati

## Sorgente
Foglio Google pubblicato come CSV (scheda `percorsi`).
Link: [https://docs.google.com/spreadsheets/d/e/2PACX-1vQYEgiZmtUG6GUg5Mw8iuwf9RxDT54HLWO-JchNRR02HQMpioYvoz47icqNg7bIeBfx8qxcSK16BmNb/pub?gid=0&single=true&output=csv]

## Entità: percorso
Un percorso cicloturistico proposto da GiroLento.

| Campo | Tipo | Esempio | Note |
|---|---|---|---|
| id | testo | arneo-vigneti | chiave primaria, unico, minuscolo e senza spazi |
| titolo | testo | Nel cuore dei vigneti dell'Arneo | |
| categoria | testo | Corti | uno tra: Corti, Lunghi |
| partenza | testo | Leverano | luogo di partenza del percorso |
| km | numero | 40 | lunghezza del percorso, punto come separatore decimale |
| dislivello_m | numero | 10 | dislivello totale in metri |
| durata_ore | numero | 3.5 | in ore; può essere vuoto se non indicato |
| difficolta | testo | Facile | uno tra: Facile, Media, Impegnativa |
| descrizione | testo | Un giro facile tra i filari... | breve, 1-2 frasi |
| immagine | testo | img/arneo-vigneti.png | percorso del file nella repository |
| alt_immagine | testo | Filari di vigneto a Leverano | testo alternativo della foto |
| latitudine | numero | 40.29 | del punto di partenza, usata per il meteo |
| longitudine | numero | 18.00 | del punto di partenza, usata per il meteo |
| fonte_immagine | testo | Foto di GiroLento, usata con il permesso dell'autore | |

## Chiavi e relazioni
- Chiave primaria: `id`.
- Una sola entità: non ci sono relazioni con altre tabelle.
- `categoria` e `difficolta` sono campi con valori fissi.
- Più percorsi possono avere la stessa `partenza` e quindi le stesse coordinate.

## Quantità
7 righe (percorsi) al momento, aggiornabili senza limiti.

## Chi aggiorna i dati e come
[Giovanni Grasso], titolare di GiroLento, modifica il foglio Google direttamente dal browser.
Il sito si aggiorna da solo: non serve toccare il codice.

## Che cosa mostra la pagina
`percorsi.html` mostra una scheda per ogni riga, con filtro per categoria.
Per ogni percorso il sito legge `latitudine` e `longitudine` e chiede il meteo all'API Open-Meteo.
Se la durata manca, la scheda mostra "n.d.".
Se non ci sono dati o il foglio non risponde, la pagina mostra un messaggio specifico.

## Schema

```mermaid
erDiagram
    PERCORSO {
        text id PK
        text titolo
        text categoria
        text partenza
        number km
        number dislivello_m
        number durata_ore
        text difficolta
        text descrizione
        text immagine
        text alt_immagine
        number latitudine
        number longitudine
        text fonte_immagine
    }
```