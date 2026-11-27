console.log(1 + "2" + 3); //123
console.log(1 + 2 + "3"); //33
console.log("5" * true); //5
console.log(10 > 5 > 1); //false
let a = 2;
    let b = a++ + ++a;
    console.log(a, b); //(4,6) 

let a = 3;
console.log(a++ + a++ + ++a); //10*/

console.log(5 * 2 == "10"); //false

8.
let x = 1;
let y = ++x + x++ + x; //7
console.log(x, y); //3,7

console.log(10 > 5 && 20 < 30); //true

console.log(null || undefined || "Playwright"); // Playwright