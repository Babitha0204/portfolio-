
let mark1 = 85;
let mark2 = 90;
let mark3 = 80;

if (
    mark1 < 0 || mark1 > 100 ||
    mark2 < 0 || mark2 > 100 ||
    mark3 < 0 || mark3 > 100
) {
    console.log("Invalid Marks");
} else {
    let total = mark1 + mark2 + mark3;
    let percentage = total / 3;

    console.log("Total Marks: " + total);
    console.log("Percentage: " + percentage.toFixed(2) + "%");

    if (percentage >= 90) {
        console.log("Grade: A");
    } else if (percentage >= 80) {
        console.log("Grade: B");
    } else if (percentage >= 70) {
        console.log("Grade: C");
    } else if (percentage >= 60) {
        console.log("Grade: D");
    } else if (percentage >= 50) {
        console.log("Grade: E");
    } else {
        console.log("Grade: Fail");
    }
}
