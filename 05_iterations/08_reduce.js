// Reduce -- reduce() takes a list of items and squashes them down into one single value—like adding up a shopping bill into a final total
// used a lot especially when you're using shopping cart

// syntax --
// array.reduce((accumulator, currentValue, currentIndex, array) => {
//   // return updated accumulator
// }, initialValue);

const arr = [1, 2, 3, 4];

const initialValue = 0;
const sumWithInitial = arr.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
  initialValue,
);
// initialValue -> initial value of accumulator
console.log(sumWithInitial);
// Expected output: 10


const myNums = [1, 2, 3];

// reduce is a callbackfn as well
const myTotal = myNums.reduce( function(acc, currVal) {

    console.log(`acc : ${acc} and currVal : ${currVal}`);
    return acc + currVal

}, 0 ); // initial val = 0

console.log(myTotal);
