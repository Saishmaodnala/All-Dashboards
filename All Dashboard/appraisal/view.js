let viewAppraisal = document.querySelector("#view-appraisal");
let employeeId = document.getElementById("employeeId");
let appraisalsTableBody = document.getElementById("appraisalsTableBody");
let viewDetails = document.getElementById("view-appraisal-details");
let storedData = JSON.parse(localStorage.getItem("Appraisals")) || [];
let tableDiv = document.querySelector("#table-data");
let selectedData = [];

// View Appraisal Button Click
viewAppraisal.addEventListener("click", () => {
    
    appraisalsTableBody.innerHTML = "";
    selectedData = [];
    let count = 0;

    for (let i = 0; i < storedData.length; i++) {
        if (storedData[i].employeeId === employeeId.value) {
            createEmployeeRow(storedData[i], count++);
            selectedData.push(storedData[i]);
        }
    }
    if(count!=0){
        tableDiv.style.display="block";
        document.querySelector("#msg").style.display="none";
    } else{
        tableDiv.style.display="none";
        document.querySelector("#msg").style.display="block";
    }
    
});

// Create Table Row for Each Appraisal
function createEmployeeRow(appraisal, index) {
    let new_row = document.createElement("tr");
    new_row.innerHTML = `
        <td>${appraisal.employeeId}</td>
        <td>${appraisal.employeeName}</td>
        <td>${appraisal.appraisalName}</td>
        <td class="view-details">
            <span data-index="${index}" class="view-details-btn">View Details</span>
        </td>
    `;
    appraisalsTableBody.appendChild(new_row);
}

// Handle View Details Button Click
document.addEventListener("click", function (event) {
    if (event.target.classList.contains("view-details-btn")) {
        const selectedIndex = event.target.dataset.index;
        const selectedAppraisal = selectedData[selectedIndex];
        displayAppraisals(selectedAppraisal);
    }
});

// Display Selected Appraisal in Popup
function displayAppraisals(selectedAppraisal) {
    const overlay = document.getElementById("popup-overlay");
    const viewDetails = document.getElementById("view-appraisal-details");

    // Build content
    let html = `
        <span class="close-btn" id="close-btn">&times;</span>
        <h2>${selectedAppraisal.formId}</h2>
    `;

    for (let key in selectedAppraisal) {
        if (key !== "formId") {
            if (typeof selectedAppraisal[key] === "number") {
                let stars = "";
                for (let i = 0; i < selectedAppraisal[key]; i++) {
                    stars += `<span class="star">&#9733;</span>`;
                }
                html += `<p><strong>${key}:</strong> ${stars}</p>`;
            } else {
                html += `<p><strong>${key}:</strong> ${selectedAppraisal[key]}</p>`;
            }
        }
    }

    viewDetails.innerHTML = html;
    overlay.style.display = "flex";
    viewDetails.style.display = "block";

    // Add Close Button Handler (AFTER setting innerHTML)
    document.getElementById("close-btn").addEventListener("click", () => {
        overlay.style.display = "none";
        viewDetails.style.display = "none";
    });
}