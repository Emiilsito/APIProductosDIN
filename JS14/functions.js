function artistasSolistas(artistasArray){
    artistasArray.filter(a => a.solista);
}

console.log(artistasSolistas(artistas));

function artistasPorEdad(edad, artistasArray){
    artistasArray.filter(e => e.edad === edad);
}

console.log(artistasPorEdad(23, artistas));

function cantidadDeArtistasPorInstrumento(artistasArray){
    
}

