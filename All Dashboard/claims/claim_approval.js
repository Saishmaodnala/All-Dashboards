const tableBody = document.getElementById("employeeTableBody");
const statusFilter = document.getElementById("statusFilter");
const searchInput = document.getElementById("searchInput");
const clearBtn = document.querySelector(".clear-btn");
const emptyState = document.getElementById("emptyState");

const modal = document.getElementById("detailsModal");
const closeModalBtn = document.querySelector(".close-btn");

const cards = {
    total: document.querySelectorAll(".card p")[0],
    pending: document.querySelectorAll(".card p")[1],
    approved: document.querySelectorAll(".card p")[2],
    rejected: document.querySelectorAll(".card p")[3],
};

// Helper function to capitalize status values
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

// Load claims from localStorage and normalize statuses
let claims = JSON.parse(localStorage.getItem("claims")) || [];
claims = claims.map(claim => {
    claim.status = capitalize(claim.status);
    return claim;
});
localStorage.setItem("claims", JSON.stringify(claims));

// Handle status change
function handleStatusChange(selectElement, index) {
    const newStatus = selectElement.value;
    claims[index].status = newStatus;
    localStorage.setItem("claims", JSON.stringify(claims));

    // Disable the dropdown after status change
    selectElement.disabled = true;

    applyFilters(); // Refresh the UI
}

window.handleStatusChange = handleStatusChange;

// Render the table
function renderTable(data) {
    tableBody.innerHTML = "";

    if (data.length === 0) {
        emptyState.innerText = "No claim records found.";
        return;
    }
    emptyState.innerText = "";

    data.forEach((claim, index) => {
        const row = document.createElement("tr");

        // Dropdown for status
        const statusDropdown = `
            <select class="statusSelect" onchange="handleStatusChange(this, ${index})" ${claim.status !== "Pending" ? "disabled" : ""}>
                <option value="Pending" ${claim.status === "Pending" ? "selected" : ""}>Pending</option>
                <option value="Approved" ${claim.status === "Approved" ? "selected" : ""}>Approved</option>
                <option value="Rejected" ${claim.status === "Rejected" ? "selected" : ""}>Rejected</option>
            </select>
        `;

        row.innerHTML = `
            <td>${claim.employeeName}</td>
            <td>${claim.employeeId}</td>
            <td class="status-cell">${statusDropdown}</td>
            <td>
                <button onclick="showDetails(${index})">View Details</button>
            </td>
        `;

        tableBody.appendChild(row);

        // Apply status-specific CSS class to the select element
        const select = row.querySelector(".statusSelect");
        select.classList.remove("pending", "approved", "rejected"); // clear previous
        select.classList.add(claim.status.toLowerCase()); // add new class
    });

    updateCards();
}

// Update status manually (if needed elsewhere)
function updateStatus(index, newStatus) {
    claims[index].status = newStatus;
    localStorage.setItem("claims", JSON.stringify(claims));
    applyFilters();
}

window.updateStatus = updateStatus;

// Apply search and filter
function applyFilters() {
    const search = searchInput.value.toLowerCase();
    const status = statusFilter.value;

    const filtered = claims.filter(claim => {
        const matchesSearch =
            claim.employeeName.toLowerCase().includes(search) ||
            claim.employeeId.toLowerCase().includes(search);
        const matchesStatus =
            status === "all" || claim.status === capitalize(status);

        return matchesSearch && matchesStatus;
    });

    renderTable(filtered);
}

// Show modal with claim details
function showDetails(index) {
    const claim = claims[index];

    let detailHTML = `
        <div class="modal-content">
            <span class="close-btn" onclick="modal.style.display='none'">&times;</span>
            <h2>${claims[index].claimType} Claim Details</h2>
    `;

    for (const key in claim) {
        if (claim.hasOwnProperty(key)) {
            const label = key
                .replace(/([A-Z])/g, " $1")
                .replace(/^./, (str) => str.toUpperCase());

            // Detect image by key name or file extension / URL pattern
            const isImage = key.toLowerCase().includes("image") ||
                key.toLowerCase().includes("proof") ||
                (typeof claim[key] === "string" && (
                    claim[key].startsWith("data:image") || // Base64
                    claim[key].startsWith("http") ||        // URL
                    claim[key].match(/\.(jpeg|jpg|png|pdf)$/i) // Extension
                ));

            if (isImage) {
                detailHTML += `
                    <p><strong>${label}:</strong><br>
                    <a href="${claim[key]}" target="_blank">
                        <img src="${claim[key]}" alt="${label}" style="max-width: 100%; height: auto; margin-top: 8px; border: 1px solid #ccc; padding: 4px;">
                    </a></p>
                `;
            } else {
                detailHTML += `<p><strong>${label}:</strong> ${claim[key] || "N/A"}</p>`;
            }

        }
    }

    detailHTML += `</div>`;
    modal.innerHTML = detailHTML;
    modal.style.display = "block";
}

window.showDetails = showDetails;

// Update summary cards
function updateCards() {
    cards.total.textContent = claims.length;
    cards.pending.textContent = claims.filter(c => c.status === "Pending").length;
    cards.approved.textContent = claims.filter(c => c.status === "Approved").length;
    cards.rejected.textContent = claims.filter(c => c.status === "Rejected").length;
}

// Clear all claims
clearBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear all claim data?")) {
        claims = [];
        localStorage.removeItem("claims");
        renderTable([]);
        updateCards();
    }
});

// Event listeners
searchInput.addEventListener("input", applyFilters);
statusFilter.addEventListener("change", applyFilters);
closeModalBtn?.addEventListener("click", () => (modal.style.display = "none"));
window.onclick = function (event) {
    if (event.target === modal) modal.style.display = "none";
};

// Initial render
renderTable(claims);
