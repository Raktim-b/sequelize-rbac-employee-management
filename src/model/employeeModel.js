const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbCon");

const Employee = sequelize.define("employee", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  departmentId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  userId: {
    type: DataTypes.UUID,
    allowNull: false,
  },

  designation: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },

  salary: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },

  joiningDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
});

module.exports = Employee;
