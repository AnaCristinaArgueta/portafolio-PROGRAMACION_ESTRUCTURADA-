// Sesion 16 - Paso por valor y por referencia

// Ejercicio 1
function duplicarPrecio(precio: number): void {
    precio = precio * 2;
    console.log("Precio dentro de la funcion: $" + precio.toFixed(2));
}
let precioOriginal = 10;
console.log("Antes: $" + precioOriginal.toFixed(2));
duplicarPrecio(precioOriginal);
console.log("Despues: $" + precioOriginal.toFixed(2));
// La variable original sigue valiendo 10 porque se envio una copia del numero.

// Ejercicio 2
const presentes: string[] = ["Ana", "Carlos", "Mario"];
function agregarEstudiante(lista: string[]): void {
    lista.push("Sofia");
}
console.log("Antes: ", presentes);
agregarEstudiante(presentes);
console.log("Despues: ", presentes);
// Ahora tiene cuatro elementos porque se modifico el mismo arreglo.

// Ejercicio 5 - Funcion con efecto y funcion que conserva el original
const precios: number[] = [1.25, 2.50, 3.00];
function aumentarDirecto(lista: number[]): void {
    for (let i = 0; i < lista.length; i++) {
        lista[i] = lista[i] + 0.25;
    }
}
function obtenerPreciosAumentados(lista: number[]): number[] {
    const copia = [...lista];
    for (let i = 0; i < copia.length; i++) {
        copia[i] = copia[i] + 0.25;
    }
    return copia;
}
const preciosOriginales = [...precios];
aumentarDirecto(precios);
console.log("Arreglo modificado: ", precios);
const nuevosPrecios = obtenerPreciosAumentados(preciosOriginales);
console.log("Arreglo original conservado: ", preciosOriginales);
console.log("Nueva lista: ", nuevosPrecios);
// La primera funcion cambia el arreglo recibido. La segunda usa una copia con [...lista].
// Usaria la primera cuando si necesito actualizar el inventario y la segunda para comparar precios.
