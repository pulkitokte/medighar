import React from "react";
import "./CategoryModal.css";

export default function CategoryModal({ data, onClose, onNavigate }) {
  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <div className="modal-header">
          <span className="modal-icon">{data.icon}</span>
          <h2>{data.label}</h2>
        </div>

        <p className="modal-desc">{data.desc}</p>

        <button className="explore-btn" onClick={onNavigate}>
          Explore {data.label}
        </button>
      </div>
    </div>
  );
}
