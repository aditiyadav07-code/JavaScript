// console.log(2 > 5);
// console.log(2 < 5);
// console.log(2 >= 5);
// console.log(2 <= 5);
// console.log(2 == 5);
// console.log(2 != 5);

console.log("2" > 1);
console.log("02" > 1);

console.log("");

// we mostly avoid these types of comparisons
console.log(null > 0);
console.log(null == 0);
console.log(null <= 0);
/**
the reason: an equality check == and comparisons <, >, <=, >=,
work differently.
Comparisons convert null into a number, treating it as 0.
 **/

console.log(undefined == 0);
console.log(undefined > 0);
console.log(undefined < 0);

// === strict check, checks value as well as datatype
// doesnt converts it to number
console.log("2" === 2);