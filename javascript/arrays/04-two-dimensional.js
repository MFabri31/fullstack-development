// array unidimensional
let fruits = ["apple", "banana", "cherry", "date"];
console.log(fruits[2]); // "cherry"

// Array bidimensional es escencialmente un array de arrays. utilizado para representar datos que tienen una estructura natural en forma de cuadrícula, como un tablero de ajedrez, una hoja de cálculo o los píxeles de una imagen.
let chessboard = [
  ["R", "N", "B", "Q", "K", "B", "N", "R"],
  ["P", "P", "P", "P", "P", "P", "P", "P"],
  [" ", " ", " ", " ", " ", " ", " ", " "],
  [" ", " ", " ", " ", " ", " ", " ", " "],
  [" ", " ", " ", " ", " ", " ", " ", " "],
  [" ", " ", " ", " ", " ", " ", " ", " "],
  ["p", "p", "p", "p", "p", "p", "p", "p"],
  ["r", "n", "b", "q", "k", "b", "n", "r"],
];

// Para acceder a la reina (Q) de la fila superior, utilizamos dos índices: [0][3]. El primer índice, 0, selecciona la primera fila, y el segundo índice, 3, selecciona la cuarta columna de esa fila.
console.log(chessboard[0][3]); // "Q"s
