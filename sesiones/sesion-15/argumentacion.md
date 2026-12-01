# Sesion 15 - Argumentacion

Usar `any` puede parecer mas facil porque acepta diferentes datos, pero tambien hace que TypeScript deje de revisar muchas cosas. Por ejemplo, una variable con `any` puede recibir un texto y despues intentar usar una funcion que no existe. Ese error puede pasar sin que el editor lo avise antes de ejecutar.

En cambio, con los genericos se puede trabajar con varios tipos sin perder la informacion de cada uno. Esto ayuda a detectar errores, tener mejor autocompletado y reutilizar funciones. Por eso considero que `<T>` es una mejor opcion cuando queremos que el codigo sea flexible y al mismo tiempo seguro.
