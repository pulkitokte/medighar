import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./ServicesPage.css";

export default function ServicesPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [showBooking, setShowBooking] = useState(false);
  const [selected, setSelected] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    phone: "",
    datetime: "",
    address: "",
  });

  const services = [
    {
      id: "pharmacy-1",
      type: "pharmacy",
      title: "Nearby Pharmacy",
      desc: "Medicines & reliable home delivery from trusted stores.",
      eta: "25-40 min",
      priceFrom: 0,
      tags: ["Delivery", "Medicines", "24x7"],
      iconSvg: "/icons/pharmacy.svg",
      coords: { lat: 19.076, lng: 72.8777 },
    },
    {
      id: "doctor-1",
      type: "doctor",
      title: "Doctor Clinics",
      desc: "Book appointments with qualified doctors nearby.",
      eta: "Appt: 09:30 - 10:00",
      priceFrom: 250,
      tags: ["In-person", "Teleconsult"],
      iconSvg: "/icons/doctor.svg",
      coords: { lat: 19.082, lng: 72.88 },
    },
    {
      id: "lab-1",
      type: "lab",
      title: "Lab Tests & Diagnostics",
      desc: "Schedule tests & get certified reports online.",
      eta: "24-48 hrs",
      priceFrom: 499,
      tags: ["Home Pickup", "E-Reports"],
      iconSvg: "/icons/lab.svg",
      coords: { lat: 19.07, lng: 72.885 },
    },
    {
      id: "homecare-1",
      type: "homecare",
      title: "Home Health Care",
      desc: "Nursing, physiotherapy and caregiver services at home.",
      eta: "On request",
      priceFrom: 799,
      tags: ["Nursing", "Elder Care"],
      iconSvg: "/icons/homecare.svg",
    },
    {
      id: "ambulance-1",
      type: "emergency",
      title: "Ambulance & Emergency",
      desc: "Immediate ambulance assistance and emergency support.",
      eta: "Instant",
      priceFrom: 0,
      tags: ["24x7", "GPS"],
      iconSvg: "/icons/ambulance.svg",
    },
  ];

  // Smart filtering
  const filtered = services.filter((s) => {
    if (filter !== "all" && s.type !== filter) return false;
    if (!query) return true;
    return (s.title + " " + s.desc + " " + s.tags.join(" "))
      .toLowerCase()
      .includes(query.toLowerCase());
  });

  // Get user geolocation once
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserLocation(pos.coords),
      () => console.warn("Location access denied")
    );
  }, []);

  function openBooking(svc) {
    setSelected(svc);
    setShowBooking(true);
    setBookingForm({ name: "", phone: "", datetime: "", address: "" });
  }

  function submitBooking(e) {
    e.preventDefault();
    console.log("Booking:", selected, bookingForm);
    alert(`Request sent for ${selected.title} (mock).`);
    setShowBooking(false);
  }

  return (
    <div className="services-container">
      {/* Gradient hero header */}
      <div className="services-hero">
        <div className="hero-content">
          <h1>Our Healthcare Services</h1>
          <p className="hero-sub">
            Pharmacy · Doctors · Lab Tests · Home Care · Teleconsult · Emergency
          </p>
          <Link to="/orders" className="hero-link">
            View Orders
          </Link>
        </div>
      </div>

      {/* Search + filter bar */}
      <div className="search-wrap">
        <div className="search-box">
          <input
            aria-label="Search services"
            placeholder="Search services, medicines or doctors..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="search-btn">Search</button>
        </div>

        <div className="search-controls">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="pharmacy">Pharmacy</option>
            <option value="doctor">Doctors</option>
            <option value="lab">Labs</option>
            <option value="homecare">Home Care</option>
            <option value="emergency">Emergency</option>
          </select>
          <button
            className="near-btn"
            onClick={() =>
              userLocation
                ? alert(
                    `You're around (${userLocation.latitude.toFixed(
                      3
                    )}, ${userLocation.longitude.toFixed(3)})`
                  )
                : alert("Please enable location services.")
            }
          >
            Near Me
          </button>
        </div>
      </div>

      {/* Main content: list + sidebar */}
      <div className="services-main">
        <div className="list-col">
          {filtered.length > 0 ? (
            filtered.map((s) => (
              <article className="service-card" key={s.id}>
                <div className="service-left">
                  <div className="service-icon">
                    <img
                      src={s.iconSvg}
                      alt={s.title}
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                    <div className="service-placeholder">
                      {s.title.split(" ")[0][0]}
                    </div>
                  </div>
                </div>

                <div className="service-body">
                  <h3>{s.title}</h3>
                  <p className="desc">{s.desc}</p>
                  <div className="meta-row">
                    <span className="eta">{s.eta}</span>
                    <span className="price">from ₹{s.priceFrom}</span>
                  </div>
                  <div className="tag-row">
                    {s.tags.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="card-actions">
                    <button
                      className={`btn primary ${s.type}`}
                      onClick={() => openBooking(s)}
                    >
                      {s.type === "pharmacy"
                        ? "Order Medicines"
                        : s.type === "emergency"
                        ? "Call Now"
                        : "Book / Request"}
                    </button>
                    <button className="btn ghost">Details</button>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <p className="no-results">No matching services found.</p>
          )}
        </div>

        {/* Sidebar with live map */}
        <aside className="aside-col">
          <div className="map-card">
            {userLocation ? (
              <iframe
                title="Nearby Map"
                width="100%"
                height="260"
                style={{ border: 0, borderRadius: "12px" }}
                loading="lazy"
                allowFullScreen
                src={`https://www.google.com/maps/embed/v1/search?key=YOUR_API_KEY&q=hospitals+near+${userLocation.latitude},${userLocation.longitude}`}
              ></iframe>
            ) : (
              <div className="map-placeholder">
                📍 Enable location to view nearby clinics & pharmacies.
              </div>
            )}
          </div>

          <div className="quick-card">
            <h4>Quick Actions</h4>
            <ul>
              <li>
                <Link to="/telemed">Start Teleconsult</Link>
              </li>
              <li>
                <Link to="/orders/new">Order Medicines</Link>
              </li>
              <li>
                <Link to="/lab-tests">Book Lab Test</Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {/* Booking modal */}
      {showBooking && selected && (
        <div className="booking-overlay" role="dialog" aria-modal="true">
          <div className="booking-modal">
            <div className="booking-header">
              <h3>{selected.title}</h3>
              <button
                className="close-btn"
                onClick={() => setShowBooking(false)}
              >
                ✕
              </button>
            </div>
            <form onSubmit={submitBooking} className="booking-form">
              <label>Name</label>
              <input
                required
                value={bookingForm.name}
                onChange={(e) =>
                  setBookingForm({ ...bookingForm, name: e.target.value })
                }
              />
              <label>Phone</label>
              <input
                required
                value={bookingForm.phone}
                onChange={(e) =>
                  setBookingForm({ ...bookingForm, phone: e.target.value })
                }
              />
              {selected.type !== "emergency" && (
                <>
                  <label>Preferred date & time</label>
                  <input
                    type="datetime-local"
                    value={bookingForm.datetime}
                    onChange={(e) =>
                      setBookingForm({
                        ...bookingForm,
                        datetime: e.target.value,
                      })
                    }
                  />
                </>
              )}
              <label>Address</label>
              <input
                value={bookingForm.address}
                onChange={(e) =>
                  setBookingForm({ ...bookingForm, address: e.target.value })
                }
              />

              <div className="booking-actions">
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => setShowBooking(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn primary">
                  Confirm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="services-footer">
        Tip: integrate payment gateway, delivery tracking and SMS confirmations
        for production.
      </div>
    </div>
  );
}
