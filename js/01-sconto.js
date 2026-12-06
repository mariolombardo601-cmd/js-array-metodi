// Traccia 01 · Lo sconto del 20%
// La consegna è nel README, alla voce "01 · Lo sconto del 20%".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const prezziOriginali = [10, 25, 4.5, 80, 12];
/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio:un nuovo array
  Metodo:map
  Restituisce:un array con i valori del primo array ma scontati

  STEPS
  1 -usiamo il map per creare un nuovo array con i valori modificati
  2 -poi con i console.log mostriamo i valori
  3 -poi con il length mostraimo la lunghezza di entrambi gli array 
*/

// # Il tuo codice

const prezziScontati = prezziOriginali.map(prezzo => prezzo * 0.8);

console.log(prezziScontati);
console.log(prezziOriginali);
console.log(prezziScontati.length, prezziOriginali.length);
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

