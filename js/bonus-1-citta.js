// Bonus 1 · Città di più parole
// La consegna è nel README, alla voce "Bonus 1 · Città di più parole".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const elencoCitta = ['Roma', 'New York', 'Milano', 'Los Angeles', 'Napoli'];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: due risultati
  Metodo: some e filter
  Restituisce: delle stringhe

  STEPS
  1 -vediamo se ci sono citta con piu parole
  2 -vediamo quali sono
  3 -mostrimo in output
*/

// # Il tuo codice
const almenoUnaPiuParole = elencoCitta.some(citta => citta.includes(" "));
const cittaPiuParole = elencoCitta.filter(citta => citta.includes(" "));

console.log(almenoUnaPiuParole);
console.log(cittaPiuParole);

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

