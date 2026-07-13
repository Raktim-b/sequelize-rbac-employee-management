const httpStatusCode = require("../utils/httpStatusCode");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const logger = require("../utils/logger");
const sendEmail = require("../utils/sendEmail");
const User = require("../model/userModel");
const Role = require("../model/roleModel");
const {
  roleValidation,
  registerValidation,
  loginValidation,
} = require("../validation/authValidation");

class authController {
  async createRole(req, res) {
    try {
      const { error, value } = roleValidation.validate(req.body);

      if (error) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: error.details[0].message,
        });
      }

      const { role } = value;

      logger.debug("Create role request received: %s", role);

      const existingRole = await Role.findOne({
        where: { role },
      });

      if (existingRole) {
        logger.warn("Role already exists: %s", role);
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Role already exists",
        });
      }

      const data = await Role.create({
        role,
      });

      logger.info("Role created successfully: %s", role);

      return res.status(httpStatusCode.CREATED).json({
        success: true,
        message: "Role created successfully",
        data,
      });
    } catch (error) {
      logger.error("Error creating role: %s", error.stack);

      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
  async createAdmin(req, res) {
    try {
      const userRole = await Role.findOne({
        where: {
          role: "Admin",
        },
      });
      if (!userRole) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Role not found",
        });
      }
      const existingAdmin = await User.findOne({
        where: {
          email: process.env.ADMIN_EMAIL,
        },
      });
      if (existingAdmin) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Admin already exists",
        });
      }
      const hashPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
      const userData = await User.create({
        name: process.env.ADMIN_NAME,
        email: process.env.ADMIN_EMAIL,
        password: hashPassword,
        roleId: userRole.id,
        isVerified: true,
      });
      const response = userData.toJSON();
      delete response.password;
      return res.status(httpStatusCode.CREATED).json({
        success: true,
        message: "Admin added successfully",
        data: response,
      });
    } catch (error) {
      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
  async createManager(req, res) {
    try {
      const { error, value } = registerValidation.validate(req.body);

      if (error) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: error.details[0].message,
        });
      }

      const { name, email, password } = value;

      const existUser = await User.findOne({
        where: { email },
      });

      if (existUser) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "User already exists",
        });
      }

      // Find Manager role
      const managerRole = await Role.findOne({
        where: {
          role: "Manager",
        },
      });

      if (!managerRole) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Manager role not found",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        roleId: managerRole.id,
      });

      await sendEmail(user, password);

      logger.info("Manager created successfully: %s", user.email);

      return res.status(httpStatusCode.CREATED).json({
        success: true,
        message: "Manager created successfully",
        data: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: managerRole.role,
        },
      });
    } catch (error) {
      logger.error("Error creating manager: %s", error.stack);

      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
  async createEmployee(req, res) {
    try {
      const { error, value } = registerValidation.validate(req.body);

      if (error) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: error.details[0].message,
        });
      }

      const { name, email, password } = value;

      const existUser = await User.findOne({
        where: { email },
      });

      if (existUser) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "User already exists",
        });
      }

      // Find Employee role
      const employeeRole = await Role.findOne({
        where: {
          role: "Employee",
        },
      });

      if (!employeeRole) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Employee role not found",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        roleId: employeeRole.id,
      });

      await sendEmail(user, password);

      logger.info("Manager created successfully: %s", user.email);

      return res.status(httpStatusCode.CREATED).json({
        success: true,
        message: "Manager created successfully",
        data: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: employeeRole.role,
        },
      });
    } catch (error) {
      logger.error("Error creating manager: %s", error.stack);

      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
  async login(req, res) {
    try {
      const { error, value } = loginValidation.validate(req.body);

      if (error) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: error.details[0].message,
        });
      }

      const { email, password } = value;

      const checkUser = await User.findOne({
        where: { email },
        include: [
          {
            model: Role,
            attributes: ["id", "role"],
          },
        ],
      });
      if (!checkUser) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Invalid email or password",
        });
      }

      const checkPassword = await bcrypt.compare(password, checkUser.password);

      if (!checkPassword) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Invalid email or password",
        });
      }

      const accessToken = jwt.sign(
        {
          id: checkUser.id,
          name: checkUser.name,
          email: checkUser.email,
          role: checkUser.role.role,
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" },
      );
      const refreshToken = jwt.sign(
        {
          id: checkUser.id,
          name: checkUser.name,
          email: checkUser.email,
          role: checkUser.role.role,
        },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: "7d" },
      );
      checkUser.refreshToken = refreshToken;
      await checkUser.save();
      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "User Loggedin Successfully",
        data: {
          id: checkUser.id,
          name: checkUser.name,
          email: checkUser.email,
          role: checkUser.role.role,
        },
        accessToken: accessToken,
        refreshToken: refreshToken,
      });
    } catch (error) {
      logger.error(`Login failed: ${error.message}`);
      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
  async refreshToken(req, res) {
    try {
      const refreshToken = req.headers["refresh-token"];
      if (!refreshToken) {
        return res.status(httpStatusCode.UNAUTHORIZED).json({
          success: false,
          message: "Refresh token missing",
        });
      }
      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
      const user = await User.findByPk(decoded.id, {
        include: [
          {
            model: Role,
            attributes: ["id", "role"],
          },
        ],
      });
      if (!user) {
        return res.status(httpStatusCode.UNAUTHORIZED).json({
          success: false,
          message: "User not found",
        });
      }
      if (user.refreshToken !== refreshToken) {
        return res.status(httpStatusCode.UNAUTHORIZED).json({
          success: false,
          message: "Invalid refresh token",
        });
      }
      const newAccessToken = jwt.sign(
        {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role.role,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "5m",
        },
      );
      return res.status(httpStatusCode.OK).json({
        success: true,
        data: {
          name: user.name,
          email: user.email,
          role: user.role.role,
          newAccessToken: newAccessToken,
        },
      });
    } catch (error) {
      return res.status(httpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new authController();
