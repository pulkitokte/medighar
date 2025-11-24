// src/components/SearchResults.jsx
import React, { useState, useEffect } from "react";
import "./SearchResults.css";
import { FaTimes, FaStethoscope, FaUserMd } from "react-icons/fa";

import { diseases } from "../data/diseases";
import { pharmacies } from "../data/pharmacies";

import DiseaseModal from "./DiseaseModal";
import DoctorModal from "./DoctorModal";
import PharmacyModal from "./PharmacyModal";

// FIREBASE
import { db } from "../firebase";
import {
  collection,
  query as fbQuery,
  where,
  getDocs,
} from "firebase/firestore";

export default function SearchResults({
  query = "",
  onClose = () => {},
  openBooking,
  setSelectedDoctor,
}) {
  const [filteredDiseases, setFilteredDiseases] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [filteredPharmacies, setFilteredPharmacies] = useState([]);

  const [firestoreDoctors, setFirestoreDoctors] = useState([]);

  const [selectedDisease, setSelectedDiseaseLocal] = useState(null);
  const [selectedPharmacy, setSelectedPharmacy] = useState(null);

  // ===== LOAD DOCTORS FROM FIREBASE =====
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const q = fbQuery(
          collection(db, "users"),
          where("role", "==", "doctor")
        );
        const snap = await getDocs(q);
        const docs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setFirestoreDoctors(docs);
      } catch (err) {
        console.error("Error loading doctors:", err);
      }
    };

    fetchDoctors();
  }, []);

  // ===== FILTERING LOGIC =====
  useEffect(() => {
    const searchText = query.toLowerCase().trim();

    if (searchText === "") {
      setFilteredDiseases(diseases.slice(0, 4));
    } else {
      setFilteredDiseases(
        diseases.filter((d) =>
          `${d.name} ${d.symptoms?.join(" ")}`
            .toLowerCase()
            .includes(searchText)
        )
      );
    }

    if (searchText === "") {
      setFilteredDoctors(firestoreDoctors.slice(0, 4));
    } else {
      setFilteredDoctors(
        firestoreDoctors.filter((doc) =>
          `${doc.name} ${doc.speciality} ${doc.clinicLocation} ${doc.experience}`
            .toLowerCase()
            .includes(searchText)
        )
      );
    }

    setFilteredPharmacies(
      pharmacies.filter((p) =>
        `${p.name} ${p.location}`.toLowerCase().includes(searchText)
      )
    );
  }, [query, firestoreDoctors]);

  return (
    <>
      {selectedDisease && (
        <DiseaseModal
          disease={selectedDisease}
          onClose={() => setSelectedDiseaseLocal(null)}
        />
      )}

      {selectedPharmacy && (
        <PharmacyModal
          pharmacy={selectedPharmacy}
          onClose={() => setSelectedPharmacy(null)}
        />
      )}

      <section className="sr-section">
        <button className="sr-close" onClick={onClose}>
          <FaTimes />
        </button>

        <header className="sr-header">
          <h2 className="sr-title">
            <FaStethoscope className="sr-icon" />
            Results for <span className="sr-quote">"{query}"</span>
          </h2>
        </header>

        <div className="sr-grid-wrap">
          {filteredDoctors?.length > 0 && (
            <section className="sr-section-block">
              <div className="sr-section-head">
                <h3>Doctors</h3>
                <span className="sr-count">{filteredDoctors.length}</span>
              </div>

              <div className="sr-grid sr-grid-doctors">
                {filteredDoctors.map((doc) => (
                  <article
                    key={doc.id}
                    className="sr-card sr-card-doctor"
                    onClick={() => setSelectedDoctor(doc)}
                  >
                    <div className="sr-doctor-row">
                      <div className="sr-avatar">
                        <FaUserMd />
                      </div>

                      <div className="sr-doctor-body">
                        <h4 className="sr-card-title">{doc.name}</h4>
                        <p className="sr-meta">
                          {doc.speciality} • {doc.experience} yrs exp
                        </p>
                        <p className="sr-meta small">{doc.clinicLocation}</p>
                      </div>
                    </div>

                    <div className="sr-card-foot">
                      <button
                        className="sr-open-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          openBooking(doc); // <-- fixed call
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

          {filteredDoctors.length === 0 && filteredDiseases.length === 0 && (
            <div className="sr-no">
              No results found for "{query}". Try searching: Fever • Dentist •
              Eye Specialist
            </div>
          )}
        </div>
      </section>
    </>
  );
}
