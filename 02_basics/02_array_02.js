const marvel_heros = ["thor", "ironman", "spiderman"]

const dc_heros = ["superman", "flash", "batman"]

// marvel_heros.push(dc_heros)

// console.log(marvel_heros); // pushes dc array as a whole one element onto marvel
// console.log(marvel_heros[3][1]); // NGP
// OUTPUT : [ 'thor', 'ironman', 'spiderman', [ 'superman', 'flash', 'batman' ] ]
// flash


// you can use concat as well instead of push -

const allHeros = marvel_heros.concat(dc_heros)

// Combines two or more arrays. This method returns a new array without modifying any existing arrays.
// hence using new array to store combination of arrays unlike push

// console.log(allHeros); 
// shows combined array with individual elements separately of added array unlike push

// even easier than concat is to i.e. spread operator -
// mostly preferred in code -
const allNewHeros = [...marvel_heros, ...dc_heros] // makes elements if both array individual element
console.log(allNewHeros);

// you'll use these rarely but still -

const anotherArray = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const usableAnotherArray = anotherArray.flat(Infinity)
// Infinity => automatically assigns depth of array, shouldn't use it, exact depth of array to be used is preferred
console.log(usableAnotherArray);


// frequently used for data scrapping

console.log(Array.isArray("Aditi")); // check if array or not => gives true/false

console.log(Array.from("Aditi")) // converts given data(string) into array

console.log(Array.from({name : "Aditi"})) // converts given data(string) into array
// gives an empty array here for some reasons


// to convert multiple different variables value into an array -
let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));

/*
SHALLOW COPY vs DEEP COPY

1. Shallow Copy:
   - Copies only the first level.
   - Nested objects still share the same reference.
   - Changes to nested data affect both copies.

2. Deep Copy:
   - Copies all levels, including nested objects.
   - Changes in one copy don't affect the other.

Example:
const copy = [...original]; // Shallow copy
const deepCopy = structuredClone(original); // Deep copy
*/