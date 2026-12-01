// TODO: Create a global variable called globalCount
let globalCount = 0

// TODO: Create a function that demonstrates local scope
function localScope() {
  let food = "pizza"
   return console.log("locally scoped variable:", food); 
}

// TODO: Create a function that tries to modify both variables
function modifyVariable(){
  food = "Cheese pizza"
  globalCount = 20
}

// TODO: Create a Student constructor function
function Student(first, last, age, year) {
  this.firstName = first;
  this.lastName = last;
  this.age = age;
  this.year = year;
}

// TODO: Create several student instances
const learner1 = new Student('Jack','August', 20, "First year")
const learner2 = new Student('Cooper','Henry', 19, "Second year")
const learner3 = new Student('Kate','Blue', 22, "Third year")
const learner4 = new Student('Sam','Winter', 21, "Second year")

// TODO: Create an object literal with nested properties
const studentProfile = {
  studentNumber: 3546585,
  userName: 'Mikyle.p',
  campus: 'Mowbray',
  email: 'mikylepetersen@gmail.com',
  modules:{ 
    English: 'Litreture',
    Math: 'Algebra',
    History: 'World war II'
  }
}