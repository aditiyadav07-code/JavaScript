// dynamically type vs statically type- js is dynamically typed
// JavaScript has two categories of data types:
//    - Primitive: String, Number, BigInt, Boolean, Undefined, Null, Symbol.
//    - Non-Primitive: Objects (including Arrays and Functions).


//  Primitive :
//  7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt
const score = 100
const scoreValue = 100.3 // number, no concept of float

const isLoggedIn = false
const outsideTemp = null
let userEmail; // undefined

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

const bigNumber = 12345678910111213n


// Reference (Non primitive) : return type= object (typeof)
// Array, Objects, Functions

const colors = ["yellow", "purple", "pink"]; // array

let myObj = { // object
    name : "Aditi",
    age : 19,
}

const myFunction = function() { // function
    console.log("Hello World!");
}

console.log(typeof myFunction);
console.log(typeof anotherId);


/*
IMPORTANT NOTES

1. typeof returns the data type of a value.

2. typeof results:

   String       => "string"
   Number       => "number"
   Boolean      => "boolean"
   null         => "object" (JavaScript historical bug)
   undefined    => "undefined"
   Symbol       => "symbol"
   BigInt       => "bigint"

   Array        => "object"
   Object       => "object"
   Function     => "function"

3. Arrays and objects are both non-primitive data types.
   Arrays are a special type of object.

4. Primitive values are copied by value.
   Objects, arrays and functions are assigned by reference.

5. Use Array.isArray() to check whether a value is an array.
   typeof [] returns "object".
*/