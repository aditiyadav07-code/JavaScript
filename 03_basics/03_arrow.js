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

chai()

// same logic with -
// const chai = function() { ... }


// More ways to declare functions, specifically using arrow

const coffee = () => {
    console.log(this); // inside the function, console.log(this); is empty {}

    let username = "Marie"

    console.log(this.username); 
    // Gives o/p = undefined. we are only able to use this.__ in object not in function
}

coffee()

// you can use this in arrow function but not in regular function