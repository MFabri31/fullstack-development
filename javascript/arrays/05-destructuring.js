// el destructuring permite extraer valores de un array y asignarlos a variables independientes de forma rápida, limpia y legible.

let fruits = ["apple", "banana", "orange"];

let [first, second, third] = fruits;

console.log(first); // "apple"
console.log(second); // "banana"
console.log(third); // "orange"

// asignando valores sin usar destrucuring.
const zero = fruits[0];
const two = fruits[1];
const three = fruits[2];

console.log(zero); // "apple"
console.log(two); // "banana"
console.log(three); // "orange"

// el desctructuring también permite saltearse elementos usando comas
let colors = ["red", "green", "blue", "yellow"];
let [firstColor, , thirdColor] = colors;

console.log(firstColor); // "red"
console.log(thirdColor); // "blue"

// Si el array tiene menos elementos que las variables a las que se intenta asignar valores, se puede proporcionar valores por defecto:

let numbers = [1, 2];
let [a, b, c = 3] = numbers;

console.log(a); // 1
console.log(b); // 2
console.log(c); // 3

// la sintaxis rest permite capturar los elementos restantes de un array que no se han desestructurado en un nuevo array.

let fruits2 = ["apple", "banana", "orange", "mango", "kiwi"];
let [firstFruit2, secondFruit2, ...rest] = fruits2;

console.log(firstFruit2); // "apple"
console.log(secondFruit2); // "banana"
console.log(rest); // ["orange", "mango", "kiwi"]
