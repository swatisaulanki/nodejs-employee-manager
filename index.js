// index.js
const crypto = require("crypto");

// Get arguments from terminal
const args = process.argv.slice(2); // Ignore 'node' and 'index.js'

if (args.length === 0) {
  console.log("Please provide an operation.");
  process.exit(1);
}

// Extract operation and numbers
const operation = args[0].toLowerCase();
const numbers = args.slice(1).map(Number); // Convert all other args to numbers

// Helper function to generate a random number using crypto
function getRandomNumber(length = 10) {
  const buffer = crypto.randomBytes(length);
  let num = 0;
  for (let i = 0; i < buffer.length; i++) {
    num += buffer[i];
  }
  return num;
}

// Calculator operations
switch (operation) {
  case "add":
    console.log(numbers.reduce((a, b) => a + b, 0));
    break;
  case "sub":
    if (numbers.length < 2) {
      console.log("Provide at least 2 numbers for subtraction.");
    } else {
      console.log(numbers.reduce((a, b) => a - b));
    }
    break;
  case "mult":
    console.log(numbers.reduce((a, b) => a * b, 1));
    break;
  case "divide":
    if (numbers.length < 2) {
      console.log("Provide at least 2 numbers for division.");
    } else {
      console.log(numbers.reduce((a, b) => a / b));
    }
    break;
  case "sin":
    if (numbers.length !== 1) {
      console.log("Provide exactly 1 number for sin operation.");
    } else {
      console.log(Math.sin(numbers[0]));
    }
    break;
  case "cos":
    if (numbers.length !== 1) {
      console.log("Provide exactly 1 number for cos operation.");
    } else {
      console.log(Math.cos(numbers[0]));
    }
    break;
  case "tan":
    if (numbers.length !== 1) {
      console.log("Provide exactly 1 number for tan operation.");
    } else {
      console.log(Math.tan(numbers[0]));
    }
    break;
  case "random":
    const length = numbers[0] || 4; // default length 4
    console.log(getRandomNumber(length));
    break;
  default:
    console.log("Unknown operation. Supported: add, sub, mult, divide, sin, cos, tan, random");
}
