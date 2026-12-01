// Sesion 11 - Parametros opcionales y valores por defecto

// Ejercicio 1
function saludarEstudiante(nombre: string, apellido?: string): string {
    if (apellido !== undefined) {
        return "Hola " + nombre + " " + apellido;
    }
    return "Hola " + nombre;
}
console.log(saludarEstudiante("Ana", "Lopez"));
console.log(saludarEstudiante("Carlos"));

// Ejercicio 2
function calcularDescuento(precio: number, porcentaje: number = 10): number {
    return precio - (precio * porcentaje / 100);
}
console.log("Con descuento normal: $" + calcularDescuento(50).toFixed(2));
console.log("Con descuento especial: $" + calcularDescuento(50, 15).toFixed(2));

// Ejercicio 3
function registrarEstudiante(nombre: string, carrera: string = "Ingenieria en Desarrollo de Software"): void {
    console.log(nombre + " estudia " + carrera);
}
registrarEstudiante("Maria");
registrarEstudiante("Jose", "Administracion de Empresas");

// Ejercicio 4
function precioFinal(precio: number, impuesto?: number): number {
    if (impuesto === undefined) {
        return precio;
    }
    return precio + (precio * impuesto / 100);
}
console.log("Sin impuesto: $" + precioFinal(20).toFixed(2));
console.log("Con impuesto: $" + precioFinal(20, 13).toFixed(2));

// Ejercicio 5
function buscarCurso(texto: string, limite: number = 5): void {
    console.log("Buscando: " + texto);
    console.log("Maximo de resultados: " + limite);
}
buscarCurso("Programacion");
buscarCurso("Base de datos", 3);
