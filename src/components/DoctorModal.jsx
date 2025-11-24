import React, { useEffect, useRef } from "react";
import "./DoctorModal.css";
import { FaPhone, FaMapMarkerAlt } from "react-icons/fa";

export default function DoctorModal({
  doctor,
  onClose = () => {},
  openBooking,
}) {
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
    <div className="mg-modal-overlay" onClick={onClose}>
      <div
        className="mg-modal-box"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`Doctor ${doctor.name}`}
      >
        <button ref={closeRef} className="mg-close-btn" onClick={onClose}>
          ✕
        </button>

        <h2 className="mg-modal-title">{doctor.name}</h2>
        <p className="mg-modal-sub">
          {doctor.speciality} • {doctor.experience} yrs experience
        </p>

        <div className="mg-modal-content">
          <p>
            <strong>Clinic / Location:</strong>{" "}
            {doctor.clinicLocation || "Not specified"}
          </p>

          {doctor.timings && (
            <p>
              <strong>Timings:</strong> {doctor.timings}
            </p>
          )}

          {doctor.phone && (
            <p>
              <strong>Phone:</strong> {doctor.phone}
            </p>
          )}

          <div style={{ marginTop: 18, display: "flex", gap: 12 }}>
            <button className="mg-cta" onClick={() => openBooking(doctor)}>
              📅 Book Appointment
            </button>

            {doctor.phone && (
              <a className="mg-cta ghost" href={`tel:${doctor.phone}`}>
                <FaPhone /> Call
              </a>
            )}

            {doctor.clinicLocation && (
              <a
                className="mg-cta ghost"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  doctor.clinicLocation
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
