const db = require("../db"); // Change to "../data/employees" if your file is named employees.js

const getAllEmployees = () => {
    return new Promise((resolve, reject) => {
        db.query(
            "SELECT * FROM employees WHERE isDeleted = FALSE",
            (err, results) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(results);
                }
            }
        );
    });
};

const getEmployeeById = (id) => {
    return new Promise((resolve, reject) => {
        db.query(
            "SELECT * FROM employees WHERE id = ? AND isDeleted = FALSE",
            [id],
            (err, results) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(results[0]);
                }
            }
        );
    });
};

const createEmployee = (employee) => {
    return new Promise((resolve, reject) => {

        const sql = `
            INSERT INTO employees
            (name, age, department, email, salary)
            VALUES (?, ?, ?, ?, ?)
        `;

        const values = [
            employee.name,
            employee.age,
            employee.department,
            employee.email,
            employee.salary
        ];

        db.query(sql, values, (err, result) => {

            if (err) {
                reject(err);
                return;
            }

            // Get the newly created employee
            db.query(
                "SELECT * FROM employees WHERE id = ?",
                [result.insertId],
                (err, rows) => {

                    if (err) {
                        reject(err);
                    } else {
                        resolve(rows[0]);
                    }

                }
            );
        });
    });
};

const updateEmployee = (id, updatedEmployee) => {
    return new Promise((resolve, reject) => {

        const sql = `
            UPDATE employees
            SET name = ?,
                age = ?,
                department = ?,
                email = ?,
                salary = ?
            WHERE id = ?
            AND isDeleted = FALSE
        `;

        const values = [
            updatedEmployee.name,
            updatedEmployee.age,
            updatedEmployee.department,
            updatedEmployee.email,
            updatedEmployee.salary,
            id
        ];

        db.query(sql, values, (err, result) => {

            if (err) {
                reject(err);
                return;
            }

            if (result.affectedRows === 0) {
                resolve(null);
                return;
            }

            db.query(
                "SELECT * FROM employees WHERE id = ?",
                [id],
                (err, rows) => {
                    if (err) {
                        reject(err);
                    } else {
                        resolve(rows[0]);
                    }
                }
            );
        });
    });
};

const deleteEmployee = (id) => {
    return new Promise((resolve, reject) => {

        const sql = `
            UPDATE employees
            SET isDeleted = TRUE
            WHERE id = ?
            AND isDeleted = FALSE
        `;

        db.query(sql, [id], (err, result) => {

            if (err) {
                reject(err);
                return;
            }

            if (result.affectedRows === 0) {
                resolve(null);
                return;
            }

            db.query(
                "SELECT * FROM employees WHERE id = ?",
                [id],
                (err, rows) => {
                    if (err) {
                        reject(err);
                    } else {
                        resolve(rows[0]);
                    }
                }
            );
        });
    });
};

const searchEmployees = (name) => {
    return new Promise((resolve, reject) => {

        const sql = `
            SELECT *
            FROM employees
            WHERE name LIKE ?
            AND isDeleted = FALSE
        `;

        db.query(sql, [`%${name}%`], (err, results) => {

            if (err) {
                reject(err);
            } else {
                resolve(results);
            }

        });
    });
};
const getEmployeesByDepartment = (department) => {
    return new Promise((resolve, reject) => {

        const sql = `
            SELECT *
            FROM employees
            WHERE department = ?
            AND isDeleted = FALSE
        `;

        db.query(sql, [department], (err, results) => {

            if (err) {
                reject(err);
            } else {
                resolve(results);
            }

        });
    });
};
const sortEmployeesByName = () => {
    return new Promise((resolve, reject) => {

        const sql = `
            SELECT *
            FROM employees
            WHERE isDeleted = FALSE
            ORDER BY name ASC
        `;

        db.query(sql, (err, results) => {

            if (err) {
                reject(err);
            } else {
                resolve(results);
            }

        });
    });
};

const getDepartmentSummary = () => {
    return new Promise((resolve, reject) => {

        const sql = `
            SELECT department, COUNT(*) AS count
            FROM employees
            WHERE isDeleted = FALSE
            GROUP BY department
        `;

        db.query(sql, (err, results) => {

            if (err) {
                reject(err);
            } else {
                resolve(results);
            }

        });
    });
};

const getRecentEmployees = () => {
    return new Promise((resolve, reject) => {

        const sql = `
            SELECT *
            FROM employees
            WHERE isDeleted = FALSE
            ORDER BY createdAt DESC
        `;

        db.query(sql, (err, results) => {

            if (err) {
                reject(err);
            } else {
                resolve(results);
            }

        });
    });
};

const bulkInsert = (newEmployees) => {
    return new Promise((resolve, reject) => {

        if (newEmployees.length === 0) {
            resolve([]);
            return;
        }

        const sql = `
            INSERT INTO employees
            (name, age, department, email, salary)
            VALUES ?
        `;

        const values = newEmployees.map(emp => [
            emp.name,
            emp.age,
            emp.department,
            emp.email,
            emp.salary
        ]);

        db.query(sql, [values], (err, result) => {

            if (err) {
                reject(err);
                return;
            }

            db.query(
                `SELECT *
                 FROM employees
                 ORDER BY id DESC
                 LIMIT ?`,
                [result.affectedRows],
                (err, rows) => {

                    if (err) {
                        reject(err);
                    } else {
                        resolve(rows);
                    }

                }
            );
        });
    });
};

const bulkDelete = (ids) => {
    return new Promise((resolve, reject) => {

        if (ids.length === 0) {
            resolve({
                message: "No employees selected"
            });
            return;
        }

        const sql = `
            UPDATE employees
            SET isDeleted = TRUE
            WHERE id IN (?)
            AND isDeleted = FALSE
        `;

        db.query(sql, [ids], (err, result) => {

            if (err) {
                reject(err);
                return;
            }

            resolve({
                message: "Employees deleted successfully",
                deletedCount: result.affectedRows
            });

        });
    });
};

const restoreEmployee = (id) => {
    return new Promise((resolve, reject) => {

        const sql = `
            UPDATE employees
            SET isDeleted = FALSE
            WHERE id = ?
        `;

        db.query(sql, [id], (err, result) => {

            if (err) {
                reject(err);
                return;
            }

            if (result.affectedRows === 0) {
                resolve(null);
                return;
            }

            db.query(
                "SELECT * FROM employees WHERE id = ?",
                [id],
                (err, rows) => {

                    if (err) {
                        reject(err);
                    } else {
                        resolve(rows[0]);
                    }

                }
            );
        });
    });
};

const exportEmployees = () => {
    return new Promise((resolve, reject) => {

        const sql = `
            SELECT *
            FROM employees
            WHERE isDeleted = FALSE
        `;

        db.query(sql, (err, results) => {

            if (err) {
                reject(err);
            } else {
                resolve(results);
            }

        });
    });
};

const getEmployeesWithPagination = (page, limit) => {
    return new Promise((resolve, reject) => {

        const offset = (page - 1) * limit;

        const sql = `
            SELECT *
            FROM employees
            WHERE isDeleted = FALSE
            ORDER BY id ASC
            LIMIT ? OFFSET ?
        `;

        db.query(sql, [limit, offset], (err, results) => {

            if (err) {
                reject(err);
            } else {
                resolve(results);
            }

        });
    });
};

const getStats = () => {
    return new Promise((resolve, reject) => {

        const sql = `
            SELECT
                COUNT(*) AS totalEmployees,
                COALESCE(SUM(salary), 0) AS totalSalary,
                COALESCE(AVG(salary), 0) AS averageSalary
            FROM employees
            WHERE isDeleted = FALSE
        `;

        db.query(sql, (err, results) => {

            if (err) {
                reject(err);
            } else {
                resolve(results[0]);
            }

        });
    });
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
