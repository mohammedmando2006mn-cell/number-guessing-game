let count = 1;
function userGuess() {
  let guess = prompt("Enter a guess");
  if (Number(guess) <= 0) {
    alert("no such input");
    return;
  }
  return Number(guess);
}

function randomNum() {
  let num = Math.floor(Math.random() * 100) + 1;
  return num;
}
alert("Hello this is a number guessing game you have only 7 attempts");
function play() {
  let num = randomNum();
  let guess = userGuess();
  count = 1;

  while (guess !== num && count < 7) {
    if (guess > num) {
      alert("your guess was too high");
    } else if (guess < num) {
      alert("your guess was too low");
    }
    guess = userGuess();
    count++;
  }

  if (guess === num) {
    alert("Congrats your guess is right, it took you " + count + " guesses");
  } else {
    alert("you lost, the number was " + num);
  }

  let choice = prompt("press 1 to play again\npress 2 to end the game");
  if (Number(choice) === 1) {
    play();
  } else {
    alert("Game ended");
  }
}

play();
