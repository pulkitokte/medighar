import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase"; // your firebase setup file
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./Signup.css";

export default function Signup({ onAuthSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    gender: "",
    dob: "",
    address: "",
    role: "Patient",
  });

  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  /* ---------------- Validation ---------------- */
  const validateName = (name) => /^[A-Za-z ]+$/.test(name);
  const validateEmail = (email) =>
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/.test(email);
  const validatePhone = (phone) => /^[6-9]\d{9}$/.test(phone);
  const validatePassword = (password) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password);
  const validateAge = (dob) =>
    new Date().getFullYear() - new Date(dob).getFullYear() >= 18;
  const validateAddress = (address) => address.trim().length >= 10;

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  /* ---------------- Submit (Firebase) ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // client-side validations
    if (!validateName(formData.name)) {
      return setError("Name must contain only alphabets and spaces.");
    }
    if (!validateEmail(formData.email)) {
      return setError("Invalid email address.");
    }
    if (!validatePhone(formData.phone)) {
      return setError("Phone number must be 10 digits and start with 6-9.");
    }
    if (!validatePassword(formData.password)) {
      return setError(
        "Password must be at least 8 characters and include uppercase, lowercase, number & special character."
      );
    }
    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match.");
    }
    if (!validateAge(formData.dob)) {
      return setError("You must be at least 18 years old.");
    }
    if (!validateAddress(formData.address)) {
      return setError("Address must be at least 10 characters long.");
    }

    setLoading(true);

    try {
      // create auth user
      const userCred = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      const user = userCred.user;

      // save extra details to Firestore under users/{uid}
      await setDoc(doc(db, "users", user.uid), {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        gender: formData.gender || "",
        dob: formData.dob || "",
        address: formData.address.trim(),
        role: formData.role || "Patient",
        createdAt: new Date().toISOString(),
      });

      const userData = {
        name: formData.name,
        email: formData.email,
        uid: user.uid,
      };
      localStorage.setItem("medigharUser", JSON.stringify(userData));
      if (onAuthSuccess) onAuthSuccess(userData);
      navigate("/");
    } catch (err) {
      // map Firebase errors to friendly messages
      console.error("Signup error:", err);
      const code = err.code || "";
      if (code === "auth/email-already-in-use") {
        setError(
          "This email is already registered. Please login or use another email."
        );
      } else if (code === "auth/invalid-email") {
        setError("Invalid email address.");
      } else if (code === "auth/weak-password") {
        setError("Password is too weak. Choose a stronger password.");
      } else {
        setError(err.message || "Signup failed. Try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- JSX ---------------- */
  return (
    <div className="signup-wrapper">
      {/* LEFT IMAGE SECTION (local uploaded file) */}
      <div className="signup-image-section">
        <img
          src="/mnt/data/9af38064-e18e-4c6c-bd64-4932adb1e02b.png"
          alt="Signup visual"
        />
      </div>

      {/* RIGHT SIDE FORM */}
      <div className="signup-container">
        <div className="signup-card">
          <div className="avatar-container">
            <div className="avatar-icon">
              {/* USER ICON */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="60"
                height="60"
                fill="#0077b6"
                viewBox="0 0 16 16"
              >
                <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
                <path d="M14 14s-1-4-6-4-6 4-6 4 1 1 6 1 6-1 6-1z" />
              </svg>
            </div>
          </div>

          <h2>Create Your Account</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              {/* NAME */}
              <div className="input-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* EMAIL */}
              <div className="input-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* PHONE */}
              <div className="input-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* PASSWORD */}
              <div className="input-group password-group">
                <label>Password</label>
                <div className="password-wrapper">
                  <input
                    type={showPass ? "text" : "password"}
                    name="password"
                    placeholder="Strong password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <span
                    className="eye-icon"
                    onClick={() => setShowPass((s) => !s)}
                    role="button"
                    aria-label={showPass ? "Hide password" : "Show password"}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ")
                        setShowPass((s) => !s);
                    }}
                  >
                    {showPass ? (
                      <svg
                        width="22"
                        height="22"
                        fill="none"
                        stroke="#0077b6"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    ) : (
                      <svg
                        width="22"
                        height="22"
                        fill="none"
                        stroke="#0077b6"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M1 1l22 22" />
                        <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a20.4 20.4 0 0 1 5.17-5.88" />
                        <path d="M9.88 4.12A10.6 10.6 0 0 1 12 5c7 0 11 7 11 7a20.4 20.4 0 0 1-4.24 5.15" />
                      </svg>
                    )}
                  </span>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="input-group password-group">
                <label>Confirm Password</label>
                <div className="password-wrapper">
                  <input
                    type={showConfirmPass ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Re-enter password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                  <span
                    className="eye-icon"
                    onClick={() => setShowConfirmPass((s) => !s)}
                    role="button"
                    aria-label={
                      showConfirmPass
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ")
                        setShowConfirmPass((s) => !s);
                    }}
                  >
                    {showConfirmPass ? (
                      <svg
                        width="22"
                        height="22"
                        fill="none"
                        stroke="#0077b6"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    ) : (
                      <svg
                        width="22"
                        height="22"
                        fill="none"
                        stroke="#0077b6"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M1 1l22 22" />
                        <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a20.4 20.4 0 0 1 5.17-5.88" />
                        <path d="M9.88 4.12A10.6 10.6 0 0 1 12 5c7 0 11 7 11 7a20.4 20.4 0 0 1-4.24 5.15" />
                      </svg>
                    )}
                  </span>
                </div>
              </div>

              {/* GENDER */}
              <div className="input-group">
                <label>Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* DATE OF BIRTH (fixed calendar) */}
              <div className="input-group date-group">
                <label>Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  max={new Date().toISOString().split("T")[0]}
                  required
                />

                {/* Custom calendar icon */}
                <svg className="date-icon" fill="#0077b6" viewBox="0 0 24 24">
                  <path d="M7 10h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2z" />
                  <path
                    d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 
                    2v14c0 1.1.9 2 2 2h14c1.1 0 
                    2-.9 2-2V6c0-1.1-.9-2-2-2zm0 
                    16H5V9h14v11z"
                  />
                </svg>
              </div>

              {/* ADDRESS */}
              <div className="input-group full-width">
                <label>Address</label>
                <textarea
                  name="address"
                  placeholder="Enter full address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              {/* ROLE */}
              <div className="input-group full-width">
                <label>Signup As</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                >
                  <option value="Patient">Patient</option>
                  <option value="Doctor">Doctor</option>
                  <option value="Nurse">Nurse</option>
                  <option value="Caregiver">Caregiver</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
            </div>

            {error && <p className="error-text">{error}</p>}

            <button className="signup-btn" disabled={loading}>
              {loading ? "Creating Account..." : "Signup"}
            </button>
          </form>

          <p className="login-link">
            Already have an account?{" "}
            <span onClick={() => navigate("/login")}>Login</span>
          </p>
        </div>
      </div>
    </div>
  );
}
