// EJERCICIO 1: Duplicar números
const numeros = [2, 5, 8, 10, 3];
const duplicados = numeros.map(numero => numero * 2);
console.log(duplicados);

// EJERCICIO 2: Obtener los números pares
const numerosEjercicio2 = [1, 4, 7, 8, 12, 15, 20];
const pares = numerosEjercicio2.filter(num => num % 2 === 0);
console.log(pares);

// EJERCICIO 3: SUMAR TODOS LOS NUMEROS
const numerosEjercicio3 = [10, 20, 30, 40, 50];
const total = numerosEjercicio3.reduce((acumulador, numero) => acumulador + numero, 0);
console.log(total);

// EJERCICIO 4: NOMBRES EN MAYUSCULAS
const nombres = ["Ana", "Pedro", "Lucia", "Marcos"];
const nombresMayusculas = nombres.map(nombre => nombre.toUpperCase());
console.log(nombresMayusculas);

// EJERCICIO 5: PALABRAS LARGAS
const palabras = [
"sol", "ventana", "mesa",
"ordenador", "casa", "teclado"
];
const palabrasLargas = palabras.filter(palabra => palabra.length > 5);
console.log(palabrasLargas);

// EJERCICIO 6: PRIMER NUMERO MAYOR QUE 20 
const numerosEjercicio6 = [5, 12, 18, 25, 30, 8];
const primerMayor = numerosEjercicio6.find(numero => numero > 20);

console.log(primerMayor); // 25

//EJERCICIO 7: COMPROBAR SI HAY NUMEROS NEGATIVOS
const numerosEjercicio7 = [4, 8, 15, -3, 20];
const hayNegativos = numerosEjercicio7.some(numero => numero < 0);

console.log(hayNegativos); // true

//EJERCICIO 8: COMPROBAR SI TODOS HAN APROBADO
const notasEjercicio8 = [7, 8, 5, 9, 4, 6];
const aprobados = notasEjercicio8.some(numero => numero < 5 )

console.log(aprobados); // True






// EJERCICIO 14: CONTAR APARICIONES
const frutas = [
"manzana", "pera", "manzana",
"kiwi", "pera", "manzana"
];



