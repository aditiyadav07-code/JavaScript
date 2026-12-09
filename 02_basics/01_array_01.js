// array
// arrays in JS are resizable + can contain mix data types
// JS arrays are not associative arrays => can't use "one" instead of 1
// indexing starts from 0

// defining Arrays - 
const myArr = [1, 2, 3, 4, 5]
const myFam = ["Aditi", "Aryan", "Mumma", "Papa"]
console.log(myArr[2]);

console.log(myFam);


// can also define like -
const myArr2 = new Array(0, 1, 2, 3, 4)
console.log(myArr2[4]);

// Array methods -

myArr.push(6) // add new elements at the end of an array

myArr.push(7)

myArr.pop() // no parameter + removes the last element in the array

console.log(myArr);

myArr.unshift(9) // inserts new element at the start & shifts all elements
console.log(myArr);

myArr.shift() // no parameters + removes element at the start start
console.log(myArr);

// Questionnaire methods in JS => answers with true & false

console.log(myArr.includes(9)); // false

console.log(myArr.indexOf(9)); // -1
console.log(myArr.indexOf(3)); // 3[2]

// frequently used -
const newArr = myArr.join() // Adds all the elements of an array into a string
//  join() uses comma by default; a custom separator can be provided
console.log(myArr); 

console.log(newArr); 
console.log(typeof newArr); 

// slice, splice

console.log("A : ", myArr); // original array

const slice = myArr.slice(1, 3)

console.log(slice); // shows elements sliced, end last index element

console.log("B : ", myArr); // original array after slice, it doesnt change

const splice = myArr.splice(1, 3)

console.log(splice); // shows elements sliced, includes end index element

console.log("C : ", myArr); // original array after slice, it changes

/*
slice(start, end):
- Extracts elements; end index is excluded.
- Does NOT modify the original array.

splice(start, deleteCount):
- Removes elements from the array.
- Modifies the original array.
- End index is included in the extracted range.
*/