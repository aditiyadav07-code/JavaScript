// for of loop --

// used to iterate over the enumerable properties of an object. It provides an easy way to access each key (property name) one by one

// syntax :  for (let key in objectname)   { // Code }

const myObject = {
    JS : "JavaScript",
    CPP : "C++",
    RB : "Ruby",
    Swift : "Swift by Apple"
}
// we can't use for of loop on objects but we can use for in loop on objects and other iterable

for(const key in myObject) {
    // console.log(key); // gives a list of all keys
    // console.log(myObject[key]); //gives corresponding values of all keys
    console.log(`${key} is the shortform of ${myObject[key]}`);
    
}
