// Sesion 12 - Parametros rest tipados

// Ejercicio 1
function sumarCalificaciones(...calificaciones: number[]): number {
    let suma = 0;
    for (const nota of calificaciones) {
        suma += nota;
    }
    return suma;
}
console.log(sumarCalificaciones(8, 9));
console.log(sumarCalificaciones(7, 8, 9));
console.log(sumarCalificaciones(6, 7, 8, 9));

// Ejercicio 2
function calcularPromedio(...notas: number[]): number {
    if (notas.length === 0) {
        return 0;
    }
    let suma = 0;
    for (const nota of notas) suma += nota;
    return suma / notas.length;
}
console.log("Promedio: " + calcularPromedio(8, 9, 10).toFixed(2));
console.log("Sin notas: " + calcularPromedio());

// Ejercicio 3
function registrarTelefonos(nombre: string, ...telefonos: string[]): void {
    console.log("Estudiante: " + nombre);
    if (telefonos.length === 0) console.log("No registro telefonos");
    telefonos.forEach((telefono, indice) => console.log((indice + 1) + ". " + telefono));
}
registrarTelefonos("Ana", "2222-1111");
registrarTelefonos("Luis", "2222-3333", "7777-1111");
registrarTelefonos("Sofia", "2222-4444", "7777-2222", "7888-3333");

// Ejercicio 4
function mayorValor(...valores: number[]): number | undefined {
    if (valores.length === 0) return undefined;
    let mayor = valores[0];
    for (const valor of valores) {
        if (valor > mayor) mayor = valor;
    }
    return mayor;
}
console.log("Mayor venta: ", mayorValor(25, 80, 45, 100));
const sinValores = mayorValor();
if (sinValores === undefined) console.log("No se recibieron valores");

// Ejercicio 5
function construirMensaje(...partes: string[]): string {
    return partes.join(" ");
}
console.log(construirMensaje("Buenos dias", "su tramite", "esta listo"));

// Ejercicio 6
function sumarArreglo(numeros: number[]): number {
    let suma = 0;
    for (const numero of numeros) suma += numero;
    return suma;
}
function sumarRest(...numeros: number[]): number {
    let suma = 0;
    for (const numero of numeros) suma += numero;
    return suma;
}
const datos = [2, 4, 6];
console.log("Con arreglo: " + sumarArreglo(datos)); // Se envia el arreglo entre corchetes.
console.log("Con rest: " + sumarRest(2, 4, 6)); // Se envian los numeros separados.
console.log("Con propagacion: " + sumarRest(...datos)); // ... separa los elementos del arreglo.
