// src/components/SearchResults.jsx
import React, { useState, useEffect } from "react";
import "./SearchResults.css";
import { FaTimes, FaStethoscope, FaUserMd } from "react-icons/fa";

import { diseases } from "../data/diseases";
import { doctors } from "../data/doctors";
import { pharmacies } from "../data/pharmacies";

import DiseaseModal from "./DiseaseModal";
import DoctorModal from "./DoctorModal";
import PharmacyModal from "./PharmacyModal";
import BookingModal from "./BookingModal";

export default function SearchResults({ query = "", onClose = () => {} }) {
  const [filteredDiseases, setFilteredDiseases] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [filteredPharmacies, setFilteredPharmacies] = useState([]);
  const [showAll, setShowAll] = useState(false);

  const [selectedDisease, setSelectedDisease] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedPharmacy, setSelectedPharmacy] = useState(null);

  const [bookingDoctor, setBookingDoctor] = useState(null);
  const [bookingDiseaseName, setBookingDiseaseName] = useState("");

  useEffect(() => {
    setShowAll(false);

    const q = (query || "").trim().toLowerCase();

    // --- Diseases filter ---
    if (q === "") {
      setFilteredDiseases(diseases.slice(0, 4));
    } else {
      setFilteredDiseases(
        diseases.filter((d) => {
          const text = `${d.name} ${d.symptoms?.join(" ")} ${
            d.description || ""
          } ${d.tags?.join?.(" ") ?? ""}`.toLowerCase();
          return text.includes(q);
        })
      );
    }

    // --- Doctors filter ---
    if (q === "") {
      setFilteredDoctors(doctors.slice(0, 4));
    } else {
      setFilteredDoctors(
        doctors.filter((doc) => {
          const text = `${doc.name} ${doc.speciality} ${doc.location} ${
            doc.skills?.join?.(" ") || ""
          }`.toLowerCase();
          return text.includes(q) || doc.speciality?.toLowerCase().includes(q);
        })
      );
    }

    // --- Pharmacies filter ---
    if (q === "") {
      setFilteredPharmacies(pharmacies.slice(0, 4));
    } else {
      setFilteredPharmacies(
        pharmacies.filter((p) => {
          const text = `${p.name} ${p.location} ${
            p.medicines?.join?.(" ") || ""
          }`.toLowerCase();
          return (
            text.includes(q) ||
            p.medicines?.some((m) => m.toLowerCase().includes(q))
          );
        })
      );
    }
  }, [query]);

  const showDiseases = showAll ? diseases : filteredDiseases;
  const showDoctors = showAll ? doctors : filteredDoctors;
  const showPharmacies = showAll ? pharmacies : filteredPharmacies;

  const anyResults =
    (showDiseases?.length ?? 0) > 0 ||
    (showDoctors?.length ?? 0) > 0 ||
    (showPharmacies?.length ?? 0) > 0;

  const getRecommendedDoctor = (disease) => {
    if (!disease?.specialist) return null;
    return doctors.find((doc) =>
      doc.speciality?.toLowerCase().includes(disease.specialist.toLowerCase())
    );
  };

  const handleBookFromDisease = (doctor, diseaseName) => {
    if (!doctor) return;
    setBookingDoctor(doctor);
    setBookingDiseaseName(diseaseName || "");
  };

  const handleCloseBooking = () => {
    setBookingDoctor(null);
    setBookingDiseaseName("");
  };

  return (
    <>
      {/* ============ ONLY MOUNT MODALS WHEN NEEDED ============ */}
      {selectedDisease && (
        <DiseaseModal
          disease={selectedDisease}
          onClose={() => setSelectedDisease(null)}
          onBookDoctor={handleBookFromDisease}
        />
      )}

      {selectedDoctor && (
        <DoctorModal
          doctor={selectedDoctor}
          onClose={() => setSelectedDoctor(null)}
        />
      )}

      {selectedPharmacy && (
        <PharmacyModal
          pharmacy={selectedPharmacy}
          onClose={() => setSelectedPharmacy(null)}
        />
      )}

      {bookingDoctor && (
        <BookingModal
          doctor={bookingDoctor}
          diseaseName={bookingDiseaseName}
          onClose={handleCloseBooking}
        />
      )}

      {/* ============ RESULTS PANEL ============ */}
      <section className="sr-section" role="region" aria-label="Search results">
        <button className="sr-close" onClick={onClose} aria-label="Close">
          <FaTimes />
        </button>

        <header className="sr-header">
          <h2 className="sr-title">
            <FaStethoscope className="sr-icon" />
            {query ? (
              <>
                Results for <span className="sr-quote">"{query}"</span>
              </>
            ) : (
              "Featured Results"
            )}
          </h2>
          <p className="sr-sub">
            Showing curated results across Diseases, Doctors & Pharmacies.
          </p>
        </header>

        <div className="sr-grid-wrap">
          {/* === Diseases === */}
          {showDiseases?.length > 0 && (
            <section className="sr-section-block">
              <div className="sr-section-head">
                <h3>Diseases</h3>
                <span className="sr-count">{showDiseases.length}</span>
              </div>

              <div className="sr-grid">
                {showDiseases.map((d, i) => {
                  const suggestedDoctor = getRecommendedDoctor(d);
                  return (
                    <article
                      key={`d-${i}`}
                      className="sr-card sr-card-disease"
                      tabIndex={0}
                      onClick={() => setSelectedDisease(d)}
                    >
                      <h3 className="sr-card-title">{d.name}</h3>
                      <p className="sr-meta">
                        <strong>Symptoms:</strong>{" "}
                        {d.symptoms?.slice(0, 3)?.join(", ")}
                        {d.symptoms?.length > 3 ? "…" : ""}
                      </p>

                      {suggestedDoctor && (
                        <p className="sr-suggest-doc">
                          <FaUserMd /> Suggested: {suggestedDoctor.name}
                        </p>
                      )}

                      <div className="sr-card-foot">
                        <button
                          className="sr-open-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedDisease(d);
                          }}
                        >
                          View Treatments
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* === Doctors === */}
          {showDoctors?.length > 0 && (
            <section className="sr-section-block">
              <div className="sr-section-head">
                <h3>Doctors</h3>
                <span className="sr-count">{showDoctors.length}</span>
              </div>

              <div className="sr-grid sr-grid-doctors">
                {showDoctors.map((doc, i) => (
                  <article
                    key={`doc-${i}`}
                    className="sr-card sr-card-doctor"
                    tabIndex={0}
                    onClick={() => setSelectedDoctor(doc)}
                  >
                    <div className="sr-doctor-row">
                      <div className="sr-avatar">
                        {doc.avatar ? (
                          <img src={doc.avatar} alt="" />
                        ) : (
                          <FaUserMd />
                        )}
                      </div>
                      <div className="sr-doctor-body">
                        <h4 className="sr-card-title">{doc.name}</h4>
                        <p className="sr-meta">
                          {doc.speciality} • {doc.experience}
                        </p>
                        <p className="sr-meta small">
                          {doc.location} • ⭐ {doc.rating}
                        </p>
                      </div>
                    </div>

                    <div className="sr-card-foot">
                      <button
                        className="sr-open-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedDoctor(doc);
                        }}
                      >
                        Book Appointment
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* === Pharmacies === */}
          {!anyResults && (
            <div className="sr-no">
              No results found for “{query}”. Try searching: fever •
              cardiologist • paracetamol
            </div>
          )}
        </div>

        <div className="sr-actions">
          <button className="sr-showall" onClick={() => setShowAll(!showAll)}>
            {showAll ? "Show Featured" : "Show All Results"}
          </button>
        </div>
      </section>
    </>
  );
}
