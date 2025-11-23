import React from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

export default function Profile({ user, onLogout }) {
  const navigate = useNavigate();

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar-circle">
            <span>{user.name ? user.name[0].toUpperCase() : "U"}</span>
          </div>
          <h2>{user.name}</h2>
          <p className="profile-role">Customer</p>
        </div>

        <div className="profile-details">
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Phone:</strong> {user.phone || "Not provided"}
          </p>
        </div>

        <div className="profile-actions">
          <button onClick={() => navigate("/orders")}>🧾 My Orders</button>
          <button onClick={() => navigate("/settings")}>
            ⚙️ Account Settings
          </button>
          <button className="logout-btn" onClick={onLogout}>
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
}
