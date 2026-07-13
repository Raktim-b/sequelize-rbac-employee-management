const Department = require("./departmentModel");
const Employee = require("./employeeModel");
const Role = require("./roleModel");
const User = require("./userModel");

Role.hasMany(User, {
  foreignKey: "roleId",
  onUpdate: "CASCADE",
  onDelete: "RESTRICT",
});

// One User -> One Role
User.belongsTo(Role, {
  foreignKey: "roleId",
  onUpdate: "CASCADE",
  onDelete: "RESTRICT",
});

// Department -> Employee
Department.hasMany(Employee, {
  foreignKey: "departmentId",
  onUpdate: "CASCADE",
  onDelete: "CASCADE",
});

Employee.belongsTo(Department, {
  foreignKey: "departmentId",
});

// User -> Employee
User.hasOne(Employee, {
  foreignKey: "userId",
  onUpdate: "CASCADE",
  onDelete: "CASCADE",
});

Employee.belongsTo(User, {
  foreignKey: "userId",
});

module.exports = {
  User,
  Role,
  Employee,
  Department,
};
