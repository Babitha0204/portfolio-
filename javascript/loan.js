
let age = 25;
let salary = 35000;
let creditScore = 750;

if (age < 0 || salary < 0 ||
    creditScore < 0 || creditScore > 900) {
    console.log("Invalid Customer Details");
} else if (
    age >= 21 &&
    salary >= 25000 &&
    creditScore >= 700
) {
    console.log("Customer is Eligible for Loan");
} else {
    console.log("Customer is Not Eligible for Loan");
}
