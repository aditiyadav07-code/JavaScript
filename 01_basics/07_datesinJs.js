// Dates

// created date object of instance myDate
let myDate = new Date()

console.log(myDate); // 1

console.log(myDate.toString()); // 2

console.log(myDate.toDateString());  // 3

console.log(myDate.toLocaleString()); // 4

console.log(myDate.toISOString()); // 5

console.log(myDate.toJSON()); // 6

// frequently asked in interviews - 
console.log(typeof myDate);

// for specific dates -

let myCreatedDate = new Date(2026, 11, 8) // year, month, date 
// month => 0 to 11 & date => 1 to 31

console.log(myCreatedDate);

console.log(myCreatedDate.toDateString()); // easy to read

let myCreatedDate2 = new Date(2026, 11, 9, 7, 4) // Format: (year, month, date, hours, minutes) => Months start from 0, so 11 = December

console.log(myCreatedDate2.toLocaleString());

let myCreatedDate3 = new Date("2026-12-10")  // String format: YYYY-MM-DD
// Months start from 01 and dates start from 01

console.log(myCreatedDate3.toLocaleString());

// Indian format -
let myCreatedDate4 = new Date("12-11-2026")  // String format: MM-DD-YYYY
// Months start from 01 and dates start from 01

console.log(myCreatedDate4.toLocaleString());


// frequently used for quizZES and polls -
// let myTimeStamp = new Date.now()// can use new here
let myTimeStamp = Date.now()

console.log(myTimeStamp); // 1st January 1970 to now => gives time in millisecs

console.log(myCreatedDate.getTime()); // can compare diff times in millisecs

// always do comparisons in milliseconds

// for time in seconds -
console.log(Math.floor(Date.now() / 1000)); // Math.floor to round down

// for specific details -
let newDate = new Date()

console.log(newDate);

console.log(newDate.getMonth() + 1); // month starts from 0
console.log(newDate.getDate());

console.log(`It's the ${newDate.getMonth() + 1}th month and the date is ${newDate.getDate()}`);


// we can initialize an object using toLocaleString
// remember this, very useful and often used -
newDate.toLocaleString('default', {
    weekday : "long"
})

/*
IMPORTANT DATE NOTES

1. JavaScript stores dates internally as milliseconds
   from 1 January 1970 (Unix Epoch).

2. getDay()   : Returns weekday (0 = Sunday, 6 = Saturday).
3. getFullYear(): Returns the four-digit year.
4. getHours() : Returns hours (0–23).
5. getMinutes(): Returns minutes (0–59).

6. Date.now() is a static method. No `new` keyword needed.

7. getMonth() starts from 0 (January).
   getDate() starts from 1.

8. Prefer YYYY-MM-DD for date strings.
   Avoid ambiguous formats like MM-DD-YYYY.

9. Date objects are mutable, but date methods like
   toDateString() return strings without changing the original.
*/