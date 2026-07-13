const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbCon");

const Role = sequelize.define(
  "role",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    role: {
      type: DataTypes.ENUM("Admin", "Manager", "Employee"),
      allowNull: false,
      unique: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = Role;
