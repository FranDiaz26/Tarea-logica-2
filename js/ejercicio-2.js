// Ejercicio 2: calificación según la nota (0 a 10)

const textoNota = prompt("Ingresá una nota de 0 a 10:");
const nota = Number(textoNota);

let resultado;

if (textoNota === null || textoNota.trim() === "" || isNaN(nota)) {
  resultado = "Introduce un número válido";
} else {
  // Los casos sin break siguen de largo hasta el próximo break (varios valores, un mismo resultado)
  switch (nota) {
    case 0:
    case 1:
    case 2:
      resultado = "Muy deficiente";
      break;
    case 3:
    case 4:
      resultado = "Insuficiente";
      break;
    case 5:
    case 6:
      resultado = "Suficiente";
      break;
    case 7:
      resultado = "Bien";
      break;
    case 8:
    case 9:
      resultado = "Notable";
      break;
    case 10:
      resultado = "Sobresaliente";
      break;
    default:
      resultado = "Número erróneo";
  }
}

// La consigna pide mostrar la calificación en un alert
alert(resultado);

// También se muestra en la consola y en la página
console.log(resultado);
document.body.insertAdjacentHTML(
  "beforeend",
  '<div class="container py-4"><h1 class="h4">Ejercicio 2</h1><div class="alert alert-primary">' + resultado + "</div></div>"
);