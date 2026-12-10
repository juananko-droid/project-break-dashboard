const mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const minusculas = "abcdefghijklmnopqrstuvwxyz";
const numeros = "0123456789";
const simbolos = "!@#$%^&*()_+[]{}|;:,.<>?";

const inputLongitud = document.getElementById("longitud");
const chkMayusculas = document.getElementById("chkMayusculas");
const chkMinusculas = document.getElementById("chkMinusculas");
const chkNumeros = document.getElementById("chkNumeros");
const chkSimbolos = document.getElementById("chkSimbolos");
const btnGenerator = document.getElementById("btnGenerator");
const resultado = document.getElementById("resultado");

btnGenerator.addEventListener("click", () => {
    const longitud = parseInt(inputLongitud.value);
    let caracteresDisponibles = "";

    // Sumar solo los grupos marcados
    if (chkMayusculas.checked) caracteresDisponibles += mayusculas;
    if (chkMinusculas.checked) caracteresDisponibles += minusculas;
    if (chkNumeros.checked) caracteresDisponibles += numeros;
    if (chkSimbolos.checked) caracteresDisponibles += simbolos;

    // Validar que haya al menos una opción marcada
    if (caracteresDisponibles === "") {
        resultado.textContent = "Selecciona al menos un tipo de carácter.";
        return;
    }

    // Validar longitud
    if (longitud < 12 || longitud > 50 || isNaN(longitud)) {
        resultado.textContent = "Por favor, elige una longitud entre 12 y 50.";
        return;
    }

    let password = "";
    for (let i = 0; i < longitud; i++) {
        const indiceAleatorio = Math.floor(Math.random() * caracteresDisponibles.length);
        password += caracteresDisponibles[indiceAleatorio];
    }

    resultado.textContent = password;
});

const btnCopiar = document.getElementById("btnCopiar");

btnCopiar.addEventListener("click", () => {
    const texto = resultado.textContent;

    // Evitar copiar si aún no hay contraseña o si hay un mensaje de error
    if (!texto || texto.startsWith("Selecciona") || texto.startsWith("Por favor")) {
        return;
    }

    // Copiar al portapapeles y dar confirmación visual
    navigator.clipboard.writeText(texto).then(() => {
        btnCopiar.textContent = "¡Copiado!";
        btnCopiar.classList.add("copiado");

        // Restaurar el botón tras 2 segundos
        setTimeout(() => {
            btnCopiar.textContent = "Copiar";
            btnCopiar.classList.remove("copiado");
        }, 2000);
    });
});
