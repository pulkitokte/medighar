// src/components/DoctorModal.jsx
import React, { useEffect, useRef } from "react";
import "./DoctorModal.css"; // small CSS file we will use below (optional). If you want, I'll provide content.
import { FaPhone, FaMapMarkerAlt } from "react-icons/fa";

export default function DoctorModal({ doctor, onClose = () => {} }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (doctor) {
      document.body.style.overflow = "hidden";
      setTimeout(() => closeRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = "";
    }
    return () => (document.body.style.overflow = "");
  }, [doctor]);

  if (!doctor) return null;

  return (
    <div
      className="mg-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Doctor ${doctor.name}`}
    >
      <div className="mg-modal-box">
        <button
          ref={closeRef}
          className="mg-close-btn"
          onClick={onClose}
          aria-label="Close doctor details"
        >
          ✖
        </button>

        <h2 className="mg-modal-title">{doctor.name}</h2>
        <p className="mg-modal-sub">
          {doctor.specialization} • {doctor.experience}
        </p>

        <div className="mg-modal-content">
          <p>
            <strong>Location:</strong> {doctor.location}
          </p>
          <p>
            <strong>Clinic / Hospital:</strong>{" "}
            {doctor.clinic || "Not specified"}
          </p>
          <p>
            <strong>Rating:</strong> {doctor.rating} / 5
          </p>
          <p>
            <strong>Available:</strong>{" "}
            {doctor.available
              ? "Yes — available for booking"
              : "Not currently available"}
          </p>

          {doctor.skills && (
            <>
              <h4>Special Skills</h4>
              <ul>
                {doctor.skills.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </>
          )}

          {doctor.fees && (
            <p>
              <strong>Consultation Fee:</strong> ₹{doctor.fees}
            </p>
          )}

          <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
            <a className="mg-cta" href={`tel:${doctor.contact}`}>
              <FaPhone /> Call
            </a>
            {doctor.location && (
              <a
                className="mg-cta ghost"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  doctor.location
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <FaMapMarkerAlt /> Navigate
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
