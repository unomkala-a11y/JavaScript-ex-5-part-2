// TODO: Create a multiline string using template literals 
let name = "Unathi";
let age = 20;
let message = `Hello, my name is ${name}. I am ${age} years old. I love anything related to food.`;
console.log(message);

// TODO: Create a function that uses template literals for HTML generation
function profileInformation(name, gender) {
  return `<div>
  <h1>${name}</h1>
  <p>${gender}</p>
  </div>`;
}
console.log(profileInformation("Unathi", "Female"));

// TODO: Convert regular functions to arrow functions 
const profileInformationArrow = (name, gender) => {
return `<div>
<h1>${name}</h1>
<p>${gender}</p>
</div>`;
}
console.log(profileInformationArrow("Unathi", "Female"));

// TODO: Use arrow functions with array methods
let people = ['Sarah', 'John', 'Paul']
let shoutNames = people.map(name => name.toUpperCase());
console.log(shoutNames);

