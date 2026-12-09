// Traccia 04 · Le recensioni migliori
// La consegna è nel README, alla voce "04 · Le recensioni migliori".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const stelleRecensioni = [5, 3, 4, 5, 2, 5, 1, 4];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio:solo recensioni sopra le 4 stelle 
  Metodo:usiamo il filter 
  Restituisce:tuti i valori sopra le 4 stelle 4 come valore compreso 

  STEPS
  1 -usiamo il filter e mettiamo che sia maggiore uguale di 4 
  2 -
  3 -
*/

// # Il tuo codice
console.log(stelleRecensioni.filter((stelle) => stelle >= 4));
//console.log(stelleRecensioni.filter((stelle) => stelle > 4));// Risultato 5 5 5

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

