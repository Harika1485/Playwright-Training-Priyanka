let number = 121;
originalNumber=number;
remainder=0, reverse=0;
while(number>0){
remainder = number%10;
number= Math.floor(number/10);
reverse= reverse*10+remainder;
}
if(reverse===originalNumber){
    console.log("the number is palindrome");}
    else{
    console.log("the number is not palindrome");
}


