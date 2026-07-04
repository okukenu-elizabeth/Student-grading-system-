document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    const tableBody = document.querySelector(".grading-table tbody");

    // 1. REAL-TIME CALCULATION AS YOU TYPE
    if (tableBody) {
        tableBody.addEventListener("input", (event) => {
            if (event.target.classList.contains("input-score")) {
                const row = event.target.closest("tr");
                const inputs = row.querySelectorAll("input");

                if (inputs.length >= 4) {
                    const caScore = parseFloat(inputs[0].value) || 0;   
                    const examScore = parseFloat(inputs[1].value) || 0; 

                    const totalScore = caScore + examScore;

                    inputs[2].value = totalScore;           
                    inputs[3].value = getGrade(totalScore);  
                }
            }
        });
    }

    // 2. GENERATE SUMMARY ON BUTTON CLICK WITH STRICT VALIDATION
    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault(); // Stop page reload

            // Target the input elements
            const nameInput = document.getElementById("name");
            const admissionInput = document.getElementById("admission");
            const classSelect = document.getElementById("class");

            // Extract values and trim empty spaces
            const studentName = nameInput ? nameInput.value.trim() : "";
            const admissionNum = admissionInput ? admissionInput.value.trim() : "";
            const studentClass = classSelect ? classSelect.value : "";

            // STOPS EXECUTION IF ANY FIELDS ARE EMPTY
            if (!studentName) {
                alert("Please enter the Student Name.");
                if (nameInput) nameInput.focus();
                return;
            }
            if (!admissionNum) {
                alert("Please enter the Admission Number.");
                if (admissionInput) admissionInput.focus();
                return;
            }
            if (!studentClass) {
                alert("Please select a Class from the dropdown menu.");
                if (classSelect) classSelect.focus();
                return;
            }

            const rows = tableBody.querySelectorAll("tr");
            let totalAccumulatedScore = 0;
            let totalSubjectsCount = 0;

            rows.forEach((row) => {
                const inputs = row.querySelectorAll("input");
                if (inputs.length >= 4) {
                    const totalScore = parseFloat(inputs[2].value) || 0;
                    totalAccumulatedScore += totalScore;
                    totalSubjectsCount++;
                }
            });

            const maxPossibleScore = totalSubjectsCount * 100;
            const finalPercentage = maxPossibleScore > 0 ? ((totalAccumulatedScore / maxPossibleScore) * 100).toFixed(2) : 0;
            const overallRemark = getOverallRemark(finalPercentage);

            // Render final card if all validations passed
            displayResultDashboard(studentName, admissionNum, studentClass, totalAccumulatedScore, maxPossibleScore, finalPercentage, overallRemark);
        });
    }
});

// Grading scale rule matrix
function getGrade(score) {
    if (score >= 70) return "A";
    if (score >= 60) return "B";
    if (score >= 50) return "C";
    if (score >= 45) return "D";
    return "F";
}

// Remarks builder rule matrix
function getOverallRemark(percentage) {
    if (percentage >= 70) return "Excellent Performance! Keep it up.";
    if (percentage >= 60) return "Very Good Performance.";
    if (percentage >= 50) return "Good Pass.";
    return "Fair Performance. Work harder next term.";
}

// Visual report builder
function displayResultDashboard(name, admission, className, total, max, percent, remark) {
    let resultBox = document.getElementById("result-summary-box");
    
    if (!resultBox) {
        resultBox = document.createElement("div");
        resultBox.id = "result-summary-box";
        resultBox.style.cssText = "margin: 30px auto; max-width: 600px; padding: 20px; border: 2px solid #0056b3; border-radius: 8px; background: #fff; color: #333; font-family: sans-serif; box-shadow: 0 4px 10px rgba(0,0,0,0.15);";
        document.body.appendChild(resultBox);
    }

    resultBox.innerHTML = `
        <h2 style="text-align: center; color: #0056b3; border-bottom: 2px solid #0056b3; padding-bottom: 10px; margin-top: 0;">STUDENT PERFORMANCE REPORT</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Admission No:</strong> ${admission}</p>
        <p><strong>Class:</strong> ${className}</p>
        <hr style="border: 0; border-top: 1px solid #ccc; margin: 15px 0;">
        <p><strong>Total Cumulative Score:</strong> ${total} / ${max}</p>
        <p><strong>Final Percentage:</strong> <span style="font-size: 1.3em; color: #2e7d32; font-weight: bold;">${percent}%</span></p>
        <p><strong>Principal's Remark:</strong> <em>${remark}</em></p>
    `;

    resultBox.scrollIntoView({ behavior: "smooth" });
}