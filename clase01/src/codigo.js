console.log("Hola");

const t = documento.getElementById("titulo");
console.log("Este es nuestro titulo ahora", t.textContent);
t.textContent = "hola DAW2";

console.log("Este es nuestro titulo despues", t.textContent);
//window.setTimeout(() => prompt("Introduce nombre:"), 3000);

const ps = document.getElementsByTagName("p");

console.log("Estos son nuestros parrafos", ps);


const numeros=[2,5,8,10,3];
const duplicados = numeros.map(numero => numero * 2);
console.log(duplicados);

