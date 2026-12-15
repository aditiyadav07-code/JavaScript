// for --
// basic syntax :
// for (let index = 0; index < array.length; index++) {
//     const element = array[index];
// }

// Basic for loop syntax:
// for (initialization; condition; update) {
//     // Code to repeat
// }
// Example: for (let i = 0; i < 5; i++) {
            //     console.log(i);
            // }


// Start → check condition → run code → update → repeat.

// if-else inside a loop --
for(let i=0; i<=10; i++) {
    const element = i;
    if (element == 5) {
        console.log("5 is best number");
    }
    console.log(element);
}
// console.log(element); not accessible

// a loop inside a loop --
for(let i=1; i<=10; i++) {
    console.log(`Outer loop value: ${i}`);

    for (let j = 1; j <=10; j++) {
        // console.log(`Inner loop value: ${j} of outer loop value: ${i}`);

        console.log(i + '*' + j + '=' + i*j);  
    }
}

// loop on arrays --
let myArray = ["flash", "batman", "superman"]

console.log(myArray.length);

for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
    console.log(element);
}
// ctrl + c => stop an infinite loop


// break and continue --

for (let i = 1; i <= 10; i++) {
    const element = i;

    if(i == 7) {
        console.log("Detected 7");
        break;
    }

    console.log(element);
}

for (let i = 1; i <= 10; i++) {
    const element = i;

    if(i == 7) {
        console.log("Detected 7");
        continue;
    }

    console.log(element);
}

/*
IMPORTANT LOOP NOTES
1. break: Immediately terminates the entire loop.
2. continue: Skips the current iteration and moves to the next.
3. Nested loops: Inner loop completes all its iterations
   for every single iteration of the outer loop.
*/