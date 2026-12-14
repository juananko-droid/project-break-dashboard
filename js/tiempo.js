(() => {
    "use strict";

    console.log("JR Dashboard - Tiempo.js versión 3.1");

    // 1. Selección de elementos del DOM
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
    const contenedorHoras = document.getElementById("prevision-horas");

    const elementos = [formulario, ciudad, mensaje, resultado, nombreCiudad,
        iconoTiempo, temperatura, descripcion, humedad, viento, sensacion,
        precipitaciones, contenedorHoras];

   const idsNecesarios = [
    "tiempo-form",
    "ciudad",
    "mensaje-tiempo",
    "tiempo-resultado",
    "nombre-ciudad",
    "icono-tiempo",
    "temperatura",
    "descripcion",
    "humedad",
    "viento",
    "sensacion",
    "precipitaciones",
    "prevision-horas"
];

const faltantes = idsNecesarios.filter(
    id => !document.getElementById(id)
);

if (faltantes.length > 0) {
    console.error("Faltan elementos HTML:", faltantes);
    return;
}

    const URL_WORKER = "https://snowy-limit-cf22.juananko.workers.dev/";
    const TIEMPO_MAXIMO = 8000;
    let consultaActual = null;

    // 2. Evento de búsqueda
    formulario.addEventListener("submit", e => {
        e.preventDefault();
        const ciudadBuscada = ciudad.value.trim();

        if (!ciudadBuscada) {
            consultaActual?.abort();
            consultaActual = null;
            resultado.hidden = true;
            mostrarAvisoTiempo("Introduce una ciudad.", "error");
            return;
        }

        obtenerTiempo(ciudadBuscada);
    });

    // 3. Petición a Cloudflare Workers
    async function obtenerTiempo(city) {
        consultaActual?.abort();
        const controlador = new AbortController();
        consultaActual = controlador;
        let agotado = false;

        resultado.hidden = true;
        mensaje.classList.remove("aviso-tiempo", "tiempo-actualizado",
            "tiempo-desactualizado", "tiempo-error");
        mensaje.textContent = `Buscando el tiempo en ${city}...`;

        const url = new URL(URL_WORKER);
        url.searchParams.set("q", city);

        const temporizador = setTimeout(() => {
            agotado = true;
            controlador.abort();
        }, TIEMPO_MAXIMO);

        
try {
    // Realizar la petición a Cloudflare
    const respuesta = await fetch(url, {
        signal: controlador.signal
    });

    // Convertir la respuesta a JSON
    const datos = await respuesta.json();

    console.log("Estado HTTP:", respuesta.status);
    console.log("Datos recibidos:", datos);

    // Comprobar si la consulta sigue activa
    if (consultaActual !== controlador) return;

    // Error 1006: ciudad no encontrada
// Error 400 o ciudad no encontrada
    
if (respuesta.status === 400 || datos?.error?.code === 1006) {

    resultado.hidden = true;

    mostrarAvisoTiempo(
        `⚠️ No se ha podido encontrar "${city}". Comprueba el nombre de la ciudad e inténtalo de nuevo.`,
        "error"
    );

    return;
}
    // Comprobar otros errores del servidor
    if (!respuesta.ok || datos?.error) {
        throw new Error(
            `Error meteorológico: ${respuesta.status}`
        );
    }

    // Validar los datos recibidos
    if (!datosValidos(datos)) {
        throw new Error("Respuesta meteorológica incompleta");
    }

    // Mostrar y guardar los datos
    mostrarTiempo(datos);
    mostrarPrevision(datos);
    guardarTiempo(city, datos);

    mostrarAvisoTiempo(
        "✓ Datos meteorológicos actualizados",
        "actualizado"
    );

        } catch (error) {
            // Una consulta cancelada por otra búsqueda no debe modificar el DOM.
            if (consultaActual !== controlador) return;

            const guardado = recuperarTiempo(city);
            if (guardado) {
                mostrarTiempo(guardado.datos);
                mostrarPrevision(guardado.datos);
                const fecha = new Date(guardado.fecha).toLocaleString("es-ES");
                mostrarAvisoTiempo(
                    `⚠️ No se pudo consultar ${city}. Mostrando datos guardados de ${guardado.datos.location.name}. Última consulta: ${fecha}`,
                    "desactualizado"
                );
            } else {
                resultado.hidden = true;
                mostrarAvisoTiempo(
                    "Servicio meteorológico no disponible. Puede deberse a una incidencia de conexión. En España, durante algunos partidos de fútbol, también pueden producirse bloqueos de red. Inténtalo más tarde.",
                    "error"
                );
            }

            console.warn(agotado ? "Cloudflare no responde en 8 segundos" : "Error meteorológico:", error.message);
        } finally {
            clearTimeout(temporizador);
            if (consultaActual === controlador) consultaActual = null;
        }
    }

    // Comprobar la estructura mínima de los datos actuales.
    function datosValidos(datos) {
        return typeof datos?.location?.name === "string" &&
            typeof datos.location.country === "string" &&
            typeof datos.current?.condition?.text === "string" &&
            ["temp_c", "humidity", "wind_kph", "feelslike_c", "precip_mm"]
                .every(clave => Number.isFinite(datos.current[clave]));
    }

    // Admitir iconos //cdn..., https://... y http://... (convertido a HTTPS).
    function crearIcono(condicion) {
        const icono = document.createElement("img");
        icono.alt = condicion?.text ?? "Estado del tiempo";
        try {
            if (typeof condicion?.icon !== "string") return null;
            const url = new URL(condicion.icon, "https://cdn.weatherapi.com/");
            if (url.protocol === "http:") url.protocol = "https:";
            if (url.protocol !== "https:" || url.hostname !== "cdn.weatherapi.com") return null;
            icono.src = url.href;
            return icono;
        } catch {
            return null;
        }
    }

    // 4. Mostrar datos meteorológicos
    function mostrarTiempo(datos) {
        const actual = datos.current;
        nombreCiudad.textContent = `${datos.location.name}, ${datos.location.country}`;
        temperatura.textContent = `${actual.temp_c} °C`;
        descripcion.textContent = actual.condition.text;
        humedad.textContent = `${actual.humidity} %`;
        viento.textContent = `${actual.wind_kph} km/h`;
        sensacion.textContent = `${actual.feelslike_c} °C`;
        precipitaciones.textContent = `${actual.precip_mm} mm`;
        const icono = crearIcono(actual.condition);
        iconoTiempo.replaceChildren();
        if (icono) iconoTiempo.appendChild(icono);
        resultado.hidden = false;
    }

    // 5. Previsión por horas: sin insertar datos externos mediante innerHTML
    function mostrarPrevision(datos) {
        contenedorHoras.replaceChildren();
        const horas = datos.forecast?.forecastday?.[0]?.hour;
        if (!Array.isArray(horas) || horas.length === 0) {
            contenedorHoras.textContent = "Previsión por horas no disponible.";
            return;
        }

        const fragmento = document.createDocumentFragment();
        horas.forEach(hora => {
            if (typeof hora?.time !== "string" || !Number.isFinite(hora.temp_c)) return;
            const tarjeta = document.createElement("article");
            tarjeta.classList.add("tarjeta-hora");
            const titulo = document.createElement("h3");
            titulo.textContent = hora.time.split(" ")[1] ?? hora.time;
            const icono = crearIcono(hora.condition);
            const grados = document.createElement("p");
            grados.textContent = `${hora.temp_c} °C`;
            tarjeta.appendChild(titulo);
            if (icono) tarjeta.appendChild(icono);
            tarjeta.appendChild(grados);
            fragmento.appendChild(tarjeta);
        });
        contenedorHoras.appendChild(fragmento);
        if (!contenedorHoras.children.length) {
            contenedorHoras.textContent = "Previsión por horas no disponible.";
        }
    }

    // 6. Guardar datos por ciudad en localStorage
    function claveCiudad(city) {
        return `ultimoTiempo:${city.trim().toLowerCase()}`;
    }

    function guardarTiempo(city, datos) {
        try {
            localStorage.setItem(claveCiudad(city), JSON.stringify({
                fecha: new Date().toISOString(), datos
            }));
        } catch (error) {
            console.warn("No se pudieron guardar los datos:", error.message);
        }
    }

    // 7. Recuperar datos de la misma ciudad, incluso de la caché antigua
    function recuperarTiempo(city) {
        try {
            const guardado = JSON.parse(localStorage.getItem(claveCiudad(city)));
            if (guardado && datosValidos(guardado.datos) && Number.isFinite(Date.parse(guardado.fecha))) {
                return guardado;
            }
            const antiguo = JSON.parse(localStorage.getItem("ultimoTiempo"));
            if (antiguo && datosValidos(antiguo.datos) &&
                Number.isFinite(Date.parse(antiguo.fecha)) &&
                claveCiudad(antiguo.datos.location.name) === claveCiudad(city)) {
                return antiguo;
            }
        } catch (error) {
            console.warn("No se pudieron recuperar los datos:", error.message);
        }
        return null;
    }

    // 8. Gestionar avisos visuales
    function mostrarAvisoTiempo(texto, estado) {
        mensaje.classList.remove("tiempo-actualizado", "tiempo-desactualizado", "tiempo-error");
        mensaje.classList.add("aviso-tiempo", `tiempo-${estado}`);
        mensaje.textContent = texto;
    }

    // 9. Ciudad predeterminada
    obtenerTiempo("Coslada");
})();
