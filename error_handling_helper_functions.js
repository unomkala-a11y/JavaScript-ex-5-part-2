// TODO: Create a function that validates user input
function validateCakes(dish){
  if (typeof dish !== 'string'|| dish.trim()==='') {
    throw new Error('Dish must be text');
  }
  const cleanDish = dish.trim().toLowerCase();
  const allowedCakes = ['vanilla cake', 'chocolate cake', 'velvet cake', 'forest cake',];
  if (!allowedCakes.includes(cleanDish)){
    throw new Error('Only my flavoured cakes allowed!');
  }
  return `${cleanDish} is allowed!`;
}
console.log(validateCakes('vanilla cake'));
//console.log(validateCakes('seafood pasta'));


// TODO: Create a function that demonstrates multiple error types 
function validateInput(userInput) {
  if (typeof userInput !== 'string') {
    throw new TypeError('Input must be a string!');
  }
  if (userInput.length === 0) {
      throw new Error('Input cannot be empty!');
  }
  if (userInput.length > 10) {
    throw new RangeError('Input is too long! Max 10 characters.');
  }
  return userInput + 'is valid!';
}

try {
  console.log(validateInput("shine"));  
} catch (error) {
  console.log("Error:", error.message);
  
}

try {
  console.log(validateInput("thisismyworld"));  
} catch (error) {
  console.log("Error:", error.name, "_", error.message);
  
}

try {
  console.log(validateInput(246));  
} catch (error) {
  console.log("Error:", error.name, "_", error.message);
  
}

try {
  console.log(validateInput(""));
} catch (error) {
  console.log("Error:", error.name, "_", error.message);
  
}

// TODO: Create a collection of helper functions for string manipulation
function capitalizeFirstLetter(str) {
  validateInput(str);
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverseString(str) {
  validateInput(str);
  return str.split("").reverse().join("");
}

function countVowels(str) {
  validateInput(str);
  let count = 0;
  let vowels = "aeiouAEIOU";
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
console.log(capitalizeFirstLetter('shine'));
console.log(reverseString('shine'));
console.log(countVowels('shine'));

// TODO: Create helper functions for array operations
function validateArray(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Input must be an array!");
  }
  if (arr.length === 0) {
    throw new Error("Input cannot be empty!")
  }
}
function sumArray(arr) {
  validateArray(arr);
  let total = 0;
  for (let num of arr) {
    total += num;
  }
  return total;
}

function findMax(arr) {
  validateArray(arr);
  let max = arr[0];
  for (let num of arr) {
    if (num > max) {
      max = num;
    }
  }
  return max;
}

function removeDuplicates(arr) {
  validateArray(arr);
  return [...new Set(arr)];
}
console.log(sumArray([2, 3, 6, 8]));
console.log(findMax([3, 6, 9, 12]));
console.log(removeDuplicates([3, 3, 6, 6, 9 ]));
