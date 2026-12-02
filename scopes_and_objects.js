// TODO: Create a global variable called globalCount 
let globalCount = 10;

// TODO: Create a function that demonstrates local scope 
function incrementCount() {
  let localCount = 5;
  globalCount ++;
  localCount ++;
console.log(globalCount, localCount);
 
}
incrementCount();

// TODO: Create a function that tries to modify both variables 
function modifyVariables() {
  localCount ++;
  globalCount ++;
  console.log(globalCount, localCount);
  
}
modifyVariables();

// TODO: Create a Student constructor function
function Student(name, gender, grade) {
  this.name = name;
  this.gender = gender;
  this.grade = grade;
  
}

// TODO: Create several student instances 
const student1 = new Student('Jennifer', 'Female', 10);
const student2 = new Student('Karen', 'Female', 11);
const student3 = new Student('Thandi', 'Female', 12);

// TODO: Create an object literal with nested properties 
const unathi = {
  name: 'Unathi',
  gender: 'Female',
  subjects: {
    maths: 65,
    english: 77,
    economics: 86,
  }
};
