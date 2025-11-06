import React from "react";
import "./MapSection.css";

const MapSection = () => {
  return (
    <section className="map-section">
      <div className="map-header">
        <h2>Find Nearby Clinics & Pharmacies</h2>
        <p>
          Discover trusted medical centers, wellness hubs, and pharmacies near
          you — powered by Google Maps.
        </p>
      </div>

      <div className="map-wrapper">
        <iframe
          title="Medighar Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609785202!2d72.7410996524434!3d19.08219783977254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b63f22b2a51d%3A0xa0f6a9e6f06b9f9a!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  );
};

export default MapSection;
