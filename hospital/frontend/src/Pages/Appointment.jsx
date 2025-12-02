import React, { useEffect, useState } from 'react';

export default function Appointment() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/appointment/list")
      .then((res) => res.json())
      .then((data) => {
        setAppointments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching appointments:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="text-center text-xl mt-10">Loading appointments...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Page Header */}
      <div className="flex items-center justify-center mb-8">
        <img 
          src="https://static.vecteezy.com/system/resources/previews/013/141/034/non_2x/book-doctor-appointment-card-template-schedule-hospital-visit-editable-social-media-post-design-flat-color-illustration-for-poster-web-banner-ecard-vector.jpg" 
          alt="Appointments" 
          className="w-12 h-12 mr-3"
        />
        <h1 className="text-4xl font-bold text-gray-800">Appointments</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {appointments.map((appointment) => (
          <div
            key={appointment.id}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300"
          >
            <div className="flex items-center mb-4">
              <img 
                src={appointment.avatar || "https://png.pngtree.com/png-clipart/20240525/original/pngtree-lady-doctor-png-image_15170722.png"} 
                alt="avatar" 
                className="w-16 h-16 rounded-full mr-4 border-2 border-yellow-400"
              />
              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  {appointment.patient?.name || "Unknown Patient"}
                </h2>
                <p className="text-gray-500 text-sm">{appointment.patient?.age ? `Age: ${appointment.patient.age}` : ""}</p>
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-gray-700"><span className="font-medium">Doctor:</span> {appointment.doctor?.name || "Unknown"}</p>
              <p className="text-gray-700"><span className="font-medium">Specialty:</span> {appointment.doctor?.specialty || "-"}</p>
              <p className="text-gray-700"><span className="font-medium">Disease:</span> {appointment.disease}</p>
              <p className="text-gray-700"><span className="font-medium">Medicines:</span> {appointment.medicines}</p>
              <p className="text-gray-700"><span className="font-medium">Date:</span> {appointment.date}</p>
              <p className="text-gray-700"><span className="font-medium">Time:</span> {appointment.time}</p>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className={`px-3 py-1 rounded-full text-white text-sm font-semibold
                ${appointment.status === "Completed" ? "bg-green-500" : "bg-red-500"}`}>
                {appointment.status}
              </span>
              <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
