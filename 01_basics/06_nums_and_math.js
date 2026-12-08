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

console.log(Math); // write this in console to see all function

console.log(Math.abs(-8)); // makes -ve value +ve

console.log(Math.round(4.7)); // round off
