// src/components/BookingModal.jsx
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./BookingModal.css";

export default function BookingModal({ doctor, diseaseName = "", onClose }) {
  const closeRef = useRef(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    age: "",
    gender: "",
    day: "",
    month: "",
    year: "",
    slot: "",
    symptoms: "",
  });

  // dropdown options
  const days = Array.from({ length: 31 }, (_, i) =>
    String(i + 1).padStart(2, "0")
  );
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const years = ["2024", "2025", "2026"];
  const timeSlots = [
    "09:00 - 10:00 AM",
    "10:00 - 11:00 AM",
    "11:00 - 12:00 PM",
    "12:00 - 01:00 PM",
    "04:00 - 05:00 PM",
    "05:00 - 06:00 PM",
    "06:00 - 07:00 PM",
  ];

  useEffect(() => {
    if (doctor) {
      document.body.style.overflow = "hidden";
      setTimeout(() => closeRef.current?.focus(), 60);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [doctor]);

  if (!doctor) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const apptDate =
      form.day && form.month && form.year
        ? `${form.day}-${form.month}-${form.year}`
        : "Not selected";

    alert(
      `Appointment request sent!\n\n` +
        `Doctor: ${doctor.name}\n` +
        (diseaseName ? `Concern: ${diseaseName}\n` : "") +
        `Name: ${form.name}\n` +
        `Phone: ${form.phone}\n` +
        `Age: ${form.age || "N/A"} | Gender: ${form.gender || "N/A"}\n` +
        `Date: ${apptDate}\n` +
        `Slot: ${form.slot || "Not selected"}`
    );

    onClose();
  };

  const bookingContent = (
    <div
      className="booking-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`Book appointment with ${doctor.name}`}
      onMouseDown={(e) => {
        if (e.target.classList?.contains("booking-overlay")) onClose();
      }}
    >
      <div
        className="booking-modal-box"
        role="document"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          className="booking-close"
          onClick={onClose}
          aria-label="Close booking form"
        >
          ✕
        </button>

        <h2 className="mg-modal-title">Book Appointment</h2>
        <p className="mg-modal-sub">
          {doctor.name} • {doctor.speciality}
        </p>

        <form className="mg-booking-form" onSubmit={handleSubmit}>
          {diseaseName && (
            <div className="mg-booking-field">
              <label>Disease / Concern</label>
              <input value={diseaseName} disabled />
            </div>
          )}

          <div className="mg-booking-field">
            <label>Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="mg-booking-field">
            <label>Mobile Number</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              type="tel"
              placeholder="e.g. 98765 43210"
            />
          </div>

          <div className="mg-booking-row">
            <div className="mg-booking-field">
              <label>Age</label>
              <input
                name="age"
                type="number"
                min="0"
                value={form.age}
                onChange={handleChange}
                placeholder="Age"
              />
            </div>

            <div className="mg-booking-field">
              <label>Gender</label>
              <select name="gender" value={form.gender} onChange={handleChange}>
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
          </div>

          <div className="mg-booking-row">
            <div className="mg-booking-field">
              <label>Day</label>
              <select name="day" value={form.day} onChange={handleChange}>
                <option value="">Day</option>
                {days.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="mg-booking-field">
              <label>Month</label>
              <select name="month" value={form.month} onChange={handleChange}>
                <option value="">Month</option>
                {months.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div className="mg-booking-field">
              <label>Year</label>
              <select name="year" value={form.year} onChange={handleChange}>
                <option value="">Year</option>
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mg-booking-field">
            <label>Preferred Time Slot</label>
            <select name="slot" value={form.slot} onChange={handleChange}>
              <option value="">Select time slot</option>
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div className="mg-booking-field">
            <label>Symptoms / Notes</label>
            <textarea
              name="symptoms"
              rows={3}
              value={form.symptoms}
              onChange={handleChange}
              placeholder="Briefly describe your symptoms"
            />
          </div>

          <div className="mg-booking-actions">
            <button type="button" className="mg-cta ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="mg-cta">
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return createPortal(bookingContent, document.body);
}
