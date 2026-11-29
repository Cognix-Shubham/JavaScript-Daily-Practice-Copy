// Question 6: Calculate simple interest

let principal = Number(prompt("Enter principal amount:"));
let rate = Number(prompt("Enter interest rate:"));
let time = Number(prompt("Enter time in years:"));

let interest = (principal * rate * time) / 100;

console.log("Simple Interest =", interest);
