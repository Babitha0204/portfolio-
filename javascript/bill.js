
let purchaseAmount = 5000;
let discount = 0;

if (purchaseAmount >= 5000) {
    discount = 20;
} else if (purchaseAmount >= 3000) {
    discount = 10;
} else if (purchaseAmount >= 1000) {
    discount = 5;
}

let discountAmount = (purchaseAmount * discount) / 100;
let totalBill = purchaseAmount - discountAmount;

console.log("Purchase Amount: Rs." + purchaseAmount);
console.log("Discount: " + discount + "%");
console.log("Discount Amount: Rs." + discountAmount);
console.log("Total Bill Amount: Rs." + totalBill);
