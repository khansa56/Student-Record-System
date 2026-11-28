import React, { useEffect, useState } from "react";
import StudentTable from "../components/StudentTable";
import Message from "../components/Message";
import { getStudents, deleteStudent, searchStudent } from "../api/studentApi";

const ViewStudents = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      const res = await getStudents();
      setStudents(res.data);
    } catch {
      setMessage({ type: "danger", text: "Failed to load students" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      if (!search.trim()) return load();
      const res = await searchStudent({ name: search });
      setStudents(res.data);
    } catch {
      setMessage({ type: "danger", text: "Search failed" });
    }
  };

  const handleDelete = async (student) => {
    if (!window.confirm(`Delete student "${student.name}"?`)) return;
    try {
      await deleteStudent(student._id);
      setMessage({ type: "success", text: "Student deleted successfully" });
      load();
    } catch {
      setMessage({ type: "danger", text: "Delete failed" });
    }
  };

  return (
    <div className="card p-4">
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <h3 className="mb-0">Students</h3>
        <form className="d-flex gap-2" onSubmit={handleSearch}>
          <input
            className="form-control"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-outline-primary" type="submit">Search</button>
        </form>
      </div>
      <Message {...message} onClose={() => setMessage(null)} />
      {loading ? (
        <p className="text-center">Loading…</p>
      ) : (
        <StudentTable students={students} onDelete={handleDelete} />
      )}
    </div>
  );
};

export default ViewStudents;