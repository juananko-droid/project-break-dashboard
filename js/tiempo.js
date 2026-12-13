// Selección de elementos del DOM
const formularioTiempo = document.getElementById("tiempo-form");
const ciudad = document.getElementById("ciudad");
const mensaje = document.getElementById("mensaje-tiempo");
const resultado = document.getElementById("tiempo-resultado");

const nombreCiudad = document.getElementById("nombre-ciudad");
const iconoTiempo = document.getElementById("icono-tiempo");
const temperatura = document.getElementById("temperatura");
const descripcion = document.getElementById("descripcion");
const humedad = document.getElementById("humedad");
const viento = document.getElementById("viento");
const sensacion = document.getElementById("sensacion");
const precipitaciones = document.getElementById("precipitaciones");

// Evento de búsqueda
formularioTiempo.addEventListener("submit", (e) => {

    e.preventDefault();

    const ciudadBuscada = ciudad.value.trim();

    if (!ciudadBuscada) {
        mensaje.textContent = "Introduce una ciudad";
        return;
    }

    obtenerTiempo(ciudadBuscada);

});

// Petición a WeatherAPI
async function obtenerTiempo(city) {

    resultado.hidden = true;

    mensaje.textContent = `Buscando el tiempo en ${city}...`;

    const url = `https://snowy-limit-cf22.juananko.workers.dev/?q=${encodeURIComponent(city)}`;

    try {

        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error("No se pudo consultar el tiempo");
        }

        const datos = await respuesta.json();

        guardarTiempo(datos);

        console.log(datos);

        mostrarTiempo(datos);
        mostrarPrevision(datos);

mensaje.textContent = "";

   } catch (error) {

    const guardado = recuperarTiempo();

    if (guardado) {

        mostrarTiempo(guardado.datos);
        mostrarPrevision(guardado.datos);

        const fecha = new Date(guardado.fecha);

        mensaje.textContent =
            `⚠️ Sin conexión. Mostrando últimos datos guardados:
            ${fecha.toLocaleString("es-ES")}`;

    } else {

        mensaje.textContent =
            "Servicio meteorológico no disponible y sin datos guardados.";
    }

    console.warn("Error meteorológico:", error.message);
}

}

// Mostrar los datos en el DOM


function mostrarTiempo(datos) {


    nombreCiudad.textContent =
        `${datos.location.name}, ${datos.location.country}`;

    temperatura.textContent =
        `${datos.current.temp_c} °C`;

    descripcion.textContent =
        datos.current.condition.text;

    humedad.textContent =
        `${datos.current.humidity} %`;

    viento.textContent =
        `${datos.current.wind_kph} km/h`;

    sensacion.textContent =
        `${datos.current.feelslike_c} °C`;

    precipitaciones.textContent =
        `${datos.current.precip_mm} mm`;

    // Crear el icono meteorológico
    const icono = document.createElement("img");

    icono.src = `https:${datos.current.condition.icon}`;
    icono.alt = datos.current.condition.text;

    iconoTiempo.innerHTML = "";
    iconoTiempo.appendChild(icono);

    // Mostrar el resultado
    resultado.hidden = false;
}

// Mostrar una ciudad al cargar la página
obtenerTiempo("Coslada");

function mostrarPrevision(datos) {

    const contenedor = document.getElementById("prevision-horas");

    const horas = datos.forecast.forecastday[0].hour;

    contenedor.innerHTML = "";

    horas.forEach(hora => {

        const tarjeta = document.createElement("article");

        tarjeta.classList.add("tarjeta-hora");

        tarjeta.innerHTML = `
            <h3>${hora.time.split(" ")[1]}</h3>

            <img
                src="https:${hora.condition.icon}"
                alt="${hora.condition.text}"
            >

            <p>${hora.temp_c} °C</p>
        `;

        contenedor.appendChild(tarjeta);

    });
}

// Guardar los últimos datos meteorológicos
function guardarTiempo(datos) {

    const datosGuardados = {
        fecha: new Date().toISOString(),
        datos: datos
    };

    localStorage.setItem(
        "ultimoTiempo",
        JSON.stringify(datosGuardados)
    );
}

// Recuperar los últimos datos meteorológicos
function recuperarTiempo() {

    const datosGuardados = localStorage.getItem("ultimoTiempo");

    if (!datosGuardados) {
        return null;
    }

    return JSON.parse(datosGuardados);
}