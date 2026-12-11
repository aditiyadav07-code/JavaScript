// two types of memory is JS=> stack and heap memory
// Stack (used in primitive) | Heap (used in non-primitive)

// Stack
let myName = "Aditi"

let notMyName = myName
notMyName = "Aryan"

console.log(myName);
console.log(notMyName);


// Heap
let userOne = {
    email : "user@gmail.com",
    upi : "user@ybl"
}

let userTwo = userOne

userTwo.email = "aditi@gmail.com"

console.log(userOne.email);
console.log(userTwo.email);

/*
STACK:
- Stores primitive values.
- Assignment creates an independent copy.
- Changing one variable doesn't affect the other.

HEAP:
- Stores objects, arrays and functions.
- Variables hold references to heap objects.
- Assignment copies the reference, not the object.
- Changes through one reference affect the same object.

Remember:
Primitive = Copy by Value
Non-Primitive = Copy by Reference
*/