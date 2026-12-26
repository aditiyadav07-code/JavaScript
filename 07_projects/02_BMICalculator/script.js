const form = document.querySelector('form');

// This use case will give you an empty value: cause its empty here. no values as user did'nt submit the values.
// const height = parseInt(document.querySelector('#height').value);
// console.log(height);     o/p => NaN

form.addEventListener('submit', function(e) {
    e.preventDefault(); // The preventDefault() method of the Event interface tells the user agent that the event is being explicitly handled, so its default action, such as page scrolling, link navigation, or pasting text, should not be taken

    const height = parseFloat(document.querySelector('#height').value);
    const weight = parseFloat(document.querySelector('#weight').value);
    const results = document.querySelector('#results');

    if(height === '' || height < 0 || isNaN(height)) {
        results.innerHTML = `Please give a valid height ${height}.`
    }
    else if(weight === '' || weight < 0 || isNaN(weight)) {
        results.innerHTML = `Please give a valid weight ${weight}.`
    }
    else {
        const bmi = (weight / ((height * height) / 10000)).toFixed(2);  // Number of digits after the decimal point = 2 => toFixed(2)

        // Show the result
        results.innerHTML = `<span>BMI : ${bmi}</span>`;
    }
});


// 1. Form Submit & e.preventDefault() --
// • 'submit' triggers on button click or pressing Enter inside the form.
// • e.preventDefault() stops the browser's default form action (page reload or sending data to a server).

// 2. Scope & Timing of Input Values --
// • Reading .value outside the listener runs on page load when inputs are empty (parseInt("") -> NaN).
// • Reading .value inside the listener captures user input at the exact moment of submission.

// 3. Parsing & Validation --
// • .value always returns a string; parseFloat() converts it into a decimal number.
// • Empty or non-numeric inputs become NaN after parseFloat(), so isNaN() catches them (checking === '' is redundant here).

// 4. Formatting --
// • .toFixed(2) rounds the calculated BMI to 2 decimal places and returns it as a string.