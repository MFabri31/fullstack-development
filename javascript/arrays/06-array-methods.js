let str = "hello";

// el metodo split() convierte un string en un array de caracteres individuales
let charArray = str.split("");
console.log(charArray); // ["h", "e", "l", "l", "o"]

let charArray2 = ["h", "e", "l", "l", "o"];

// reverse()invierte el orden de los elementos de un array sin modificarlos.
charArray.reverse();
console.log(charArray2); // ["o", "l", "l", "e", "h"]

let reversedArray = ["o", "l", "l", "e", "h"];

// crea y retorna un nuevo string, concatenando todos los elementos del array.
let reversedString = reversedArray.join("");
console.log(reversedString); // "olleh"
