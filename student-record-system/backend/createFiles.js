const fs = require('fs');

const routesDir = './routes';
const controllersDir = './controllers';
const modelsDir = './models';

if (!fs.existsSync(routesDir)) fs.mkdirSync(routesDir);
if (!fs.existsSync(controllersDir)) fs.mkdirSync(controllersDir);
if (!fs.existsSync(modelsDir)) fs.mkdirSync(modelsDir);

// 1. MODEL
const modelCode = `const mongoose = require("mongoose");
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNumber: { type: String, required: true, unique: true },
  email: { type: String, required: true },
  department: { type: String, required: true },
  semester: { type: Number, required: true },
  section: { type: String, required: true },
  contactNumber: { type: String, required: true },
  address: { type: String, required: true }
}, { timestamps: true });
module.exports = mongoose.model("Student", studentSchema);`;
fs.writeFileSync(`${modelsDir}/Student.js`, modelCode);

// 2. CONTROLLER
const controllerCode = `const Student = require("../models/Student");
exports.addStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ success: true, data: student });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};
exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json({ success: true, count: students.length, data: students });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Not found" });
    res.status(200).json({ success: true, data: student });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};
exports.updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ success: true, data: student });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};
exports.deleteStudent = async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Deleted" });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};
exports.searchStudent = async (req, res) => {
  try {
    const { name } = req.query;
    const students = await Student.find({ name: { $regex: name, $options: "i" } });
    res.status(200).json({ success: true, data: students });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};`;
fs.writeFileSync(`${controllersDir}/studentController.js`, controllerCode);

// 3. ROUTES
const routesCode = `const express = require("express");
const router = express.Router();
const { addStudent, getStudents, getStudentById, updateStudent, deleteStudent, searchStudent } = require("../controllers/studentController");
router.get("/search", searchStudent);
router.route("/").post(addStudent).get(getStudents);
router.route("/:id").get(getStudentById).put(updateStudent).delete(deleteStudent);
module.exports = router;`;
fs.writeFileSync(`${routesDir}/studentRoutes.js`, routesCode);

console.log("✅ Backend files ban gayi hain!");