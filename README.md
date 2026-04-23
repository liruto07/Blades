GroupLeader-
        SARAH Nzilani
1.Sarah Nzilani-Challenge 3
for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

2.Linda Ruto-Challenge 2
let ages = [18, 18, 18, 19];

// Function to get total age
function getTotalAge(arr) {
  let total = 0;

  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }

  return total;
}

// Function to get average age
function getAverageAge(arr) {
  let total = getTotalAge(arr);
  return total / arr.length;
}

// Output
console.log("Total age:", getTotalAge(ages));
console.log("Average age:", getAverageAge(ages));

3.Joshua Mulinge-Challenge 4
// Array 
let numbers = [2, 3, 4, 5, 10, 11, 15, 17, 20];

//  current diesel price in Kenya 
let dieselPrice = 196;

// Function to check if a number is prime
function isPrime(num) {
  if (num <= 1) return false;

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

// Loop through array
for (let i = 0; i < numbers.length; i++) {
  if (isPrime(numbers[i])) {
    console.log(numbers[i] + " is Prime");
  } else {
    console.log("Not Prime → Diesel Price in Kenya: " + dieselPrice);
  }
}

4.Erick Gitika-Challenge 1
// Function to generate random array of 13 numbers (1–50)
function generateRandomArray() {
  return Array.from({ length: 13 }, () => Math.floor(Math.random() * 50) + 1);
}

// Function to get even numbers
function getEvenNumbers(arr) {
  return arr.filter((num) => num % 2 === 0);
}

// Function to get odd numbers
function getOddNumbers(arr) {
  return arr.filter((num) => num % 2 !== 0);
}

// Run everything
let arr = generateRandomArray();
