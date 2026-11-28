import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => (
  <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
    <div className="container">
      <Link className="navbar-brand fw-bold" to="/">
        🎓 Student Records
      </Link>
      <div className="navbar-nav">
        <NavLink className="nav-link" to="/">Dashboard</NavLink>
        <NavLink className="nav-link" to="/add">Add Student</NavLink>
        <NavLink className="nav-link" to="/students">View Students</NavLink>
      </div>
    </div>
  </nav>
);

export default Navbar;