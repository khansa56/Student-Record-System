import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import StudentForm from "../components/StudentForm";
import Message from "../components/Message";
import { getStudentById, updateStudent } from "../api/studentApi";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    getStudentById(id)
      .then((res) => setStudent(res.data))
      .catch(() => setMessage({ type: "danger", text: "Student not found" }));
  }, [id]);

  const handleSubmit = async (data) => {
    try {
      await updateStudent(id, data);
      setMessage({ type: "success", text: "Student updated successfully!" });
      setTimeout(() => navigate("/students"), 1200);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        Object.values(err.response?.data?.errors || {})[0] ||
        "Update failed";
      setMessage({ type: "danger", text: msg });
    }
  };

  if (!student) return <p>Loading…</p>;

  return (
    <div className="card p-4">
      <h3 className="mb-3">Edit Student</h3>
      <Message {...message} onClose={() => setMessage(null)} />
      <StudentForm
        initialData={student}
        onSubmit={handleSubmit}
        submitLabel="Update Student"
      />
    </div>
  );
};

export default EditStudent;