import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="relative w-full h-screen">
      {/* Background Image */}
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpYd0qcgUZSrpHcbE_r-dmdMrsTn74Uokh9g&s"
        alt="Hospital"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/60 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
          Welcome to HealthCare Plus
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-10 drop-shadow-md max-w-2xl">
          Complete Hospital Management System to manage Patients, Doctors, and Appointments efficiently.
        </p>

        {/* Call-to-Action Buttons */}
        <div className="flex flex-col md:flex-row gap-4">
          <Link
            to="/patients"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
          >
             Patients
          </Link>
          <Link
            to="/doctors"
            className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition"
          >
             Doctors
          </Link>
          <Link
            to="/appointments"
            className="bg-yellow-500 text-white px-6 py-3 rounded-xl hover:bg-yellow-600 transition"
          >
            View Appointments
          </Link>

          <Link
            to="/geminiai"
            className="bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 transition"
          >
            Ask Gemini AI
          </Link>
        </div>
      </div>
    </div>
  );
}
