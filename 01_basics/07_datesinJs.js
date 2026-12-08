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