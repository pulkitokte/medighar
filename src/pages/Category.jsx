// src/pages/Category.jsx
import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/Category.css";

const categoryInfo = {
  immunity: {
    icon: "🛡️",
    title: "Immunity & Viral Care",
    desc: "Boost resistance and fight infections naturally with expert guidance.",
    longDesc:
      "Stronger immunity helps your body fight infections and recover faster from illnesses. Explore natural boosters, medical guidance, nutrition tips and lifestyle habits.",
  },
  skin: {
    icon: "✨",
    title: "Skin & Dermatology",
    desc: "Healthy glowing skin solutions for all ages and skin types.",
    longDesc:
      "Skin health reflects internal wellness. Learn personalized skincare routines, treatment options and expert support.",
  },
  heart: {
    icon: "❤️",
    title: "Heart Care",
    desc: "Improve heart health with lifestyle tips and medical care.",
    longDesc:
      "Heart wellness is essential for a long and active life. Explore prevention, treatment and cardiac fitness.",
  },
  diabetes: {
    icon: "🩸",
    title: "Diabetes Care",
    desc: "Manage blood glucose safely with medical & nutritional guidance.",
    longDesc:
      "Get structured monitoring plans, lifestyle guidance and specialist medical care.",
  },
  stress: {
    icon: "🧘‍♂️",
    title: "Stress & Mental Wellness",
    desc: "Reduce anxiety, improve focus and enhance emotional balance.",
    longDesc:
      "Mental wellness is key to productivity and happiness. Learn tools to manage stress & live peacefully.",
  },
  sleep: {
    icon: "😴",
    title: "Sleep Improvement",
    desc: "Fix sleep cycle and achieve restful nights naturally.",
    longDesc:
      "Healthy sleep improves immunity, energy and emotional balance. Uncover techniques to reset sleep patterns.",
  },
};

export default function Category() {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = categoryInfo[id];

  useEffect(() => {
    window.scrollTo(0, 0); // scroll to top when page loads
  }, []);

  if (!data) {
    return (
      <div className="category-notfound">
        <h2>Category not found</h2>
        <button className="category-btn" onClick={() => navigate("/")}>
          Go Back Home
        </button>
      </div>
    );
  }

  return (
    <div className="category-page">
      {/* Hero Section */}
      <div className="category-hero">
        <div className="category-icon">{data.icon}</div>
        <h1 className="category-title">{data.title}</h1>
        <p className="category-desc">{data.desc}</p>
      </div>

      {/* Content Section */}
      <div className="category-body">
        <p className="category-info">{data.longDesc}</p>

        <button
          className="category-btn"
          onClick={() => navigate(`/category/${id}/doctors`)}
        >
          Explore Doctors & Treatments
        </button>
      </div>
    </div>
  );
}
