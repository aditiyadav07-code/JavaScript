let name = "Aditi" 
let repoCount = 10

// console.log(name + "Repo Count : " + repoCount); // Outdated way

// backticks => modern/better/mostly used
console.log(`Hello I'm ${name} & my repo count is ${repoCount}`);

// another way to write string, using object in JS, using new keyword
const gameName = new String('Aditi-Yadav-18')

console.log(gameName[0]); // shows value at key(index) [0]

console.log(gameName.__proto__); // to access prototype -> gives object(empty)

console.log(gameName.length); //just like this we can access all methods/functions of string -

console.log(gameName.toUpperCase());

console.log(gameName.charAt(2));

console.log(gameName.indexOf('t'));

const newString = gameName.substring(0, 4) // end value(i) not included -> -ve values not allowed, will start from 0 only
console.log(newString);

const anotherString = gameName.slice(-8, 4) // can use -ve values -> slicing starts from reverse -> frequently used
console.log(anotherString);

const newStringOne = "    Aditi   "
console.log(newStringOne);
console.log(newStringOne.trim()); // removes white space and line terminators(\n)

const url = "https://aditi.com/aditi%20yadav" // browser automatically converts space into %20 (url coding)
console.log(url.replace('%20', '-')); // replaces %20 with - => usable url

console.log(url.includes('aditi'));

console.log(gameName.split('-')); // splits and provides an array, separator here is '-' => it can be anthing else like (' ') => can set limit as well


/*
IMPORTANT STRING NOTES

1. Strings are immutable: original strings cannot be changed.
   String methods return new strings.

2. Template literals (` `) support:
   - Variable interpolation: ${variable}
   - Multi-line strings.

3. Important additional methods:

   - .at(index)       : Access character; supports negative indexes.
   console.log(name.at(0));  // A

   - .concat()        : Joins strings.
   console.log(firstName.concat(" ", lastName));

   - .startsWith()    : Checks beginning of string.
    console.log(name.startsWith("Aditi")); // true
    console.log(name.startsWith("Yadav")); // false

   - .endsWith()      : Checks ending of string.
    console.log(name.endsWith("Yadav")); // true
    console.log(name.endsWith("Aditi")); // false 

   - .toLowerCase()   : Converts to lowercase.
   console.log(name.toLowerCase());

   - .replaceAll()    : Replaces all matching occurrences.
    console.log(sentence.replaceAll("Java", "JavaScript"));
    // I like JavaScript. JavaScript is easy.

4. String indexing starts from 0.
5. String methods are case-sensitive.
*/