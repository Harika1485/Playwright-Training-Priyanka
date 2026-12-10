let number = 153;
let originalNumber = number;
remainder=0,sum=0;
while(number>0){
    remainder=number%10;
    number=Math.floor(number/10);
    sum=sum+remainder*remainder*remainder;
}
if(sum===originalNumber){
    console.log(`${originalNumber} is an Armstrong number`);
} else {
    console.log(`${originalNumber} is not an Armstrong number`);
}