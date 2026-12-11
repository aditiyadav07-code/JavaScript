// * Function definition -

function myName() { // keyword and fn name
    console.log("A");
    console.log("D");
    console.log("I");
    console.log("T");
    console.log("I");
}
// function reference => myName
// function execution => myName()
myName()

// * With parameters & arguments also no need of data type -
// different way -

// function addTwoNumbers(number1, number2) { // passing parameters
//     console.log("Sum : ", number1 + number2);
// }

function addTwoNumbers(number1, number2) { 
    // let result = number1 + number2
    // return result
    // console.log("ADITI"); // ntg executes after return
    
    // another easier way -
    return number1 + number2
}
// addTwoNumbers(4, 5) // passing arguments => 9
// addTwoNumbers(4, "5") => 45
// addTwoNumbers(4, "a") => 4a
// addTwoNumbers(4, null) => 4

const result = addTwoNumbers(5, 10)
console.log(result);

function userMsg(username) {
    return `${username} just logged in`
}

userMsg("Aditi Yadav") // youve just passsed the value, function is executed and value is returned but not printed as you didnt make it to

console.log(userMsg("Aditi Yadav")); // now its printed

console.log(userMsg()); // now its printedwhen no value is passed, it gives undefined not null

// * To prevent undefined - 

function userMsg2(username) {

    if(username === undefined) {
        console.log("Please enter your username.");
        return
    }

    return `${username} just logged in`
}

console.log(userMsg2());

//* Another method we see in professonal code -

function userMsg3(username) {

    if(!username) { // in if => empty string is false,thus, !false=true
        console.log("Please enter your username.");
        return
    }

    return `${username} just logged in`
}

console.log(userMsg3());

//* To completely avoid undefined -

function userMsg4(username = "sam") { // username="sam" if no string is passed

    if(!username) { // will never be true due to username = "sam"
        console.log("Please enter your username.");
        return
    }

    return `${username} just logged in`
}

console.log(userMsg4());
console.log(userMsg4("Lana")); // overrides sam


//* E-commerce related frequently used stuff -

//* ...something => this is called both spread and rest operator based on use case

//* rest collects multiple items into a single bundle, while spread unpacks a bundle into individual items

function calcCartPrice(...num) { // rest operator is used because we dont know how many values are being passed, now multiple parameters can be passed

    return num
}

console.log(calcCartPrice(100, 200, 300, 400));

function calcCartPrice2(val1, val2, ...num) {
    return num
}

console.log(calcCartPrice2(100, 200, 300, 400)); // val1 = 100, val2 = 200, num = it now contains rest of the remaining values i.e. 300 & 400


//* Functions with objects

//* passing object to function

const user = { // user is an object
    username : "Kiwi",
    price : 299
}

function handleObject(anyobject) { // can pass user parameter but using anyobject so that it remains generic and any object could be passed

    console.log(`Username is ${anyobject.username} and Price is ${anyobject.price}`); // our function doesn't know whats about to be passed, it does everything based on anyobject
    // . => access smth in it
}

handleObject(user) // call function & compulsorily pass object here

//* we can also directly pass value as the actual object and call the function -
handleObject( {
    username : "Cherry",
    price : 499
} )

//* we can also pass array to the functions -

const myArray = [11, 22, 33, 44, 55]

function returnSecondValue(getArray) {
    return getArray[1]
}

console.log(returnSecondValue(myArray));

//* we can also directly pass value as the actual array and call the function -
console.log(returnSecondValue( [11, 22, 33, 44, 55] ));


/*
IMPORTANT FUNCTION NOTES

1. Functions return undefined if no return statement is provided.

2. return immediately exits the function.

3. Default parameters are used when an argument is missing
   or undefined, but not when null is passed.

4. Rest parameter must always be the last parameter.

5. Arguments are the actual values passed to a function;
   parameters are the variables receiving those values.

6. Functions can be stored in variables and passed as arguments.
*/