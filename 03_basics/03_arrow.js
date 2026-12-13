// this = tells us current context
// there is no this. in arrow function

const user = {
    username : "Aditi",
    price : 999,

    welcome : function() {
        console.log(`${this.username}, welcome to vscode`);
        console.log(this);
        
    }
}

// Remember : Inside an object method, this refers to the object calling that method.
// - user is an object.
// - greet() is its function.
// - this refers to user.
// - Therefore, this.username means user.username.

user.welcome()
user.username = "Aryan"
user.welcome()

console.log(this); // this give empty object as because we are in node environment and the this is referring to an empty object

// in browser, console.log(this); is not empty, it has window object
// in browser, most global object is window


function chai() {
    
    console.log(this); // inside the function, console.log(this); isn't empty

    let username = "Millie"

    console.log(this.username); 
    // Gives o/p = undefined. we are only able to use this.__ in object not in function
}
// ! this doesn't work the same way inside regular functions
// Because:
// let username = "Millie"; creates a local variable.
// But: this.username tries to find a property named username inside the object referred to by this.

// Remember : this.username does NOT access a normal local variable.

chai()

// same logic with -
// const chai = function() { ... }


// More ways to declare functions, specifically using arrow ----

const coffee = () => {
    console.log(this); // inside the function, console.log(this); is empty {}

    let username = "Marie"

    console.log(this.username); 
    // Gives o/p = undefined. we are only able to use this.__ in object not in function
}

// Arrow functions don't have their own this
// undefined => Why?
// Because arrow functions don't create their own this. They inherit it from outside. So even though the arrow function is written inside the user object, this does NOT automatically refer to user.

// Remember: Use regular functions for object methods when you need this to refer to the object.

coffee()

// you can use this in arrow function but not in regular function


// WHAT I LEARNED: 'this' keyword

// 1. 'this' refers to the current execution context.

// 2. Inside an object method, 'this' refers to the object calling that method.

// 3. Inside a regular function, 'this' depends on how the function is called.

// 4. Arrow functions do NOT have their own 'this'. They inherit 'this' from their surrounding scope.

// 5. this.username accesses an object's property. It does NOT access a local variable named username.

// 6. Top-level this:
//    Browser (classic script) -> window
//    Node.js (CommonJS) -> {}


// All about Arrow Function now --

// normal arrow function use -
const addTwo = (num1, num2) => {
    return num1 + num2
}

console.log(addTwo(5, 4));


// Implicit return = automatically returns the result of a single expression without using the return keyword or curly braces {}

// const addThree = (num1, num2, num3) => num1 + num2 + num3  // works

// if wrapped in curly braces then you must write return keyword, whereas if you wrap it in parenthesis, you dont have to

const addThree = (num1, num2, num3) => ( num1 + num2 + num3 )

console.log(addThree(5, 4, 6));

// we have to use () wrap for implicit objects return --

const name = () => ( {username : "Aditi"} )

console.log(name());

// Explicit return => here you use return keyword

/*
1. Arrow functions do not have their own `this`.
   They inherit `this` from their surrounding scope.

2. Arrow functions cannot be used as constructors with `new`.
*/