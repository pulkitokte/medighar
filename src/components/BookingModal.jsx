// src/components/BookingModal.jsx
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./BookingModal.css";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function BookingModal({ doctor, diseaseName = "", onClose }) {
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const user = JSON.parse(localStorage.getItem("medigharUser"));

  const [form, setForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    age: "",
    gender: "",
    day: "",
    month: "",
    year: "",
    slot: "",
    symptoms: "",
  });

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
    if (doctor) document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, [doctor]);

  if (!doctor) return null;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("You must be logged in to book.");
      return;
    }

    const apptDate = `${form.day}-${form.month}-${form.year}`;

    try {
      setLoading(true);

      await addDoc(collection(db, "doctorBookings"), {
        doctorId: doctor.id, // FIXED - correct doctor identifier
        doctorName: doctor.name,
        speciality: doctor.speciality,

        patientId: user.uid,
        patientName: user.name,
        phone: form.phone,
        age: form.age,
        gender: form.gender,
        date: apptDate,
        time: form.slot,
        symptoms: form.symptoms,
        healthIssue: diseaseName || "General",
        status: "pending",
        createdAt: serverTimestamp(),
      });

      setSuccessMsg("Appointment request sent successfully! 🎉");
      setTimeout(() => onClose(), 1500);
    } catch (err) {
      console.error("Booking Error:", err);
      alert("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return createPortal(
    <div className="booking-overlay" onClick={onClose}>
      <div className="booking-modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="booking-close" onClick={onClose}>
          ✕
        </button>

        <h2 className="mg-modal-title">Book Appointment</h2>
        <p className="mg-modal-sub">
          {doctor.name} • {doctor.speciality}
        </p>

        <form className="mg-booking-form" onSubmit={handleSubmit}>
          <div className="mg-booking-field">
            <label>Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mg-booking-field">
            <label>Mobile Number</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mg-booking-row">
            <div className="mg-booking-field">
              <label>Age</label>
              <input
                name="age"
                type="number"
                value={form.age}
                onChange={handleChange}
              />
            </div>

            <div className="mg-booking-field">
              <label>Gender</label>
              <select name="gender" value={form.gender} onChange={handleChange}>
                <option>Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div className="mg-booking-row">
            <div className="mg-booking-field">
              <label>Day</label>
              <select name="day" value={form.day} onChange={handleChange}>
                <option>Day</option>
                {days.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="mg-booking-field">
              <label>Month</label>
              <select name="month" value={form.month} onChange={handleChange}>
                <option>Month</option>
                {months.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>

            <div className="mg-booking-field">
              <label>Year</label>
              <select name="year" value={form.year} onChange={handleChange}>
                <option>Year</option>
                {years.map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mg-booking-field">
            <label>Preferred Time Slot</label>
            <select name="slot" value={form.slot} onChange={handleChange}>
              <option>Select time slot</option>
              {timeSlots.map((slot) => (
                <option key={slot}>{slot}</option>
              ))}
            </select>
          </div>

          <div className="mg-booking-field">
            <label>Symptoms / Notes</label>
            <textarea
              name="symptoms"
              value={form.symptoms}
              onChange={handleChange}
            />
          </div>

          {successMsg && <p className="success-msg">{successMsg}</p>}

          <div className="mg-booking-actions">
            <button type="button" className="mg-cta ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="mg-cta" disabled={loading}>
              {loading ? "Sending..." : "Confirm Booking"}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
