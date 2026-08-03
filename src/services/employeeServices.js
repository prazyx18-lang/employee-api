const employees = require("../data/employess"); // Change to "../data/employees" if your file is named employees.js

const getAllEmployees = () => {
    return employees.filter(emp => !emp.isDeleted);
};

const getEmployeeById = (id) => {
    return employees.find(emp => emp.id === parseInt(id) && !emp.isDeleted);
};

const createEmployee = (employee) => {

    // Check if email already exists
    const emailExists = employees.find(
        emp => emp.email === employee.email && !emp.isDeleted
    );

    if (emailExists) {
        return null;
    }

    // Find the first deleted employee
    const deletedEmployee = employees.find(emp => emp.isDeleted);

    // Reuse the deleted employee's ID
    if (deletedEmployee) {

        deletedEmployee.name = employee.name;
        deletedEmployee.age = employee.age;
        deletedEmployee.department = employee.department;
        deletedEmployee.email = employee.email;
        deletedEmployee.salary = employee.salary;
        deletedEmployee.createdAt = new Date().toISOString();
        deletedEmployee.isDeleted = false;

        return deletedEmployee;
    }

    // No deleted employee found, create a new one
    employee.id = employees.length + 1;
    employee.createdAt = new Date().toISOString();
    employee.isDeleted = false;

    employees.push(employee);

    return employee;
};

const updateEmployee = (id, updatedEmployee) => {
    const employee = employees.find(
        emp => emp.id === parseInt(id) && !emp.isDeleted
    );

    if (!employee) {
        return null;
    }

    employee.name = updatedEmployee.name || employee.name;
    employee.age = updatedEmployee.age || employee.age;
    employee.department = updatedEmployee.department || employee.department;
    employee.email = updatedEmployee.email || employee.email;
    employee.salary = updatedEmployee.salary || employee.salary;

    return employee;
};

const deleteEmployee = (id) => {
    const employee = employees.find(
        emp => emp.id === parseInt(id) && !emp.isDeleted
    );

    if (!employee) {
        return null;
    }

    employee.isDeleted = true;
    return employee;
};

const searchEmployees = (name) => {
    return employees.filter(
        emp =>
            !emp.isDeleted &&
            emp.name.toLowerCase().includes(name.toLowerCase())
    );
};
const getEmployeesByDepartment = (department) => {
    return employees.filter(
        emp =>
            !emp.isDeleted &&
            emp.department.toLowerCase() === department.toLowerCase()
    );
};
const sortEmployeesByName = () => {
    return employees
        .filter(emp => !emp.isDeleted)
        .sort((a, b) => a.name.localeCompare(b.name));
};

const getDepartmentSummary = () => {
    const summary = {};

    employees.forEach(emp => {
        if (!emp.isDeleted) {
            summary[emp.department] = (summary[emp.department] || 0) + 1;
        }
    });

    return summary;
};

const getRecentEmployees = () => {
    return employees
        .filter(emp => !emp.isDeleted)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

const bulkInsert = (newEmployees) => {

    const insertedEmployees = [];

    let nextId = Math.max(...employees.map(emp => emp.id), 0) + 1;

    newEmployees.forEach(emp => {

        const emailExists = employees.find(
            e => e.email === emp.email && !e.isDeleted
        );

        if (!emailExists) {

            emp.id = nextId++;
            emp.createdAt = new Date().toISOString();
            emp.isDeleted = false;

            employees.push(emp);
            insertedEmployees.push(emp);

        }

    });

    return insertedEmployees;

};

const bulkDelete = (ids) => {
    ids.forEach(id => {
        const employee = employees.find(
            emp => emp.id === parseInt(id) && !emp.isDeleted
        );

        if (employee) {
            employee.isDeleted = true;
        }
    });

    return {
        message: "Employees deleted successfully"
    };
};

const restoreEmployee = (id) => {
    const employee = employees.find(
        emp => emp.id === parseInt(id)
    );

    if (!employee) {
        return null;
    }

    employee.isDeleted = false;

    return employee;
};

const exportEmployees = () => {
    return employees.filter(emp => !emp.isDeleted);
};

const getEmployeesWithPagination = (page, limit) => {
    const start = (page - 1) * limit;

    return employees
        .filter(emp => !emp.isDeleted)
        .slice(start, start + limit);
};

const getStats = () => {
    const activeEmployees = employees.filter(emp => !emp.isDeleted);

    const totalEmployees = activeEmployees.length;

    const totalSalary = activeEmployees.reduce(
        (sum, emp) => sum + emp.salary,
        0
    );

    const averageSalary =
        totalEmployees > 0 ? totalSalary / totalEmployees : 0;

    return {
        totalEmployees,
        totalSalary,
        averageSalary
    };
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
