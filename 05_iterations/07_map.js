const myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const myNewNums = myNumbers.map( (num) => num + 10 ) // map is as well a callbackfn which is easy & good

console.log(myNewNums);

// chaining methods --

const newNums = myNumbers
                .map( (num) => num * 10 )
                .map( (num) => num + 1 ) // num here is values after first method is applied on it
                .filter( (num) => num >= 40 );

console.log(newNums);

// map returns everything whereas filter is about true & false, if true then it returns it


/*
MAP NOTES

1. map() returns a new array by applying a callback function
   to every element. The original array remains unchanged.

2. Unlike filter(), map() does not select elements based on a
   condition. It transforms each element and returns the result.

3. map() returns an array of the same length as the original,
   including undefined if the callback doesn't return anything.

4. Chaining: Each method operates on the array returned by
   the previous method.
*/