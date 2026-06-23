document.addEventListener("DOMContentLoaded", function () {
    const tabs = document.querySelectorAll('.tab');
    const contents = document.querySelectorAll('.tab-content');
    // const leftArrow = document.querySelector('.arrow-left');
    // const rightArrow = document.querySelector('.arrow-right');
    let currentIndex = 0;

    function activateTab(index) {
        tabs.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        tabs[index].classList.add('active');
        contents[index].classList.add('active');
        currentIndex = index;
    }

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => activateTab(index));
    });

    leftArrow.addEventListener('click', () => {
        let index = (currentIndex - 1 + tabs.length) % tabs.length;
        activateTab(index);
    });

    rightArrow.addEventListener('click', () => {
        let index = (currentIndex + 1) % tabs.length;
        activateTab(index);
    });

    // VALIDATION for all tabs
    document.querySelectorAll('.employee-name').forEach((input) => {
        const errorSpan = input.parentElement.querySelector(".employeeName-error");

        input.addEventListener("keypress", function (e) {
            const char = String.fromCharCode(e.which);
            if (!/^[A-Za-z\s]$/.test(char) || input.value.length >= 30) {
                e.preventDefault();
            }
        });

        input.addEventListener("input", function () {
            const value = input.value.trim();
            if (value.length < 5) {
                errorSpan.textContent = "Employee name must be at least 5 characters.";
            } else if (value.length > 30) {
                errorSpan.textContent = "Employee name cannot exceed 30 characters.";
            } else {
                errorSpan.textContent = "";
            }
        });
    });

    document.querySelectorAll('.employee-id').forEach((input) => {
        const errorSpan = input.parentElement.querySelector(".employeeId-error");

        input.addEventListener("input", function () {
            let value = input.value.toUpperCase();

            if (!value.startsWith("ATS0")) {
                value = "ATS0" + value.replace(/[^0-9]/g, "");
            }

            const prefix = "ATS0";
            const suffix = value.slice(4).replace(/[^0-9]/g, "");
            input.value = prefix + suffix.slice(0, 3);

            validateEmployeeId(input, errorSpan);
        });
    });

    function validateEmployeeId(input, errorSpan) {
        const employeeId = input.value;
        const employeeIdRegex = /^ATS0\d{3}$/;
        const isAllZeros = employeeId === "ATS000";
        const isInvalidPattern = employeeId === "ATS0000";

        if (employeeId && (!employeeIdRegex.test(employeeId) || isAllZeros || isInvalidPattern)) {
            errorSpan.textContent = isInvalidPattern
                ? "Employee ID cannot be 'ATS0000'."
                : isAllZeros
                    ? "Employee ID cannot end with '000'."
                    : "Employee ID must be in the format 'ATS0XXX' (3 digits).";
            input.classList.add("invalid");
            return false;
        } else {
            errorSpan.textContent = "";
            input.classList.remove("invalid");
            return true;
        }
    }
    const hospitalNameInput = document.getElementById("hospitalName");
    const hospitalNameError = document.getElementById("hospitalNameError");

    // Allow only alphabets and spaces, max 30 characters
    hospitalNameInput.addEventListener("keypress", function (e) {
        const char = String.fromCharCode(e.which);
        if (!/^[A-Za-z\s]$/.test(char) || hospitalNameInput.value.length >= 30) {
            e.preventDefault();
        }
    });

    // Show error messages on input
    hospitalNameInput.addEventListener("input", function () {
        const value = this.value.trim();
        if (value.length < 5) {
            hospitalNameError.textContent = "Hospital name must be at least 5 characters.";
            hospitalNameError.style.display = "block";
        } else if (value.length > 30) {
            hospitalNameError.textContent = "Hospital name cannot exceed 30 characters.";
            hospitalNameError.style.display = "block";
        } else {
            hospitalNameError.textContent = "";
            hospitalNameError.style.display = "none";
        }
    });

    // Destination validation
    const destinationInput = document.getElementById("destination");
    const destinationError = document.getElementById("destinationError");

    destinationInput.addEventListener("keypress", function (e) {
        const char = String.fromCharCode(e.which);
        if (!/^[A-Za-z\s]$/.test(char) || destinationInput.value.length >= 30) {
            e.preventDefault();
        }
    });

    destinationInput.addEventListener("input", function () {
        const value = this.value.trim();
        if (value.length < 3) {
            destinationError.textContent = "Destination must be at least 3 characters.";
            destinationError.style.display = "block";
        } else if (value.length > 30) {
            destinationError.textContent = "Destination cannot exceed 30 characters.";
            destinationError.style.display = "block";
        } else {
            destinationError.textContent = "";
            destinationError.style.display = "none";
        }
    });

    // Purpose of Travel validation
    const purposeInput = document.getElementById("purpose");
    const purposeError = document.getElementById("purposeError");

    purposeInput.addEventListener("keypress", function (e) {
        const char = String.fromCharCode(e.which);
        if (!/^[A-Za-z\s]$/.test(char) || purposeInput.value.length >= 50) {
            e.preventDefault();
        }
    });

    purposeInput.addEventListener("input", function () {
        const value = this.value.trim();
        if (value.length < 5) {
            purposeError.textContent = "Purpose must be at least 5 characters.";
            purposeError.style.display = "block";
        } else if (value.length > 50) {
            purposeError.textContent = "Purpose cannot exceed 50 characters.";
            purposeError.style.display = "block";
        } else {
            purposeError.textContent = "";
            purposeError.style.display = "none";
        }
    });

    const providerInput = document.getElementById("provider");
    const providerError = document.getElementById("providerError");

    // Allow only letters and spaces, max 30 characters
    providerInput.addEventListener("keypress", function (e) {
        const char = String.fromCharCode(e.which);
        if (!/^[A-Za-z\s]$/.test(char) || providerInput.value.length >= 30) {
            e.preventDefault();
        }
    });

    // Show error messages
    providerInput.addEventListener("input", function () {
        const value = this.value.trim();
        if (value.length < 3) {
            providerError.textContent = "Provider name must be at least 3 characters.";
            providerError.style.display = "block";
        } else if (value.length > 30) {
            providerError.textContent = "Provider name cannot exceed 30 characters.";
            providerError.style.display = "block";
        } else {
            providerError.textContent = "";
            providerError.style.display = "none";
        }
    });

    // Type validation
    const typeInput = document.getElementById("type");
    const typeError = document.getElementById("typeError");

    typeInput.addEventListener("keypress", function (e) {
        const char = String.fromCharCode(e.which);
        if (!/^[A-Za-z\s]$/.test(char) || typeInput.value.length >= 30) {
            e.preventDefault();
        }
    });

    typeInput.addEventListener("input", function () {
        const value = this.value.trim();
        if (value.length < 3) {
            typeError.textContent = "Type must be at least 3 characters.";
            typeError.style.display = "block";
        } else if (value.length > 30) {
            typeError.textContent = "Type cannot exceed 30 characters.";
            typeError.style.display = "block";
        } else {
            typeError.textContent = "";
            typeError.style.display = "none";
        }
    });

    // Description validation
    const descriptionInput = document.getElementById("description");
    const descriptionError = document.getElementById("descriptionError");

    descriptionInput.addEventListener("input", function () {
        const value = this.value.trim();
        if (value.length < 10) {
            descriptionError.textContent = "Description must be at least 10 characters.";
            descriptionError.style.display = "block";
        } else if (value.length > 200) {
            descriptionError.textContent = "Description cannot exceed 200 characters.";
            descriptionError.style.display = "block";
        } else {
            descriptionError.textContent = "";
            descriptionError.style.display = "none";
        }
    });
    // Date of Treatment Validation
    const treatmentDateInput = document.getElementById("treatmentDate");
    const treatmentDateError = document.getElementById("treatmentDateError");

    // Restrict year input to 4 digits
    function restrictYearInput(inputElement) {
        inputElement.addEventListener("input", function () {
            let [year, month = "", day = ""] = this.value.split("-");
            if (year.length > 4) {
                year = year.slice(0, 4);
                this.value = `${year}-${month}-${day}`;
            }
        });
    }

    // Validate that treatment date is not in the future
    function validateTreatmentDate() {
        const today = new Date().toISOString().split("T")[0];
        const selectedDate = new Date(treatmentDateInput.value);
        const currentDate = new Date(today);

        if (treatmentDateInput.value && selectedDate > currentDate) {
            treatmentDateError.textContent = "Date of treatment cannot be in the future.";
            treatmentDateError.style.display = "block";
            treatmentDateInput.classList.add("invalid");
        } else {
            treatmentDateError.style.display = "none";
            treatmentDateInput.classList.remove("invalid");
        }
    }

    // Apply restrictions and validation
    restrictYearInput(treatmentDateInput);
    treatmentDateInput.addEventListener("change", validateTreatmentDate);

    // Travel Date Validation
    const travelDateInput = document.getElementById("travelDate");
    const travelDateError = document.getElementById("travelDateError");

    // Restrict year input to 4 digits
    restrictYearInput(travelDateInput);

    // Validate that travel date is not in the future
    function validateTravelDate() {
        const today = new Date().toISOString().split("T")[0];
        const selectedDate = new Date(travelDateInput.value);
        const currentDate = new Date(today);

        if (travelDateInput.value && selectedDate > currentDate) {
            travelDateError.textContent = "Travel date cannot be in the future.";
            travelDateError.style.display = "block";
            travelDateInput.classList.add("invalid");
        } else {
            travelDateError.style.display = "none";
            travelDateInput.classList.remove("invalid");
        }
    }

    travelDateInput.addEventListener("change", validateTravelDate);


    // Save Data to Local Storage
    const STORAGE_KEY = "claims";
    if (!localStorage.getItem(STORAGE_KEY)) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    }

    const saveBtn = document.querySelector("#save-btn");

    saveBtn.addEventListener("click", () => {
        const activeTabContent = document.querySelector(".tab-content.active");
        const formType = activeTabContent.id;

        const claimData = {
            claimType: formType
        };

        activeTabContent.querySelectorAll("input, select").forEach(input => {
            const { name, type, value, files } = input;
            if (!name) return;

            if (type === "file") {
                // Cannot store file in localStorage. Optionally: claimData[name] = files[0]?.name;
                claimData[name] = files.length > 0 ? files[0].name : "No file uploaded";
            } else {
                claimData[name] = value.trim();
            }
        });

        // Save
        const existingData = JSON.parse(localStorage.getItem(STORAGE_KEY));
        existingData.push(claimData);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(existingData));

        alert("Claim Data saved successfully!");

        // Optional: reset only current tab form
        activeTabContent.querySelectorAll("input").forEach(input => {
            if (input.type !== "file") input.value = "";
        });
    });
});

// Image/File to Base64 Converter
function getBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}

