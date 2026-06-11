window.onload = function() {
  //write your code here

  
    let NumeroCarta = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
    let figura = ["Diamonds", "Spades", "Hearts", "Clubs"];
    let aleatorioNumeroCarta = Math.floor(Math.random() * NumeroCarta.length);
    let aleatorioFigura = Math.floor(Math.random() * figura.length);
    let figuraFinal = figura[aleatorioFigura];
    
    document.getElementById('cardContent').innerHTML = NumeroCarta[aleatorioNumeroCarta];
    const cardElm = document.getElementById('theCard');
    cardElm.className = "";
    cardElm.classList.add("card", optenerclase(figuraFinal));
  }
  
  function optenerclase(figura) {
    switch (figura) {
      case "Diamonds": return "diamante";
      case "Spades": return "espada";
      case "Hearts": return "corazon";
      case "Clubs": return "bastos";
    }
  }

