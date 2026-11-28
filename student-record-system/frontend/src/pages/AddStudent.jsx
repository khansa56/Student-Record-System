import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentForm from "../components/StudentForm";
import Message from "../components/Message";
import { addStudent } from "../api/studentApi";

const AddStudent = () => {
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    try {
      await addStudent(data);
      setMessage({ type: "success", text: "Student added successfully!" });
      setTimeout(() => navigate("/students"), 1200);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        Object.values(err.response?.data?.errors || {})[0] ||
        "Failed to add student";
      setMessage({ type: "danger", text: msg });
    }
  };

  return (
    <div className="card p-4">
      <h3 className="mb-3">Add Student</h3>
      <Message {...message} onClose={() => setMessage(null)} />
      <StudentForm onSubmit={handleSubmit} submitLabel="Add Student" />
    </div>
  );
};

export default AddStudent;