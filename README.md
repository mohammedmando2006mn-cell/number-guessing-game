# number-guessing-game# Number Guessing Game

A small browser game written in plain JavaScript. The computer picks a number from 1 to 100, and you have 7 attempts to guess it.

## How to run

1. Save the game code as `script.js`.
2. In the same folder, create `index.html`:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    <title>Number Guessing Game</title>
  </head>
  <body>
    <script src="script.js"></script>
  </body>
</html>
```

3. Open `index.html` in your browser.

## How to play

1. Enter a whole number from 1 to 100.
2. After a wrong guess, you are told if it was too high or too low.
3. Guess the number within 7 attempts to win. If you run out, the number is revealed.
4. Press 1 to play again. Any other input ends the game.

## Known limitations

- Text, decimals and numbers above 100 are accepted and use up an attempt.
- Zero, negative numbers and empty input show an error but still use up an attempt.
- Cancel does not quit during guessing.

## What I practiced

- Functions
- `while` loops
- Conditionals
- Converting `prompt()` input to numbers
- Random numbers with `Math.random()`