// src/pages/SignupChoice.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./SignupChoice.css";

export default function SignupChoice() {
  const nav = useNavigate();

  return (
    <div className="signup-choice-page">
      <div className="signup-choice-card">
        {/* LEFT SIDE WITH LOGO ONLY */}
        <div className="signup-left">
          <img
            src="/medighar-logo.png"
            alt="Medighar Logo"
            className="signup-logo"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="signup-choice-content">
          <h1>Create an account</h1>
          <p className="lead">
            Choose how you'd like to join Medighar — pick a role below to
            continue.
          </p>

          <div className="choice-grid">
            <button
              className="choice-btn patient"
              onClick={() => nav("/signup/patient")}
            >
              Sign up as Patient
              <small>Order medicines, view bookings</small>
            </button>

            <button
              className="choice-btn pharmacist"
              onClick={() => nav("/signup/pharmacist")}
            >
              Sign up as Pharmacist
              <small>Manage your pharmacy orders</small>
            </button>

            <button
              className="choice-btn doctor"
              onClick={() => nav("/signup/doctor")}
            >
              Sign up as Doctor
              <small>Provide consultations & manage bookings</small>
            </button>
          </div>

          <p className="note">
            Already have an account?{" "}
            <span className="link" onClick={() => nav("/login")}>
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
