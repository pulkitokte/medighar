// src/components/Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import "./Navbar.css";
import {
  FaHome,
  FaSearch,
  FaSignOutAlt,
  FaCog,
  FaBox,
  FaUser,
  FaStore,
  FaStethoscope,
} from "react-icons/fa";
import { ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Navbar({
  user,
  onLogout,
  onSearch = () => {},
  resetSearch,
}) {
  const [showSearch, setShowSearch] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const searchRef = useRef(null);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (resetSearch !== undefined) {
      setInputValue("");
    }
  }, [resetSearch]);

  const handleInputChange = (e) => setInputValue(e.target.value);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() !== "") {
      onSearch(inputValue.trim());
      setShowSearch(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(e.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setShowSearch(false);
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogin = () => navigate("/login");
  const handleSignup = () => navigate("/signup");

  const handleLogout = () => {
    onLogout();
    alert("Logged out successfully.");
    navigate("/");
  };

  const roleLabel =
    user?.role === "doctor"
      ? "Doctor"
      : user?.role === "pharmacist"
      ? "Pharmacy"
      : "Patient";

  return (
    <header className="mg-navbar">
      <div className="mg-topbar">
        <div className="mg-topbar-inner">
          <div className="mg-logo-text">
            M&nbsp;E&nbsp;D&nbsp;I&nbsp;G&nbsp;H&nbsp;A&nbsp;R
            <span className="plus">+</span>
          </div>
          <div className="mg-contact">
            Call Us Toll-FREE: <span>+91-99999-99999</span>
          </div>
        </div>
      </div>

      <div className="mg-navbar-inner">
        <div className="mg-left-group" ref={searchRef}>
          <button
            className={`mg-search-btn ${showSearch ? "active" : ""}`}
            onClick={() => setShowSearch((prev) => !prev)}
          >
            <FaSearch />
          </button>

          <form
            className={`mg-search-popup ${showSearch ? "visible" : ""}`}
            onSubmit={handleSearchSubmit}
          >
            <input
              type="text"
              className="mg-search-input-popup"
              placeholder="Search doctors, medicines..."
              value={inputValue}
              onChange={handleInputChange}
              autoFocus={showSearch}
            />
            <button type="submit" className="mg-search-submit">
              <FaSearch />
            </button>
          </form>
        </div>

        <div className="mg-spacer" />

        <div className="mg-right">
          <button className="mg-nav-btn" onClick={() => navigate("/")}>
            <FaHome className="mg-icon" />
            <span>Home</span>
          </button>

          <button className="mg-nav-btn" onClick={() => navigate("/services")}>
            <span>Services</span>
          </button>

          <button
            className="mg-nav-btn pharmacy-highlight"
            onClick={() => navigate("/pharmacy")}
          >
            <FaStore className="mg-icon" />
            <span>Pharmacy</span>
          </button>

          {!user ? (
            <div className="mg-auth-buttons">
              <button className="mg-login-btn" onClick={handleLogin}>
                <FaUser className="mg-icon" />
                <span>Login</span>
              </button>
              <button className="mg-signup-btn" onClick={handleSignup}>
                <span>Signup</span>
              </button>
            </div>
          ) : (
            <div className="mg-profile-container" ref={dropdownRef}>
              <button
                className="mg-profile"
                onClick={() => setShowDropdown((prev) => !prev)}
              >
                <img
                  src={user.avatar || "https://i.pravatar.cc/150?img=32"}
                  alt="User Avatar"
                  className="mg-avatar-img"
                />
                <div className="mg-user-info">
                  <span className="mg-name">
                    {user.name || user.email?.split("@")[0]}
                  </span>
                  <span className="mg-user-role">{roleLabel}</span>
                </div>
                <ChevronDown
                  className={`mg-arrow ${showDropdown ? "rotated" : ""}`}
                  size={18}
                />
              </button>

              <div
                className={`mg-dropdown ${showDropdown ? "show" : ""}`}
                onClick={(e) => e.stopPropagation()}
              >
                <button onClick={() => navigate("/profile")}>
                  <FaUser /> My Profile
                </button>

                {user.role === "patient" && (
                  <button onClick={() => navigate("/orders")}>
                    <FaBox /> My Orders
                  </button>
                )}

                {user.role === "pharmacist" && (
                  <button onClick={() => navigate("/admin/pharmacy-orders")}>
                    <FaBox /> Pharmacy Orders
                  </button>
                )}

                {user.role === "doctor" && (
                  <button onClick={() => navigate("/doctor/dashboard")}>
                    <FaStethoscope /> Doctor Dashboard
                  </button>
                )}

                <button onClick={() => navigate("/settings")}>
                  <FaCog /> Settings
                </button>

                <hr />
                <button className="logout-btn" onClick={handleLogout}>
                  <FaSignOutAlt /> Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
