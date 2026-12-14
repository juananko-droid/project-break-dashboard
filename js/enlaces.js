
(() => {
    "use strict";

    // 1. Selección de elementos del DOM
    const formularioEnlaces = document.getElementById("links-form");
    const nombre = document.getElementById("link-name");
    const url = document.getElementById("link-url");
    const listaEnlaces = document.getElementById("links-list");

    // 2. Comprobar los elementos del DOM
    const elementosEnlaces = [
        formularioEnlaces,
        nombre,
        url,
        listaEnlaces
    ];

    if (elementosEnlaces.some(elemento => !elemento)) {
        console.warn("Faltan elementos del módulo de enlaces.");
        return;
    }

    // 3. Recuperar los enlaces guardados
    let favoritos = [];

    try {
        const datos = JSON.parse(localStorage.getItem("favoritos"));

        if (Array.isArray(datos)) {
            favoritos = datos.filter(favorito =>
                typeof favorito?.nombre === "string" &&
                typeof favorito?.url === "string" &&
                formatearURL(favorito.url) !== null
            );
        }

    } catch (error) {
        console.error("Error al recuperar favoritos:", error);
    }

    // 4. Formatear y validar la URL
    function formatearURL(urlTexto) {

        if (!urlTexto.trim()) return null;

        if (!/^https?:\/\//i.test(urlTexto)) {
            urlTexto = "https://" + urlTexto;
        }

        try {

            const urlValida = new URL(urlTexto);

            if (
                urlValida.protocol !== "https:" &&
                urlValida.protocol !== "http:"
            ) {
                return null;
            }

            return urlValida.href;

        } catch {
            return null;
        }
    }

    // 5. Añadir un nuevo favorito
    formularioEnlaces.addEventListener("submit", (e) => {

        e.preventDefault();

        const nombreLimpio = nombre.value.trim();
        const urlFormateada = formatearURL(url.value.trim());

        // Validar los campos
        if (!nombreLimpio || !urlFormateada) {
            alert("Introduce un nombre y una URL válida.");
            return;
        }

        const nuevoFavorito = {
            nombre: nombreLimpio,
            url: urlFormateada
        };

        favoritos.push(nuevoFavorito);

        guardarFavoritos();
        mostrarFavoritos();

        formularioEnlaces.reset();
    });

    // 6. Mostrar los favoritos
    function mostrarFavoritos() {

        listaEnlaces.innerHTML = "";

        favoritos.forEach((favorito, index) => {

            const li = document.createElement("li");

            const enlace = document.createElement("a");

            enlace.textContent = favorito.nombre;
            enlace.href = formatearURL(favorito.url);
            enlace.target = "_blank";
            enlace.rel = "noopener noreferrer";

            const botonEliminar = document.createElement("button");

            botonEliminar.textContent = "Eliminar";
            botonEliminar.type = "button";

            // Eliminar favorito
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

    // 7. Guardar favoritos en localStorage
    function guardarFavoritos() {

        try {

            localStorage.setItem(
                "favoritos",
                JSON.stringify(favoritos)
            );

        } catch (error) {

            console.error("Error al guardar favoritos:", error);
        }
    }

    // 8. Mostrar favoritos al cargar la página
    mostrarFavoritos();

})();
