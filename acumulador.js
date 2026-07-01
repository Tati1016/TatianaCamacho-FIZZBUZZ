// Promedio de ventas

let ventas = [120000, 95000, 150000, 80000, 200000];

let acumulador = 0;

for (let i = 0; i < ventas.length; i++) {
    acumulador = acumulador + ventas[i];
}

let promedio = acumulador / ventas.length;

console.log(`La suma total de las ventas es: ${acumulador}`);
console.log(`El promedio de las ventas es: ${promedio}`);