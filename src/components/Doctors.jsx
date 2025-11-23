// src/components/Doctors.jsx
import React from "react";
import { doctors } from "../data/doctors";
import { specialityMap } from "../data/specialityMap";
import "./Doctors.css";
import {
  FaPhoneAlt,
  FaStar,
  FaMapMarkerAlt,
  FaClinicMedical,
} from "react-icons/fa";

export default function Doctors({ filterBy, openBooking }) {
  const allowedSpecialities = specialityMap[filterBy] || [];
  const filteredDoctors = doctors.filter((d) =>
    allowedSpecialities.includes(d.speciality)
  );

  return (
    <div className="doctors-grid">
      {filteredDoctors.map((doc) => (
        <div key={doc.id} className="doctor-card">
          <h3 className="doctor-name">{doc.name}</h3>
          <p className="doctor-speciality">{doc.speciality}</p>

          <p className="doctor-details">
            <strong>Experience:</strong> {doc.experience}
          </p>

          <p className="doctor-details icon-row">
            <FaMapMarkerAlt className="icon" /> {doc.location}
          </p>

          <p className="doctor-details icon-row">
            <FaClinicMedical className="icon" /> {doc.clinic}
          </p>

          <p className="doctor-details consultation">
            Consultation Fee: ₹{doc.fees}
          </p>

          <p
            className={`availability ${
              doc.available ? "available" : "not-available"
            }`}
          >
            {doc.available ? "Available Today" : "Not Available"}
          </p>

          <div className="rating-row">
            <FaStar className="star" /> {doc.rating}
          </div>

          {/* ----- BOOK BUTTON ----- */}
          <button className="book-btn" onClick={() => openBooking(doc)}>
            Book Appointment
          </button>

          {/* ----- CALL BUTTON ----- */}
          <button
            className="call-btn"
            onClick={() => (window.location.href = `tel:${doc.contact}`)}
          >
            <FaPhoneAlt /> {doc.contact}
          </button>
        </div>
      ))}
    </div>
  );
}
