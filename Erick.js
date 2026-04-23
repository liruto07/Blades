// Function to generate random array of 13 numbers (1–50)
function generateRandomArray() {
  return Array.from({ length: 13 }, () => Math.floor(Math.random() * 50) + 1);
}

// Function to get even numbers
function getEvenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}

// Function to get odd numbers
function getOddNumbers(arr) {
  return arr.filter(num => num % 2 !== 0);
}

// Run everything
let arr = generateRandomArray();

console.log("Original array:", arr);
console.log("Even numbers:", getEvenNumbers(arr));
console.log("Odd numbers:", getOddNumbers(arr));