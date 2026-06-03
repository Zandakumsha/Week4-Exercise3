//Global variable called globalCount
var globalCount = 0;

// function that demonstrates local scope
function demonstrateLocalScope() {
  var localCount = 0;
  console.log("demonstrateLocalScope - initial localCount:", localCount); // 0
  localCount += 1;
  console.log("demonstrateLocalScope - incremented localCount:", localCount); // 1
  return localCount; // localCount is not available outside this function via the var keyword
}

// function that tries to modify both variables
function modifyVariables() {
  globalCount = 5;
  localCount = 10;

  console.log("modifyVariables - globalCount:", globalCount);
  console.log("modifyVariables - created global localCount:", localCount);
}

//Student constructor function
function Student(name, age) {
  this.name = name;
  this.age = age;
}
//Create several student instances
var student1 = new Student("Jackie", 18);
var student2 = new Student("Thabo", 19);
var student3 = new Student("Melikhaya", 17);

// Add a method on the prototype
Student.prototype.greet = function () {
  return (
    "Hi, my name is " + this.name + " and I am " + this.age + " years old."
  );
};

//an object literal with nested properties
var school = {
  name: "High School",
  location: "Cape Town",
  students: [
    { name: "Alice", age: 17 },
    { name: "Bob", age: 18 },
  ],
  classes: {
    year12: {
      teacher: "Mrs. Smith",
      subjects: ["Math", "English", "History"],
    },
  },
  addStudent: function (studentObj) {
    this.students.push(studentObj);
  },
};

// Demonstration calls (will print to the console when the page loads)
console.log("Initial globalCount:", globalCount);
demonstrateLocalScope();
console.log("After demonstrateLocalScope, globalCount still:", globalCount);
modifyVariables();
console.log("After modifyVariables, globalCount is now:", globalCount);
// show that localCount (created without var) exists globally now
console.log(
  "Accessing created localCount from global scope:",
  typeof localCount !== "undefined" ? localCount : "localCount is undefined",
);

// Student greetings
console.log(student1.greet());
console.log(student2.greet());
console.log(student3.greet());

// Manipulate object literal
school.addStudent({ name: "Zanele", age: 18 });
console.log("School students:", school.students);
