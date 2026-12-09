// Bonus 2 · Lo scontrino con l'IVA
// La consegna è nel README, alla voce "Bonus 2 · Lo scontrino con l'IVA".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const prezziSupermercato = [1.2, 3.5, 0.99, 12, 2.49];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio:un nuovo array e il totale
  Metodo: map foreach
  Restituisce: un array di valori e un totale

  STEPS
  1 -prima creiamo un nuovo array con tutti i valori con iva
  2 -poi li arrotondiamo alla seconda cifra decimale 
  3 -mostraimo il totale sempre arrotondato
*/

const prezziConIva = prezziSupermercato.map(prezzo => prezzo * 1.22);


prezziConIva.forEach(prezzo => {
  console.log(`${prezzo.toFixed(2)} €`);
});
let totale = 0;

for (const prezzo of prezziConIva) {
  totale += prezzo;
}

console.log(`Totale: ${totale.toFixed(2)} €`);
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

