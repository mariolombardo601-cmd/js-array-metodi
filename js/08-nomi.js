// Traccia 08 · Nomi da 3 a 5 lettere
// La consegna è nel README, alla voce "08 · Nomi da 3 a 5 lettere".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const nomiIscritti = ['Al', 'Ugo', 'Marta', 'Federico', 'Lia', 'Giovanni', 'Elena', 'Bo'];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio:un nuovo array 
  Metodo:filter
  Restituisce: nuovo array

  STEPS
  1 -creiamo al costante
  2 -filtrimamo i nomi
  3 -mostraimo in console solo i nomi che rientrano nelle lunghezze
*/

// # Il tuo codice
const nomiPerIlBadge = nomiIscritti.filter(nome => nome.length >= 3 && nome.length <= 5);
console.log(nomiPerIlBadge);
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

