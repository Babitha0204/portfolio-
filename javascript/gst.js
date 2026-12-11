
let price = 5000;
let gst = 18;
let discount = 10;

let discountAmount = (price * discount) / 100;

let discountedPrice = price - discountAmount;

let gstAmount = (discountedPrice * gst) / 100;

let finalPrice = discountedPrice + gstAmount;

console.log("Product Price: Rs." + price);
console.log("Discount Amount: Rs." + discountAmount);
console.log("GST Amount: Rs." + gstAmount);
console.log("Final Price: Rs." + finalPrice);
