# Conceptos JS · TP2

Trabajo práctico del **Módulo 2** de RollingCode School (Full Stack). Resolución de los ejercicios 1 al 3 del TP2 de JavaScript.

**Autor:** Francisco Exequiel Díaz

## Objetivo

Completar los ejercicios posibles del TP2 aplicando lo visto en clase: variables, condicionales, `switch`, ciclos (`for`, `while` y `do-while`), acumuladores y contadores.

## Temario aplicado

| Concepto | Para qué sirve | Dónde se usa |
|---|---|---|
| Variables (`const` y `let`) | Guardar valores fijos o que cambian | Los tres ejercicios |
| Condicionales (`if / else if / else`) | Ejecutar código según una condición | Los tres ejercicios |
| Operadores de comparación y lógicos | Comparar valores y combinar condiciones (`\|\|` OR, `&&` AND) | Los tres ejercicios |
| Estructura `switch` | Evaluar una variable contra varios casos posibles | Ejercicio 2 |
| Ciclo `do-while` | Repetir un bloque garantizando que se ejecute al menos una vez | Ejercicio 3 |
| Acumulador y contador | El acumulador junta valores; el contador cuenta cuántas veces ocurre algo | Ejercicio 3 |

Los ciclos `for` y `while` también forman parte del temario, pero estos tres ejercicios no los necesitaron.

## Estructura del proyecto

```
index.html
css/
  style.css
js/
  ejercicio/
    ejercicio-1.js
    ejercicio-2.js
    ejercicio-3.js
README.md
```

## Cómo ejecutarlo

1. Abrir `index.html` en el navegador.
2. Responder los cuadros de diálogo que aparecen (`prompt`, y `confirm` en el ejercicio 3).
3. Ver el resultado en la página. También se muestra en la consola (`console.log`), que se abre con **F12** (pestaña *Console*). El ejercicio 2 además lo muestra en un `alert`, como pide la consigna.

El `index.html` carga un solo ejercicio a la vez. Para probar otro, se cambia el número en la línea del script y se recarga la página:

```html
<script src="./js/ejercicio/ejercicio-1.js"></script>
```

## Ejercicios

### Ejercicio 1 · ¿Ya puede conducir?

**Consigna:** Solicitar la edad y, si es mayor de 18 años, mostrar un mensaje de que ya puede conducir. Si la edad ingresada no es un número válido, indicarlo en un mensaje.

**Ejemplo:** `25` → `Ya puede conducir.` / `10` → `Todavía no puede conducir.` / `abc` → `La edad ingresada no es un número válido.`

**Conceptos usados:** `const`/`let`, tipos de datos (string y number), operadores de comparación, operador lógico `||`, `if / else if / else`.

```javascript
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
```

### Ejercicio 2 · Calificación según la nota

**Consigna:** Solicitar una nota de 0 a 10 y mostrar la calificación en un `alert` según el rango: 0-2 Muy deficiente, 3-4 Insuficiente, 5-6 Suficiente, 7 Bien, 8-9 Notable, 10 Sobresaliente. Si el número está fuera de rango mostrar "Número erróneo"; si no es un número válido, "Introduce un número válido".

**Ejemplo:** `5` → `Suficiente` / `50` → `Número erróneo` / `hola10` → `Introduce un número válido`

**Conceptos usados:** `switch` con `case`, `break` y `default`, casos agrupados (varios valores con un mismo resultado), `if / else`, `isNaN`, `alert`.

```javascript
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
```

### Ejercicio 3 · Cadenas de texto hasta cancelar

**Consigna:** Pedir cadenas de texto hasta que se pulse "cancelar" (usando `confirm()`). Al salir, mostrar todas las cadenas concatenadas con un guión `-`.

**Ejemplo:** `hola`, `mundo`, `js` → `hola-mundo-js`

**Conceptos usados:** ciclo `do-while`, `confirm()`, acumulador (`cadenas`), contador (`cantidad`), operador lógico `&&`, `if / else`.

```javascript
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
```

## Decisiones a tener en cuenta

- **Ejercicio 1:** la consigna dice "mayor de 18", por eso con 18 justos el programa responde que todavía no puede conducir.
- **Ejercicio 2:** el `switch` compara contra los números enteros de la tabla, por lo que una nota con decimales (por ejemplo 5.5) muestra "Número erróneo".
- **Ejercicio 3:** las cadenas vacías o canceladas no se agregan, y si no se ingresó ninguna se informa con un mensaje.

## Tecnologías

- HTML5
- Bootstrap 5.3.9 (por CDN)
- JavaScript