// using constructor singleton objects

// const googleUser = new Object() // singleton object

const googleUser = {} // non-singleton object

googleUser.id = "743"
googleUser.name = "Lisa"
googleUser.isLoggedIn = false

console.log(googleUser);

// Nested Object

const regularUser = {
    email : "aditi@gmail.com",
    fullname : {
        userfullname : {
            firstname : "Aditi", 
            lastname : "Yadav"
        }
    }
}

//To access nested objects - 
console.log(regularUser.fullname.userfullname.firstname);
