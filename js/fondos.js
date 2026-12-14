// 1. Array de imágenes disponibles
const imagenes = [
    "./assets/img/fondo1.jpg",
    "./assets/img/fondo2.jpg",
    "./assets/img/fondo3.jpg",
    "./assets/img/fondo4.jpg",
    "./assets/img/fondo5.jpg",
    "./assets/img/fondo6.jpg",
    "./assets/img/fondo7.jpg",
    "./assets/img/fondo8.jpg",
    "./assets/img/fondo9.jpg",
    "./assets/img/fondo10.jpg"
];

// 2. Guardar el índice del último fondo
let ultimoIndice = -1;

// 3. Función para cambiar el fondo
function cambiarFondo() {

    let indice;

    // Evitar repetir la misma imagen
    do {
        indice = Math.floor(Math.random() * imagenes.length);
    } while (indice === ultimoIndice);

    document.body.style.backgroundImage =
        `url('${imagenes[indice]}')`;

    ultimoIndice = indice;
}

// 4. Mostrar un fondo al cargar la página
cambiarFondo();

// 5. Cambiar el fondo cada 15 segundos
setInterval(cambiarFondo, 15000);