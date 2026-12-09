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

