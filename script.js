// Selecting elements
const studentName = document.getElementById("studentName");
const studentMark = document.getElementById("studentMark");
const submitBtn = document.getElementById("submitBtn");
const resultDiv = document.getElementById("result");
const studentList = document.getElementById("studentList");

// Button click event
submitBtn.addEventListener("click", function () {

    // Reading values
    const name = studentName.value.trim();
    const mark = parseInt(studentMark.value);

    // Validation
    if (name === "" || isNaN(mark)) {
        resultDiv.textContent = "Please enter both name and mark.";
        resultDiv.style.color = "red";
        return;
    }

    if (mark < 0 || mark > 100) {
        resultDiv.textContent = "Mark must be between 0 and 100.";
        resultDiv.style.color = "red";
        return;
    }

    // Determine grade
    let status = "";
    let grade = "";

    if (mark >= 80) {
        status = "PASS";
        grade = "Distinction";
    } else if (mark >= 65) {
        status = "PASS";
        grade = "Merit";
    } else if (mark >= 50) {
        status = "PASS";
        grade = "Pass";
    } else {
        status = "FAIL";
        grade = "Fail";
    }

    // Display result
    resultDiv.textContent =
        `${name} scored ${mark}% - ${status} (${grade})`;

    resultDiv.style.color =
        status === "PASS" ? "green" : "red";

    // Create list item
    const listItem = document.createElement("li");

    listItem.textContent =
        `${name} - ${mark}% - ${status} (${grade})`;

    // Append to list
    studentList.appendChild(listItem);

    // Clear inputs
    studentName.value = "";
    studentMark.value = "";
});