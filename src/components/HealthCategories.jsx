import React from "react";
import "./HealthCategories.css";

const categories = [
  { id: "immunity", label: "Immunity", icon: "🛡️" },
  { id: "skin", label: "Skin", icon: "✨" },
  { id: "diabetes", label: "Diabetes", icon: "🩸" },
  { id: "heart", label: "Heart", icon: "❤️" },
  { id: "stress", label: "Stress", icon: "🧘‍♂️" },
  { id: "sleep", label: "Sleep", icon: "😴" },
];

export default function HealthCategories({ onSelect }) {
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
              onClick={() => onSelect && onSelect(cat.id)}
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
    </section>
  );
}
