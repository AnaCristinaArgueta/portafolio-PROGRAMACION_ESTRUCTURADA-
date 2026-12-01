// Sesion 24 - Solicitudes de biblioteca
interface SolicitudPrestamo {
    id: number;
    estudiante: string;
    libro: string;
    categoria: string;
}

// 1. Solicitudes iniciales
const solicitudes: SolicitudPrestamo[] = [
    { id: 1, estudiante: "Ana", libro: "Introduccion a TypeScript", categoria: "Tecnologia" },
    { id: 2, estudiante: "Luis", libro: "Historia de El Salvador", categoria: "Historia" },
    { id: 3, estudiante: "Maria", libro: "Redes de computadoras", categoria: "Tecnologia" }
];
console.log("Lista inicial: ", solicitudes);
const cantidadInicial = solicitudes.length;

// 2. Registrar y atender solicitudes
solicitudes.push({ id: 4, estudiante: "Carlos", libro: "Matematica basica", categoria: "Educacion" });
solicitudes.unshift({ id: 5, estudiante: "Sofia", libro: "Programacion web", categoria: "Tecnologia" });
console.log("Antes de atender: ", solicitudes);
const atendida = solicitudes.shift();
if (atendida !== undefined) {
    console.log("Estudiante atendido: " + atendida.estudiante);
    console.log("Libro: " + atendida.libro);
} else {
    console.log("No hay solicitudes pendientes");
}

// 3. Consultar solicitudes
const encontrada = solicitudes.find(solicitud => solicitud.id === 2);
if (encontrada !== undefined) console.log("Solicitud encontrada: ", encontrada);
else console.log("No existe esa solicitud");
const noEncontrada = solicitudes.find(solicitud => solicitud.id === 99);
if (noEncontrada !== undefined) console.log(noEncontrada);
else console.log("No existe la solicitud con ID 99");
const tecnologia = solicitudes.filter(solicitud => solicitud.categoria === "Tecnologia");
console.log("Solicitudes de Tecnologia: ", tecnologia);

// 4. Comprobar resultados
console.log("Lista final: ", solicitudes);
console.log("Solicitudes pendientes: " + solicitudes.length);
console.log("Cantidad inicial: " + cantidadInicial);
console.log("Cantidad despues del filtro: " + tecnologia.length);
// filter no retiro solicitudes de la lista original. Solo creo otra lista con coincidencias.
