function obtenerMensaje(minutosDelDia) {
  if (minutosDelDia >= 1320 || minutosDelDia < 420) {
    return "Buenas noches, toca descansar"; // 22:00 - 06:59
  }
  if (minutosDelDia >= 1080) {
    return "Buenas tardes, el último empujón antes de descansar"; // 18:00 - 21:59
  }
  if (minutosDelDia >= 920) {
    return "Espero que hayas comido bien, es hora de trabajar"; // 15:20 - 17:59
  }
  if (minutosDelDia >= 840) {
    return "No olvides comer"; // 14:00 - 15:19
  }
  if (minutosDelDia >= 720) {
    return "Buenas tardes, es hora de trabajar"; // 12:00 - 13:59
  }
  return "Buenos días, es hora de trabajar"; // 07:00 - 11:59
}

function actualizarReloj() {
  const ahora = new Date();
  const horas = String(ahora.getHours()).padStart(2, "0");
  const minutos = String(ahora.getMinutes()).padStart(2, "0");
  const segundos = String(ahora.getSeconds()).padStart(2, "0");
  const horaCompleta = `${horas}:${minutos}:${segundos}`;

  const dia = String(ahora.getDate()).padStart(2, "0");
  const mes = String(ahora.getMonth() + 1).padStart(2, "0");
  const anio = ahora.getFullYear();
  const fechaCompleta = `${dia}/${mes}/${anio}`;

  const minutosDelDia = ahora.getHours() * 60 + ahora.getMinutes();

  document.getElementById("reloj").textContent = horaCompleta;
  document.getElementById("fecha").textContent = fechaCompleta;
  document.getElementById("mensaje").textContent = obtenerMensaje(minutosDelDia);
}

actualizarReloj();
setInterval(actualizarReloj, 1000);

