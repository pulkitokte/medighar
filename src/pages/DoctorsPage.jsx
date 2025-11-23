// src/pages/DoctorsPage.jsx
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import Doctors from "../components/Doctors";
import { categoryTreatments } from "../data/categoryTreatments"; // NEW IMPORT
import "../styles/DoctorsPage.css";

export default function DoctorsPage({ openBooking }) {
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const info = categoryTreatments[id];
  const formattedId = id.charAt(0).toUpperCase() + id.slice(1);

  return (
    <div className="doctors-page">
      {/* Header */}
      <header className="doctors-header">
        <h1 className="doctors-title">Top Doctors for {formattedId}</h1>
        <p className="doctors-subtitle">
          Best specialists and expert consultations near you
        </p>
      </header>

      {/* Treatments & Medicines Section */}
      {info && (
        <section className="treatment-section">
          <h2 className="tm-heading">Treatments & Medicines</h2>

          <div className="tm-grid">
            <div className="tm-box">
              <h3>Treatments</h3>
              <ul>
                {info.treatments.map((t, index) => (
                  <li key={index}>• {t}</li>
                ))}
              </ul>
            </div>

            <div className="tm-box">
              <h3>Common Medicines</h3>
              <ul>
                {info.medicines.map((m, index) => (
                  <li key={index}>• {m}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Doctors List */}
      <div className="doctors-container">
        <Doctors filterBy={id} openBooking={openBooking} />
      </div>
    </div>
  );
}
