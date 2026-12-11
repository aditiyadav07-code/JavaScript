const score = 500 // automatically defined Number datatype

// using object -> it only gets a number : use new keyword
const balance = new Number(100)
console.log(balance);

//various methods/function of Number prototype : 
// mostly converts numbers => to____

console.log(balance.toString()); // converts number into string

console.log(balance.toString().length); // now we can apply string methods as well

console.log(balance.toFixed(2)); // provides number of digits after decimal + returns a string representing a number

const otherNumber = 178.976

console.log(otherNumber.toPrecision(3)); // rounds off & provides a 3 digits number only + returns a string representing a number
console.log(otherNumber.toPrecision(2));
console.log(otherNumber.toPrecision(5));

const hundreds = 1000000
console.log(hundreds.toLocaleString()) // converts number into string using locale
// default : US standards, can change
console.log(hundreds.toLocaleString('en-IN'))

console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);
console.log(Number.MAX_SAFE_INTEGER);


// +++++++++++++ Maths +++++++++++++++++++++++++++++

console.log(Math); // write this in console to see all functions/methods

console.log(Math.abs(-8)); // makes -ve value +ve

console.log(Math.round(4.7)); // round off

console.log(Math.ceil(4.7)); // Rounds a number UP to the nearest integer

console.log(Math.floor(4.7)); // Rounds a number DOWN to the nearest integer

console.log(Math.max(4, 8, 2, 3));

console.log(Math.min(4, 8, 2, 3));

// frequently used -
console.log(Math.random()); // gives a random number bw 0 and 1

console.log((Math.random()*10) + 1); // *10 to get values bw 1 & 9
// +1 to avoid getting 0

console.log(Math.floor(Math.random()*10) + 1); // we usually round a number DOWN to the nearest integer

// generic syntax/formula -
const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min);
// max - min => get range => + 1 to avoid getting 0 => + min to set starting no.

/*
IMPORTANT NUMBER & MATH NOTES

1. Number.isInteger(value): Checks whether a value is an integer.
2. Number.isNaN(value): Checks whether a value is NaN.
3. Math.trunc(): Removes decimal digits without rounding.
4. Math.sqrt(): Returns the square root.
5. Math.pow(base, exponent): Returns base raised to a power.
6. Math.random() returns a value >= 0 and < 1.

IMPORTANT:
- toFixed() and toPrecision() return strings.
- Number.MAX_SAFE_INTEGER = 2^53 - 1.
- Number.MIN_SAFE_INTEGER = -(2^53 - 1).
*/