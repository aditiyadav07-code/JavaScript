// scope is a broad topic
// {} => is scope in almost every programming language, its used in funtions, if-else. btw not object {} => its just object declaration

// This is global scope
var c = 300

let a = 100

if(true) { // This is block/local scope
    let a = 10
    console.log("Block a : ", a);
    
    const b = 20
    var c = 30
}

// console.log(a); //gives error because a is defined in the scope but is not returned or has anything to do outside the scope

// console.log(b); // again error ReferenceError: b is not defined

console.log("var c : ", c); // no error, it prints 30, even if outside scope c=300, thats why var is avoided

console.log("Global a : ", a); // global a doesnt change even if block a is different

// you can access global scope in block scope but not the other way

// The scope in code environment(using node) and browser(console) are different


// now lets see scope in nested functions -
function one() {
    const username = "Aditi"
    function two() {
        const website = "vscode"
        console.log(username);
    }
    // console.log(website); //throws error, fn two(block) is not accessible in fn one(global)
    
    two()
}
one()


// for if scopes -
if(true) {
    const username = "Aditi"
    if(username === "Aditi") {
        const website = " vscode"
        console.log(username + website);
    }
    // console.log(website); // error, not accessible outside of block
}
// console.log(username); // error, not accessible outside of block


// ++++++++++++++++++ interesting example ++++++++++++++++++

// variables are very powerful in JS, it can hold functions, JSON values,etc.


console.log(addOne(5)); // no error => 6, using function like this wont affect the o/p if its called before or after the function declaration

// here you can access function w/o declaration

function addOne(num) {
    return num + 1
}



console.log(addTwo(5)); // error, using function like this affect the o/p if its called before the function declaration. a variable is holding the function here.

// this is called hoisting in JS
// here you cannot access function w/o declaration

const addTwo = function(num) {
    return num + 2
}


/*
IMPORTANT SCOPE NOTES

1. Lexical Scope: Inner functions can access variables
   from their outer scopes.

2. Scope Chain: JavaScript searches for a variable in the
   current scope, then outer scopes until found.

3. Hoisting: JavaScript processes declarations before execution.
   - Function declarations can be called before definition.
   - let and const cannot be accessed before initialization
     (Temporal Dead Zone).
   - var is hoisted and initialized with undefined.

4. Function expressions and arrow functions assigned to
   const/let cannot be called before initialization.
*/