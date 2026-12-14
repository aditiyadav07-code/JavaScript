// !== is the strict inequality operator => No Type Conversion, Opposite of ===
// console.log(5 !== "5");     // true  (same value, but different types: number vs string)

// IF
const isUserloggedIn = true;
const temperature = 41;

if ( temperature === 35 ){
    console.log("less than 40");
} else {
    console.log("temperature is greater than 40");
}

// console.log("Execute");
// <, >, <=, >=, ==, !=, ===, !==

const score = 200;

if(score > 100) {
    let power = "fly";
    console.log(`User power is : ${power}`);
}

// console.log(`User power is : ${power}`); // error 

// scope of var is completely global, we cn access it outside block scope but we can't with let


// Shorthand notation --
// Implicit scope : 

const balance = 1000;

if(balance > 500) console.log("Test"); // single line statement is preferred not multiple

if(balance > 500) console.log("Test"), console.log("Test2"); // we can use multiple lines but absolutely NGT


// Nesting if-else --

if(balance < 500) {
    console.log("less than 500");
}

else if(balance < 750) {
    console.log("less than 750");
}

else if(balance < 900) {
    console.log("less than 900");
}

else {
    console.log("less than 1200");
}

// Multiple conditions --
const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if (userLoggedIn && debitCard && 2==3) {
    console.log("Allow to buy course");
}

if (loggedInFromGoogle || loggedInFromEmail) {
    console.log("User logged in");
}