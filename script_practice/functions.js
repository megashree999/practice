console.log("=== FUNCTION TYPES DEMO START ===");

// 1. Named Function (Declaration)
function add(a, b) {
  return a + b;
}
console.log("Add:", add(10, 5));


// 2. Function Expression
const sub = function (a, b) {
  return a - b;
};
console.log("Sub:", sub(10, 5));


// 3. Anonymous Function (used immediately)
setTimeout(function () {
  console.log("Anonymous Function executed");
}, 500);


// 4. Arrow Function
const mul = (a, b) => a * b;
console.log("Mul:", mul(10, 5));


// 5. Arrow Function (single parameter)
const square = x => x * x;
console.log("Square:", square(4));


// 6. Arrow Function (no parameter)
const greet = () => console.log("Hello from Arrow");
greet();


// 7. Callback Function
function calculate(a, b, callback) {
  return callback(a, b);
}
console.log("Callback Add:", calculate(5, 3, (x, y) => x + y));


// 8. IIFE (Immediately Invoked Function)
(function () {
  console.log("IIFE executed immediately");
})();


// 9. Higher-Order Function
function outer() {
  return function inner() {
    console.log("Inner function executed");
  };
}
outer()();


// 10. Function with Default Parameter
function welcome(name = "Guest") {
  console.log("Welcome", name);
}
welcome();
welcome("Ravi");


// 11. Constructor Function
function Employee(id, name) {
  this.id = id;
  this.name = name;
}
const emp1 = new Employee(101, "Anu");
console.log("Employee Object:", emp1);


// 12. Generator Function
function* generator() {
  yield "First";
  yield "Second";
}
const gen = generator();
console.log("Generator:", gen.next().value);
console.log("Generator:", gen.next().value);


console.log("=== FUNCTION TYPES DEMO END ===");
