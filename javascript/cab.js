
let distance = 10;
let waitingTime = 15;
let fare = 0;

if (distance < 0 || waitingTime < 0) {
    console.log("Invalid Trip Details");
}
else {
    if (distance <= 5) {
        fare = distance * 50;
    }
    else {
        fare = (5 * 50) + ((distance - 5) * 15);
    }

    let waitingCharge = waitingTime * 2;

    let totalFare = fare + waitingCharge;

    console.log("Distance Travelled: " + distance + " km");
    console.log("Waiting Time: " + waitingTime + " minutes");
    console.log("Travel Fare: Rs." + fare);
    console.log("Waiting Charge: Rs." + waitingCharge);
    console.log("Total Cab Fare: Rs." + totalFare);
}
