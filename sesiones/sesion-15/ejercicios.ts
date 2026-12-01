// Sesion 15 - Tipos genericos

// Ejercicio 1
function primerElemento<T>(lista: T[]): T | undefined {
    return lista[0];
}
const nombres: string[] = ["Ana", "Luis", "Carlos"];
const tickets: number[] = [101, 102, 103];
const primerNombre = primerElemento(nombres);
const primerTicket = primerElemento(tickets);
console.log("Primer nombre: ", primerNombre);
console.log("Primer ticket: ", primerTicket);

// Ejercicio 2
function invertirLista<T>(lista: T[]): T[] {
    return [...lista].reverse();
}
const codigos = ["D-101", "D-102", "D-103"];
const montos = [15.5, 20, 8.75];
console.log(invertirLista(codigos));
console.log(invertirLista(montos));
console.log("Lista original: ", codigos);

// Ejercicio 3
function identidad<T>(dato: T): T {
    return dato;
}
console.log(identidad<string>("UNIVO-2026"));
console.log(identidad(12345));
console.log(identidad(true));

// Ejercicio 4
function conservaDatoAny(dato: any): any {
    return dato;
}
function conservaDatoGenerico<T>(dato: T): T {
    return dato;
}
const textoAny = conservaDatoAny("Hola");
const textoGenerico = conservaDatoGenerico("Hola");
console.log(textoAny.toUpperCase());
console.log(textoGenerico.toUpperCase());
// Con any el editor permite operaciones sin comprobar el tipo.
// Con T se conserva el tipo que se recibio y TypeScript puede revisar mejor.
// Las dos funciones devuelven el mismo valor en ejecucion, pero el generico es mas seguro.

// Ejercicio 5
function contarElementos<T>(lista: T[]): string {
    return "Se procesaron " + lista.length + " elementos correctamente";
}
console.log(contarElementos(["A1", "A2", "A3"]));
console.log(contarElementos(["Lapiz", "Cuaderno"]));
console.log(contarElementos([true, false, true]));

// Ejercicio 6
// any deja pasar casi cualquier operacion y puede esconder errores.
// El genérico <T> acepta diferentes tipos pero conserva el tipo de cada dato.
// Por eso el editor puede ayudar con el autocompletado y revisar el codigo antes de ejecutarlo.
