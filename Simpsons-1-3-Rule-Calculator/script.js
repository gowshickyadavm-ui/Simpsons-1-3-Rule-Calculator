function f(x){
return x*x;
}

function calculate(){

let a=parseFloat(document.getElementById("a").value);
let b=parseFloat(document.getElementById("b").value);
let n=parseInt(document.getElementById("n").value);

if(n%2!=0){
alert("Intervals must be even");
return;
}

let h=(b-a)/n;

let sum=f(a)+f(b);

for(let i=1;i<n;i++){

let x=a+i*h;

if(i%2==0)
sum+=2*f(x);
else
sum+=4*f(x);

}

let result=(h/3)*sum;

document.getElementById("result").innerHTML =
"Integral Value = "+result;
}
