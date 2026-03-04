const ps = require("prompt-sync");
const prompt = ps();
let secret = Math.floor(Math.random() * 100) + 1;
let guess, count = 0;

while (guess !== secret) {
    guess = parseInt(prompt("Guess a number between 1 and 100:"));
    count++;
    if (guess < secret) console.log("Too low! 📉");
    else if (guess > secret) console.log("Too high! 📈");
    else console.log(`🎉 Correct! It took you ${count} tries.`);
}

