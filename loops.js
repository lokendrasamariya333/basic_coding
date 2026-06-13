//  1 se 10 tak print karo
//  Array ke har fruit print karo
//  1 se 10 tak sirf even numbers


// 1. for loop
for(let i = 1; i <= 10; i++) {
    console.log(i);
}


// 2. for...of
let fruits = ["mango", "apple", "banana", "grapes"];
for(let fruit of fruits) {
    console.log(fruit);
}


// 3. even numbers
let numbers = [1,2,3,4,5,6,7,8,9,10];
for(let num of numbers) {
    if(num % 2 === 0) {
        console.log(num);
    }
}
