import React from "react";
import "./DoctorAdvice.css";

export default function DoctorAdvice() {
  const advices = [
    {
      title: "Stay Hydrated 💧",
      desc: "Drink at least 8 glasses of water daily to keep your body active and refreshed.",
      doctor: "Dr. Meera Patel",
    },
    {
      title: "Regular Exercise 🏃‍♂️",
      desc: "A 30-minute daily walk can improve heart health and reduce stress.",
      doctor: "Dr. Anil Kumar",
    },
    {
      title: "Eat Fresh 🍎",
      desc: "Include fruits and vegetables in every meal for essential vitamins and fiber.",
      doctor: "Dr. Rina Sharma",
    },
    {
      title: "Sleep Well 😴",
      desc: "Ensure at least 7–8 hours of quality sleep to maintain mental balance.",
      doctor: "Dr. Karan Sethi",
    },
    {
      title: "Limit Screen Time 👀",
      desc: "Follow the 20-20-20 rule to reduce eye strain — every 20 minutes, look 20 feet away for 20 seconds.",
      doctor: "Dr. Ayesha Khan",
    },
    {
      title: "Avoid Junk Food 🍔",
      desc: "Processed foods can lead to obesity and fatigue — eat balanced meals instead.",
      doctor: "Dr. Neha Verma",
    },
  ];

  return (
    <section className="doctor-advice-section">
      <h2 className="section-title">Doctor’s Advice & Health Tips</h2>
      <div className="advice-grid">
        {advices.map((tip, index) => (
          <div className="advice-card" key={index}>
            <h3>{tip.title}</h3>
            <p>{tip.desc}</p>
            <span className="doctor-name">— {tip.doctor}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
