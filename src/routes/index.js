const express = require("express");
const authRouter = require("./auth.routes");
const userRouter = require("./user.routes");
const deptRouter = require("./department.routes");
const empRouter = require("./employee.routes");

const router = express.Router();
router.use("/auth", authRouter);
router.use("/user", userRouter);
router.use("/department", deptRouter);
router.use("/employee", empRouter);

module.exports = router;
