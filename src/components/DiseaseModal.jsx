// src/components/DiseaseModal.jsx
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./DiseaseModal.css";
import { doctors } from "../data/doctors";

export default function DiseaseModal({
  disease,
  onClose,
  onBookDoctor = () => {},
}) {
  // --- hooks (order must NEVER change) ---
  const [expanded, setExpanded] = useState(false);
  const overlayRef = useRef(null);
  const closeBtnRef = useRef(null);
  const descriptionToggleRef = useRef(null);

  const [matchedDoctors, setMatchedDoctors] = useState([]);

  // lock scroll & reset when disease changes
  useEffect(() => {
    setExpanded(false);
    document.body.style.overflow = disease ? "hidden" : "";

    if (disease) {
      setTimeout(() => closeBtnRef.current?.focus(), 50);
    }

    setMatchedDoctors([]);

    return () => {
      document.body.style.overflow = "";
    };
  }, [disease]);

  // keyboard handler
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
      if (
        e.key === "Enter" &&
        document.activeElement === descriptionToggleRef.current
      ) {
        setExpanded((s) => !s);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // doctor matching
  useEffect(() => {
    if (!disease) {
      setMatchedDoctors([]);
      return;
    }

    const extraSpecialityMap = {
      Fever: ["General Physician", "Pediatrician"],
      "Common Cold": ["General Physician", "Pulmonologist"],
      "COVID-19": ["Pulmonologist", "General Physician"],
      Asthma: ["Pulmonologist"],
      Allergy: ["Dermatologist"],
      Diabetes: ["Endocrinologist"],
      Anxiety: ["Psychiatrist"],
      Obesity: ["General Physician"],
    };

    const primary = (disease?.specialist || "").toString().trim();
    const extra = extraSpecialityMap[disease?.name] || [];

    const desiredSpecs = Array.from(
      new Set([...(primary ? [primary] : []), ...extra])
    );

    if (!desiredSpecs.length) {
      setMatchedDoctors([]);
      return;
    }

    const matched = doctors.filter((doc) =>
      desiredSpecs.includes(doc.speciality)
    );
    setMatchedDoctors(matched);
  }, [disease]);

  if (!disease) return null;

  const {
    name = "Unknown Disease",
    description = "",
    symptoms = [],
    causes = [],
    riskFactors = [],
    prevention = [],
    bestTreatment = "",
    treatmentTypes = {},
    medicines = [],
    lifestyle = [],
    whenToSeeDoctor = [],
    emergency = [],
    specialist = "",
  } = disease || {};

  const renderList = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) {
      return <p className="mg-empty">Not available</p>;
    }
    return (
      <ul>
        {arr.map((it, idx) => (
          <li key={idx}>{it}</li>
        ))}
      </ul>
    );
  };

  const modalContent = (
    <div
      className="mg-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${name}`}
      ref={overlayRef}
      onMouseDown={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
    >
      <div className="mg-modal-box" role="document">
        <div className="mg-modal-header">
          <h2 className="mg-modal-title">Best Treatments for {name}</h2>

          <div className="mg-header-meta">
            {specialist && (
              <span className="mg-specialist">Specialist: {specialist}</span>
            )}
            {bestTreatment && (
              <span className="mg-best">Recommended: {bestTreatment}</span>
            )}
          </div>

          <button
            ref={closeBtnRef}
            className="mg-close-btn"
            onClick={onClose}
            aria-label="Close"
            title="Close"
          >
            ✖
          </button>
        </div>

        <div className="mg-modal-content">
          <button
            className="mg-description-toggle"
            onClick={() => setExpanded((s) => !s)}
            aria-expanded={expanded}
            aria-controls="mg-rich-content"
            ref={descriptionToggleRef}
          >
            <div className="mg-description-label">
              <strong>Description</strong>
              <span className="mg-tap">
                {expanded
                  ? "Hide details ↑"
                  : "Tap to view treatment options →"}
              </span>
            </div>
          </button>

          <div
            id="mg-rich-content"
            className={`mg-rich ${
              expanded ? "mg-rich-open" : "mg-rich-closed"
            }`}
            aria-hidden={!expanded}
          >
            {description && (
              <section className="mg-section">
                <h3>Description</h3>
                <p>{description}</p>
              </section>
            )}

            <section className="mg-section">
              <h3>Common Symptoms</h3>
              {renderList(symptoms)}
            </section>

            <section className="mg-section">
              <h3>Possible Causes</h3>
              {renderList(causes)}
            </section>

            <section className="mg-section">
              <h3>Risk Factors</h3>
              {renderList(riskFactors)}
            </section>

            <section className="mg-section">
              <h3>Prevention Tips</h3>
              {renderList(prevention)}
            </section>

            <section className="mg-section">
              <h3>Treatment Comparison</h3>

              {treatmentTypes && Object.keys(treatmentTypes).length ? (
                <div className="mg-treatment-grid">
                  {["allopathy", "ayurveda", "homeopathy", "lifestyle"].map(
                    (type) =>
                      treatmentTypes[type] && (
                        <div key={type} className="mg-treatment-card">
                          <h4>
                            {type.charAt(0).toUpperCase() + type.slice(1)}
                          </h4>
                          <p className="mg-effectiveness">
                            Effectiveness:{" "}
                            {treatmentTypes[type]?.effectiveness || "N/A"}
                          </p>
                          <strong>Recommended:</strong>
                          {renderList(treatmentTypes[type]?.recommended || [])}
                          {treatmentTypes[type]?.caution && (
                            <p className="mg-caution">
                              Caution: {treatmentTypes[type]?.caution}
                            </p>
                          )}
                        </div>
                      )
                  )}
                </div>
              ) : (
                <p className="mg-empty">
                  No detailed comparison available for this disease.
                </p>
              )}
            </section>

            <section className="mg-section">
              <h3>Suggested Medicines / Remedies</h3>
              {renderList(medicines)}
            </section>

            <section className="mg-section">
              <h3>Lifestyle Suggestions</h3>
              {renderList(lifestyle)}
            </section>

            <section className="mg-section warning">
              <h3>When to See a Doctor</h3>
              {renderList(whenToSeeDoctor)}
            </section>

            <section className="mg-section danger">
              <h3>Emergency Warning Signs</h3>
              {renderList(emergency)}
            </section>

            <section className="mg-section mg-doctor-section">
              <h3>Recommended Doctors</h3>
              {matchedDoctors.length ? (
                <ul className="mg-doctor-list">
                  {matchedDoctors.map((doc) => (
                    <li key={doc.id} className="mg-doctor-item">
                      <div className="mg-doctor-main">
                        <div className="mg-doctor-name">{doc.name}</div>
                        <div className="mg-doctor-meta">
                          {doc.speciality} • {doc.experience}
                        </div>
                        <div className="mg-doctor-meta">
                          {doc.location} • Rating: {doc.rating}
                        </div>
                      </div>
                      <button
                        className="mg-cta"
                        onClick={(e) => {
                          e.stopPropagation();
                          onBookDoctor(doc, name);
                        }}
                      >
                        Book Appointment
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No specialists found for this disease yet.</p>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
