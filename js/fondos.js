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

console.log(imagenes);

function cambiarFondo() {

    const indice = Math.floor(Math.random() * imagenes.length);

    document.body.style.backgroundImage =
        `url('${imagenes[indice]}')`;

}

cambiarFondo();

setInterval(cambiarFondo, 15000);