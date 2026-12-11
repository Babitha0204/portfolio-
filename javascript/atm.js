
let balance = 10000;
let choice = 3;
let amount = 2000;

if (choice == 1) {
    console.log("Available Balance: Rs." + balance);
}
else if (choice == 2) {
    if (amount <= 0) {
        console.log("Invalid Deposit Amount");
    }
    else {
        balance = balance + amount;
        console.log("Amount Deposited: Rs." + amount);
        console.log("Updated Balance: Rs." + balance);
    }
}
else if (choice == 3) {
    if (amount <= 0) {
        console.log("Invalid Withdrawal Amount");
    }
    else if (amount <= balance) {
        balance = balance - amount;
        console.log("Amount Withdrawn: Rs." + amount);
        console.log("Remaining Balance: Rs." + balance);
    }
    else {
        console.log("Insufficient Balance");
    }
}
else {
    console.log("Invalid Choice");
}
