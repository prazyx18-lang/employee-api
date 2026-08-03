const employeeService = require("../services/employeeServices");

const getAllEmployees = (req, res) => {
    res.json(employeeService.getAllEmployees());
};

const getEmployeeById = (req, res) => {
    const employee = employeeService.getEmployeeById(req.params.id);

    if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
    }

    res.json(employee);
};

const createEmployee = (req, res) => {
    const { name, age, department, email, salary } = req.body;

    if (!name) {
        return res.status(400).json({ message: "Name is required" });
    }

    if (!email) {
        return res.status(400).json({ message: "Email is required" });
    }

    if (!department) {
        return res.status(400).json({ message: "Department is required" });
    }

    if (age < 18) {
        return res.status(400).json({ message: "Age must be at least 18" });
    }

    if (salary < 0) {
        return res.status(400).json({ message: "Salary cannot be negative" });
    }

    const employee = employeeService.createEmployee(req.body);

    if (!employee) {
        return res.status(400).json({ message: "Email already exists" });
    }

    res.status(201).json(employee);
};

const updateEmployee = (req, res) => {
    const employee = employeeService.updateEmployee(req.params.id, req.body);

    if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
    }

    res.json(employee);
};

const deleteEmployee = (req, res) => {
    const employee = employeeService.deleteEmployee(req.params.id);

    if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee deleted successfully" });
};

const searchEmployees = (req, res) => {
    const employees = employeeService.searchEmployees(req.query.name || "");
    res.json(employees);
};

// Department Filter
const getEmployeesByDepartment = (req, res) => {
    const department = req.params.department;

    const employees = employeeService.getEmployeesByDepartment(department);

    if (employees.length === 0) {
        return res.status(404).json({
            message: "No employees found in this department"
        });
    }

    res.json(employees);
};

const sortEmployeesByName = (req, res) => {
    const employees = employeeService.sortEmployeesByName();
    res.json(employees);
};

const getEmployeesWithPagination = (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const employees = employeeService.getEmployeesWithPagination(page, limit);

    res.json({
        page,
        limit,
        data: employees
    });
};

const getStats = (req, res) => {
    const stats = employeeService.getStats();
    res.json(stats);
};

const getDepartmentSummary = (req, res) => {
    const summary = employeeService.getDepartmentSummary();
    res.json(summary);
};

const getRecentEmployees = (req, res) => {
    const employees = employeeService.getRecentEmployees();
    res.json(employees);
};

const bulkInsert = (req, res) => {
    if (!Array.isArray(req.body)) {
        return res.status(400).json({
            message: "Request body must be an array"
        });
    }

    const employees = employeeService.bulkInsert(req.body);

    res.status(201).json({
        message: "Employees added successfully",
        data: employees
    });
};

const bulkDelete = (req, res) => {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids)) {
        return res.status(400).json({
            message: "ids array is required"
        });
    }

    const result = employeeService.bulkDelete(ids);

    res.json(result);
};

const restoreEmployee = (req, res) => {
    const employee = employeeService.restoreEmployee(req.params.id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    res.json(employee);
};

const exportEmployees = (req, res) => {
    const employees = employeeService.exportEmployees();

    res.json(employees);
};

module.exports = {
    getAllEmployees,
    getEmployeeById,
    createEmployee,
    updateEmployee,
    deleteEmployee,
    searchEmployees,
    getEmployeesByDepartment,
    sortEmployeesByName,
    getEmployeesWithPagination,
    getStats,
    getDepartmentSummary,
    getRecentEmployees,
    bulkInsert,
    bulkDelete,
    restoreEmployee,
    exportEmployees
};