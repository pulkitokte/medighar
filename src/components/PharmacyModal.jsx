// src/components/PharmacyModal.jsx
import React, { useEffect, useRef } from "react";
import { FaPhone, FaMapMarkerAlt } from "react-icons/fa";

export default function PharmacyModal({ pharmacy, onClose = () => {} }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (pharmacy) {
      document.body.style.overflow = "hidden";
      setTimeout(() => closeRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = "";
    }
    return () => (document.body.style.overflow = "");
  }, [pharmacy]);

  if (!pharmacy) return null;

  return (
    <div
      className="mg-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Pharmacy ${pharmacy.name}`}
    >
      <div className="mg-modal-box">
        <button
          ref={closeRef}
          className="mg-close-btn"
          onClick={onClose}
          aria-label="Close pharmacy details"
        >
          ✖
        </button>

        <h2 className="mg-modal-title">{pharmacy.name}</h2>
        <p className="mg-modal-sub">
          {pharmacy.location} •{" "}
          {pharmacy.open24x7 ? "Open 24x7" : pharmacy.hours || "Hours vary"}
        </p>

        <div className="mg-modal-content">
          <p>
            <strong>Contact:</strong>{" "}
            <a href={`tel:${pharmacy.contact}`}>{pharmacy.contact}</a>
          </p>

          {pharmacy.medicines && (
            <>
              <h4>Medicines (sample)</h4>
              <ul>
                {pharmacy.medicines.slice(0, 8).map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </>
          )}

          <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
            <a className="mg-cta" href={`tel:${pharmacy.contact}`}>
              <FaPhone /> Call Pharmacy
            </a>
            <a
              className="mg-cta ghost"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                pharmacy.location
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <FaMapMarkerAlt /> Navigate
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
