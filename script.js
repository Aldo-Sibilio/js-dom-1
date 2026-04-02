// prendo gli elementi dalla pagina
const immagine = document.getElementById("lampadina");
const bottone = document.getElementById("bottone");

// funzione che accende la lampadina
function accendi() {
  immagine.src = "./img/yellow_lamp.png";
}

// quando clicco il bottone, eseguo la funzione
bottone.onclick = accendi;