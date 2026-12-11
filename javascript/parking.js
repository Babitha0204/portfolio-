
let hours = 6;
let charges = 0;

if (hours <= 0) {
    console.log("Invalid Parking Hours");
}
else if (hours <= 2) {
    charges = hours * 20;
}
else if (hours <= 5) {
    charges = (2 * 20) + ((hours - 2) * 30);
}
else {
    charges = (2 * 20) + (3 * 30) + ((hours - 5) * 50);
}

if (hours > 0) {
    console.log("Parking Hours: " + hours);
    console.log("Total Parking Charges: Rs." + charges);
}
