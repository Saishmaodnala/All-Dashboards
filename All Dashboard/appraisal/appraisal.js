const cards = document.querySelectorAll('.card');
const reviewContainers = document.querySelectorAll('.review-container');
const backBtns = document.querySelectorAll('.btn');

cards.forEach(card => {
  card.addEventListener('click', () => {
    const reviewId = card.id.replace('-card', '') + '-review-form';
    document.getElementById(reviewId).style.display = 'block';
    document.getElementById('card-section').style.display = 'none';
  });
});

backBtns.forEach(button => {
  button.addEventListener('click', () => {
    reviewContainers.forEach(container => {
      container.style.display = 'none';
    });
    document.getElementById('card-section').style.display = 'grid';
  });
});


document.addEventListener("DOMContentLoaded", function () {
  // NAME VALIDATION
  document.querySelectorAll('input[name="employeeName"]').forEach((input) => {
    const errorSpan = input.parentElement.querySelector(".employeeNameError");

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
        errorSpan.style.display = "block";
      } else if (value.length > 30) {
        errorSpan.textContent = "Employee name cannot exceed 30 characters.";
        errorSpan.style.display = "block";
      } else {
        errorSpan.textContent = "";
        errorSpan.style.display = "none";
      }
    });
  });

  // APPRAISAL NAME VALIDATION
  document.querySelectorAll('input[name="appraisalName"]').forEach((input) => {
    const errorSpan = input.parentElement.querySelector(".appraisalNameError");

    input.addEventListener("keypress", function (e) {
      const char = String.fromCharCode(e.which);
      if (!/^[A-Za-z\s]$/.test(char) || input.value.length >= 30) {
        e.preventDefault();
      }
    });

    input.addEventListener("input", function () {
      const value = input.value.trim();
      if (value.length < 5) {
        errorSpan.textContent = "Appraisal name must be at least 5 characters.";
        errorSpan.style.display = "block";
      } else if (value.length > 30) {
        errorSpan.textContent = "Appraisal name cannot exceed 30 characters.";
        errorSpan.style.display = "block";
      } else {
        errorSpan.textContent = "";
        errorSpan.style.display = "none";
      }
    });
  });

  // EMPLOYEE ID VALIDATION
  document.querySelectorAll('input[name="employeeId"]').forEach((input) => {
    const errorSpan = input.parentElement.querySelector(".employeeIdError");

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
      errorSpan.style.display = "block";
      input.classList.add("invalid");
      return false;
    } else {
      errorSpan.textContent = "";
      errorSpan.style.display = "none";
      input.classList.remove("invalid");
      return true;
    }
  }
});



// Save data on button click

document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "Appraisals";

  // Ensure localStorage key exists
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  }

  // Add star click functionality
  document.querySelectorAll(".stars").forEach(starContainer => {
    starContainer.addEventListener("click", e => {
      if (e.target.classList.contains("star")) {
        const stars = [...starContainer.querySelectorAll(".star")];
        const index = stars.indexOf(e.target);
        stars.forEach((star, i) => {
          star.classList.toggle("selected", i <= index);
        });
      }
    });
  });

  // Save form data dynamically
  document.querySelectorAll(".btn.save").forEach(button => {
    button.addEventListener("click", () => {
      const form = button.closest(".review-container");
      if (!form) return;

      const appraisalData = {
        formId: form.id
      };

      // Get all inputs and textareas
      form.querySelectorAll("input").forEach(input => {
        appraisalData[input.name] = input.value.trim();
      });

      // Get star ratings
      form.querySelectorAll(".stars").forEach(starContainer => {
        const category = starContainer.dataset.category;
        const selectedStars = starContainer.querySelectorAll(".star.selected").length;
        if (category) {
          appraisalData[category] = selectedStars;
        }
      });
      form.querySelectorAll("textarea").forEach(input => {
        appraisalData[input.name] = input.value.trim();
      });

      // Save to localStorage
      const existingData = JSON.parse(localStorage.getItem(STORAGE_KEY));
      existingData.push(appraisalData);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existingData));

      alert("Appraisal saved successfully!");

      // Clear star selections
      form.querySelectorAll(".star.selected").forEach(star => star.classList.remove("selected"));
      location.reload(true);
    });
  });
});