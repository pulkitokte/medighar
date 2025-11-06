import React, { useState, useEffect, useRef } from "react";
import "./Navbar.css";
import { FaHome, FaSearch, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Navbar({ onSearch = () => {} }) {
  const [showSearch, setShowSearch] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const searchRef = useRef(null);
  const navigate = useNavigate();

  // ✅ Handle search input
  const handleInputChange = (e) => setInputValue(e.target.value);

  // ✅ Handle search submit
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() !== "") {
      onSearch(inputValue.trim());
      setShowSearch(false);
    }
  };

  // ✅ Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearch(false);
      }
    };
    if (showSearch) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showSearch]);

  // ✅ Redirects
  const handleLogin = () => navigate("/login");
  const handleSignup = () => navigate("/signup");

  return (
    <header className="mg-navbar" role="banner" aria-label="Main navigation">
      {/* ===== Top strip ===== */}
      <div className="mg-topbar">
        <div className="mg-topbar-inner">
          <div className="mg-logo-text">
            M&nbsp;E&nbsp;D&nbsp;I&nbsp;G&nbsp;H&nbsp;A&nbsp;R
            <span className="plus">+</span>
          </div>
          <div className="mg-contact">
            Call Us Now Toll-FREE: <span>+91-99999-99999</span>
          </div>
        </div>
      </div>

      {/* ===== Navbar ===== */}
      <div className="mg-navbar-inner">
        <div className="mg-left-group" ref={searchRef}>
          {/* 🔍 Search */}
          <button
            className={`mg-search-btn ${showSearch ? "active" : ""}`}
            onClick={() => setShowSearch((prev) => !prev)}
            aria-label="Search"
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

        {/* ===== Right side ===== */}
        <div className="mg-right">
          <button className="mg-nav-btn" onClick={() => navigate("/")}>
            <FaHome className="mg-icon" />
            <span>Home</span>
          </button>

          <button className="mg-nav-btn">
            <span>Services</span>
          </button>

          {/* 🔹 Conditional Auth Buttons */}
          <div className="mg-auth-buttons">
            <button className="mg-nav-btn" onClick={handleLogin}>
              <FaUserCircle className="mg-icon" />
              <span>Login</span>
            </button>

            <button className="mg-nav-btn signup-btn" onClick={handleSignup}>
              <span>Signup</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
