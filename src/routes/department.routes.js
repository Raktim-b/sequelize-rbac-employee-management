const express = require("express");

const AuthCheck = require("../middleware/auth");
const allowRoles = require("../middleware/allowRoles");
const departmentController = require("../controller/department.controller");
const deptRouter = express.Router();

deptRouter.post(
  "/create",
  AuthCheck,
  allowRoles("Admin"),
  departmentController.createDepartment,
);
deptRouter.get("/get", AuthCheck, departmentController.getDepartments);
deptRouter.get("/get/:id", AuthCheck, departmentController.getDepartment);

deptRouter.put(
  "/update/:id",
  AuthCheck,
  allowRoles("Admin"),
  departmentController.updateDepartment,
);
deptRouter.delete(
  "/delete/:id",
  AuthCheck,
  allowRoles("Admin"),
  departmentController.deleteDepartment,
);

module.exports = deptRouter;
