// Traccia 02 · I consumi di casa
// La consegna è nel README, alla voce "02 · I consumi di casa".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const consumiKwh = [8.2, 12.5, 15.1, 9.8, 22.4, 7.3, 18.9];
const sogliaAllarme = 15;

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio:mostrare un errore in caso si superi una soglia 
  Metodo:usando il foreach
  Restituisce:errore sopra il 15 il valore dell'array e il giorno ripettivo 

  STEPS
  1 -mostriamo prima il giorno e l'indice 
  2 -se ci dovesse essere il supermaneto della soglia mostreremo con il console warn 
  3 -senno i giorni e il rispettivo valore senza nessuna variazione
*/

// # Il tuo codice

consumiKwh.forEach((consumo, indice) => {
  const giorno = indice + 1;

  if (consumo > sogliaAllarme) {
    console.warn(`Giorno ${giorno}: ${consumo} kWh, consumo alto!`);
  } else {
    console.log(`Giorno ${giorno}: ${consumo} kWh`);
  }
});

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

