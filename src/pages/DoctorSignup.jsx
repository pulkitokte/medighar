import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DoctorSignup.css";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function DoctorSignup({ onAuthSuccess }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    speciality: "",
    experience: "",
    clinicLocation: "",
    timings: "",
  });

  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match");
    }

    try {
      setLoading(true);
      const res = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      await setDoc(doc(db, "users", res.user.uid), {
        name: form.name,
        email: form.email,
        phone: form.phone,
        speciality: form.speciality,
        experience: form.experience,
        clinicLocation: form.clinicLocation,
        timings: form.timings,
        role: "doctor",
        createdAt: new Date(),
      });

      const userData = {
        uid: res.user.uid,
        name: form.name,
        email: form.email,
        role: "doctor",
      };

      localStorage.setItem("medigharUser", JSON.stringify(userData));
      if (onAuthSuccess) onAuthSuccess(userData);

      nav("/");
    } catch (err) {
      console.error(err);
      setError("Signup failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="doctor-signup-page">
      <div className="doctor-signup-card">
        <h2>Doctor Registration</h2>

        <form onSubmit={handleSubmit} className="signup-grid">
          <div className="form-group">
            <label>Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Speciality</label>
            <input
              name="speciality"
              value={form.speciality}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Experience (Years)</label>
            <input
              name="experience"
              value={form.experience}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Clinic Location</label>
            <input
              name="clinicLocation"
              value={form.clinicLocation}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Timings</label>
            <input
              name="timings"
              value={form.timings}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group full">
            <label>Password</label>
            <div className="password-wrapper">
              <input
                type={showPass ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                required
              />
              <span className="toggle" onClick={() => setShowPass(!showPass)}>
                {showPass ? "Hide" : "Show"}
              </span>
            </div>
          </div>

          <div className="form-group full">
            <label>Confirm Password</label>
            <div className="password-wrapper">
              <input
                type={showConfirmPass ? "text" : "password"}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
              <span
                className="toggle"
                onClick={() => setShowConfirmPass(!showConfirmPass)}
              >
                {showConfirmPass ? "Hide" : "Show"}
              </span>
            </div>
          </div>

          {error && <p className="error-text">{error}</p>}

          <button className="submit-btn" disabled={loading}>
            {loading ? "Creating..." : "Signup as Doctor"}
          </button>
        </form>

        <p className="alt">
          Already have an account?{" "}
          <span onClick={() => nav("/login")}>Login</span>
        </p>
      </div>
    </div>
  );
}
