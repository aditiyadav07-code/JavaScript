// Array specific loops --

// ["", "", ""] -> strings in array
// [{}, {}, {}] -> objects in array

// common scenario -> you'd get many objects in an array and in each iteration, you'll have to get some values out of it

// for of --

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


// Maps --
