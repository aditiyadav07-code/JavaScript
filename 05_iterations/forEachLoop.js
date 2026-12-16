// Mostly used loops for arrays -> two types only (for each & other is map smth)

// for each loop --

const coding = ["JavaScript","C++","Ruby","Swift"];

coding.forEach( function (val) {
    console.log(val);
} )
    // (callbackfunction) -> no name, same as function
    // (parameter) here is array values name, it could be anything


// we can even use arrow function as callback function --
coding.forEach( (item) => {
    console.log(item);
} )


// // we can even pass below function as call back function + often done --
function printMe(item) {
    console.log(item);
}

coding.forEach(printMe); // only give reference, it will do the execution, no need of ()

// if you write function in coding.forEach() itself then gotta remove the name but separately, we can just use fn name as parameter.


// we can have more than 1 parameter like index and arr --
coding.forEach( (item, index, arr) => {
    console.log(item, index, arr); // we usually don't need whole array
} )


// for each loop for objects + frequently used --

const myCoding = [
    {
        languageName : "JavaScript",
        languageFileName : "js"
    },  // this is an array, thus, with a , we can add more objects
    {
        languageName : "Java",
        languageFileName : "java"
    },
    {
        languageName : "Python",
        languageFileName : "py"
    },
] 

// must learn -> most common operation -> will be used a lot in database

myCoding.forEach( (item) => {
    console.log(item.languageName);
} )


/*
IMPORTANT forEach NOTES

1. forEach() executes a callback function for every array element.

2. forEach() always returns undefined. It cannot create
   a new array from the callback results.

3. break and continue cannot be used directly inside forEach().
   Use a regular for loop when early termination is needed.

4. forEach() does not execute for empty array slots.
*/