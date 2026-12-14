// 1. Selección de elementos del DOM
const elReloj = document.getElementById("reloj");
const elFecha = document.getElementById("fecha");
const elMensaje = document.getElementById("mensaje");

// 2. Obtener mensaje según la hora del día
function obtenerMensaje(minutosDelDia) {

    if (minutosDelDia >= 1320 || minutosDelDia < 420) {
        return "Buenas noches, toca descansar";
    }

    if (minutosDelDia >= 1080) {
        return "Buenas tardes, el último empujón antes de descansar";
    }

    if (minutosDelDia >= 920) {
        return "Espero que hayas comido bien, es hora de trabajar";
    }

    if (minutosDelDia >= 840) {
        return "No olvides comer";
    }

    if (minutosDelDia >= 720) {
        return "Buenas tardes, es hora de trabajar";
    }

    return "Buenos días, es hora de trabajar";
}

// 3. Actualizar reloj, fecha y mensaje
function actualizarReloj() {

    if (!elReloj || !elFecha || !elMensaje) return;

    const ahora = new Date();

    // Formato de la hora
    const horas = String(ahora.getHours()).padStart(2, "0");
    const minutos = String(ahora.getMinutes()).padStart(2, "0");
    const segundos = String(ahora.getSeconds()).padStart(2, "0");

    const horaCompleta = `${horas}:${minutos}:${segundos}`;

    // Formato de la fecha
    const dia = String(ahora.getDate()).padStart(2, "0");
    const mes = String(ahora.getMonth() + 1).padStart(2, "0");
    const anio = ahora.getFullYear();

    const fechaCompleta = `${dia}/${mes}/${anio}`;

    // Calcular minutos transcurridos desde medianoche
    const minutosDelDia = ahora.getHours() * 60 + ahora.getMinutes();

    // Actualizar contenido del DOM
    elReloj.textContent = horaCompleta;
    elFecha.textContent = fechaCompleta;
    elMensaje.textContent = obtenerMensaje(minutosDelDia);
}

// 4. Iniciar el reloj si existen los elementos
if (elReloj && elFecha && elMensaje) {
    actualizarReloj();
    setInterval(actualizarReloj, 1000);
}