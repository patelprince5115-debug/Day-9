let employees = [];

const form = document.getElementById("employeeForm");
const nameInput = document.getElementById("empName");
const emailInput = document.getElementById("empEmail");
const deptInput = document.getElementById("empDept");
const salaryInput = document.getElementById("empSalary");
const errorMsg = document.getElementById("errorMsg");

const deptFilter = document.getElementById("deptFilter");
const employeeList = document.getElementById("employeeList");

const totalEl = document.getElementById("totalEmployees");
const avgEl = document.getElementById("avgSalary");
const highestEl = document.getElementById("highestSalary");

// Hide error when typing
[nameInput, emailInput, deptInput, salaryInput].forEach((input) => {
    input.addEventListener("input", () => {
        errorMsg.style.display = "none";
    });
});

// Form submit event
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const department = deptInput.value;
    const salary = Number(salaryInput.value);

    if (name === "") {
        showError("Employee Name cannot be empty.");
        return;
    }
    if (email === "" || !email.includes("@")) {
        showError("Please enter a valid Email address.");
        return;
    }
    if (department === "") {
        showError("Please select a Department.");
        return;
    }
    if (isNaN(salary) || salary <= 0) {
        showError("Salary must be greater than 0.");
        return;
    }

    employees.push({
        id: Date.now(),
        name,
        email,
        department,
        salary
    });

    renderEmployees();
    updateStats();
    form.reset();
});

function showError(message) {
    errorMsg.textContent = message;
    errorMsg.style.display = "block";
}

// Department filter change event
deptFilter.addEventListener("change", renderEmployees);

// Render employee cards
function renderEmployees() {
    const selectedDept = deptFilter.value;
    employeeList.innerHTML = "";

    const listToShow = selectedDept === "All"
        ? employees
        : employees.filter((emp) => emp.department === selectedDept);

    if (listToShow.length === 0) {
        employeeList.innerHTML = `<p class="empty-text">No employees found.</p>`;
        return;
    }

    listToShow.forEach((emp) => {
        const card = document.createElement("div");
        card.className = "emp-card";

        card.innerHTML = `
            <div class="emp-top">
                <h4>${emp.name}</h4>
                <span class="dept-tag">${emp.department}</span>
            </div>
            <p class="emp-email">${emp.email}</p>
            <div class="emp-salary">₹${emp.salary.toLocaleString("en-IN")}</div>
            <button class="del-btn" data-id="${emp.id}">Delete</button>
        `;

        employeeList.appendChild(card);
    });

    // Delete click events
    document.querySelectorAll(".del-btn").forEach((btn) => {
        btn.addEventListener("click", function () {
            const id = Number(this.getAttribute("data-id"));
            employees = employees.filter((emp) => emp.id !== id);
            renderEmployees();
            updateStats();
        });
    });
}

// Update statistics
function updateStats() {
    const total = employees.length;
    totalEl.textContent = total;

    if (total === 0) {
        avgEl.textContent = "₹0";
        highestEl.textContent = "₹0";
        return;
    }

    let sum = 0;
    let max = employees[0].salary;

    employees.forEach((emp) => {
        sum += emp.salary;
        if (emp.salary > max) max = emp.salary;
    });

    avgEl.textContent = "₹" + Math.round(sum / total).toLocaleString("en-IN");
    highestEl.textContent = "₹" + max.toLocaleString("en-IN");
}