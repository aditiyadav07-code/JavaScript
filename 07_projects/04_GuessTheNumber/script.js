// console.log(parseInt(Math.random() * 100 + 1));
const randomNumber = parseInt(Math.random() * 100 + 1);  //parseInt() removes the decimal part, giving a whole number

const submit = document.querySelector('#subt');

const userInput = document.querySelector('#guessField');

const guessSlot = document.querySelector('.guesses');

const remaining = document.querySelector('.lastResult');

const lowOrHi = document.querySelector('.lowOrHigh');

const startOver = document.querySelector('.resultParas');

const p = document.createElement('p');

let prevGuess = [];
let numGuess = 1;

let playGame = true;

if(playGame) {
    submit.addEventListener('click', function(e) {
        e.preventDefault();  // as we using form
        const guess = parseInt(userInput.value); // Input values are returned as strings, even if the user enters a number. parseInt() converts that string into an integer.
        console.log(guess);
        validateGuess(guess);
    })
}

function validateGuess(guess) { // frequently used method
    if(isNaN(guess)) {
        alert('Please enter a valid number');
    } else if(guess < 1) {
        alert('Please enter a number more than 1');
    } else if (guess > 100) {
        alert('Please enter a number less than 100');
    } else {
        prevGuess.push(guess);

        if(numGuess === 11) {
            displayGuess(guess);
            displayMesssage(`Game Over. Random number was ${randomNumber}`);
            endGame();
        } else {
            displayGuess(guess);
            checkGuess(guess);
        }
    }
}

function checkGuess(guess) {
    if(guess === randomNumber) {
        displayMesssage(`You guessed it right`);
    } else if (guess < randomNumber) {
        displayMesssage(`Number is TOO low`);
    } else if (guess > randomNumber) {
        displayMesssage(`Number is TOO high`);
    }
}

function displayGuess(guess) { // kinda like cleanup guesses
    userInput.value = '';
    guessSlot.innerHTML += `${guess}, `;
    numGuess++;
    remaining.innerHTML = `${11 - numGuess}`;
}

function displayMesssage(message) {
    lowOrHi.innerHTML = `<h2>${message}</h2>`; // A function doesn't need to get its parameters from the same scope
}

function endGame() {
    //
}

function newGame() {
    //
}