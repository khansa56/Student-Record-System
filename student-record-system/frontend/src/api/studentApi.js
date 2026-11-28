import axios from "axios";

const API_BASE = "http://localhost:5000/api/students";

// getStudents()
export const getStudents = async () => {
  const res = await axios.get(API_BASE);
  return res.data;
};

// getStudentById()
export const getStudentById = async (id) => {
  const res = await axios.get(`${API_BASE}/${id}`);
  return res.data;
};

// addStudent()
export const addStudent = async (student) => {
  const res = await axios.post(API_BASE, student);
  return res.data;
};

// updateStudent()
export const updateStudent = async (id, student) => {
  const res = await axios.put(`${API_BASE}/${id}`, student);
  return res.data;
};

// deleteStudent()
export const deleteStudent = async (id) => {
  const res = await axios.delete(`${API_BASE}/${id}`);
  return res.data;
};

// searchStudent()
export const searchStudent = async (query) => {
  const params = new URLSearchParams(query).toString();
  const res = await axios.get(`${API_BASE}/search?${params}`);
  return res.data;
};

// validateStudent() – Task 5 ke liye
export const validateStudent = (data) => {
  const errors = {};
  const required = [
    "name", "rollNumber", "email", "department",
    "semester", "section", "contactNumber", "address",
  ];

  required.forEach((field) => {
    if (!data[field] || String(data[field]).trim() === "") {
      errors[field] = `${field} is required`;
    }
  });

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Invalid email format";
  }
  if (data.semester) {
    const s = Number(data.semester);
    if (isNaN(s) || s < 1 || s > 8) {
      errors.semester = "Semester must be 1–8";
    }
  }
  if (data.contactNumber && !/^[0-9+\-\s]{7,15}$/.test(data.contactNumber)) {
    errors.contactNumber = "Invalid contact number";
  }

  return { isValid: Object.keys(errors).length === 0, errors };
};