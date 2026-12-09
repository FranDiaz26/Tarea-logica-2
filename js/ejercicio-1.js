// Ejercicio 1: ¿ya puede conducir?

const textoEdad = prompt("Ingresá tu edad:");
const edad = Number(textoEdad);

let resultado;

if (textoEdad === null || textoEdad.trim() === "" || isNaN(edad) || edad < 0) {
  resultado = "La edad ingresada no es un número válido.";
} else if (edad > 18) {
  resultado = "Ya puede conducir.";
} else {
  resultado = "Todavía no puede conducir.";
}

// Se muestra en la consola y también en la página
console.log(resultado);
document.body.insertAdjacentHTML(
  "beforeend",
  '<div class="container py-4"><h1 class="h4">Ejercicio 1</h1><div class="alert alert-primary">' + resultado + "</div></div>"
);