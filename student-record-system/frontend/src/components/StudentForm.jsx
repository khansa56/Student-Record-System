import React, { useState, useEffect } from "react";
import { validateStudent } from "../api/studentApi";

const initialState = {
  name: "", rollNumber: "", email: "", department: "",
  semester: "", section: "", contactNumber: "", address: "",
};

const StudentForm = ({ initialData = null, onSubmit, submitLabel = "Save" }) => {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({ ...initialData, semester: initialData.semester ?? "" });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateStudent(form);
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(form);
  };

  const field = (label, name, type = "text", extra = {}) => (
    <div className="col-md-6 mb-3">
      <label className="form-label">{label}</label>
      <input
        type={type}
        className={`form-control ${errors[name] ? "is-invalid" : ""}`}
        name={name}
        value={form[name]}
        onChange={handleChange}
        {...extra}
      />
      {errors[name] && <div className="invalid-feedback">{errors[name]}</div>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="row">
        {field("Student Name", "name")}
        {field("Roll Number", "rollNumber")}
        {field("Email", "email", "email")}
        {field("Department", "department")}
        {field("Semester (1–8)", "semester", "number", { min: 1, max: 8 })}
        {field("Section", "section")}
        {field("Contact Number", "contactNumber")}
        {field("Address", "address")}
      </div>
      <button type="submit" className="btn btn-primary">{submitLabel}</button>
    </form>
  );
};

export default StudentForm;