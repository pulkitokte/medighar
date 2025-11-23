import React, { useState } from "react";
import "./Login.css";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, provider, db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";

export default function Login({ onAuthSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const saveUser = async (user) => {
    const ref = doc(db, "users", user.uid);
    const snap = await getDoc(ref);

    if (!snap.exists()) {
      // Default new google users as patient
      await setDoc(ref, {
        name: user.displayName,
        email: user.email,
        role: "patient",
        createdAt: new Date(),
      });
    }

    const userData = {
      uid: user.uid,
      email: user.email,
      role: snap.data()?.role || "patient",
    };

    localStorage.setItem("medigharUser", JSON.stringify(userData));
    if (onAuthSuccess) onAuthSuccess(userData);
  };

  /* ---------------- EMAIL LOGIN ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      const ref = doc(db, "users", result.user.uid);
      const snap = await getDoc(ref);

      const userData = {
        uid: result.user.uid,
        email: result.user.email,
        role: snap.data()?.role || "patient",
      };

      localStorage.setItem("medigharUser", JSON.stringify(userData));
      if (onAuthSuccess) onAuthSuccess(userData);

      alert("🎉 Logged in successfully!");
      navigate("/");
    } catch (err) {
      console.error(err.code);
      switch (err.code) {
        case "auth/invalid-email":
          setError("Invalid email address.");
          break;
        case "auth/user-not-found":
          setError("User not found.");
          break;
        case "auth/wrong-password":
          setError("Wrong password.");
          break;
        default:
          setError("Login failed.");
      }
    }
    setLoading(false);
  };

  /* ---------------- GOOGLE LOGIN ---------------- */
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      await saveUser(result.user);

      alert("🎉 Logged in with Google!");
      navigate("/");
    } catch (err) {
      console.log(err);
      setError("Google login failed.");
    }
  };

  return (
    <div className="login-main-container">
      <div className="login-image-section">
        <img
          src="https://eremedium.in/wp-content/uploads/2024/01/The-Digital-Prescription-A-Guide-to-Online-Patient-Education-Platforms.jpg"
          alt="Login Illustration"
        />
      </div>

      <div className="login-container">
        <div className="login-card">
          <div className="avatar-container">
            <div className="avatar-icon">
              <svg width="60" height="60" fill="#0077b6" viewBox="0 0 16 16">
                <path d="M8 8a3..." />
              </svg>
            </div>
          </div>

          <h2>Login to Medighar</h2>
          <p>Welcome back!</p>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                required
              />
            </div>

            {error && <p className="error-text">{error}</p>}

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <div className="social-footer">
            <p>Continue with</p>
            <div className="social-buttons">
              <div className="social-btn" onClick={handleGoogleLogin}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/281/281764.png"
                  width="18"
                />
                Google
              </div>
            </div>
          </div>

          <p className="signup-link">
            New here? <Link to="/signup">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
