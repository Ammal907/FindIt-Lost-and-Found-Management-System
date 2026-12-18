
const API_URL = "/api/reports";

let reports = [];

const getElement = (id) => document.getElementById(id);

// Escape HTML to prevent unwanted HTML injection
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Display notification
function showToast(message) {
    const toast = getElement("toast");

    if (toast) {
        toast.textContent = message;
        toast.classList.add("show");

        setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    } else {
        alert(message);
    }
}

// Load all reports from C++ backend
async function loadReports() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Could not load reports.");
        }

        reports = await response.json();

        if (!Array.isArray(reports)) {
            throw new Error("Invalid reports data received.");
        }

        displayReports();

    } catch (error) {
        console.error("Loading reports failed:", error);

        showToast(
            "Unable to load reports. Please check that the C++ server is running."
        );
    }
}

async function loadCategories() {

    const categoriesList = getElement("categoriesList");
    const categoryCount = getElement("categoryCount");

    if (!categoriesList || !categoryCount) return;

    categoriesList.innerHTML = "<p>Loading categories...</p>";

    try {

        const response = await fetch("/api/categories");

        console.log("Categories API Status:", response.status);

        if (!response.ok) {
            throw new Error("Could not load categories.");
        }

        const categories = await response.json();

        console.log("Categories Received:", categories);

        if (!Array.isArray(categories)) {
            throw new Error("Invalid categories data received.");
        }

        categoryCount.textContent = categories.length;

        if (categories.length === 0) {

            categoriesList.innerHTML = `
                <div class="categories-empty">
                    No categories available yet.
                </div>
            `;

            return;
        }

        categoriesList.innerHTML = categories.map(category => `
            <div class="category-item">
                <span>▦</span>
                ${escapeHTML(category)}
            </div>
        `).join("");

    }
    catch (error) {

        console.error("Categories Error:", error);

        categoriesList.innerHTML = `
            <div class="categories-empty">
                Unable to load categories: ${escapeHTML(error.message)}
            </div>
        `;

        categoryCount.textContent = "0";
    }
}

// Display reports and update dashboard
function displayReports() {

    const searchText =
        (getElement("searchInput")?.value || "").toLowerCase();

    const typeValue = getElement("typeFilter")?.value || "All";
    const statusValue = getElement("statusFilter")?.value || "All";

    const selectedType = typeValue === "All" ? "" : typeValue;
    const selectedStatus = statusValue === "All" ? "" : statusValue;

    const filteredReports = reports.filter((report) => {

        const searchableText = [
            report.id,
            report.itemName,
            report.category,
            report.color,
            report.location,
            report.type,
            report.description
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchText);

        const matchesType =
            !selectedType || report.type === selectedType;

        const matchesStatus =
            !selectedStatus || report.status === selectedStatus;

        return matchesSearch && matchesType && matchesStatus;
    });

    // All Reports Table
    const reportsTable = getElement("reportsTable");
    const reportsEmpty = getElement("reportsEmpty");

    if (reportsTable) {

        reportsTable.innerHTML = filteredReports.map(report => `
            <tr>
                <td>${escapeHTML(report.id)}</td>

                <td class="item-cell">
                    <strong>${escapeHTML(report.itemName)}</strong>
                    <small>${escapeHTML(report.category)}</small>
                </td>

                <td>
                    <span class="badge ${String(report.type).toLowerCase()}">
                        ${escapeHTML(report.type)}
                    </span>
                </td>

                <td>${escapeHTML(report.location)}</td>

                <td>${escapeHTML(report.date || "N/A")}</td>

                <td>
                    <span class="badge ${String(report.status).toLowerCase()}">
                        ${escapeHTML(report.status)}
                    </span>
                </td>

                <td>
                    <button
                        type="button"
                        class="small-btn danger delete-report"
                        data-id="${escapeHTML(report.id)}">
                        Delete
                    </button>
                </td>
            </tr>
        `).join("");
    }

    if (reportsEmpty) {
        reportsEmpty.hidden = filteredReports.length > 0;
    }

    // Recent Reports Table
    const recentReports = [...reports].slice(-5).reverse();

    const recentTable = getElement("recentTable");
    const recentEmpty = getElement("recentEmpty");

    if (recentTable) {

        recentTable.innerHTML = recentReports.map(report => `
            <tr>
                <td>${escapeHTML(report.id)}</td>
                <td>${escapeHTML(report.itemName)}</td>
                <td>${escapeHTML(report.type)}</td>
                <td>${escapeHTML(report.location)}</td>
                <td>${escapeHTML(report.status)}</td>
            </tr>
        `).join("");
    }

    if (recentEmpty) {
        recentEmpty.hidden = recentReports.length > 0;
    }

    updateStatistics();
    displayQueue();
    displayHistory();
}

// Delete button event handling
getElement("reportsTable")?.addEventListener("click", function(event) {

    const deleteButton = event.target.closest(".delete-report");

    if (!deleteButton) return;

    const id = deleteButton.dataset.id;

    deleteReport(id);
});

// Update dashboard statistics
function updateStatistics() {

    const total = reports.length;

    const lost = reports.filter(report =>
        String(report.type).toLowerCase() === "lost" &&
        String(report.status).toLowerCase() === "active"
    ).length;

    const found = reports.filter(report =>
        String(report.type).toLowerCase() === "found" &&
        String(report.status).toLowerCase() === "active" &&
        report.processed !== true
    ).length;

    const resolved = reports.filter(report =>
        String(report.status).toLowerCase() === "resolved" ||
        report.processed === true
    ).length;

    if (getElement("totalStat")) {
        getElement("totalStat").textContent = total;
    }

    if (getElement("lostStat")) {
        getElement("lostStat").textContent = lost;
    }

    if (getElement("foundStat")) {
        getElement("foundStat").textContent = found;
    }

    if (getElement("resolvedStat")) {
        getElement("resolvedStat").textContent = resolved;
    }
}

// Display pending Found reports
async function displayQueue() {
    try {
        const response = await fetch("/api/queue");
        const queue = await response.json();

        const queueList = document.getElementById("queueList");
        const queueEmpty = document.getElementById("queueEmpty");
        const queueCount = document.getElementById("queueCount");

        queueList.innerHTML = "";

        queueCount.textContent = queue.length;

        if (queue.length === 0) {
            queueEmpty.classList.remove("hidden");
            return;
        }

        queueEmpty.classList.add("hidden");

        queue.forEach(report => {
            const item = document.createElement("div");

            item.textContent =
                `#${report.id} - ${report.itemName} | ${report.category} | ${report.location}`;

            queueList.appendChild(item);
        });
    }
    catch (error) {
        console.error("Error loading queue:", error);
    }
}

// Display recent reports in history section
async function displayHistory() {
    try {
        const response = await fetch("/api/undo-history");
        const history = await response.json();

        const historyList = document.getElementById("historyList");
        const historyEmpty = document.getElementById("historyEmpty");

        historyList.innerHTML = "";

        if (history.length === 0) {
            historyEmpty.classList.remove("hidden");
            return;
        }

        historyEmpty.classList.add("hidden");

        history.forEach(report => {
            const item = document.createElement("div");

            item.textContent =
                `#${report.id} - ${report.itemName} | ${report.category} | ${report.type}`;

            historyList.appendChild(item);
        });
    }
    catch (error) {
        console.error("Error loading undo history:", error);
    }
}

// Add New Report
const reportForm = getElement("reportForm");

if (reportForm) {

    reportForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const report = {
            type: getElement("reportType")?.value || "",
            itemName: getElement("itemName")?.value.trim() || "",
            category: getElement("category")?.value.trim() || "",
            color: getElement("color")?.value.trim() || "",
            location: getElement("location")?.value.trim() || "",
            date: getElement("reportDate")?.value || "",
            description: getElement("description")?.value.trim() || ""
        };

        if (
            !report.type ||
            !report.itemName ||
            !report.category ||
            !report.color ||
            !report.location ||
            !report.date ||
            !report.description
        ) {
            showToast("Please fill in all required fields.");
            return;
        }

        try {

            const response = await fetch(API_URL, {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(report)
            });

            const result = await response.json();

            if (!response.ok || result.success === false) {
                throw new Error(
                    result.message || "The backend rejected the report."
                );
            }

            reportForm.reset();

            await loadReports();

            showToast("Report added successfully!");

        } catch (error) {

            console.error("Adding report failed:", error);

            showToast(error.message || "Unable to add the report.");
        }
    });
}

// Delete Report
async function deleteReport(id) {

    if (!confirm("Are you sure you want to delete this report?")) {
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/${encodeURIComponent(id)}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.json();

        if (!response.ok || result.success === false) {
            throw new Error(
                result.message || "Could not delete the report."
            );
        }

        await loadReports();

        showToast("Report deleted successfully!");

    } catch (error) {

        console.error("Deleting report failed:", error);

        showToast(error.message || "Unable to delete the report.");
    }
}

// Search and filter events
getElement("searchInput")?.addEventListener("input", displayReports);

getElement("typeFilter")?.addEventListener("change", displayReports);

getElement("statusFilter")?.addEventListener("change", displayReports);

// Process Next Found Report
getElement("processNextBtn")?.addEventListener("click", async () => {

    try {

        const response = await fetch("/api/process-next", {
            method: "POST"
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            showToast(result.message || "No pending found reports.");
            return;
        }

        await loadReports();

        showToast(result.message || "Report processed successfully.");

    } catch (error) {

        console.error("Processing failed:", error);

        showToast(
            "Unable to process the next report. Please check the server."
        );
    }
});

// Undo Last Addition
getElement("undoBtn")?.addEventListener("click", async () => {

    try {

        const response = await fetch("/api/undo", {
            method: "POST"
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            showToast(
                result.message || "Unable to undo the last addition."
            );
            return;
        }

        await loadReports();

        showToast(result.message || "Last report addition undone.");

    } catch (error) {

        console.error("Undo failed:", error);

        showToast(
            "Unable to undo the last addition. Please check the server."
        );
    }
});

// Page Navigation
function showPage(pageName) {

    const page = getElement(pageName + "Page");

    if (!page) {
        console.error("Page not found:", pageName);
        return;
    }

    document.querySelectorAll(".page").forEach(function(p) {

        p.classList.toggle("hidden", p !== page);

    });

    document.querySelectorAll(".nav-btn").forEach(function(button) {

        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );

    });

    const titles = {
        dashboard: "Dashboard",
        reports: "All Reports",
        add: "Add Report",
        queue: "Found Queue",
        history: "Undo History",
        categories: "Unique Categories"
    };

    const pageTitle = getElement("pageTitle");

    if (pageTitle) {
        pageTitle.textContent = titles[pageName] || "FindIt";
    }

    // Load unique categories when Categories page opens
    if (pageName === "categories") {
        loadCategories();
    }
}

// Sidebar Navigation
document.querySelectorAll(".nav-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        showPage(button.dataset.page);

    });

});

// Buttons that navigate to other pages
document.querySelectorAll("[data-goto]").forEach(function(button) {

    button.addEventListener("click", function() {

        showPage(button.dataset.goto);

    });

});

// Header New Report Button
getElement("headerAdd")?.addEventListener("click", function() {

    showPage("add");

});

// Refresh Categories Button
getElement("refreshCategories")?.addEventListener("click", loadCategories);

// Initial Load
loadReports();
