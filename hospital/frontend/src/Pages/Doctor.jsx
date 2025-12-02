import React, { useEffect, useState } from 'react';

export default function Doctor() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/doctor/list") // Replace with your backend endpoint
      .then((res) => res.json())
      .then((data) => {
        setDoctors(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching doctors:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="text-center text-xl mt-10">Loading doctors...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-100 to-green-200 p-6">
      <h1 className="text-4xl font-bold text-center text-green-900 mb-8">Our Doctors</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map((doctor) => (
          <div
            key={doctor.id}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300"
          >
            <h2 className="text-2xl font-semibold text-green-800 mb-2">{doctor.name}</h2>
            <p className="text-gray-700"><span className="font-medium">Specialty:</span> {doctor.specialty}</p>
            <p className="text-gray-700"><span className="font-medium">Experience:</span> {doctor.experience} years</p>
            <p className="text-gray-700"><span className="font-medium">Contact:</span> {doctor.contact}</p>
            <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
