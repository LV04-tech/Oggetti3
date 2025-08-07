// Crea un oggetto bowling con le seguenti caratteristiche:
// una proprietà che comprenda una lista di giocatori con un nome e i relativi punteggi
// diverse funzionalità tra cui:
// creare 10 punteggi casuali per ogni giocatore:
// Suggerimento: questo metodo dovra’ ciclare tutti i giocatori, presenti nell’oggetto bowling, e aggiungere ad ogni proprieta’ scores, dieci punteggi casuali ad ogni giocatore
// Per generare un punteggio casuale da 1 a 10 → Math.floor(Math.random() * (10 - 1 +1) + 1)
// trovare il punteggio finale per ogni giocatore:
// Suggerimento: ordinare l’array in ordine Decrescente (Attenzione! E’ un array di oggetti: Array.prototype.sort() - JavaScript | MDN )
// aggiungere un nuovo giocatore e creare 10 punti casuali anche per lui
// determinare il vincitore

// EXTRA:
// Crea un metodo per stilare la classifica finale dei giocatori

// DATI DI PARTENZA:
// let bowling = {
//     'players': [
//         {'name': 'Livio', 'scores': []},
//         {'name': 'Paola', 'scores': []},
//         {'name': 'Filippo', 'scores': []},
//         {'name': 'Giuseppe', 'scores': []}
//     ],
//     ...
// }



let bowling = {
  'players': [
    {'name': 'Livio', 'scores': []},
    {'name': 'Paola', 'scores': []},
    {'name': 'Filippo', 'scores': []},
    {'name': 'Giuseppe', 'scores': []},
  ],
  
  punteggio : function () {
    this.players.forEach(giocatore => {
      for (let i = 1; i <= 10; i++){
        giocatore.scores.push(Math.floor(Math.random() * (10 - 1 +1) + 1))
      }
      console.log(giocatore.scores);
      
    });
  },
  
  nuovoGiocatore : function(nome){
    let newPlayer = {name : nome, scores: []};
    for (let i = 1; i <= 10; i++){
      newPlayer.scores.push(Math.floor(Math.random() * (10 - 1 +1) + 1))
    };
    this.players.push(newPlayer);
    console.log(newPlayer.scores);
  },
  
  punteggioFinale : function(){
    this.players.forEach(giocatore=> {
      let totale= giocatore.scores.reduce((acc, num) => acc + num);
      giocatore.tot = totale;
      
    })
    
    this.players.sort((a, b)=> b.tot - a.tot);
  },
  
  winner : function(){
    let vincitore = this.players[0];
    console.log(`Il vincitore e' ${vincitore.name} con il ${vincitore.tot} `);
    
  },
  
  classifica : function(){
    console.log(`Classifica finale:`);
    this.players.forEach(giocatore => {
      console.log(`${giocatore.name} con ${giocatore.tot}`);
      
    });
    
  }
  
};

bowling.punteggio();
bowling.nuovoGiocatore(`Giulia`);
bowling.punteggioFinale();
bowling.winner();
bowling.classifica();