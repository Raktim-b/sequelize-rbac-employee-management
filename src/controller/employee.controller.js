const Employee = require("../model/employeeModel");
const Department = require("../model/departmentModel");
const httpStatusCode = require("../utils/httpStatusCode");
const logger = require("../utils/logger");

class employeeController {
  async createEmployee(req, res) {
    try {
      const {
        departmentId,
        userId,
        designation,
        salary,
        joiningDate,
      } = req.body;

      const department = await Department.findByPk(departmentId);

      if (!department) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Department not found",
        });
      }

      const employee = await Employee.create({
        departmentId,
        userId,
        designation,
        salary,
        joiningDate,
      });

      return res.status(httpStatusCode.CREATED).json({
        success: true,
        message: "Employee created successfully",
        data: employee,
      });
    } catch (error) {
      logger.error(error.message);

      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getEmployees(req, res) {
    try {
      let employees;

      if (req.user.role === "Employee") {
        employees = await Employee.findOne({
          where: {
            userId: req.user.id,
          },
          include: [
            {
              model: Department,
            },
          ],
        });
      } else {
        employees = await Employee.findAll({
          include: [
            {
              model: Department,
            },
          ],
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        data: employees,
      });
    } catch (error) {
      logger.error(error.message);

      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getEmployee(req, res) {
    try {
      const { id } = req.params;

      const employee = await Employee.findByPk(id, {
        include: [
          {
            model: Department,
          },
        ],
      });

      if (!employee) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Employee not found",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        data: employee,
      });
    } catch (error) {
      logger.error(error.message);

      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateEmployee(req, res) {
    try {
      const { id } = req.params;

      let employee;

      if (req.user.role === "Employee") {
        employee = await Employee.findOne({
          where: {
            id,
            userId: req.user.id,
          },
        });
      } else {
        employee = await Employee.findByPk(id);
      }

      if (!employee) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Employee not found",
        });
      }

      const { departmentId, designation, salary, joiningDate } =
        req.body;

      if (departmentId) {
        const department = await Department.findByPk(departmentId);

        if (!department) {
          return res.status(httpStatusCode.NOT_FOUND).json({
            success: false,
            message: "Department not found",
          });
        }
      }

      const updateData = {};

      if (departmentId !== undefined) updateData.departmentId = departmentId;
      if (employeeName !== undefined) updateData.employeeName = employeeName;
      if (designation !== undefined) updateData.designation = designation;
      if (salary !== undefined) updateData.salary = salary;
      if (joiningDate !== undefined) updateData.joiningDate = joiningDate;

      await employee.update(updateData);

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Employee updated successfully",
        data: employee,
      });
    } catch (error) {
      logger.error(error.message);

      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteEmployee(req, res) {
    try {
      const { id } = req.params;

      const employee = await Employee.findByPk(id);

      if (!employee) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Employee not found",
        });
      }

      await employee.destroy();

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Employee deleted successfully",
      });
    } catch (error) {
      logger.error(error.message);

      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new employeeController();
