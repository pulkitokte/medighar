import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PharmacistSignup.css";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function PharmacistSignup({ onAuthSuccess }) {
  const [form, setForm] = useState({
    pharmacyName: "",
    ownerName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    location: "",
    timings: "",
  });

  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
        role: "pharmacist",
        pharmacyName: form.pharmacyName,
        ownerName: form.ownerName,
        phone: form.phone,
        email: form.email,
        location: form.location,
        timings: form.timings,
        createdAt: new Date(),
      });

      const userData = {
        uid: res.user.uid,
        email: form.email,
        role: "pharmacist",
        pharmacyName: form.pharmacyName,
      };

      localStorage.setItem("medigharUser", JSON.stringify(userData));
      if (onAuthSuccess) onAuthSuccess(userData);

      nav("/admin/pharmacy-orders");
    } catch (err) {
      console.log(err);
      setError("Failed to register pharmacy");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pharma-signup-page">
      <div className="pharma-signup-card">
        <h2>Pharmacy Registration</h2>

        <form className="signup-grid" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Pharmacy Name</label>
            <input
              name="pharmacyName"
              value={form.pharmacyName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Owner Name</label>
            <input
              name="ownerName"
              value={form.ownerName}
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
            <label>Location</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Timings</label>
            <input
              name="timings"
              value={form.timings}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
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

          <div className="form-group">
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
            {loading ? "Registering..." : "Signup as Pharmacist"}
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
