const fruits = ["apple", "banana", "cherry"];

// accede al 2do elemento del array
console.log(fruits[1]); // "banana"

// retorna undefined al querer acceder a un índice que no existe
console.log(fruits[3]); // undefined

// actualiza un elemento asignando un nuevo valor a un índice especifico
fruits[1] = "blueberry";
console.log(fruits); // ["apple", "blueberry", "cherry"]

// agrega un nuevo elemento al array asignando un valor a un índice que todavía no existe
fruits[3] = "date";
console.log(fruits); // ["apple", "banana", "cherry", "date"]
