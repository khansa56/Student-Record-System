import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AddStudent from "./pages/AddStudent";
import ViewStudents from "./pages/ViewStudents";
import EditStudent from "./pages/EditStudent";

const App = () => (
  <>
    <Navbar />
    <div className="container pb-5">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add" element={<AddStudent />} />
        <Route path="/students" element={<ViewStudents />} />
        <Route path="/edit/:id" element={<EditStudent />} />
      </Routes>
    </div>
  </>
);

export default App;