//  .forEach() loop --

//  .forEach() method does not return a value --

const coding = ["JavaScript","C++","Ruby","Swift"];

const values = coding.forEach( (item) => {
    console.log(item); // prints array
    return item; // o/p -> undefined
} )

console.log(values);  // o/p -> undefined


// filter operation --

//  .filter() method returns a value --
// same as for each just can return values, frequently used operation

const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const newNums = myNums.filter( (num) => num > 4 ); // implicit return

// const newNums = myNums.filter( (num) => {
//     return num > 4 // explicit return if using {}, return keyword must
// } ) 

console.log(newNums);


// but if you must use for each for this (not very useful though) --

const newNums2 = [];

myNums.forEach( (num) => {
    if(num > 4) {
        newNums2.push(num);  // .push -> add an element to the array
    }
} )

console.log(newNums2);


// more uses pf filter --

const books = [
    { title: 'Book One', genre: 'Fiction', publish: 1981, edition: 2004 },
    { title: 'Book Two', genre: 'Non-Fiction', publish: 1992, edition: 2008 },
    { title: 'Book Three', genre: 'History', publish: 1999, edition: 2007 },
    { title: 'Book Four', genre: 'Non-Fiction', publish: 1989, edition: 2010 },
    { title: 'Book Five', genre: 'Science', publish: 2009, edition: 2014 },
    { title: 'Book Six', genre: 'Fiction', publish: 1987, edition: 2010 },
    { title: 'Book Seven', genre: 'History', publish: 1986, edition: 1996 },
    { title: 'Book Eight', genre: 'Science', publish: 2011, edition: 2016 },
    { title: 'Book Nine', genre: 'Non-Fiction', publish: 1981, edition: 1989 },
];

let userBooks = books.filter( (bk) => bk.genre === "History" );
console.log(userBooks);  // we accessed specific key values of objects


userBooks = books.filter( (bk) => { 
    return bk.publish >= 1995 && bk.genre === "History";
} );
console.log(userBooks);


/*
FILTER NOTES

1. filter() returns a new array containing only elements
   that satisfy the given condition. The original array remains unchanged.

2. The callback must return a boolean:
   true -> element is included.
   false -> element is excluded.

3. Use filter() when you need to select elements based on
   a condition. Commonly used to filter database records.

4. Empty result -> [] (not undefined).
*/