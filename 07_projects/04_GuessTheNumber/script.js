// console.log(parseInt(Math.random() * 100 + 1));
let randomNumber = parseInt(Math.random() * 100 + 1);  //parseInt() removes the decimal part, giving a whole number

const submit = document.querySelector('#subt');

const userInput = document.querySelector('#guessField');

const guessSlot = document.querySelector('.guesses');

const remaining = document.querySelector('.lastResult');

const lowOrHi = document.querySelector('.lowOrHi');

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
        alert('Please enter a number greater than or equal to 1');
    } else if (guess > 100) {
        alert('Please enter a number less than or equal to 100');
    } else {
        prevGuess.push(guess);

        if(numGuess === 11) {
            displayGuess(guess);
            displayMessage(`Game Over. Random number was ${randomNumber}`);
            endGame();
        } else {
            displayGuess(guess);
            checkGuess(guess);
        }
    }
}

function checkGuess(guess) {
    if(guess === randomNumber) {
        displayMessage(`You guessed it right!`);
        endGame();
    } else if (guess < randomNumber) {
        displayMessage(`Number is TOO low`);
    } else if (guess > randomNumber) {
        displayMessage(`Number is TOO high`);
    }
}

function displayGuess(guess) { // kinda like cleanup guesses
    userInput.value = '';
    guessSlot.innerHTML += `${guess}, `;
    remaining.innerHTML = `${11 - numGuess}`;
    numGuess++;
}

function displayMessage(message) {
    lowOrHi.innerHTML = `<h2>${message}</h2>`; // A function doesn't need to get its parameters from the same scope
}

function endGame() {
    userInput.value = ''; // Clears any leftover text from the input field
    userInput.setAttribute('disabled', ''); // Locks the input box so the user cannot type any more guesses
    p.classList.add('button'); // Adds a 'button' CSS class to the <p> element to style it
    p.innerHTML = '<h2 id="newGame">Start New Game</h2>';
    startOver.appendChild(p); // Adds the new button onto the webpage inside the startOver container
    playGame = false;
    newGame();
}

function newGame() {
    const newGameButton = document.querySelector('#newGame');
    newGameButton.addEventListener('click', function(e) {
        randomNumber = parseInt(Math.random() * 100 + 1);
        prevGuess = [];
        numGuess = 1;
        guessSlot.innerHTML = '';
        remaining.innerHTML = `${11 - numGuess}`;
        userInput.removeAttribute('disabled');
        startOver.removeChild(p);
        lowOrHi.innerHTML = '';

        playGame = true;
    });
}