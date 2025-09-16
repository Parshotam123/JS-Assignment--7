// Assignment by Parshotam

// Q # 1
let positiveInt = 3.451214;
console.log("Number: " + positiveInt);
console.log("Ruond Of value: " + Math.round(positiveInt));
console.log("Floor Value: " + Math.floor(positiveInt));
console.log("Ceil Value: " + Math.ceil(positiveInt));

// Q # 2
let negativeInt = -2.673;
console.log("Number: " + negativeInt);
console.log("Ruond Of value: " + Math.round(negativeInt));
console.log("Floor Value: " + Math.floor(negativeInt));
console.log("Ceil Value: " + Math.ceil(negativeInt));

// Q # 3
console.log(Math.abs(-5));

// Q # 4
console.log(Math.floor(Math.random() * 6) + 1);

// Q # 5
let randomNumber = Math.floor(Math.random() * 2) + 1;
console.log(randomNumber);

if (randomNumber == 2) {
    console.log("2: Random coin value: Heads");
}
else {
    console.log("1: Random coin value: Tails");
}

// Q # 6
let num = Math.random();
console.log("Number between 1 & 100 is: " + Math.floor(num * 100));

// Q # 7
let userInput = prompt("Please enter your weight (e.g., 50, 50kgs, 50.2kilograms):");

if (userInput) {
    let matches = userInput.match(/(\d+\.?\d*)/);

    if (matches) {
        let weight = parseFloat(matches[0]);
        console.log("Your weight is: " + weight + " kgs.");
    }
    else {
        console.log("Invalid input. Please enter a number.");
    }
}
else {
    console.log("You did not enter the weight!");
}

// Q # 8
let secretNum = Math.floor(Math.random() * 10) + 1;
console.log(secretNum);

if (secretNum == 5) {
    console.log("Congratulations! You entered the right number");
}
else {
    console.log("Try Again");
}