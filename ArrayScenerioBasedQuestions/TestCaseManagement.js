let Testcases =["LoginTest","paymentTest","searchTest"]
let Testcases1 = Testcases.slice()
let firsttwo=Testcases1.slice(0,2)
console.log(firsttwo)
Testcases1.reverse()
console.log("new array:", Testcases1)
console.log("original array:", Testcases)