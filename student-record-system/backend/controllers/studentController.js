const Student = require("../models/Student");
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
};