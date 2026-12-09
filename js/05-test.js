// Traccia 05 · Tutti i test superati?
// La consegna è nel README, alla voce "05 · Tutti i test superati?".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const esitiTest = [true, true, false, true];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio:inserire il risultato in una nuova costate
  Metodo:every 
  Restituisce: una stringa con valore vero o falso

  STEPS
  1 -creiamo la costante e mettiamo che il risultato venga visualizzato nella costante
  2 -con every vediamo se la condizionee evera o falsa
  3 -mostraimo a schermo il risultato generale 
*/

// # Il tuo codice

const tuttiSuperati = esitiTest.every(esito => esito === true);
console.log(tuttiSuperati);
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

