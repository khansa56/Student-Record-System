import React from "react";
import { Link } from "react-router-dom";

const StudentTable = ({ students, onDelete }) => {
  if (!students.length) {
    return <p className="text-muted text-center py-3">No students found.</p>;
  }

  return (
    <div className="table-responsive">
      <table className="table table-bordered table-hover align-middle">
        <thead>
          <tr>
            <th>#</th><th>Name</th><th>Roll No</th><th>Email</th>
            <th>Department</th><th>Semester</th><th>Section</th>
            <th>Contact</th><th>Address</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={s._id}>
              <td>{i + 1}</td>
              <td>{s.name}</td>
              <td>{s.rollNumber}</td>
              <td>{s.email}</td>
              <td>{s.department}</td>
              <td>{s.semester}</td>
              <td>{s.section}</td>
              <td>{s.contactNumber}</td>
              <td>{s.address}</td>
              <td>
                <Link to={`/edit/${s._id}`} className="btn btn-sm btn-warning me-1">Edit</Link>
                <button className="btn btn-sm btn-danger" onClick={() => onDelete(s)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;