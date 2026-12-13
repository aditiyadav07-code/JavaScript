// Immediately Invoked Function Expressions (IIFE)

// named IIFE as it has a name(database)

(function database() {
    console.log(`DB CONNECTED`);
})(); //  Multiple IIFEs can be used in the same file, but terminate each with a semicolon.

// first () => () to turn function into an expression
// second () =>  to execute it

// no need to seperately write db() to execute

// why IIFE =>  Avoid polluting the global scope. Variables declared inside an IIFE stay private to that function and cannot be accessed or overwritten from outside.


// WE CAN ALSO USE ARROW FUNCTION - IIFEs can also be written using arrow functions.

// simple IIFE as no name
((name) => {
    console.log(`Hola ${name}!`);
})("Aditi"); // IIFEs can have parameters and arguments.