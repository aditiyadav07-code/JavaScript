// Array specific loops --

// ["", "", ""] -> strings in array
// [{}, {}, {}] -> objects in array

// common scenario -> you'd get many objects in an array and in each iteration, you'll have to get some values out of it

// for of --
// Unlike a standard for loop that tracks an index, for...of gives you the actual item on each pass.

// syntax -            //iterable
// for (const element of object) {
//     // code block to be executed
// } 

// here object means on what thing the loop must work on
// iterable => object/ array/ string/ number

const arr = [1, 2, 3, 4, 5];

for(const num of arr) {
    console.log(num); // no declaration and increment/decrement
}

const greetings = "Hello World!"

for(const greet of greetings) {   // can use i and j
    console.log(`Each char is: ${greet}`);
}


// Map (object) --
// The Map object holds key-value pairs and remembers the original insertion order of the keys.

const map = new Map();

map.set("IN", "India");
map.set("USA", "United States of America");
map.set("Fr", "France");
map.set("IN", "India"); // same pair won't be repeated

// map is known for unique values, they would be unique and they follow the order in which the values are set

console.log(map);

const myMap = new Map();   // Create a new Map

myMap.set('name', 'GFG');  // 1. set(key, value)
myMap.set('age', 25);
myMap.set(1, 'One'); 

console.log(myMap);

console.log(myMap.get('name'));   // 2. get(key)

console.log(myMap.has('name'));   // 3. has(key)

myMap.delete('age');    // 4. delete(key)

console.log(myMap);
console.log(myMap.size); 


// for of loop on map --

for(const key of map) {
    console.log(key);   // you'll get all key-value pairs in array
}

for (const [key, value] of map) {
    console.log(key, ":-", value);  // destructures array
    
}


// for of loop on object --
const myObject = {
    game1 : "sudoku",
    game2 : "ludo"
}

for (const [key, value] of myObject) {   // Error: myObject is not iterable
    console.log(key, ":-", value);  // won't work
}

// maps are iterable, to iterate objects, there are different methods than above


/*
IMPORTANT NOTES

*1. for...of works with iterable values like arrays, strings and Maps.
   Plain objects are not directly iterable.

2. Map vs Object:
   - Map allows keys of any data type.
   - Object keys are strings or Symbols.
   - Map has a built-in size property.

3. Map methods:
   - clear() : Removes all entries.
   - keys()  : Returns all keys.
   - values(): Returns all values.
   - entries(): Returns all key-value pairs.

4. Map keys are unique. Setting an existing key updates its value.
*/