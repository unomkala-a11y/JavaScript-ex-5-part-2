// TODO: Create a function called sum. The function will take in a parameter and calculate all the numbers from 0-> the parameter. You must check if the parameter is an integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowed to use methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Make sure to test your code effectively.
function sum(number){
  if (typeof number !== 'number' || number % 1 !== 0) {
   return "The value passed is not a number";
 
  }
  let total = 0;
  for (let i = 0; i <= number; i++){
      total = total + i;
  }
  return total;
}
console.log(sum(3));
console.log(sum(5));
console.log(sum(5.5));

// TODO: Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4)-> 4*3*2*1 //output 24
function factorial(number){
  if (typeof number !== 'number' || number % 1 !== 0){
    return 'The value passed is not a number';
  }
  let total = 1;
  for (let i = number; i >= 1; i--){
    total = total * i;
  }
  return total;
}
console.log(factorial(3));
console.log(factorial(6));
console.log(factorial(5.5));


// TODO: Create a function called funkyMath . If this function is called with 2 arguments the function will subtract the first from the second. If the function is called with 3 arguments it will add all 3 numbers together. If the function is called with 4 arguments it will add together argument 1 and 2 , 3 and 4 separately. Then divide them accordingly, eg funkyMath(8,2,3,5)-> 8+2 divided by 3+5-> 10/8 //output 1,25
function funkyMath(...numbers){
  if (numbers.length === 2) {
    return numbers[1] - numbers[0];
  }
  if (numbers.length === 3) {
    return numbers[0] + numbers[1] + numbers[2];
  }
  if (numbers.length === 4) {
    let team1 = numbers[0] + numbers[1];
    let team2 = numbers[2] + numbers[3];
    return team1 / team2;
  }
}
console.log(funkyMath(8, 2));
console.log(funkyMath(1, 2, 3));
console.log(funkyMath(8, 2, 3, 5));

// TODO: Create a loop that will remove all the odd numbers from the array and add them to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()
let numbers =[1, 2, 33, 45, 6, 44];
let oddNumbers = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 !== 0) {
    oddNumbers.push(numbers[i]);
  }
}
oddNumbers.sort((a, b) => a - b);
console.log(oddNumbers);

// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car
let me = {
  firstName: "Unathi",
  lastName: "Nomkala",
  age: 20,
  dreamCar: "Polo GTI"
};
console.log(me);

// TODO: Create and add a new property and value of ‘favourite food’ to the object
me.favouriteFood = "Fish and Chips"
console.log(me);

// TODO: . Now delete the age property from the object
delete me.age
console.log(me);











