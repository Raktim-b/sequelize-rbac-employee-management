const express = require("express");
const AuthCheck = require("../middleware/auth");
const allowRoles = require("../middleware/allowRoles");
const employeeController = require("../controller/employee.controller");
const empRouter = express.Router();

empRouter.post(
  "/create",
  AuthCheck,
  allowRoles("Admin"),
  employeeController.createEmployee,
);

empRouter.get(
  "/get",
  AuthCheck,
  allowRoles("Admin", "Manager", "Employee"),
  employeeController.getEmployees,
);

empRouter.get(
  "/get/:id",
  AuthCheck,
  allowRoles("Admin", "Manager", "Employee"),
  employeeController.getEmployee,
);

empRouter.put(
  "/update/:id",
  AuthCheck,
  allowRoles("Admin", "Employee"),
  employeeController.updateEmployee,
);

empRouter.delete(
  "/delete/:id",
  AuthCheck,
  allowRoles("Admin"),
  employeeController.deleteEmployee,
);

module.exports = empRouter;
