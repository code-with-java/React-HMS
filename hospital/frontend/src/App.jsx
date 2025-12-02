import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Pages/Login"; // correct path check karo
import Home from "./Pages/Home";
import Patient from "./Pages/Patient";
import Doctor from "./Pages/Doctor";
import Appointment from "./Pages/Appointment";
import ProtectedRoute from "./Pages/ProtectedRoute";
import GeminiAI from "./Pages/GeminiAI";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public route */}
        <Route path="/" element={<Login />} />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />


        {/* Protected routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patients"
          element={
            <ProtectedRoute>
              <Patient />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctors"
          element={
            <ProtectedRoute>
              <Doctor />
            </ProtectedRoute>
          }
        />
        <Route
          path="/appointments"
          element={
            <ProtectedRoute>
              <Appointment />
            </ProtectedRoute>
          }
        />
       <Route path="/geminiai"
          element={
            <ProtectedRoute>
              <GeminiAI />
            </ProtectedRoute>
          }
        /> 

      </Routes>
    </Router>
  );
}
