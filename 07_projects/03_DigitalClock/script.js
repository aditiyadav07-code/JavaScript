const clock = document.getElementById('clock');
// const clock = document.querySelector('#clock');

setInterval(function() {
    let date = new Date();
    // console.log(date.toLocaleTimeString());  o/p => 10:27:09 pm
    clock.innerHTML = date.toLocaleTimeString();
}, 1000);
    


// • setInterval(function () { ... }, 1000);: Runs the function inside it repeatedly every 1,000 milliseconds (1 second). => setInterval(func, delay)

// • let date = new Date();: Creates a new Date object containing the exact current date and time at that moment.

// • date.toLocaleTimeString(): Extracts just the time from the date object and formats it into a readable string (like "10:20:30 PM") based on the user's local region.

// • clock.innerHTML = ...: Finds the HTML element with the ID clock and replaces its content with the updated time string