let numbers=[1,2,3,4,5,6]
numbers.splice(2,2,10,11,12)
console.log(numbers)

let fruits=["apple","banana","grapes","mango"]
console.log(fruits.indexOf("kiwi"));

const employeeNames = [
    "John",
    "David",
    "Smith",
    "Peter",
    "Raj"
];

// Get last three employees
const lastThree = employeeNames.slice(2,5);

console.log(lastThree);