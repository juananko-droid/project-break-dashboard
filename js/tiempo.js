// Selección de elementos del DOM

const formulario = document.getElementById("tiempo-form");
const ciudad = document.getElementById("ciudad");
const mensaje = document.getElementById("mensaje");
const resultado = document.getElementById("tiempo-resultado");

const nombreCiudad = document.getElementById("nombre-ciudad");
const iconoTiempo = document.getElementById("icono-tiempo");
const temperatura = document.getElementById("temperatura");
const descripcion = document.getElementById("descripcion");
const humedad = document.getElementById("humedad");
const viento = document.getElementById("viento");
const sensacion = document.getElementById("sensacion");

// Evento de búsqueda

formulario.addEventListener("submit", (e) => {

    e.preventDefault();

    const ciudadBuscada = ciudad.value.trim();

    if (!ciudadBuscada) {
        mensaje.textContent = "Introduce una ciudad";
        return;
    }

    resultado.hidden = true;

    mensaje.textContent = `Buscando el tiempo en ${ciudadBuscada}...`;

    console.log(ciudadBuscada);

});