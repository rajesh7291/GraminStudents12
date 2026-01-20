const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Student = sequelize.define("Student", {
  name: DataTypes.STRING,
  surname: DataTypes.STRING,
  address: DataTypes.STRING,
  age: DataTypes.INTEGER,
  mobileno: DataTypes.INTEGER,
  branch: DataTypes.STRING,
});

module.exports = Student;
