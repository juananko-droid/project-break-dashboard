
(() => {
    "use strict";

    // 1. Grupos de caracteres
    const mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const minusculas = "abcdefghijklmnopqrstuvwxyz";
    const numeros = "0123456789";
    const simbolos = "!@#$%^&*()_+[]{}|;:,.<>?";

    // 2. Selección de elementos del DOM
    const inputLongitud = document.getElementById("longitud");
    const chkMayusculas = document.getElementById("chkMayusculas");
    const chkMinusculas = document.getElementById("chkMinusculas");
    const chkNumeros = document.getElementById("chkNumeros");
    const chkSimbolos = document.getElementById("chkSimbolos");
    const btnGenerator = document.getElementById("btnGenerator");
    const resultado = document.getElementById("resultado");
    const btnCopiar = document.getElementById("btnCopiar");

    let passwordGenerada = "";

    // 3. Comprobar los elementos del DOM
    const elementosPassword = [
        inputLongitud,
        chkMayusculas,
        chkMinusculas,
        chkNumeros,
        chkSimbolos,
        btnGenerator,
        resultado,
        btnCopiar
    ];

    if (elementosPassword.some(elemento => !elemento)) {
        console.warn("Faltan elementos del generador de contraseñas.");
        return;
    }

    // 4. Generar contraseña
    btnGenerator.addEventListener("click", () => {

        passwordGenerada = "";

        const longitud = Number(inputLongitud.value);
        const gruposSeleccionados = [];

        // Añadir los grupos seleccionados
        if (chkMayusculas.checked) gruposSeleccionados.push(mayusculas);
        if (chkMinusculas.checked) gruposSeleccionados.push(minusculas);
        if (chkNumeros.checked) gruposSeleccionados.push(numeros);
        if (chkSimbolos.checked) gruposSeleccionados.push(simbolos);

        const caracteresDisponibles = gruposSeleccionados.join("");

        // Validar las opciones seleccionadas
        if (caracteresDisponibles === "") {
            resultado.textContent = "Selecciona al menos un tipo de carácter.";
            return;
        }

        // Validar longitud
        if (!Number.isInteger(longitud) || longitud < 12 || longitud > 50) {
            resultado.textContent = "Por favor, elige una longitud entre 12 y 50.";
            return;
        }

        const password = [];

        // Garantizar un carácter de cada grupo
        gruposSeleccionados.forEach(grupo => {

            const indice = obtenerIndiceSeguro(grupo.length);

            password.push(grupo[indice]);

        });

        // Completar la longitud de la contraseña
        while (password.length < longitud) {

            const indice = obtenerIndiceSeguro(
                caracteresDisponibles.length
            );

            password.push(caracteresDisponibles[indice]);
        }

        // Mezclar los caracteres de forma segura
        for (let i = password.length - 1; i > 0; i--) {

            const j = obtenerIndiceSeguro(i + 1);

            [password[i], password[j]] = [password[j], password[i]];
        }

        // Mostrar y guardar la contraseña en memoria
        passwordGenerada = password.join("");
        resultado.textContent = passwordGenerada;

    });

    // 5. Copiar contraseña al portapapeles
    btnCopiar.addEventListener("click", async () => {

        const texto = passwordGenerada;

        if (!texto) return;

        try {

            await navigator.clipboard.writeText(texto);

            btnCopiar.textContent = "¡Copiado!";
            btnCopiar.classList.add("copiado");

            setTimeout(() => {

                btnCopiar.textContent = "Copiar";
                btnCopiar.classList.remove("copiado");

            }, 2000);

        } catch (error) {

            console.error("Error al copiar:", error);
        }

    });

    // 6. Generar un índice aleatorio criptográficamente seguro
    function obtenerIndiceSeguro(max) {

        const array = new Uint32Array(1);

        const limite = 2 ** 32 - (2 ** 32 % max);

        do {

            crypto.getRandomValues(array);

        } while (array[0] >= limite);

        return array[0] % max;
    }

})();
