// ===============================
// Load Employees
// ===============================

async function loadEmployees() {

    const response = await fetch("/employees");

    const employees = await response.json();

    displayEmployees(employees);

    document.getElementById("employees").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// ===============================
// Display Employees
// ===============================

function displayEmployees(employees) {

    let html = `
    <table border="1" cellpadding="10">

    <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Age</th>
        <th>Department</th>
        <th>Email</th>
        <th>Salary</th>
        <th>Actions</th>
    </tr>
    `;

    employees.forEach(employee => {

        html += `
        <tr>
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.age}</td>
            <td>${employee.department}</td>
            <td>${employee.email}</td>
            <td>${employee.salary}</td>

            <td>
                <button onclick="editEmployee(${employee.id})">
                    Edit
                </button>

                <button onclick="deleteEmployee(${employee.id})">
                    Delete
                </button>
            </td>
        </tr>
        `;

    });

    html += "</table>";

    document.getElementById("employees").innerHTML = html;
}
// ===============================
// Delete Employee
// ===============================

async function deleteEmployee(id) {

    if (!confirm("Delete this employee?")) {

        return;

    }

    await fetch(`/employees/${id}`, {

        method: "DELETE"

    });

    showToast("Employee Deleted Successfully");

    loadEmployees();

}

// ===============================
// Edit Employee
// ===============================
function editEmployee(id) {

    localStorage.setItem("editEmployeeId", id);

    window.location.href = "add-employee.html";

}
async function loadEmployeeForEdit() {

    const id = localStorage.getItem("editEmployeeId");

    console.log("Employee ID:", id);

    // Add Mode
    if (!id) {
        document.querySelector("h1").innerHTML = "➕ Add Employee";
        document.getElementById("saveBtn").innerHTML = "Add Employee";
        document.getElementById("saveBtn").onclick = addEmployee;
        return;
    }

    // Edit Mode
    const response = await fetch(`/employees/${id}`);
    const employee = await response.json();

    document.getElementById("name").value = employee.name;
    document.getElementById("age").value = employee.age;
    document.getElementById("department").value = employee.department;
    document.getElementById("email").value = employee.email;
    document.getElementById("salary").value = employee.salary;

    document.querySelector("h1").innerHTML = "✏️ Update Employee";
    document.getElementById("saveBtn").innerHTML = "Update Employee";
    document.getElementById("saveBtn").onclick = function () {
        updateEmployee(id);
    };
}
// ===============================
// Update Employee
// ===============================

async function updateEmployee(id) {

    const employee = {
        name: document.getElementById("name").value.trim(),
        age: Number(document.getElementById("age").value),
        department: document.getElementById("department").value.trim(),
        email: document.getElementById("email").value.trim(),
        salary: Number(document.getElementById("salary").value)
    };

    // Optional: Run validation checks before sending update
    let errorMessage = "";
    if (employee.name === "" || !/^[A-Za-z ]+$/.test(employee.name)) {
        errorMessage = "Invalid name";
    } else if (isNaN(employee.age) || employee.age < 18 || employee.age > 60) {
        errorMessage = "Invalid age (must be 18-60)";
    } else if (employee.department === "" || !/^[A-Za-z ]+$/.test(employee.department)) {
        errorMessage = "Invalid department";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employee.email)) {
        errorMessage = "Invalid email";
    } else if (isNaN(employee.salary) || employee.salary <= 0) {
        errorMessage = "Invalid salary";
    }

    if (errorMessage) {
        showToast(errorMessage, "error");
        return;
    }

    const response = await fetch(`/employees/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    });

    const data = await response.json();
localStorage.removeItem("editEmployeeId");

showToast("Employee Updated Successfully");

setTimeout(() => {
    window.location.href = "index.html";
}, 1500);
}

// ===============================
// Clear Form
// ===============================

function clearForm() {

    document.getElementById("name").value = "";

    document.getElementById("age").value = "";

    document.getElementById("department").value = "";

    document.getElementById("email").value = "";

    document.getElementById("salary").value = "";

}
// ===============================
// Search Employee
// ===============================
async function searchEmployee() {

    const name = document.getElementById("searchName").value.trim();

    if (name === "") {
       showToast("Please enter employee name");
        return;
    }

    const response = await fetch(
        `/employees/search?name=${encodeURIComponent(name)}`
    );

    const employees = await response.json();

    if (employees.length === 0) {
        document.getElementById("employees").innerHTML =
            "<h3>No Employee Found</h3>";
        return;
    }

    displayEmployees(employees);

}

async function filterDepartment() {

    const department = document.getElementById("departmentFilter").value;

    if (department === "") {

        loadEmployees();

        return;

    }

    const response = await fetch(
        `/employees/department/${department}`
    );

    const employees = await response.json();

    displayEmployees(employees);

    // Scroll to employee table
    document.getElementById("employees").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

async function sortEmployees() {

    const response = await fetch("/employees/sort/name");

    const employees = await response.json();

    displayEmployees(employees);

    // Scroll to the employee table
    document.getElementById("employees").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}
let currentPage = 1;
const limit = 5;

async function loadEmployeesByPage() {

    const response = await fetch("/employees");

    const employees = await response.json();

    // Calculate start and end index based on current page and limit (5)
    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedEmployees = employees.slice(startIndex, endIndex);

    displayEmployees(paginatedEmployees);

    document.getElementById("pageNumber").innerText = currentPage;

    document.getElementById("employees").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

async function nextPage() {

    const response = await fetch("/employees");
    const employees = await response.json();
    const totalPages = Math.ceil(employees.length / limit);

    if (currentPage < totalPages) {
        currentPage++;
        loadEmployeesByPage();
    } else {
        showToast("You are on the last page. No more pages available!");
    }

}

function previousPage() {

    if (currentPage > 1) {

        currentPage--;

        loadEmployeesByPage();

    } else {
       showToast("You are already on the first page!");
    }

}
async function loadStats() {

    const response = await fetch("/employees/stats");

    const stats = await response.json();

    document.getElementById("stats").innerHTML = `

        <table border="1" cellpadding="10">

            <tr>
                <th>Total Employees</th>
                <td>${stats.totalEmployees}</td>
            </tr>

            <tr>
                <th>Total Salary</th>
                <td>₹${stats.totalSalary}</td>
            </tr>

            <tr>
                <th>Average Salary</th>
                <td>₹${stats.averageSalary}</td>
            </tr>

        </table>

    `;

}

async function loadDepartmentSummary() {

    const response = await fetch("/employees/department-summary");

    const summary = await response.json();

    let html = `
        <table border="1" cellpadding="10">

            <tr>
                <th>Department</th>
                <th>Total Employees</th>
            </tr>
    `;

    for (let department in summary) {

        html += `
            <tr>
                <td>${department}</td>
                <td>${summary[department]}</td>
            </tr>
        `;

    }

    html += "</table>";

    document.getElementById("departmentSummary").innerHTML = html;

}

async function loadRecentEmployees() {

    const response = await fetch("/employees/recent");

    const employees = await response.json();

    let html = `
        <table border="1" cellpadding="10">

            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Created At</th>
            </tr>
    `;

    employees.forEach(employee => {

        html += `
            <tr>
                <td>${employee.id}</td>
                <td>${employee.name}</td>
                <td>${employee.department}</td>
                <td>${employee.createdAt}</td>
            </tr>
        `;

    });

    html += "</table>";

    document.getElementById("recentEmployees").innerHTML = html;

}
async function bulkInsertEmployees() {

    const employees = [

        {
            name: "Rahul",
            age: 24,
            department: "Engineering",
            email: "rahul@gmail.com",
            salary: 50000
        },

        {
            name: "Priya",
            age: 25,
            department: "HR",
            email: "priya@gmail.com",
            salary: 45000
        },

        {
            name: "Arun",
            age: 28,
            department: "Finance",
            email: "arun@gmail.com",
            salary: 60000
        }

    ];

    const response = await fetch("/employees/bulk", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(employees)

    });

    const data = await response.json();

   showToast(data.message);

}
async function bulkDeleteEmployees() {

    const ids = document
        .getElementById("deleteIds")
        .value
        .split(",")
        .map(id => Number(id.trim()));

    if (ids.length === 0 || isNaN(ids[0])) {
      showToast("Please enter valid employee IDs.");
        return;
    }

    const response = await fetch("/employees/bulk", {

        method: "DELETE",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({ ids })

    });

    const data = await response.json();
    
showToast(data.message || "Employees deleted successfully");

}

async function restoreEmployee() {

    const id = document.getElementById("restoreId").value;

    if (id === "") {
       showToast("Please enter Employee ID");
        return;
    }

    const response = await fetch(`/employees/restore/${id}`, {

        method: "PUT"

    });

    const data = await response.json();

  showToast("Employee Restored Successfully");

}

async function exportEmployees() {

    const response = await fetch("/employees/export");

    const employees = await response.json();

    const json = JSON.stringify(employees, null, 4);

    const blob = new Blob([json], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = "employees.json";

    a.click();

    URL.revokeObjectURL(url);

}

// ===============================
// Helper Functions for Error Handling
// ===============================

function setFieldError(fieldId, isError, message = "") {
    const field = document.getElementById(fieldId);
    const errorDiv = document.getElementById(fieldId + "Error");

    if (field) {
        if (isError) {
            field.classList.add("error");
            if (errorDiv) {
                errorDiv.textContent = message;
                errorDiv.classList.add("visible");
            }
        } else {
            field.classList.remove("error");
            if (errorDiv) {
                errorDiv.textContent = "";
                errorDiv.classList.remove("visible");
            }
        }
    }
}

function clearAllErrors() {
    ["name", "age", "department", "email", "salary"].forEach(id => {
        setFieldError(id, false);
    });
}

// ===============================
// On-The-Spot Validation using 'blur' (when leaving the box)
// ===============================
document.addEventListener("DOMContentLoaded", () => {

    const name = document.getElementById("name");
    const age = document.getElementById("age");
    const department = document.getElementById("department");
    const email = document.getElementById("email");
    const salary = document.getElementById("salary");

    if (name) {
        name.addEventListener("blur", function () {
            const val = this.value.trim();

            if (val === "") {
                setFieldError("name", true, "Name is required");
            } else if (!/^[A-Za-z ]+$/.test(val)) {
                setFieldError("name", true, "Name should contain only letters");
            } else {
                setFieldError("name", false);
            }
        });
    }

    if (age) {
        age.addEventListener("blur", function () {
            const val = Number(this.value);

            if (this.value.trim() === "") {
                setFieldError("age", true, "Age is required");
            } else if (val < 18 || val > 60) {
                setFieldError("age", true, "Age must be between 18 and 60");
            } else {
                setFieldError("age", false);
            }
        });
    }

    if (department) {
        department.addEventListener("blur", function () {
            const val = this.value.trim();

            if (val === "") {
                setFieldError("department", true, "Department is required");
            } else {
                setFieldError("department", false);
            }
        });
    }

    if (email) {
        email.addEventListener("blur", function () {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(this.value.trim())) {
                setFieldError("email", true, "Invalid Email");
            } else {
                setFieldError("email", false);
            }
        });
    }

    if (salary) {
        salary.addEventListener("blur", function () {
            const val = Number(this.value);

            if (val <= 0) {
                setFieldError("salary", true, "Salary must be greater than 0");
            } else {
                setFieldError("salary", false);
            }
        });
    }

});

// ===============================
// Add Employee (With Alerts & Highlighting)
// ===============================

async function addEmployee() {

    const employee = {
        name: document.getElementById("name").value.trim(),
        age: Number(document.getElementById("age").value),
        department: document.getElementById("department").value.trim(),
        email: document.getElementById("email").value.trim(),
        salary: Number(document.getElementById("salary").value)
    };

    clearAllErrors();
    let errorMessage = "";

    // Name Validation
    if (employee.name === "") {
        setFieldError("name", true, "Name is required");
        errorMessage = "Name is required";
    } else if (!/^[A-Za-z ]+$/.test(employee.name)) {
        setFieldError("name", true, "Name should contain only letters");
        errorMessage = "Name should contain only letters";
    }

    // Age Validation
    else if (isNaN(employee.age) || document.getElementById("age").value.trim() === "") {
        setFieldError("age", true, "Age is required");
        errorMessage = "Age is required";
    } else if (employee.age < 18 || employee.age > 60) {
        setFieldError("age", true, "Age must be between 18 and 60");
        errorMessage = "Age must be between 18 and 60";
    }

    // Department Validation
    else if (employee.department === "") {
        setFieldError("department", true, "Department is required");
        errorMessage = "Department is required";
    } else if (!/^[A-Za-z ]+$/.test(employee.department)) {
        setFieldError("department", true, "Department should contain only letters");
        errorMessage = "Department should contain only letters";
    }

    // Email Validation
    else if (employee.email === "") {
        setFieldError("email", true, "Email is required");
        errorMessage = "Email is required";
    } else {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(employee.email)) {
            setFieldError("email", true, "Enter a valid email address");
            errorMessage = "Enter a valid email address";
        }
    }

    // Salary Validation
    if (!errorMessage) {
        if (isNaN(employee.salary) || document.getElementById("salary").value.trim() === "") {
            setFieldError("salary", true, "Salary is required");
            errorMessage = "Salary is required";
        } else if (employee.salary <= 0) {
            setFieldError("salary", true, "Salary must be greater than 0");
            errorMessage = "Salary must be greater than 0";
        }
    }

    // If an error message was triggered, alert it and stop execution
    if (errorMessage) {
        showToast(errorMessage);
        return;
    }

    const response = await fetch("/employees", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    });

    const data = await response.json();

   showToast(data.message || "Employee Added Successfully");

    clearForm();
    loadEmployees();

}

// ===============================
// Clear Form
// ===============================

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("department").value = "";
    document.getElementById("email").value = "";
    document.getElementById("salary").value = "";
    clearAllErrors();
}

function showToast(message, type = "success") {

    const toast = document.getElementById("toast");

    toast.innerText = message;
    toast.className = "toast " + type;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

window.addEventListener("DOMContentLoaded", () => {

    const message = localStorage.getItem("toastMessage");

    if (message) {

        showToast(message);

        localStorage.removeItem("toastMessage");

    }

});

function openAddEmployee() {
    localStorage.removeItem("editEmployeeId");
    window.location.href = "add-employee.html";
}