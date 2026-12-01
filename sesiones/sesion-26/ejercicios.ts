// Sesion 26 - Recorridos de arreglos

// 1. Inventario de una tienda - for...of
const productos: string[] = ["Cuaderno", "Lapiz", "Borrador", "Regla"];
for (const producto of productos) {
    console.log("Producto: " + producto);
}

// 2. Listado de estudiantes - for tradicional
const estudiantes: string[] = ["Ana", "Luis", "Carlos", "Sofia"];
for (let i = 0; i < estudiantes.length; i++) {
    console.log("Numero " + (i + 1) + ": " + estudiantes[i]);
}
// Se suma uno al indice porque la lista para las personas empieza en 1.

// 3. Reporte de calificaciones - forEach
const notas: number[] = [8, 9.5, 7, 10];
notas.forEach(nota => {
    console.log("Calificacion obtenida: " + nota.toFixed(2));
});

// 4. Conteo por condicion
const notasGrupo: number[] = [7, 5, 8, 6, 9, 4];
let aprobados = 0;
for (const nota of notasGrupo) {
    if (nota >= 6) aprobados++;
}
console.log("Estudiantes aprobados: " + aprobados);

// 5. Total de ventas
const ventas: number[] = [2.50, 3.00, 4.25, 5.00];
let totalVentas = 0;
for (const venta of ventas) totalVentas += venta;
console.log("Total recaudado: $" + totalVentas.toFixed(2));

// 6. Comparacion de recorridos
const libros: string[] = ["El principito", "Cien anos de soledad", "Don Quijote"];
console.log("Con for:");
for (let i = 0; i < libros.length; i++) console.log(libros[i]);
console.log("Con for...of:");
for (const libro of libros) console.log(libro);
console.log("Con forEach:");
libros.forEach(libro => console.log(libro));
// for sirve cuando necesito la posicion o controlar el indice.
// for...of es facil cuando solo necesito el valor.
// forEach tambien es claro para ejecutar una accion por cada elemento.
