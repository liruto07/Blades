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
