const boton = document.querySelector('button');
const color = document.getElementById('color');

function generarHexRandom(){
    let digitos = '0123456789ABCDEF';
    let colorHex = '#';

    //Cantidad de digitos
    for(let i = 0; i<6 ; i++){
        let indice = Math.floor(Math.random()*16);
        colorHex += digitos[indice];
    }

    return colorHex;

}


boton.addEventListener('click', function(){
    let colorRandom= generarHexRandom();
    color.textContent = colorRandom;
    document.body.style.backgroundColor = colorRandom;
});