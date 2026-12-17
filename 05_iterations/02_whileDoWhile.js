// would rarely use while and do while

// while loop: checks the condition before each iteration

// while (condition) {
//   // code to repeat
// }

let index = 0;
while (index <= 10) {
    console.log(`Value of index is: ${index}`);
    index = index + 2;
}

let myArray = ['flash', 'batman', 'superman'];
let arr = 0;

while(arr < myArray.length) {
    console.log(`Value is: ${myArray[arr]}`);
    arr++;
}

// do...while loop: runs the code once before checking the condition

// do {
//   // code to repeat
// } while (condition);

let score = 1;
do {
    console.log(`Score is: ${score}`);
    score++;
} while (score <= 5);

// it WILL run ONCE, does the work and then checks condition, rarely you'd use do...while

/*
IMPORTANT NOTES
1. while: May execute zero or more times.
2. do...while: Always executes at least once.
3. Make sure the loop condition eventually becomes false
   to avoid an infinite loop.
*/