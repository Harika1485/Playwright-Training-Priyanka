let str="programming"
let count=0;
for(i=0;i<str.length;i++)
{
    if(!"aeiou".includes(str[i]))
    {
        count++
    }
}
console.log(count)