// Array
let numbers = [2, 3, 4, 5, 10, 11, 15, 17, 20];

//current diesel price 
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

// Looping through array
for (let i = 0; i < numbers.length; i++) {
  if (isPrime(numbers[i])) {
    console.log(numbers[i] + " is Prime");
  } else {
    console.log("Not Prime → Diesel Price in Kenya: " + dieselPrice);
  }
}
