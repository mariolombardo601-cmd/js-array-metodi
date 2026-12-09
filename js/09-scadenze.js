// Traccia 09 · Il documento che scade
// La consegna è nel README, alla voce "09 · Il documento che scade".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const giorniAllaScadenza = [30, 12, 5, 60, 2];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio:due valori una posizione e un numero
  Metodo:find index miglior modo per risolverlo
  Restituisce:posizione e numero

  STEPS
  1 -creiamo una nuova costante che contenga la posizione
  2 -facciamo un controllo sugli errori
  3 -mostriamo posizione e numero di scadenza
*/

// # Il tuo codice

const posizione = giorniAllaScadenza.findIndex(giorni => giorni <= 7);

if (posizione === -1) {
  console.log("Nessun documento in scadenza");
} else {
  console.log(`Il documento ${posizione + 1} scade tra ${giorniAllaScadenza[posizione]} giorni`);
}
// Il documento 3 scade tra 5 giorni

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

