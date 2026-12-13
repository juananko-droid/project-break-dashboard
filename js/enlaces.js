// Selección de elementos del DOM
const formularioEnlaces = document.getElementById("links-form");
const nombre = document.getElementById("link-name");
const url = document.getElementById("link-url");
const listaEnlaces = document.getElementById("links-list");

// Array para almacenar los enlaces
let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

// Mostrar los favoritos guardados nada más cargar la página
mostrarFavoritos();

// 1. Pegas aquí la función nueva (puede ir aquí o al final del archivo)
function formatearURL(urlTexto) {
  if (!/^https?:\/\//i.test(urlTexto)) {
    return "https://" + urlTexto;
  }
  return urlTexto;
}

// Evento para añadir un favorito
formularioEnlaces.addEventListener("submit", (e) => {
  e.preventDefault();

  // 2. AQUÍ DENTRO: limpias el texto y le añades el https:// si le falta
  const urlFormateada = formatearURL(url.value.trim());

  const nuevoFavorito = {
    nombre: nombre.value.trim(),
    url: urlFormateada, // 3. Y aquí usas la variable ya corregida
  };

  favoritos.push(nuevoFavorito);
  guardarFavoritos();
  mostrarFavoritos();
  formularioEnlaces.reset();
});

function mostrarFavoritos() {
  listaEnlaces.innerHTML = "";

  favoritos.forEach((favorito, index) => {
    const li = document.createElement("li");

    const enlace = document.createElement("a");
    enlace.textContent = favorito.nombre;
    enlace.href = favorito.url;
    enlace.target = "_blank";

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.addEventListener("click", () => {
      favoritos.splice(index, 1);
      guardarFavoritos();
      mostrarFavoritos();
    });

    li.appendChild(enlace);
    li.appendChild(botonEliminar);
    listaEnlaces.appendChild(li);
  });
}

function guardarFavoritos() {
  localStorage.setItem("favoritos", JSON.stringify(favoritos));
}
