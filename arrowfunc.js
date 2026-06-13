// // Yeh teen functions arrow function mein badlo
// function greet(name) {
//     return "Hello " + name;
// }
// function isAdult(age) {
//     if(age >= 18) {
//         return "Adult hai";
//     } else {
//         return "Adult nahi hai";
//     }
// }
// function add(a, b) {
//     return a + b;
// }
// 1. greet
const greet = (name) => `Hello ${name}`;
console.log(greet("Lokendra")); 


const isAdult = (age) => age >= 18 ? "Adult hai" : "Adult nahi hai";
console.log(isAdult(24));  
console.log(isAdult(15));  


const add = (a, b) => a + b;
console.log(add(5, 4));  