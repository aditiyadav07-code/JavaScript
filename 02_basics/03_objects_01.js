// if we declare as literals then singleton is not made
// we made using constructor, then surely singleton is made => Object.create

// singleton

const mySym = Symbol("key1")

// object literals
const user = {  // object is defined/declared
    name : "Aditi", // here, name is treated as a string automatically => "name"

    "full name" : "Aditi Yadav", // this can't be accessed using (.) user.full name

    [mySym] : "myKey1", // [] are used for symbol, accessible only by [] way

    age : 19,
    location : "Mumbai",
    email : "aditi@gmail.com",
    isLoggedIn : false,
    lastLoggedIn : ["Mon", "Sat"]
}

// To Access object values -

console.log(user.email); // one way to access

console.log(user["email"]); // another way to access

// console.log(user.full name); // can't access

console.log(user["full name"]);

console.log(user[mySym]); // to access symbol, no " "

// To Change object values -
user.email = "aditi@google.com" // overrides value

console.log(user["email"]);

// To Freeze object values so it can't be changed -
// Object.freeze(user)

user.email = "aditi@gmail.com" // no change to email
console.log(user)

// function object => adding a greeting to the object which involves function 

user.greeting = function() {
    console.log("Hello JS user!");
}

console.log(user.greeting); // gives [Function (anonymous)] i.e. reference and is not executed and undefined

console.log(user.greeting()); // gives right o/p, () is neccessary

user.greetingTwo = function() {
    console.log(`Hello JS user, ${this.name}!`); // ``backticks & ${...} => is called string interpolation
    // we want to reference same object,thus, this._ is used
}

console.log(user.greetingTwo());

// We mostly use . way to access values but sometimes [] is used as well


/*
OBJECTS - IMPORTANT DEFINITIONS

1. Object: Non-primitive data type storing related data and functionality in key-value pairs.
2. Property: A named data member of an object.
3. Key: Name identifying a property. Value: Data stored against the key.
4. Method: A function stored as an object property.
5. Object Literal: Creating an object using { }.
6. Singleton: Object with only one instance. Object.create() does NOT guarantee a singleton.
7. Dot Notation (.) and Bracket Notation ([]): Two ways to access object properties. Bracket notation supports spaces and dynamic keys.
8. this: Refers to the object calling the method.
9. Object.freeze(): Prevents adding, deleting or modifying properties. It is shallow, so nested objects can still change.
10. Symbol keys: Unique property keys accessed using [].

IMPORTANT:
- console.log(user.greeting) displays the function reference; greeting() executes it.
- A function without a return statement returns undefined.
- [mySym] uses a Symbol as the key, not a string.
*/