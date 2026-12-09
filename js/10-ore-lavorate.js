// Traccia 10 · Le ore in minuti
// La consegna è nel README, alla voce "10 · Le ore in minuti".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const giorniSettimana = ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì'];
const oreLavorate = [8, 7.5, 9, 6, 8.25];

/*
  QUALE METODO?
  Voglio: un array con le ore convertite in minuti , stampare ogni giorno con i suoi minuti , la somma dei minuti della settimana
  Metodo: map  forEach  for  of 
  Restituisce: un nuovo array 

  STEPS
  1 - con map moltiplico ogni valore di oreLavorate per 60
  2 - con forEach stampo ogni giorno con i minuti nella stessa posizione
  3 - creo totaleMinuti a 0 e con for...of ci aggiungo ogni valore
*/


const minutiLavorati = oreLavorate.map((ore) => ore * 60);
console.log(minutiLavorati);


giorniSettimana.forEach((giorno, indice) => {
  console.log(`${giorno}: ${minutiLavorati[indice]} minuti`);
});


let totaleMinuti = 0;

for (const minuti of minutiLavorati) {
  totaleMinuti += minuti;
}

console.log(`Totale settimana: ${totaleMinuti} minuti`);
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

