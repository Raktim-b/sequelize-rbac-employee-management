const Department = require("../model/departmentModel");
const httpStatusCode = require("../utils/httpStatusCode");
const logger = require("../utils/logger");
const { departmentValidation } = require("../validation/deptValidation");

class departmentController {
  async createDepartment(req, res) {
    try {
      const { error, value } = departmentValidation.validate(req.body);

      if (error) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: error.details[0].message,
        });
      }
      const { departmentName, description } = value;

      const department = await Department.create({
        departmentName,
        description,
      });

      return res.status(httpStatusCode.CREATED).json({
        success: true,
        message: "Department created successfully",
        data: department,
      });
    } catch (error) {
      logger.error(error.message);

      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getDepartments(req, res) {
    try {
      const departments = await Department.findAll();

      return res.status(httpStatusCode.OK).json({
        success: true,
        data: departments,
      });
    } catch (error) {
      logger.error(error.message);

      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getDepartment(req, res) {
    try {
      const department = await Department.findByPk(req.params.id);

      if (!department) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Department not found",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        data: department,
      });
    } catch (error) {
      logger.error(error.message);

      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateDepartment(req, res) {
    try {
      const department = await Department.findByPk(req.params.id);

      if (!department) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Department not found",
        });
      }

      await department.update(req.body);

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Department updated successfully",
        data: department,
      });
    } catch (error) {
      logger.error(error.message);

      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteDepartment(req, res) {
    try {
      const department = await Department.findByPk(req.params.id);

      if (!department) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Department not found",
        });
      }

      await department.destroy();

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Department deleted successfully",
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

module.exports = new departmentController();
