// Truthy values act like true in a condition; falsy values act like false

// In JavaScript, truthy and falsy values determine how non-boolean data types evaluate to true or false when placed inside a boolean context (such as an if statement, a while loop, or logical operators).

// Falsy values: false, 0, -0, 0n (Bg int), "", null, undefined, NaN

// Everything else is truthy, including "0", "false", [], {} and function(){} (empty function)

const userEmail = [] // truthy

if (userEmail) {
    console.log("Got user email");
} else {
    console.log("Don't have user email");
}

// All values are truthy unless they are defined as falsy. That is, all values are truthy except false, 0, -0, 0n, "", null, undefined, NaN, and document.all.


if (userEmail.length === 0) { // true
    console.log("Array is empty");
}

const emptyObj = {}

if (Object.keys(emptyObj).length === 0) { // true
    console.log("Object is empty");
} // Object.keys() gives arrays of keys of objects

// false == 0 , false == '' , 0 == '' -> all true


// Nullish Coalescing Operator (??): null, undefined
// ?? returns the value on the right only if the value on the left is null or undefined. Otherwise, it returns the left value.

// Unlike ||, which uses the right value for any falsy left value (0, "", false, or NaN), ?? keeps those values.

let val1;
// val1 = 5 ?? 10  // 5

// val1 = null ?? 10 // 10

// val1 = undefined ?? 15  // 15

val1 = null ?? 10 ?? 20 // 10 , wont use this more than above

console.log(val1);


// Terniary Operator (almost like if-else short syntax)

// condition ? true : false

const iceTeaPrice = 100

iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80");