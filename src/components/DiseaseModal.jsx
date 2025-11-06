// src/components/DiseaseModal.jsx
import React from "react";
import "./DiseaseModal.css";

export default function DiseaseModal({ disease, onClose }) {
  if (!disease) return null;

  return (
    <div className="mg-modal-overlay" role="dialog" aria-modal="true">
      <div className="mg-modal-box">
        <button className="mg-close-btn" onClick={onClose} aria-label="Close">
          ✖
        </button>

        <h2 className="mg-modal-title">Best Treatments for {disease.name}</h2>

        <div className="mg-modal-content">
          <h3>Ayurveda</h3>
          <p>{disease.ayurveda}</p>

          <h3>Allopathy</h3>
          <p>{disease.allopathy}</p>

          <h3>Homeopathy</h3>
          <p>{disease.homeopathy}</p>

          <div className="mg-recommend">
            ✅ Recommended: <strong>{disease.recommended}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
