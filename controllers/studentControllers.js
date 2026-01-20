const Student = require("../models/student");

exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: "student create failed" });
  }
};

exports.getStudents = async (req, res) => {
  try {
    const students = await Student.findAll();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "student  data not received" });
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByPk(id);
    if (!student) {
      return res.status(404).json({ message: "student not found" });
    }
    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: "student data not reveived" });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const [supdate] = await Student.update(req.body, {
      where: { id },
    });
    if (!supdate) {
      return res.status(404).json({ message: "student not found" });
    }
    res.status(200).json({ message: "student udated successfully" });
  } catch (error) {
    res.status(500).json({ message: "update failed" });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Student.destroy({
      where: { id },
    });
    if (!deleted) {
     return res.status(404).json({ message: "student not found" });
    }
    res.status(200).json({ message: "student deleted" });
  } catch (error) {
    res.status(500).json({ message: "delete failed" });
  }
};
