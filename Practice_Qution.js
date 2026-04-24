
//Q1. Print numbers from 1 to 10 using a for loop.
// for(let i=1; i<11; i++){
//     console.log(i);
// }

//Q2. Print Numbers from 10 to 1 using a while loop.
// let j = 10;
// while(j > 0){
//     console.log(j);
//     j--;
// }

//Q3. Print numbers from 1 to 20 using a for loop.
// for(let k=1; k<=20; k++){
//     if(k % 2 === 0){
//         console.log(k);
//     }
// }

//Q4. Print odd numbers from 1 to 15 using a while loop.
// let i = 1;
// while(i<16){
//     if(i % 2 == 1){
//         console.log(i);
        
//     }
//     i++;
// }

//Q5. Print multiplication table of 5 using a for loop.(i.e., 5 * 1 = 5, 5 * 10 = 50)
//Example: 1
// for(let i = 1; i < 11; i++){
//     console.log(5*i);
// }

//Example: 2️⃣
// for(let i = 1; i < 11; i++){
//     console.log(`5 * ${i} = ${5 * i}`);
// }


//Q6. Find the sum of numbers from 1 to 100 using a loop.
// let sum = 0;
// for(let i=1; i<101; i++){
//     sum = sum + i;
// }
// console.log(sum);


//Q7. Print all numbers between 1 to 50 that are divisible by 3.
// for(let i = 1; i < 51; i++){
//     if(i % 3 === 0){
//         console.log(i);
//     }
// }

//Q8. Ask the user for a number and print whether each number from 1 to that number is even or odd.
//(e.g., "1 is odd", "2 is even".)
// const prompt = require("prompt-sync")();
// let getUser = prompt("Give a number: ");

// for(let j = 1; j <= getUser; j++) {
//     if(j % 2 === 0 ) {
//         console.log(`${j} is even`);
//     } else {
//         console.log(`${j} is odd`);
//     }
// }

// const prompt = require("prompt-sync")();

// let getUser = prompt("Give a number: ");
// console.log("You entered:", getUser);

//Q9. Count how many numbers between 1 to 100 are divisible by both 3 and 5.
//Example:1
// let count = 0;
// for(let i = 1; i < 101; i++){
//     if(i % 3 === 0 && i % 5 === 0){
//         // console.log(i);
//         count ++;
//     }

// }

// console.log("Count of numbers divisible by both 3 and 5:", count);

// //Example:2️
// for(i = 1; i < 101; i++){
//     if(i % 3 === 0){
//         console.log(i);
//     }
//     else if(i % 5 === 0){
//         console.log(i);
//     }
//     else{
//         continue;
//     }
// }

//Loops Practice Questions

//Q1. Print numbers from 1 to 10 using a for loop.
// for(let i=1; i<=1; i++){
//     console.log(i);
// }

//Q2. Print Numbers from 10 to 1 using a while loop.
// let j =10;
// while(j > 0){
//     console.log(j);
//     j--;
// }

//Q3. Print even numbers from 1 to 20 using a for loop.
// for(let a = 1; a <= 30; a++){
//     if(a % 2 === 0){
//         console.log(a);
//     }
// }

//Q4. Print add number from 1 to 30 using a while loop.
// let b = 1;
// while(b <= 30){
//     if(b % 2 === 1){
//         console.log(b);
//     }
//     b++;
// }

//Q5. print the multiplication table of 2 using a for loop.
//Ex. 1
// for(let a = 1; a <= 10; a++){
//     console.log(2 * a);
// }

//Ex. 2 
// for(let b = 1; b <= 10; b++){
//     console.log(`3 * ${b} = ${3 * b}`);
// }

//Q6. Find the sum of numbers from 1 to 100 using a loop.
// let sum = 0;
// for(let i=1; i <=100; i++){
//     sum = sum + i;
// }
// console.log(sum);

//Q7. Print all numbers between 1 to 50 that are divisible by 3.
// for(let i = 1; i <= 50; i++){
//     if(i % 3 === 0){
//         console.log(i);
//     }
// }

//Q8. Ask the user for a number and print whether each number from 1 to that number is even or odd.
// const prompt = require("prompt-sync")();
// const prompt = require("prompt-sync")();
// let val = prompt("Given a number: ");
// for(let i = 1; i <= val; i++){
//     if(i % 2 === 0){
//         console.log(`${i}is even`);
//     }else{
//         console.log(`${i} is odd`);
//     }
// }

//Q9. Count how many numbers between 1 to 100 are divisible by both 3 and 5.
//Ex. 1
// for(let i = 1; i <= 101; i++){
//     if(i % 3 === 0){
//         console.log(i);
//     }
//     else if(i % 5 === 0){
//         console.log(i);
//     }
//     else{
//         continue;
//     }
// }

//Ex. 2 
// for(i = 1; i <= 101; i++){
//     if(i % 3 === 0 && i % 5 === 0){
//         console.log(i);
//     }
// }

//Loops Solve Qutions

//Q1. Stop at first multiple of 7️ 
//Write a loop from 1 to 100 that: 
//* Print each number
//* Stops completely when it finds the first numbers divisible by 7

// for(let i = 1; i < 101; i++){
//     console.log(i);
//     if(i % 7 === 0){
//         break;
//     }
// }

//Q2. Skip Multiples of 3
//Write a loop from 1 to 20 that: 
//* Skips number divisible by 3 
//* Prints all others
//(logic)- Use 'Continue'
//* Expected output: 1 2 4 5 7 8 10 11 .... (no 3, 6, 9, 12....)

// for(let i = 1; i < 21; i++){
//     if(i % 3 === 0 ) continue;
//     console.log(i);
// }

//Q3. print First 5 odd numbers only
//Write a loop from 1 to 100 that: 
//* print only 5 odd numbers
//* Then stops the loop
//(logic)- Use both if, countinue, and a counter + break
//* Expected output: 1 3 5 7 9 

// let count = 0;
// for(let i = 1; i < 101; i++){
//     if(i % 2 === 1){
//         count ++;
//         console.log(i);
//     }
//     if(count === 5)break;
//     }

//Functions Practice Questions
//Q1. What's the diffrence between function declaration and expression in terms of hoisting?
//Ex: 1 
// abcd();
// let abd = function(){

// }

//Ex:2 
// greet();
// function greet(){
//     console.log("Hello!"); 
// }

//Q2. Convert this function into arrow function.
// let adition = (a, b) => {
//     return a + b;
// }
// console.log(adition(5,30));

//Q3. Identify the parameters and arguments in the below function.
//  function welcome(name){
//     console.log(name);
//  }
//  welcome('Sakshi');

//Q4. How many parameters does this functions have and how many arguments are passed
// function demo(a, b, c){}
// demo(1, 2);

//Q5. Predict to the output: 
// function sayHi(name = "Gest"){
//     console.log("hii", name);
// }

// const student = {
//     name : "Sakshi",
//     age : 23,    
// }

// console.log(student.name, student.age);
