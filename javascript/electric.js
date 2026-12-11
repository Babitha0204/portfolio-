
let units = 250;
let bill = 0;

if (units < 0) {
    console.log("Invalid Units");
} else {
    if (units <= 100) {
        bill = units * 1.50;
    } else if (units <= 200) {
        bill = (100 * 1.50) +
               ((units - 100) * 2.50);
    } else {
        bill = (100 * 1.50) +
               (100 * 2.50) +
               ((units - 200) * 4.00);
    }

    console.log("Units Consumed: " + units);
    console.log("Electricity Bill: Rs." + bill.toFixed(2));
}
