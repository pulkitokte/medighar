// src/components/MedicineTypes.jsx
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./MedicineTypes.css";

const primarySystems = [
  {
    title: "Ayurveda",
    description:
      "Holistic healing focused on balancing body, mind and spirit through doshas.",
    image: "/ayurveda.jpg",
    treatments: ["Panchakarma detox", "Abhyanga massage", "Diet & lifestyle"],
    medicines: ["Herbal decoctions", "Medicated ghee & oils", "Rasayanas"],
  },
  {
    title: "Homeopathy",
    description:
      "Gentle, highly diluted remedies based on the principle of ‘like cures like’.",
    image: "/homeopathyyy.jpg",
    treatments: ["Chronic illness care", "Allergy & skin issues", "Migraine"],
    medicines: ["Dilutions", "Pills & globules", "Mother tinctures"],
  },
  {
    title: "Allopathy",
    description:
      "Evidence-based modern medicine focused on diagnosis and targeted treatment.",
    image: "/allopathy.jpeg",
    treatments: ["OPD & emergency care", "Surgery support", "ICU & critical"],
    medicines: ["Tablets & capsules", "Injectables", "IV fluids"],
  },
];

const otherSystems = [
  {
    title: "Unani",
    description:
      "Traditional Greco-Arab system working on humoral balance and lifestyle.",
    image: "/unani.jpg",
    treatments: ["Regimental therapy", "Cupping (Hijama)", "Diet correction"],
    medicines: ["Qurs (tablets)", "Sharbat", "Majoon & Arq"],
  },
  {
    title: "Naturopathy",
    description:
      "Drug-less therapies using diet, hydrotherapy, mud, sun & lifestyle.",
    image: "/naturopathy.jpg",
    treatments: ["Hydrotherapy", "Mud packs", "Fasting & detox plans"],
    medicines: ["Herbal teas", "Natural supplements", "Diet therapy"],
  },
  {
    title: "Siddha",
    description:
      "Ancient South Indian system using herbs, minerals and lifestyle guidance.",
    image: "/siddha.jpg",
    treatments: ["Varma therapy", "Kayakalpa", "Chronic pain care"],
    medicines: [
      "Herbal formulations",
      "Mineral preparations",
      "Medicinal oils",
    ],
  },
  {
    title: "Physiotherapy",
    description:
      "Rehabilitation focused on movement, strength and pain relief.",
    image: "/physiotherapy.jpg",
    treatments: ["Post-surgery rehab", "Neck & back pain", "Sports injuries"],
    medicines: ["Exercise plans", "Electrotherapy", "Manual techniques"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.18 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

function MedicineCard({ system, variant = "primary" }) {
  const navigate = useNavigate();

  const handleExploreDoctors = () => {
    const url = system.title.toLowerCase(); // ayurveda -> lowercase
    navigate(`/category/${url}/doctors`);
  };

  return (
    <motion.div
      className={`med-card ${
        variant === "secondary" ? "med-card--compact" : ""
      }`}
      variants={cardVariants}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <div className="med-img-wrap">
        <motion.img
          src={system.image}
          alt={system.title}
          className="med-img"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      <div className="med-info">
        <h3>{system.title}</h3>
        <p className="med-desc">{system.description}</p>

        <div className="med-meta">
          <div className="med-meta-block">
            <span className="med-meta-label">Common Treatments</span>
            <ul className="med-meta-list">
              {system.treatments.map((item, idx) => (
                <li key={idx}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="med-meta-block">
            <span className="med-meta-label">Medicines / Approach</span>
            <ul className="med-meta-list">
              {system.medicines.map((item, idx) => (
                <li key={idx}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>

        <button className="med-cta" onClick={handleExploreDoctors}>
          Explore Doctors
        </button>
      </div>
    </motion.div>
  );
}

export default function MedicineTypes() {
  return (
    <section className="med-types">
      <motion.h2
        className="med-heading"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Explore Medication Systems
      </motion.h2>

      <motion.div
        className="med-grid med-grid-primary"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {primarySystems.map((system) => (
          <MedicineCard key={system.title} system={system} variant="primary" />
        ))}
      </motion.div>

      <motion.h3
        className="med-secondary-heading"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Other Medical & Wellness Practices
      </motion.h3>

      <motion.div
        className="med-grid med-grid-secondary"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {otherSystems.map((system) => (
          <MedicineCard
            key={system.title}
            system={system}
            variant="secondary"
          />
        ))}
      </motion.div>
    </section>
  );
}
