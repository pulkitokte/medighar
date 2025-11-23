import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CategoryModal from "./CategoryModal";
import "./HealthCategories.css";

const categories = [
  {
    id: "immunity",
    label: "Immunity",
    icon: "🛡️",
    desc: "Boost resistance and fight infections naturally.",
  },
  {
    id: "skin",
    label: "Skin",
    icon: "✨",
    desc: "Skincare solutions for acne, glow & aging concerns.",
  },
  {
    id: "diabetes",
    label: "Diabetes",
    icon: "🩸",
    desc: "Control sugar levels with diet & lifestyle guidance.",
  },
  {
    id: "heart",
    label: "Heart",
    icon: "❤️",
    desc: "Improve cardio health and prevent heart diseases.",
  },
  {
    id: "stress",
    label: "Stress",
    icon: "🧘‍♂️",
    desc: "Manage mental health & reduce anxiety effectively.",
  },
  {
    id: "sleep",
    label: "Sleep",
    icon: "😴",
    desc: "Fix sleep cycle and improve rest quality.",
  },
];

export default function HealthCategories() {
  const [openModal, setOpenModal] = useState(null);
  const navigate = useNavigate();

  return (
    <section className="health-cats">
      <div className="health-cats-inner app-container">
        <h3 className="hc-title">Top Health Categories</h3>
        <p className="hc-sub">Quick access to common health goals & concerns</p>

        <div className="hc-grid" role="list">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className="hc-card"
              onClick={() => setOpenModal(cat)}
              role="listitem"
              aria-label={`Explore ${cat.label}`}
              type="button"
            >
              <div className="hc-icon">{cat.icon}</div>
              <div className="hc-label">{cat.label}</div>
            </button>
          ))}
        </div>
      </div>

      {openModal && (
        <CategoryModal
          data={openModal}
          onClose={() => setOpenModal(null)}
          onNavigate={() => navigate(`/category/${openModal.id}`)}
        />
      )}
    </section>
  );
}
