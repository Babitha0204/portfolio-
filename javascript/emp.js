
let basicSalary = 30000;

let hra = basicSalary * 0.20;
let da = basicSalary * 0.10;
let allowance = basicSalary * 0.05;

let grossSalary = basicSalary + hra + da + allowance;

let tax = grossSalary * 0.10;

let netSalary = grossSalary - tax;

console.log("Basic Salary: Rs." + basicSalary);
console.log("HRA: Rs." + hra);
console.log("DA: Rs." + da);
console.log("Allowance: Rs." + allowance);
console.log("Gross Salary: Rs." + grossSalary);
console.log("Tax: Rs." + tax);
console.log("Net Salary: Rs." + netSalary);
