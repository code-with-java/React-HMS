import React, { useEffect, useState } from 'react';

export default function Patient() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/patient/list") // Replace with your backend endpoint
      .then((response) => response.json())
      .then((data) => {
        setPatients(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching patients:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="text-center text-xl mt-10">Loading patients...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-blue-200 p-6">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-8">Patient Records</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {patients.map((patient) => (
          <div
            key={patient.id}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300"
          >
            <h2 className="text-2xl font-semibold text-blue-800 mb-2">{patient.name}</h2>
            <p className="text-gray-700"><span className="font-medium">Age:</span> {patient.age}</p>
            <p className="text-gray-700"><span className="font-medium">Gender:</span> {patient.gender}</p>
            <p className="text-gray-700"><span className="font-medium">Contact:</span> {patient.contact}</p>
            <p className="text-gray-700"><span className="font-medium">Address:</span> {patient.address}</p>
            <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
