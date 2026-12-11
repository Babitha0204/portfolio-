
let totalClasses = 100;
let attendedClasses = 85;

if (totalClasses <= 0 || attendedClasses < 0 ||
    attendedClasses > totalClasses) {
    console.log("Invalid Attendance Details");
}
else {
    let percentage = (attendedClasses / totalClasses) * 100;

    console.log("Total Classes: " + totalClasses);
    console.log("Attended Classes: " + attendedClasses);
    console.log("Attendance Percentage: " + percentage + "%");

    if (percentage >= 75) {
        console.log("Student is Eligible for Examination");
    }
    else {
        console.log("Student is Not Eligible for Examination");
    }
}
