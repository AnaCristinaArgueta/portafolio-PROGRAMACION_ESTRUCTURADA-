// Sesion 21 - Arreglos tipados

// 1. Declaracion y acceso
const calificaciones: number[] = [8, 9, 7, 10, 8];
console.log("Calificaciones: ", calificaciones);
console.log("Tercera calificacion: " + calificaciones[2]);
console.log("Cantidad: " + calificaciones.length);

const equipo: string[] = ["Ana", "Luis", "Mario", "Sofia"];
console.log("Primero: " + equipo[0]);
console.log("Ultimo: " + equipo[equipo.length - 1]);
console.log("Integrantes: " + equipo.length);
// La tercera posicion usa el indice 2 porque los arreglos comienzan en cero.

// 2. Modificacion y deteccion de errores
const precios: number[] = [1.25, 2.00, 3.50, 4.00];
console.log("Precios originales: ", precios);
precios[1] = 2.25;
console.log("Precios actualizados: ", precios);

const departamentos: string[] = ["San Miguel", "La Union", "Morazan"];
console.log("Acceso en indice 3: ", departamentos[3]); // No existe y devuelve undefined.
console.log("Ultimo departamento: " + departamentos[departamentos.length - 1]);
// Tiene tres elementos y sus indices validos son 0, 1 y 2.

// 3. Tipos y sintaxis
const asistencia: boolean[] = [true, true, false, true, false];
console.log("Asistencia: ", asistencia);
console.log("Lunes: " + asistencia[0]);
console.log("Miercoles: " + asistencia[2]);
console.log("Viernes: " + asistencia[4]);
console.log("Dias registrados: " + asistencia.length);

const municipios1: string[] = ["San Miguel", "Usulutan", "La Union"];
const municipios2: Array<string> = ["San Miguel", "Usulutan", "La Union"];
console.log(municipios1[1]);
console.log(municipios2[1]);
// Las dos formas sirven igual. Me parece mas facil de leer string[].
