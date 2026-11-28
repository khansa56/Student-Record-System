import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getStudents } from "../api/studentApi";

const Dashboard = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    getStudents()
      .then((res) => setCount(res.count ?? res.data.length))
      .catch(() => setCount(0));
  }, []);

  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>
      <div className="row g-3">
        <div className="col-md-4">
          <div className="card p-4 text-center">
            <h1 className="display-5 text-primary">{count}</h1>
            <p className="text-muted">Total Students</p>
          </div>
        </div>
        <div className="col-md-8">
          <div className="card p-4">
            <h5>Quick Actions</h5>
            <div className="d-flex gap-2 flex-wrap mt-2">
              <Link to="/add" className="btn btn-primary">➕ Add Student</Link>
              <Link to="/students" className="btn btn-outline-primary">
                📋 View Students
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;