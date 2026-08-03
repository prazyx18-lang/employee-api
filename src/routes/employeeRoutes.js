    const express = require("express");
    const router = express.Router();

    const employeeController = require("../controllers/employeeController");

    router.get("/", employeeController.getAllEmployees);
router.get("/search", employeeController.searchEmployees);
router.get("/department/:department", employeeController.getEmployeesByDepartment);
router.get("/sort/name", employeeController.sortEmployeesByName);
router.get("/pagination", employeeController.getEmployeesWithPagination);
router.get("/stats", employeeController.getStats);
router.get("/department-summary", employeeController.getDepartmentSummary);
router.get("/recent", employeeController.getRecentEmployees);
router.get("/export", employeeController.exportEmployees);

router.post("/bulk", employeeController.bulkInsert);

router.put("/restore/:id", employeeController.restoreEmployee);
router.put("/:id", employeeController.updateEmployee);

router.delete("/bulk", employeeController.bulkDelete);
router.delete("/:id", employeeController.deleteEmployee);

router.get("/:id", employeeController.getEmployeeById);

router.post("/", employeeController.createEmployee);

    module.exports = router;