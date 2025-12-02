import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 shadow-md flex justify-between items-center">
      <h1 className="text-2xl font-bold">Hospital Management</h1>
      <div className="space-x-6">
        <Link to="/" className="hover:text-gray-200 transition">Home</Link>
        <Link to="/patients" className="hover:text-gray-200 transition">Patients</Link>
        <Link to="/doctors" className="hover:text-gray-200 transition">Doctors</Link>
        <Link to="/appointments" className="hover:text-gray-200 transition">Appointments</Link>
        <Link to="/gemini" className="hover:text-gray-200 transition">Ask AI</Link>
        <Link to="/login" className="hover:text-gray-200 transition">Login</Link>
      </div>
    </nav>
  );
}
