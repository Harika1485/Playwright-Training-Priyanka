

let a=123;
let remainder=0,sum=0;
while(a>0){
     remainder = a%10;
    
    a= Math.floor(a/10);
    sum=sum+remainder;
}
console.log(sum);

console.log("-----------------------------");

let number =12345;
let rem=0, rev=0;
while(number>0){
    rem=number%10;
    number=Math.floor(number/10);
    rev=rev*10+rem;
}
console.log(`The reverse of the given number is ${rev}`);
console.log("------------------");

//print numbers from 1to 100 which are divisible by 5 and 10
for(let i=1;i<=100;i++){
    if(i%5===0 && i%10===0){
        console.log(i);
    }
}
console.log("--------------------");