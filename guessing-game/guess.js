// Number Guessing Game
// Guess a random number from 1 to 100 in 5 attempts.

var attempts = 5;
var randomNumber = Math.floor(Math.random() * 100) + 1;
var guessedCorrectly = false;

for (var i = 0; i < attempts; i++) {
    var userGuess = parseInt(
        prompt("Guess a number between 1 and 100\nAttempts left: " + (attempts - i)),
        10
    );

    if (userGuess === randomNumber) {
        document.write("Congratulations! You guessed the number.");
        guessedCorrectly = true;
        break;
    } else if (userGuess > randomNumber) {
        alert("Too High! Attempts left: " + (attempts - i - 1));
    } else {
        alert("Too Low! Attempts left: " + (attempts - i - 1));
    }
}

if (!guessedCorrectly) {
    document.write(
        "Sorry, you did not guess the number. The correct number was " +
        randomNumber + "."
    );
}
