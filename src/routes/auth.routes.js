const express = require("express");

const AuthCheck = require("../middleware/auth");
const authController = require("../controller/auth.controller");
const allowRoles = require("../middleware/allowRoles");
const authRouter = express.Router();

authRouter.post("/role", authController.createRole);
authRouter.post("/admin", authController.createAdmin);
authRouter.post(
  "/manager",
  AuthCheck,
  allowRoles("Admin"),
  authController.createManager,
);
authRouter.post(
  "/employee",
  AuthCheck,
  allowRoles("Admin", "Employee"),
  authController.createEmployee,
);
authRouter.post("/login", authController.login);
authRouter.post("/refresh-token", authController.refreshToken);

module.exports = authRouter;
