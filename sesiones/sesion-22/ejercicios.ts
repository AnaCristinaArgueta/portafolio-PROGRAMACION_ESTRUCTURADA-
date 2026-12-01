// Sesion 22 - Tuplas en TypeScript

// Ejercicio 1
const coordenadas: [number, number] = [13.4833, -88.1833];
console.log("Latitud: " + coordenadas[0]);
console.log("Longitud: " + coordenadas[1]);
// Una tupla de dos posiciones no permite agregar un tercer dato de otro tipo.
// Si se cambia el orden y se coloca texto, TypeScript marca un error.

// Ejercicio 2
type Matricula = [string, number];
const estudiante: Matricula = ["Maria Lopez", 20];
console.log(estudiante[0] + " tiene " + estudiante[1] + " anos.");

// Ejercicio 3
type LineaCompra = [string, number, number];
function calcularCobro(orden: LineaCompra): void {
    const subtotal = orden[1] * orden[2];
    console.log("Producto: " + orden[0]);
    console.log("Precio: $" + orden[1].toFixed(2));
    console.log("Cantidad: " + orden[2]);
    console.log("Total: $" + subtotal.toFixed(2));
}
const orden: LineaCompra = ["Pupusas revueltas", 0.75, 6];
calcularCobro(orden);

// Ejercicio 4
let respuesta: (string | number)[] = [200, "OK"];
respuesta.push(404); // El arreglo permite agregar otro numero.
respuesta[0] = "OK";
respuesta[1] = 200;
console.log("Arreglo flexible: ", respuesta);
const respuestaCorrecta: [number, string] = [200, "OK"];
console.log("Tupla: ", respuestaCorrecta);
// El arreglo permite agregar datos y cambiar el orden sin avisar del problema.
// La tupla fija el tipo y el orden de cada posicion.

// Ejercicio 5
type Producto = [string, string, number, number];
const inventario: Producto[] = [
    ["H001", "Martillo", 8.50, 4],
    ["H002", "Destornillador", 3.25, 10],
    ["H003", "Alicate", 5.75, 6],
    ["H004", "Serrucho", 12.00, 3]
];
let valorTotal = 0;
for (const producto of inventario) {
    const valor = producto[2] * producto[3];
    valorTotal += valor;
    console.log(producto[0] + " - " + producto[1] + " - Stock: " + producto[3] + " - Valor: $" + valor.toFixed(2));
}
console.log("Valor total del inventario: $" + valorTotal.toFixed(2));

// Ejercicio 6 - Tupla o interface
// Una tupla puede ser sencilla cuando siempre son pocos datos y el orden no cambia.
// Una interface es mas clara para registros grandes porque cada dato tiene un nombre.
interface PagoMunicipal {
    numeroCuenta: string;
    monto: number;
    solvente: boolean;
}
const pago: PagoMunicipal = { numeroCuenta: "CM-100", monto: 25, solvente: true };
console.log(pago);
