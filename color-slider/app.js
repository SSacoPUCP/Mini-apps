
document.addEventListener("DOMContentLoaded", () => {
    const inputRojo  = document.getElementById("rojo");
    const inputVerde = document.getElementById("verde");
    const inputAzul  = document.getElementById("azul");

    const textoRojo  = document.getElementById("texto-rojo");
    const textoVerde = document.getElementById("texto-verde");
    const textoAzul  = document.getElementById("texto-azul");

    const clamp255 = v => Math.max(0, Math.min(255, Number(v) || 0));







    

    function actualizar() {
        const r = clamp255(inputRojo.value);
        const g = clamp255(inputVerde.value);
        const b = clamp255(inputAzul.value);

        textoRojo.textContent  = r;
        textoVerde.textContent = g;
        textoAzul.textContent  = b;

        document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    }

    // actualizar en tiempo real al mover cada slider
    [inputRojo, inputVerde, inputAzul].forEach(el =>
        el.addEventListener("input", actualizar)
    );

    
});


