const express = require("express");

const AuthCheck = require("../middleware/auth");
const allowRoles = require("../middleware/allowRoles");
const userController = require("../controller/user.controller");
const userRouter = express.Router();

userRouter.get(
  "/get",
  AuthCheck,
  allowRoles("Admin", "Manager"),
  userController.getAllUsers,
);
userRouter.get("/profile", AuthCheck, userController.getProfile);
userRouter.put(
  "/update/:id",
  AuthCheck,
  allowRoles("Admin", "Manager"),
  userController.updateUser,
);
userRouter.put("/update/profile", AuthCheck, userController.updateProfile);
userRouter.delete(
  "/delete/:id",
  AuthCheck,
  allowRoles("Admin"),
  userController.deleteUser,
);

module.exports = userRouter;
