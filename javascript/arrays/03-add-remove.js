// Hay 4 principales métodos para agregar y eliminar elementos al comienzo y final de un array: push(), pop(), shift(), and unshift().

const fruits = ["apple", "banana"];

// el método push() agrega uno o más elementos al final del array. El valor que retorna es la nueva longitud del array
const newLength = fruits.push("orange");

console.log(newLength); // 3
console.log(fruits); // ["apple", "banana", "orange"];

// Es posible agregar elementos a un array declarado mediante const, porque se crea una referencia al array. El array por si mismo es mutable y puede ser modificado, pero no reasignado con un nuevo valor en la constante fruits.

fruits = ["This", "will", "not", "work"];
console.log(fruits); // Uncaught TypeError: Assignment to constant variable.

// el método pop() elimina y retorna el úlitmo elemento.
let lastFruit = fruits.pop();
console.log(fruits); // ["apple", "banana"]
console.log(lastFruit); // "orange"

// el método unshift() agrega un elemento al inicio del array y retorna la nueva longitud del array.

let numbers = [2, 3];
let newLengthNumbers = numbers.unshift(1);
console.log(numbers); // [1, 2, 3]
console.log(newLengthNumbers); // 3

// el método shift() elimina y retorna el primer elemento.
let colors = ["red", "green", "blue"];
let firstColor = colors.shift();
console.log(colors); // ["green", "blue"]
console.log(firstColor); // "red"
