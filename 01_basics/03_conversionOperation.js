let score = "Aditi"

// console.log(typeof score);
// console.log(typeof (score));

let valueInNumber = Number(score)
// console.log(typeof valueInNumber);
// console.log(valueInNumber);

// "33" => 33
// "33abc" => NaN
//  true => 1; false => 0

let isLoggedIn = 1
let booleanIsLoggedIn = Boolean(isLoggedIn)
// console.log(booleanIsLoggedIn);

// 1 => true; 0 => false
// "" => false
// "hitesh" => true

let someNumber = 77
let stringNumber = String(someNumber)
// console.log(stringNumber);
// console.log(typeof stringNumber);

// *********************** Operations ***********************

let value = 5
let negValue = -value
// console.log(negValue);

// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2**3);
// console.log(3/2);
// console.log(3%2);

let str1 = "Hello"
let str2 = " Aditi!"
let str3 = str1 + str2
// console.log(str3);

// console.log("1" + 2);
// console.log(1 + "2");
// console.log("1" + "2");
// console.log("1" + 2 + 2);
// console.log(1 + 2 + "2");

// console.log( (3+2) * (10/2) );

// console.log(+true); // converts into number, not good practice
// // console.log(true+); // error
// console.log(+"");

let num1, num2, num3

num1 = num2 = num3 = 2 + 2 // NGP

let gameCounter = 100
gameCounter++;

console.log(gameCounter);

// link to study
// https://tc39.es/ecma262/multipage/abstract-operations.html#sec-type-conversion

/*
TYPE CONVERSION & OPERATIONS

1. Number(), String(), Boolean() explicitly convert data types.
2. Invalid number conversions return NaN (Not a Number).
3. NaN has the data type "number".

4. Arithmetic operators:
   + Addition, - Subtraction, * Multiplication
   / Division, % Remainder, ** Exponentiation

5. String concatenation:
   - + joins strings.
   - If a string appears first, subsequent + operations
     perform concatenation.
   - Parentheses control the order of evaluation.

6. Unary + converts a value into a number.
   Example: +"5" = 5

7. Increment (++) increases by 1.
   Decrement (--) decreases by 1.
   - x++ : Post-increment (uses old value first).
   - ++x : Pre-increment (increments first).

8. == compares values with type conversion.
   === compares both value and data type.
*/