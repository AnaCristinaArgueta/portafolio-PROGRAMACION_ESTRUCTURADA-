// Sesion 10 - Funciones

// Ejercicio 1
function calcularAreaRectangulo(largo: number, ancho: number): number {
    return largo * ancho;
}
console.log("Area del primer espacio:", calcularAreaRectangulo(5, 4), "m2");
console.log("Area del segundo espacio:", calcularAreaRectangulo(8, 3), "m2");

// Ejercicio 2
const esNumeroPar = (numero: number): boolean => numero % 2 === 0;
const numeros = [2, 5, 8, 11];
numeros.forEach((numero) => {
    if (esNumeroPar(numero)) {
        console.log(numero + " es par");
    } else {
        console.log(numero + " es impar");
    }
});

// Ejercicio 3
function darBienvenida(nombre: string): void {
    console.log("Bienvenidos al evento universitario");
    console.log("Participante: " + nombre);
    console.log("Gracias por asistir");
}
darBienvenida("Ana");
darBienvenida("Carlos");
darBienvenida("Maria");

// Ejercicio 4
function saludoPersonalizado(nombre: string): string {
    return "Hola " + nombre + ", bienvenido a la Universidad de Oriente";
}
const saludo1 = saludoPersonalizado("Luis");
const saludo2 = saludoPersonalizado("Sofia");
console.log(saludo1);
console.log(saludo2);

// Ejercicio 5
function mostrarInstrucciones(): void {
    console.log("Antes de iniciar, revise los datos que va a ingresar.");
}
mostrarInstrucciones();

// Ejercicio 6
// No se incluyo el codigo de ventas de la sesion anterior en esta plantilla.
// Este ejemplo muestra una forma sencilla de separar las tareas.
function mostrarEncabezado(): void {
    console.log(" SISTEMA DE REGISTRO DE VENTAS ");
}
function convertirPrecio(texto: string): number {
    const precio = Number(texto);
    if (isNaN(precio) || precio < 0) {
        return 0;
    }
    return precio;
}
function clasificarCliente(tipo: string): string {
    if (tipo.toLowerCase() === "frecuente") {
        return "Cliente frecuente";
    }
    return "Cliente regular";
}
function calcularTotal(precio: number, cantidad: number): number {
    return precio * cantidad;
}
function mostrarResumen(tipo: string, precio: number, cantidad: number, total: number): void {
    console.log("Tipo de cliente: " + tipo);
    console.log("Precio: $" + precio.toFixed(2));
    console.log("Cantidad: " + cantidad);
    console.log("Total: $" + total.toFixed(2));
}
mostrarEncabezado();
const precioVenta = convertirPrecio("12.50");
const tipoCliente = clasificarCliente("frecuente");
const totalVenta = calcularTotal(precioVenta, 3);
mostrarResumen(tipoCliente, precioVenta, 3, totalVenta);
