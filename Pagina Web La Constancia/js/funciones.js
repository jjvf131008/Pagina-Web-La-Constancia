
// Seleccionar el boton y el menu

const menuBoton = document.getElementById("menuBoton");
const navegacion = document.getElementById("navegacion");

// Abrir y cerrar el menu

menuBoton.addEventListener("click", function() {

    navegacion.classList.toggle("activo");

    const abierto = navegacion.classList.contains("activo");

    menuBoton.setAttribute("aria-expanded", abierto);

    menuBoton.textContent = abierto ? "✕" : "☰";

});

// Cerrar el menu al seleccionar una seccion

const enlaces = navegacion.querySelectorAll("a");

enlaces.forEach(function(enlace) {

    enlace.addEventListener("click", function() {

        navegacion.classList.remove("activo");

        menuBoton.setAttribute("aria-expanded", "false");

        menuBoton.textContent = "☰";

    });

});
