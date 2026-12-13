
// ==========================================
// 1. SELECCIÓN DE ELEMENTOS DEL DOM
// ==========================================

const formulario = document.getElementById("tiempo-form");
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


// ==========================================
// 2. EVENTO DE BÚSQUEDA
// ==========================================

formulario.addEventListener("submit", (e) => {

    e.preventDefault();

    const ciudadBuscada = ciudad.value.trim();

    if (!ciudadBuscada) {

        mostrarAvisoTiempo(
            "Introduce una ciudad",
            "error"
        );

        return;
    }

    obtenerTiempo(ciudadBuscada);
});


// ==========================================
// 3. PETICIÓN A CLOUDFLARE WORKERS
// ==========================================

async function obtenerTiempo(city) {

    resultado.hidden = true;

    mensaje.classList.remove(
        "aviso-tiempo",
        "tiempo-actualizado",
        "tiempo-desactualizado",
        "tiempo-error"
    );

    mensaje.textContent = `Buscando el tiempo en ${city}...`;

    const url = `https://snowy-limit-cf22.juananko.workers.dev/?q=${encodeURIComponent(city)}`;

    try {

        // Tiempo máximo de espera: 8 segundos
        const respuesta = await fetch(url, {
            signal: AbortSignal.timeout(8000)
        });

        if (!respuesta.ok) {
            throw new Error(
                `Error meteorológico: ${respuesta.status}`
            );
        }

        const datos = await respuesta.json();

        // Mostrar datos meteorológicos
        mostrarTiempo(datos);
        mostrarPrevision(datos);

        // Guardar datos en localStorage
        guardarTiempo(datos);

        mostrarAvisoTiempo(
            "✓ Datos meteorológicos actualizados",
            "actualizado"
        );

    } catch (error) {

        // Recuperar la última consulta guardada
        const guardado = recuperarTiempo();

        if (guardado) {

            mostrarTiempo(guardado.datos);
            mostrarPrevision(guardado.datos);

            const fecha = new Date(guardado.fecha);

            mostrarAvisoTiempo(
                `⚠️ No se pudo consultar ${city}.
                Mostrando datos guardados de ${guardado.datos.location.name}.
                Última consulta: ${fecha.toLocaleString("es-ES")}`,
                "desactualizado"
            );

        } else {

            mostrarAvisoTiempo(
                "Servicio meteorológico no disponibl Si nos visitas desde España en horario de futbol, puede ser un corte de La Liga .",
                "error"
            );
        }

        if (error.name === "TimeoutError") {

            console.warn(
                "Cloudflare no responde en 8 segundos"
            );

        } else {

            console.warn(
                "Error meteorológico:",
                error.message
            );
        }
    }
}


// ==========================================
// 4. MOSTRAR DATOS METEOROLÓGICOS
// ==========================================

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


// ==========================================
// 5. PREVISIÓN METEOROLÓGICA POR HORAS
// ==========================================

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


// ==========================================
// 6. GUARDAR DATOS EN LOCALSTORAGE
// ==========================================

function guardarTiempo(datos) {

    const datosGuardados = {
        fecha: new Date().toISOString(),
        datos: datos
    };

    try {

        localStorage.setItem(
            "ultimoTiempo",
            JSON.stringify(datosGuardados)
        );

    } catch (error) {

        console.warn(
            "No se pudieron guardar los datos:",
            error.message
        );
    }
}


// ==========================================
// 7. RECUPERAR DATOS DE LOCALSTORAGE
// ==========================================

function recuperarTiempo() {

    try {

        const datosGuardados =
            localStorage.getItem("ultimoTiempo");

        if (!datosGuardados) {
            return null;
        }

        return JSON.parse(datosGuardados);

    } catch (error) {

        console.warn(
            "No se pudieron recuperar los datos:",
            error.message
        );

        return null;
    }
}


// ==========================================
// 8. GESTIONAR AVISOS VISUALES
// ==========================================

function mostrarAvisoTiempo(texto, estado) {

    mensaje.className = "aviso-tiempo";

    mensaje.classList.add(`tiempo-${estado}`);

    mensaje.textContent = texto;
}


// ==========================================
// 9. CIUDAD PREDETERMINADA
// ==========================================

obtenerTiempo("Coslada");
