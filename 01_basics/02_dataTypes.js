"use strict"; // treats all JS code as newer version

// alert(3 + 3) // we are using nodejs, not browser

console.log(3 +
    5) // code readability should be high

console.log("Aditi");

let name = "Aditi"
let age = 19
let isLoggedIn = false
let state;

// number => 2 to power 53
// bigint
// string => ""
// boolean => true/false
// null => standalone value
// undefined => 
// symbol => unique const id1 = Symbol("123"); const id2 = Symbol("123");
// console.log(id1 === id2); // false as Every Symbol() call returns a unique value

// Object 
console.log(typeof age); // number
console.log(typeof "Aditi"); // string
console.log(typeof undefined); // unndefined
console.log(typeof null); // object

/*
JAVASCRIPT DATA TYPES

1. "use strict":
   - Enables strict mode.
   - Helps catch common coding mistakes and prevents certain unsafe practices.

2. JavaScript is case-sensitive.
   Example: `name` and `Name` are different variables.

3. JavaScript has two categories of data types:
   - Primitive: String, Number, BigInt, Boolean, Undefined, Null, Symbol.
   - Non-Primitive: Objects (including Arrays and Functions).

4. Number:
   - Supports both integers and decimal values.
   - Maximum safe integer: 2^53 - 1.

5. BigInt:
   - Used for integers larger than the Number safe integer limit.
   - Example: 12345678901234567890n

6. String:
   - Represents text.
   - Can use single quotes (' '), double quotes (" ") or backticks (` `).

7. Null vs Undefined:
   - null: Intentional absence of a value.
   - undefined: A variable declared but not assigned a value.

8. typeof:
   - Returns the data type of a value.
   - typeof null returns "object" (a historical JavaScript behaviour).
   - typeof undefined returns "undefined".
   - typeof an array also returns "object".

9. Node.js vs Browser:
   - alert() and other browser-specific functions are not directly available in Node.js.
   - console.log() works in both environments.
*/