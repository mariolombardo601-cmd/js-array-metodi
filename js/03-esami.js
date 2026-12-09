// Traccia 03 · Il primo esame non superato
// La consegna è nel README, alla voce "03 · Il primo esame non superato".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const votiEsami = [24, 28, 17, 30, 15];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: sapere il voto dentro un array minore al 18
  Metodo: usiamo il find
  Restituisce: 17 in questo caso perche e il primo valore che trova

  STEPS
  1 -nella costante inseriamo il  range del valore da prendere col find 
  2 -mostriamo il valore del primo esame non superato
  3 -se non ci dovesse essere un valore che non rientra nel find scrivera undefined
*/

// # Il tuo codice
const primoEsameNonSuperato = votiEsami.find((voto) => voto < 18);
console.log(primoEsameNonSuperato);

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

