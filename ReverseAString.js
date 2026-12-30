function reverse(){
let str=String(document.getElementById("demo").value);
//let rev = str.split("").reverse().join("");
let rev="";
for(let i=str.length-1;i>=0;i--)
{
    rev+=str[i];
}
document.getElementById("demo1").innerHTML="<b>Reverse of the string is: </b>"+rev;
}