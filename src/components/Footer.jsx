import React from "react";
import { Mail, MapPin, Instagram, Facebook, Twitter } from "lucide-react";
import "./Footer.css"; // ✅ linked external CSS

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-inner">
          {/* 🔹 Contact Section */}
          <div>
            <h3 className="footer-heading">Contact</h3>
            <ul className="footer-list">
              <li className="footer-item">
                <Mail size={14} className="footer-icon" />
                support@medighar.com
              </li>
              <li className="footer-item">
                <MapPin size={14} className="footer-icon" />
                Nagpur, India
              </li>
            </ul>
          </div>

          {/* 🔹 Social Media */}
          <div>
            <h3 className="footer-heading">Follow Us</h3>
            <div className="footer-socials">
              <a href="#" className="footer-social-link">
                <Instagram size={16} />
              </a>
              <a href="#" className="footer-social-link">
                <Facebook size={16} />
              </a>
              <a href="#" className="footer-social-link">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {/* 🔹 Copyright */}
          <div className="footer-copy">
            © {new Date().getFullYear()}{" "}
            <span className="footer-brand">Medighar+</span> — All rights
            reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
