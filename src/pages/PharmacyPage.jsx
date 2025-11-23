// src/pages/PharmacyPage.jsx
import React, { useState, useEffect } from "react";
import MapSection from "../components/MapSection";
import ContactSection from "../components/ContactSection";

export default function PharmacyPage() {
  const [selectedPharmacy, setSelectedPharmacy] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ width: "100%", margin: 0, padding: 0, overflowX: "hidden" }}>
      {/* Fullscreen map section */}
      <section style={{ width: "100%", height: "100vh", position: "relative" }}>
        <MapSection onPharmacySelect={setSelectedPharmacy} />
      </section>

      {/* Form Section BELOW */}
      <section id="order-section" style={{ width: "100%", padding: "60px 0" }}>
        <ContactSection selectedPharmacy={selectedPharmacy} />
      </section>
    </div>
  );
}
