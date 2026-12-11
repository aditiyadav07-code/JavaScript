// using constructor singleton objects

// const googleUser = new Object() // singleton object

const googleUser = {} // non-singleton object

googleUser.id = "743"
googleUser.name = "Lisa"
googleUser.isLoggedIn = false

console.log(googleUser);

<<<<<<< HEAD
// * Nested Object
=======
// Nested Object
>>>>>>> 4e250e3925cb1a730ed4f8b96428035f0a5f6ad3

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

// To combine objects
const obj1 = {1: "A", 2: "B"}
const obj2 = {3: "C", 4: "D"}
const obj4 = {5: "E", 6: "F"}

// const obj3 = {obj1, obj2} // problematic o/p
// o/p : { obj1: { '1': 'A', '2': 'B' }, obj2: { '1': 'C', '2': 'D' } }

// better way -
// const obj3 = Object.assign(obj1, obj2)
// o/p : { '1': 'A', '2': 'B', '3': 'C', '4': 'D' }

// here, obj1 => target | obj2 => source


// one another syntax to combine -

// const obj3 = Object.assign({}, obj1, obj2) 

// {} => good thing to write {} as it ensure it returns only one object in {} i.e target also as there could be multiple objects to combine but yeah above way works just fine, obj1 is target 

// same o/p as above one w/o {}

// {} => source | obj1, obj2, obj4 => source

// we will LESS frequently use above way to combine

// 90% times we'd use this spread operator syntax to combine just like arrays-

const obj3 = {...obj1, ...obj2, ...obj4}
console.log(obj3);


// When you get values from database -
const users = [
    {
        id : "123",
        email : "aditi@gmail.com"
    },
    {
        id : "123",
        email : "aditi@gmail.com"
    },
    {
        id : "123",
        email : "aditi@gmail.com"
    }
]

users[1].email

// To get specific info like key, value, entries from objects 

console.log(Object.keys(googleUser)); // gives an array of keys

console.log(Object.values(googleUser)); // gives an array of values

// less frequently used -
console.log(Object.entries(googleUser)); // gives arrays of key-value pair

// To check if property is present or not

console.log(googleUser.hasOwnProperty('isLoggedIn')); // gives true/false


// Destructuring of Object - 
const course = {
    courseName : "JS in Hindi", 
    coursePrice : "999", 
    courseInstructor : "Hitesh"
}

// * To use values -

// course.courseInstructor // ntg wrong with this, you can use [] notations

// but preferred & better syntax for clean look is -
// const {what key to extract?} = extract from where? which object?
const {courseInstructor} = course

// if courseInstructor feels too long, you can even give it a short name and you will still get same o/p
const {courseInstructor : instructor} = course // that's destructuring there

// after writing above line, we can directly call courseInstructor or instructor
console.log(courseInstructor);

console.log(instructor);

// We can destructure arrays as well but its very rare

// API's => when you give your work to smth else => ntg but values that comes from backend
// all API's are JSON formatted
// JSON => an object w/o name => key & value both are strings

// {
//     "name": "hitesh",
//     "coursename": "js in hindi",
//     "price": "free"
// }

// its not necessary we get APIs' in objects we can also get it in arrays format
// an array which has objects
[
    {},
    {},
    {}
]

/*
IMPORTANT OBJECT NOTES

1. Object properties can be accessed using:
   - Dot notation: obj.name
   - Bracket notation: obj["name"]

2. If a property doesn't exist, accessing it returns undefined.

3. Object.assign() and spread (...) create shallow copies.
   Nested objects still share references.

4. If duplicate keys exist while merging objects,
   the later object's value overwrites the earlier one.

5. Object.freeze(obj): Prevents adding, deleting or changing
   properties (shallow freeze).

6. Destructuring can provide default values:
   const {name = "Guest"} = user;

7. JSON.parse(): Converts JSON string into JavaScript object.
   JSON.stringify(): Converts JavaScript value into JSON string.
*/
