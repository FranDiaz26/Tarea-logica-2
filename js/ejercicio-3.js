// Ejercicio 3: pedir cadenas hasta que se pulse "cancelar" y mostrarlas unidas con un guión

let cadenas = "";     // acumulador: va juntando los textos
let cantidad = 0;     // contador: cuántas cadenas se ingresaron
let continuar;

do {
  const texto = prompt("Ingresá una cadena de texto:");

  // Solo se agrega si el usuario escribió algo
  if (texto !== null && texto.trim() !== "") {
    if (cantidad > 0) {
      cadenas += "-";
    }
    cadenas += texto;
    cantidad++;
  }

  // confirm devuelve true si se pulsa "Aceptar" y false si se pulsa "Cancelar"
  continuar = confirm("¿Querés ingresar otra cadena?\n(Cancelar para terminar)");
} while (continuar);

let resultado;

if (cantidad === 0) {
  resultado = "No se ingresó ninguna cadena.";
} else {
  resultado = cadenas;
}

// Se muestra en la consola y también en la página
console.log(resultado);
document.body.insertAdjacentHTML(
  "beforeend",
  '<div class="container py-4"><h1 class="h4">Ejercicio 3</h1><div class="alert alert-primary">' + resultado + "</div></div>"
);