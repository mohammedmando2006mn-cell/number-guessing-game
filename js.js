function userGuess(){
    let guess = prompt("Enter a guess");
    return Number(guess);
}

function randomNum(){
    let num = Math.floor(Math.random()*100)+1;
    return num;
}