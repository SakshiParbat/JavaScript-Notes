//1. Arithmetic Operators

let a = 20, b = 35;
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(b % a);
console.log(a ** b);

// Comparison Operators

let x = 70 , y = 40;
console.log(x == y);
console.log(x === y);
console.log(x != y);
console.log(x !==y);
console.log(x > y);
console.log(x < y);
console.log(x >= y);
console.log(x <= y);

//Assignment Operators

let C = 50;
C += 20;
C -= 11;
C *= 8;
C /= 4;
C %= 6;
C **= 4;
console.log(C);

//Logical Operators
//ex: 1

let p = 10, q = 20;
if(p > 5 && q > 25){
    console.log("A");
}else {
    console.log("B");
}

//ex:2️

let isAdmin = true;
let isLoggedIn = false;
 if(isAdmin || isLoggedIn){
    console.log("Access Granted");
 }else{
    console.log("Access Denied");
 }

 //ex:3

 let temp = 35;
  if(!(temp < 30)){
    console.log("Hot");
  }
  else{
    console.log("Pleasant");
  }

//Ternary Operator
//ex:1️

let score = 7;
let grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70? "C" : score >= 60 ? "D" : "Fail";
console.log(grade);

//ex:2️

let point = 20;
let status = point > 100 ? "Gold" : point > 50 ? "Silver" : "Bronze";
console.log(status);

//Increment and Decrement Operators
//ex:1 

let l = 5;
l++;
console.log(l);

//ex:2 
 
let m = 8;
++m;
console.log(m);

//ex:3 

let n = 30;
console.log(n--);
console.log(n);

//ex:4 

let o = 7;
let result = o++ + ++o;
console.log(result);

//ex:5 

let likes = 100;
function likePost(){
    return ++likes;
    console.log(likePost());
    console.log(likes);
}

//ex:6 

let count = 4;
if(count -- === 4){
    console.log("Matched");
}else{
    console.log("Not Matched");
}
