// for in loop --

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


// for in loop on array --

const programming = ["js", "cpp", "rb", "swift", "java"];

for(const key in programming) {
    // console.log(key); // gives key values of array (array index values)

    // to get values of those keys -
    // console.log(programming[key]);
    
    console.log(`${key} :- ${programming[key]}`);
    
}
//  Yes, arrays have keys too. Objects were actually designed for this reason—because an array's keys start from zero and are numbers by default. In an object, you can put whatever key you want. 


// for in loop on map --

const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "India")

for (const key in map) {
    console.log(key);  // o/p: ntg/blank
}
// Map is not iterable here in -> for-in

// to put loops on objects use -> for in
// to put loops on arrays use -> for of (there's many more loop to use on arrays)


/*
IMPORTANT for...in NOTES

1. for...in iterates over enumerable string-keyed properties,
   including inherited enumerable properties.

2. Object.hasOwn(object, key) checks whether a property
   belongs directly to the object (not inherited).

3. for...in is generally avoided for arrays.
   Use for...of when you need array values.

4. Map is not iterated using for...in or directly using
   array-style object property iteration.
*/