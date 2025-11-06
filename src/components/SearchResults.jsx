import React, { useEffect, useState } from "react";
import "./SearchResults.css";
import { FaTimes, FaStethoscope } from "react-icons/fa";

export default function SearchResults({ query = "", onClose = () => {} }) {
  const [filteredDiseases, setFilteredDiseases] = useState([]);
  const [showAll, setShowAll] = useState(false);

  // static dataset (10 diseases)
  const diseases = [
    {
      name: "Diabetes",
      symptoms:
        "Frequent urination, increased thirst, fatigue, blurred vision.",
      treatment:
        "Maintain healthy diet, regular exercise, insulin or oral medication as prescribed.",
      advice:
        "Avoid sugary foods, monitor blood glucose regularly, and consult an endocrinologist.",
    },
    {
      name: "Hypertension (High Blood Pressure)",
      symptoms: "Headache, dizziness, shortness of breath, chest pain.",
      treatment:
        "Lifestyle changes, antihypertensive medication, reduced salt intake.",
      advice:
        "Exercise regularly, reduce stress, and monitor BP weekly to prevent complications.",
    },
    {
      name: "Asthma",
      symptoms: "Coughing, wheezing, shortness of breath.",
      treatment: "Inhalers, corticosteroids, and avoiding allergens.",
      advice:
        "Avoid dust, smoke, and strong odors. Keep inhalers handy at all times.",
    },
    {
      name: "Common Cold",
      symptoms: "Runny nose, sore throat, sneezing, mild fever.",
      treatment: "Rest, hydration, and over-the-counter medications.",
      advice: "Maintain hygiene and boost immunity with Vitamin C.",
    },
    {
      name: "Anemia",
      symptoms: "Fatigue, pale skin, weakness, shortness of breath.",
      treatment: "Iron supplements, diet rich in iron, folic acid, and B12.",
      advice: "Eat leafy greens and consult your doctor for proper dosage.",
    },
    {
      name: "Arthritis",
      symptoms: "Joint pain, swelling, stiffness.",
      treatment: "Anti-inflammatory drugs, physical therapy, joint exercises.",
      advice: "Stay active, maintain a healthy weight, and use hot/cold packs.",
    },
    {
      name: "Migraine",
      symptoms: "Severe headache, nausea, light sensitivity.",
      treatment: "Pain relief meds, rest, and avoiding triggers.",
      advice:
        "Keep a diary to identify triggers; maintain a regular sleep schedule.",
    },
    {
      name: "COVID-19",
      symptoms: "Fever, cough, loss of taste/smell, fatigue.",
      treatment: "Rest, hydration, isolation, and prescribed antiviral meds.",
      advice: "Stay vaccinated, wear masks, and maintain hygiene.",
    },
    {
      name: "Allergy",
      symptoms: "Sneezing, rash, watery eyes, congestion.",
      treatment: "Antihistamines, decongestants, and allergen avoidance.",
      advice: "Identify triggers and take preventive medication when needed.",
    },
    {
      name: "Obesity",
      symptoms: "Weight gain, fatigue, shortness of breath.",
      treatment: "Diet, exercise, and behavioral therapy.",
      advice:
        "Avoid junk food, increase physical activity, and get regular checkups.",
    },
  ];

  // filter when query changes. default featured: first 4 items
  useEffect(() => {
    setShowAll(false); // reset showAll when user changes query
    const q = (query || "").trim().toLowerCase();
    if (q === "") {
      setFilteredDiseases(diseases.slice(0, 4));
    } else {
      const matched = diseases.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.symptoms.toLowerCase().includes(q) ||
          d.treatment.toLowerCase().includes(q) ||
          d.advice.toLowerCase().includes(q)
      );
      setFilteredDiseases(matched);
    }
  }, [query]);

  const display = showAll ? diseases : filteredDiseases;

  return (
    <section className="sr-section" role="region" aria-label="Search results">
      <button
        className="sr-close"
        aria-label="Close search results"
        onClick={() => {
          onClose();
        }}
      >
        <FaTimes />
      </button>

      <header className="sr-header">
        <h2 className="sr-title">
          <FaStethoscope className="sr-icon" />
          {query && query.trim() !== "" ? (
            <>
              Results for <span className="sr-quote">"{query}"</span>
            </>
          ) : (
            "Featured Diseases"
          )}
        </h2>
        <p className="sr-sub">
          Quick guidance — static dataset. Use the “Show All Diseases” button to
          view the complete list.
        </p>
      </header>

      <div className="sr-grid-wrap">
        <div className="sr-grid">
          {display.length > 0 ? (
            display.map((d, i) => (
              <article key={i} className="sr-card" tabIndex={0}>
                <h3 className="sr-card-title">{d.name}</h3>
                <p>
                  <strong>Symptoms:</strong> {d.symptoms}
                </p>
                <p>
                  <strong>Treatment:</strong> {d.treatment}
                </p>
                <p>
                  <strong>Advice:</strong> {d.advice}
                </p>
              </article>
            ))
          ) : (
            <div className="sr-no">No results found for “{query}”.</div>
          )}
        </div>
      </div>

      <div className="sr-actions">
        <button
          className="sr-showall"
          onClick={() => setShowAll((s) => !s)}
          aria-pressed={showAll}
        >
          {showAll ? "Show Featured" : "Show All Diseases"}
        </button>
      </div>
    </section>
  );
}
