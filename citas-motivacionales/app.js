let botonElement = document.getElementById('boton-cambiar-cita');
let citaElem = document.getElementById('cita');
let autorElem = document.getElementById('autor');


function GenerarEnteroAleatorio(min, max) {
    return Math.floor(Math.random() * (max-min) + min);
}

function CambiarCita() {
    let indiceAleatorio = GenerarEnteroAleatorio(0, citas.length);
    citaElem.innerText = `"${citas[indiceAleatorio].texto}"`;
    autorElem.innerText = `- ${citas[indiceAleatorio].autor}`;
}


CambiarCita();
botonElement.addEventListener('click', CambiarCita);
