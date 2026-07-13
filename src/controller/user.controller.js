const { User, Role } = require("../model");
const httpStatusCode = require("../utils/httpStatusCode");
const logger = require("../utils/logger");

class userController {
  async getAllUsers(req, res) {
    try {
      let users;

      // Admin Get all users
      if (req.user.role === "Admin") {
        users = await User.findAll({
          attributes: { exclude: ["password", "refreshToken"] },
          include: [
            {
              model: Role,
              attributes: ["id", "role"],
            },
          ],
        });
      }

      // Manager Get only employees
      if (req.user.role === "Manager") {
        users = await User.findAll({
          attributes: { exclude: ["password", "refreshToken"] },
          include: [
            {
              model: Role,
              where: {
                role: "Employee",
              },
              attributes: ["id", "role"],
            },
          ],
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        data: users,
      });
    } catch (error) {
      logger.error(error.message);

      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
  async getProfile(req, res) {
    try {
      const user = await User.findByPk(req.user.id, {
        attributes: { exclude: ["password", "refreshToken"] },
        include: [
          {
            model: Role,
            attributes: ["id", "role"],
          },
        ],
      });

      return res.status(httpStatusCode.OK).json({
        success: true,
        data: user,
      });
    } catch (error) {
      logger.error(error.message);

      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
  async updateUser(req, res) {
    try {
      const { id } = req.params;

      const { name, email } = req.body;

      const user = await User.findByPk(id);

      if (!user) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "User not found",
        });
      }

      await user.update({
        name: name,
        email: email,
      });

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "User updated successfully",
        data: user,
      });
    } catch (error) {
      logger.error(error.message);

      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
  async updateProfile(req, res) {
    try {
      const { name, email } = req.body;

      const user = await User.findByPk(req.user.id);

      await user.update({
        name: name,
        email: email,
      });

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Profile updated successfully",
        data: user,
      });
    } catch (error) {
      logger.error(error.message);

      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
  async deleteUser(req, res) {
    try {
      const { id } = req.params;

      const user = await User.findByPk(id);

      if (!user) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "User not found",
        });
      }

      await user.destroy();

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "User deleted successfully",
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
module.exports = new userController();
