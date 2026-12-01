// Sesion 23 - Metodos comunes de arreglos

// Ejercicio 1 - Inventario y pedidos
interface Producto {
    id: number;
    nombre: string;
    precio: number;
    stock: number;
    categoria: string;
}
interface ItemCarrito {
    productoId: number;
    cantidad: number;
}
let catalogo: Producto[] = [
    { id: 1, nombre: "Teclado", precio: 15, stock: 8, categoria: "Computo" },
    { id: 2, nombre: "Mouse", precio: 8, stock: 10, categoria: "Computo" },
    { id: 3, nombre: "Cuaderno", precio: 2, stock: 20, categoria: "Papeleria" }
];
catalogo.push({ id: 4, nombre: "Memoria USB", precio: 10, stock: 5, categoria: "Computo" });
console.log("Productos con stock: ", catalogo.filter(p => p.stock > 0));
function buscarProducto(id: number): Producto | undefined {
    return catalogo.find(p => p.id === id);
}
const carrito: ItemCarrito[] = [{ productoId: 1, cantidad: 2 }, { productoId: 3, cantidad: 3 }];
const detalle = carrito.map(item => {
    const producto = buscarProducto(item.productoId);
    if (producto === undefined) return { nombre: "No encontrado", cantidad: item.cantidad, subtotal: 0 };
    return { nombre: producto.nombre, cantidad: item.cantidad, subtotal: producto.precio * item.cantidad };
});
const total = detalle.reduce((suma, item) => suma + item.subtotal, 0);
carrito.forEach(item => {
    const producto = buscarProducto(item.productoId);
    if (producto !== undefined && producto.stock >= item.cantidad) producto.stock -= item.cantidad;
});
console.log("Detalle: ", detalle);
console.log("Total: $" + total.toFixed(2));
console.log("Inventario actualizado: ", catalogo);

// Ejercicio 2 - Turnos de pacientes
interface Paciente { id: number; nombre: string; motivo: string; }
let pacientes: Paciente[] = [
    { id: 1, nombre: "Ana", motivo: "Consulta general" },
    { id: 2, nombre: "Luis", motivo: "Dolor de cabeza" },
    { id: 3, nombre: "Mario", motivo: "Revision" },
    { id: 4, nombre: "Sofia", motivo: "Consulta" }
];
pacientes.push({ id: 5, nombre: "Carlos", motivo: "Gripe" });
pacientes.unshift({ id: 6, nombre: "Elena", motivo: "Emergencia" });
const atendido = pacientes.shift();
if (atendido !== undefined) console.log("Atendido: " + atendido.nombre);
const cancelado = pacientes.pop();
if (cancelado !== undefined) console.log("Cancelado: " + cancelado.nombre);
pacientes.splice(1, 0, { id: 7, nombre: "Rosa", motivo: "Preferencial" });
pacientes.splice(2, 1);
const proximos = pacientes.slice(0, 2);
console.log("Proximos pacientes: ", proximos);
console.log("Cola completa: ", pacientes);

// Ejercicio 3 - Inscripciones a talleres
interface Taller { id: number; nombre: string; costo: number; cupos: number; }
interface Inscripcion { tallerId: number; participantes: number; }
const talleres: Taller[] = [
    { id: 1, nombre: "Programacion", costo: 15, cupos: 10 },
    { id: 2, nombre: "Robotica", costo: 20, cupos: 0 },
    { id: 3, nombre: "Ingles", costo: 12, cupos: 8 },
    { id: 4, nombre: "Diseno", costo: 10, cupos: 5 }
];
talleres.push({ id: 5, nombre: "Redes", costo: 18, cupos: 6 });
console.log("Talleres disponibles: ", talleres.filter(t => t.cupos > 0));
function buscarTaller(id: number): Taller | undefined { return talleres.find(t => t.id === id); }
const inscripciones: Inscripcion[] = [{ tallerId: 1, participantes: 2 }, { tallerId: 3, participantes: 3 }];
const resumen = inscripciones.map(inscripcion => {
    const taller = buscarTaller(inscripcion.tallerId);
    if (taller === undefined) return { nombre: "No encontrado", participantes: inscripcion.participantes, subtotal: 0 };
    return { nombre: taller.nombre, participantes: inscripcion.participantes, subtotal: taller.costo * inscripcion.participantes };
});
const totalTalleres = resumen.reduce((suma, item) => suma + item.subtotal, 0);
inscripciones.forEach(inscripcion => {
    const taller = buscarTaller(inscripcion.tallerId);
    if (taller !== undefined && taller.cupos >= inscripcion.participantes) taller.cupos -= inscripcion.participantes;
});
console.log("Resumen: ", resumen);
console.log("Total: $" + totalTalleres.toFixed(2));
console.log("Cupos restantes: ", talleres);

// Ejercicio 4 - Solicitudes de soporte
interface Solicitud { id: number; estudiante: string; problema: string; }
let solicitudes: Solicitud[] = [
    { id: 1, estudiante: "Ana", problema: "No inicia la computadora" },
    { id: 2, estudiante: "Luis", problema: "No tiene internet" },
    { id: 3, estudiante: "Mario", problema: "Falla el teclado" },
    { id: 4, estudiante: "Sofia", problema: "No abre el programa" }
];
solicitudes.push({ id: 5, estudiante: "Carlos", problema: "Impresora" });
solicitudes.unshift({ id: 6, estudiante: "Elena", problema: "Equipo apagado" });
const primeraSolicitud = solicitudes.shift();
if (primeraSolicitud !== undefined) console.log("Atendida: " + primeraSolicitud.estudiante);
const ultimaSolicitud = solicitudes.pop();
if (ultimaSolicitud !== undefined) console.log("Retirada: " + ultimaSolicitud.estudiante);
solicitudes.splice(1, 0, { id: 7, estudiante: "Rosa", problema: "Acceso urgente" });
solicitudes.splice(3, 1);
const siguientes = solicitudes.slice(0, 2);
console.log("Proximas solicitudes: ", siguientes);
console.log("Todas las solicitudes: ", solicitudes);
// push, unshift, shift, pop y splice cambian el arreglo original.
// slice crea una copia de una parte y no cambia la lista original.
