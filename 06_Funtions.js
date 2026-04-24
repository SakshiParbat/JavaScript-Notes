// //Ex: let fnc = function(){
// //    code;
// //};                          //Function Expression
// //fnc();

// // //1. Function Declaration 
// function Add(a, b){
//     console.log(a + b);
// }
// Add(32, 80);

// //2. Function Expression 
// let Division = function(x, y){
//     console.log(x / y);
// }
// Division(10, 5);
// Division(25, 5);
// Division(100, 20);
// Division(81, 9);

// //3. Arrow Function
// let multiplication = (p, q) => {
//     console.log( p * q);
// }
// multiplication(5, 6);
// multiplication(20, 5);
// multiplication(30, 4);
// multiplication(13, 7);

// //4. Function with Parameters and Arguments
// function personal(v1){
//     console.log(`${v1} is a good girl`);
// }
// personal('Sakshi');
// personal('Pooja');
// personal('Sujata');
// personal('Amruta');
// personal('Aarya');

// //5. funtion Default , Rest and Spread Operator
// //Default Parameter
// function add(A = 0, B = 0){
//     console.log(A + B);
//     console.log(A * B);
// }
// add(30, 30);

// //6. Rest Parameter
// function abcd(a,b,c,d,e,f,...val){
//     console.log(a,b,c,d,e,f,val);
// }
// abcd(1,2,3,4,5,6,7,8,9);

// //7. Return Values and early returns
// //Return
// //Ex.1 
// function Hii(){
//     return "How Are You?";
// }
// let val = Hii();
// console.log(val);

// //Ex.2
// function ABCD(v){
//     return 20 + v;
// }
// let sum = ABCD(30);
// console.log(sum);

// //Ex.3
// function Hina(v){
//     return 40 + v;
// }
// let res = Hina();
// console.log(res);

// //8. First Class Functions -> Functions Ko value ki tarah treat kar sakte hai
// //Ex.1
// function abcd(val){
//     val();
// }
// abcd(function(){
//     console.log("Hello From First Class Function");
// });

// //9. Pure Vs Impure Functions.
// //Aisa Function jo ki bahar ki value ko na badle wo hai pure function.
// //Ex.1 Pure Function
// let a = 30;
// function abcd(){
//     console.log("Heyy");
// }
// function huii(){
//     a++;
// }

// Impure Function => Aisa function jo bahar ki value ko badal de wo hai impure function.

// 10. Closures ans Lexical Scoping Function
// Closure => Ek function jo return kare ek aur function aur return hone wala function 
// humesha use karega parent function ka koi variable.
// Ex.
// function xuv(){
//     let a = 30;
//     return function(){
//         console.log(a);
//     }
// }
// xuv()();

// // Lexical Scoping => Ek Function jo apne parent function ke variable ko access kar sakta hai.
// // Ex.
// function sakshi(){
//     let a = 20;
//     function pooja(){
//         let b =990;
//         function sujata(){
//             let c = 40;
//             console.log(a + b + c);
//         }
//         sujata();
//     }
//     pooja();
// }
// sakshi();

// // 11. Higher Order Function => Aisa Function jo function hota hai jo ki return kare function ya fir accept 
// // kare ek function apne parameter mein.
// // Ex.
// function higherOrder(){
//     return function(){
//         console.log("Heyy");
//     };
// }
// let val = higherOrder();
// val();

// //12. IIFE(Immediately Invoked Function Expression) => Aisa function jo ki declare hote hi invoke 
// // ho jata hai.
// //Ex.
// (function(){
//     console.log("Hello From IIFE Function");
// })();

// //13. Hoisting diffrence between declaration and expression.
// //Ex.1 Function Declaration Hiosting
// hoistedFunction();
// function hoistedFunction(){
//     console.log("Hello From Hoisted Function");
// }

// //Ex.2 Function Expression Hoisting
// // notHoistedFunction(); //Error
// abc();
// let abc = function(){
//     console.log("Heyy");
// }


