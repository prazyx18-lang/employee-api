const employeeService = require("../services/employeeServices");

const getAllEmployees = async (req, res) => {
    try {
        const employees = await employeeService.getAllEmployees();
        res.json(employees);
    } catch (error) {
        console.error("GET EMPLOYEES ERROR:", error);

        res.status(500).json({
            message: "Failed to fetch employees"
        });
    }
};
const getEmployeeById = async (req, res) => {
    try {
        const employee = await employeeService.getEmployeeById(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.json(employee);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch employee"
        });
    }
};

const createEmployee = async (req, res) => {
    try {
        const { name, age, department, email, salary } = req.body;

        if (!name) {
            return res.status(400).json({
                message: "Name is required"
            });
        }

        if (!email) {
            return res.status(400).json({
                message: "Email is required"
            });
        }

        if (!department) {
            return res.status(400).json({
                message: "Department is required"
            });
        }

        if (age < 18) {
            return res.status(400).json({
                message: "Age must be at least 18"
            });
        }

        if (salary < 0) {
            return res.status(400).json({
                message: "Salary cannot be negative"
            });
        }

        const employee = await employeeService.createEmployee(req.body);

        res.status(201).json(employee);

    } catch (error) {

        // MySQL duplicate email error
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        res.status(500).json({
            message: "Failed to create employee"
        });
    }
};

const updateEmployee = async (req, res) => {
    try {
        const employee = await employeeService.updateEmployee(
            req.params.id,
            req.body
        );

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.json(employee);

    } catch (error) {

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        res.status(500).json({
            message: "Failed to update employee"
        });
    }
};

const deleteEmployee = async (req, res) => {
    try {
        const employee = await employeeService.deleteEmployee(
            req.params.id
        );

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.json({
            message: "Employee deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete employee"
        });
    }
};

const searchEmployees = async (req, res) => {
    try {
        const employees = await employeeService.searchEmployees(
            req.query.name || ""
        );

        res.json(employees);

    } catch (error) {
        res.status(500).json({
            message: "Failed to search employees"
        });
    }
};

const getEmployeesByDepartment = async (req, res) => {
    try {
        const department = req.params.department;

        const employees =
            await employeeService.getEmployeesByDepartment(department);

        if (employees.length === 0) {
            return res.status(404).json({
                message: "No employees found in this department"
            });
        }

        res.json(employees);

    } catch (error) {
        res.status(500).json({
            message: "Failed to filter employees"
        });
    }
};

const sortEmployeesByName = async (req, res) => {
    try {
        const employees =
            await employeeService.sortEmployeesByName();

        res.json(employees);

    } catch (error) {
        res.status(500).json({
            message: "Failed to sort employees"
        });
    }
};

const getEmployeesWithPagination = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;

        const employees =
            await employeeService.getEmployeesWithPagination(
                page,
                limit
            );

        res.json({
            page,
            limit,
            data: employees
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch employees"
        });
    }
};

const getStats = async (req, res) => {
    try {
        const stats = await employeeService.getStats();
        res.json(stats);

    } catch (error) {
        res.status(500).json({
            message: "Failed to get statistics"
        });
    }
};

const getDepartmentSummary = async (req, res) => {
    try {
        const summary =
            await employeeService.getDepartmentSummary();

        res.json(summary);

    } catch (error) {
        res.status(500).json({
            message: "Failed to get department summary"
        });
    }
};

const getRecentEmployees = async (req, res) => {
    try {
        const employees =
            await employeeService.getRecentEmployees();

        res.json(employees);

    } catch (error) {
        res.status(500).json({
            message: "Failed to get recent employees"
        });
    }
};

const bulkInsert = async (req, res) => {
    try {
        if (!Array.isArray(req.body)) {
            return res.status(400).json({
                message: "Request body must be an array"
            });
        }

        const employees =
            await employeeService.bulkInsert(req.body);

        res.status(201).json({
            message: "Employees added successfully",
            data: employees
        });

    } catch (error) {

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(400).json({
                message: "One or more emails already exist"
            });
        }

        res.status(500).json({
            message: "Failed to insert employees"
        });
    }
};

const bulkDelete = async (req, res) => {
    try {
        const { ids } = req.body;

        if (!ids || !Array.isArray(ids)) {
            return res.status(400).json({
                message: "ids array is required"
            });
        }

        const result =
            await employeeService.bulkDelete(ids);

        res.json(result);

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete employees"
        });
    }
};

const restoreEmployee = async (req, res) => {
    try {
        const employee =
            await employeeService.restoreEmployee(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.json(employee);

    } catch (error) {
        res.status(500).json({
            message: "Failed to restore employee"
        });
    }
};

const exportEmployees = async (req, res) => {
    try {
        const employees =
            await employeeService.exportEmployees();

        res.json(employees);

    } catch (error) {
        res.status(500).json({
            message: "Failed to export employees"
        });
    }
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