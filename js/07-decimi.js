// Traccia 07 · Da trentesimi a decimi
// La consegna è nel README, alla voce "07 · Da trentesimi a decimi".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const votiTrentesimi = [18, 24, 27, 30, 21];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio:un nuovo array
  Metodo: map
  Restituisce:valore numerico

  STEPS
  1 -creiamo la costante
  2 -facciamo il calcolo
  3 -mostraimo il calcolo
*/

// # Il tuo codice
const votiDecimi = votiTrentesimi.map(voti => voti / 3);
console.log(votiDecimi);
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

