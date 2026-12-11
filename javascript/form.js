
let name = "Babitha";
let email = "babitha@gmail.com";
let phone = "9876543210";
let password = "Babi@123";

if (name.trim() === "") {
    console.log("Name is required");
}
else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    console.log("Invalid Email Address");
}
else if (!/^\d{10}$/.test(phone)) {
    console.log("Phone Number must contain 10 digits");
}
else if (password.length < 8) {
    console.log("Password must contain at least 8 characters");
}
else {
    console.log("Registration Successful");
}
