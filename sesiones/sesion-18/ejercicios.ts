// Sesion 18 - Funciones recursivas

// Ejercicio 1
function factorial(numero: number): number {
    if (numero < 0 || !Number.isInteger(numero)) {
        throw new Error("El numero debe ser entero y no negativo");
    }
    if (numero === 0 || numero === 1) return 1;
    return numero * factorial(numero - 1);
}
console.log("Factorial de 4: " + factorial(4));
// Seguimiento: 4 * factorial(3), 3 * factorial(2), 2 * factorial(1), resultado 24.

// Ejercicio 2
function ahorro(dias: number): number {
    if (dias < 0 || !Number.isInteger(dias)) throw new Error("Los dias deben ser positivos");
    if (dias === 0) return 0;
    return dias + ahorro(dias - 1);
}
console.log("Ahorro en 5 dias: $" + ahorro(5));

// Ejercicio 3
function fibonacci(posicion: number): number {
    if (posicion < 0 || !Number.isInteger(posicion)) throw new Error("La posicion no puede ser negativa");
    if (posicion === 0) return 0;
    if (posicion === 1) return 1;
    return fibonacci(posicion - 1) + fibonacci(posicion - 2);
}
const cantidad = 7;
const serie: number[] = [];
for (let i = 0; i < cantidad; i++) serie.push(fibonacci(i));
console.log("Primeros terminos: ", serie);
console.log("Termino en posicion 4: " + fibonacci(4));

// Ejercicio 4
function contarCaracteres(texto: string): number {
    if (texto === "") return 0;
    return 1 + contarCaracteres(texto.slice(1));
}
console.log("Cantidad de caracteres: " + contarCaracteres("UNIVO2026"));
// En cada llamada se envia el texto sin el primer caracter hasta que queda vacio.
