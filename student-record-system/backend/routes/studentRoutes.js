const express = require("express");
const router = express.Router();
const { addStudent, getStudents, getStudentById, updateStudent, deleteStudent, searchStudent } = require("../controllers/studentController");
router.get("/search", searchStudent);
router.route("/").post(addStudent).get(getStudents);
router.route("/:id").get(getStudentById).put(updateStudent).delete(deleteStudent);
module.exports = router;