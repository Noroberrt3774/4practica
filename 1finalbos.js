// Tradicional
function esPar(numero) {
    if (numero % 2 === 0) {
        return "El número es PAR";
    } else {
        return "El número es IMPAR";
    }
}
// anonima
const factorial = function(n) {
    let resultado = 1;
    for (let i = 1; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
};

// arrow
const sumarArray = (numeros) => {
    let suma = 0;
    for (let i = 0; i < numeros.length; i++) {
        suma += numeros[i];
    }
    return suma;
};

// tipos
function cuadradoTradicional(n) {
    return n * n;
}

const cuadradoAnonima = function(n) {
    return n * n;
};

const cuadradoArrow = (n) => n * n;

// conbinaciones
function funcionTradicional(valor) {

    const funcionAnonima = function(num) {

        const funcionArrow = (x) => x * 2;

        return funcionArrow(num);
    };

    return funcionAnonima(valor);
}



let numeroPar = parseInt(prompt("Ingresa un número para saber si es par o impar:"));
console.log(esPar(numeroPar));

let numeroFactorial = parseInt(prompt("Ingresa un número para calcular su factorial:"));
console.log("Factorial:", factorial(numeroFactorial));

let cantidad = parseInt(prompt("¿Cuántos números quieres ingresar para el arreglo?"));
let arreglo = [];

for (let i = 0; i < cantidad; i++) {
    let num = parseInt(prompt("Ingresa el número " + (i + 1)));
    arreglo.push(num);
}

console.log("Suma del arreglo:", sumarArray(arreglo));


let numeroCuadrado = parseInt(prompt("Ingresa un número para calcular su cuadrado:"));

console.log("Cuadrado tradicional:", cuadradoTradicional(numeroCuadrado));
console.log("Cuadrado anónima:", cuadradoAnonima(numeroCuadrado));
console.log("Cuadrado arrow:", cuadradoArrow(numeroCuadrado));

let numeroCombinacion = parseInt(prompt("Ingresa un número para la combinación de funciones:"));
console.log("Resultado combinación:", funcionTradicional(numeroCombinacion));