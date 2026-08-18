// Function to calculate total, average, grade and result
function calculateGrade() {

    // Store the five subject marks
    let marks = [];

    // Read values from input fields
    for (let i = 1; i <= 5; i++) {

        let value = Number(
            document.getElementById("mark" + i).value
        );

        marks.push(value);
    }

    // Check whether all marks are valid
    for (let i = 0; i < marks.length; i++) {

        if (marks[i] < 0 || marks[i] > 100 || isNaN(marks[i])) {

            alert("Please enter valid marks between 0 and 100.");
            return;
        }
    }

    // Calculate total
    let total = 0;

    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
    }

    // Calculate average
    let average = total / marks.length;

    // Determine grade
    let grade;

    if (average >= 90) {
        grade = "A+";
    }
    else if (average >= 80) {
        grade = "A";
    }
    else if (average >= 70) {
        grade = "B";
    }
    else if (average >= 60) {
        grade = "C";
    }
    else if (average >= 50) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    // Determine pass or fail
    let status;

    if (marks.some(mark => mark < 40)) {
        status = "FAIL";
    }
    else {
        status = "PASS";
    }

    // Display results
    document.getElementById("total").textContent = total;

    document.getElementById("average").textContent =
        average.toFixed(2);

    document.getElementById("grade").textContent = grade;

    document.getElementById("status").textContent = status;
}