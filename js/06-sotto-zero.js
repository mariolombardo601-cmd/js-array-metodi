// Traccia 06 · Sotto zero
// La consegna è nel README, alla voce "06 · Sotto zero".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const temperatureMedie = [3.5, 1.2, -0.8, 2.1, 4, -2.3, 0.5];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: due costanti 
  Metodo: some e filter 
  Restituisce:una stringa e un valore

  STEPS
  1 -creiamo le due costanti una per vedere se ci sono gradi minori di 0 
  2 -l'altra per sapere quanti sono 
  3 -mostraimo entrambi
*/

// # Il tuo codice
const almenoUnSottoZero = temperatureMedie.some(temp => temp < 0);
const giorniSottoZero = temperatureMedie.filter(temp => temp < 0).length;

console.log(almenoUnSottoZero);
console.log(giorniSottoZero);
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

