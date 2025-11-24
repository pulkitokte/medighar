// src/pages/DoctorDashboard.jsx
import React, { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "../firebase";
import "./DoctorDashboard.css";

export default function DoctorDashboard({ user }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");

  const isDoctor = user?.role === "doctor";

  useEffect(() => {
    if (!isDoctor) {
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, "doctorBookings"),
      where("doctorId", "==", user.id), // FIXED UID mismatch
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));
        setBookings(list);
        setLoading(false);
      },
      (err) => {
        console.error("Error fetching doctor bookings:", err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [isDoctor, user]);

  // ===== UPDATE STATUS =====
  const updateStatus = async (booking, newStatus) => {
    try {
      setUpdatingId(booking.id);
      const ref = doc(db, "doctorBookings", booking.id);
      await updateDoc(ref, { status: newStatus });
    } catch (err) {
      console.error("Status update error:", err);
    } finally {
      setUpdatingId(null);
    }
  };

  if (!isDoctor) {
    return (
      <div className="doctor-dashboard-page">
        <h2 className="doctor-title">Doctor Dashboard</h2>
        <p>You are not authorized to access this panel.</p>
      </div>
    );
  }

  // ===== STATS =====
  const stats = {
    total: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    accepted: bookings.filter((b) => b.status === "accepted").length,
    completed: bookings.filter((b) => b.status === "completed").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
  };

  const filteredBookings =
    statusFilter === "all"
      ? bookings
      : bookings.filter((b) => b.status === statusFilter);

  return (
    <div className="doctor-dashboard-page">
      <h2 className="doctor-title">👨‍⚕️ Doctor Appointment Dashboard</h2>
      <p className="doctor-subtitle">Manage your medical bookings here.</p>

      {/* STATS */}
      <div className="doctor-stats-row">
        <div className="doctor-stat-card total">
          <span className="label">TOTAL</span>
          <span className="value">{stats.total}</span>
        </div>
        <div className="doctor-stat-card pending">
          <span className="label">PENDING</span>
          <span className="value">{stats.pending}</span>
        </div>
        <div className="doctor-stat-card accepted">
          <span className="label">ACCEPTED</span>
          <span className="value">{stats.accepted}</span>
        </div>
        <div className="doctor-stat-card completed">
          <span className="label">COMPLETED</span>
          <span className="value">{stats.completed}</span>
        </div>
        <div className="doctor-stat-card cancelled">
          <span className="label">CANCELLED</span>
          <span className="value">{stats.cancelled}</span>
        </div>
      </div>

      {/* FILTER */}
      <div className="doctor-filter-row">
        <label>Filter by Status:</label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="accepted">Accepted</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* BOOKINGS LIST */}
      {loading ? (
        <p>Loading...</p>
      ) : filteredBookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <div className="doctor-bookings-table">
          {filteredBookings.map((b) => (
            <div key={b.id} className="doctor-booking-card">
              <div className="db-header">
                <span className="db-id">#{b.id.slice(0, 8)}</span>
                <span className={`db-status status-${b.status}`}>
                  {b.status}
                </span>
              </div>

              <p>
                <strong>Patient:</strong> {b.patientName}
              </p>
              <p>
                <strong>Phone:</strong> {b.phone}
              </p>
              <p>
                <strong>Date:</strong> {b.date || "-"}
              </p>
              <p>
                <strong>Time:</strong> {b.time || "-"}
              </p>
              <p>
                <strong>Issue:</strong> {b.healthIssue}
              </p>

              {b.symptoms && (
                <p className="db-notes">
                  <strong>Symptoms:</strong> {b.symptoms}
                </p>
              )}

              <div className="db-actions">
                <button
                  disabled={updatingId === b.id || b.status !== "pending"}
                  onClick={() => updateStatus(b, "accepted")}
                >
                  Accept
                </button>
                <button
                  disabled={updatingId === b.id || b.status !== "accepted"}
                  onClick={() => updateStatus(b, "completed")}
                >
                  Mark Completed
                </button>
                <button
                  disabled={updatingId === b.id || b.status === "completed"}
                  onClick={() => updateStatus(b, "cancelled")}
                >
                  Cancel
                </button>
                <button
                  className="db-view-btn"
                  onClick={() => setSelectedBooking(b)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL */}
      {selectedBooking && (
        <div className="db-modal-bg" onClick={() => setSelectedBooking(null)}>
          <div className="db-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              className="db-close"
              onClick={() => setSelectedBooking(null)}
            >
              ✕
            </button>

            <h2>Appointment Details</h2>
            <p className="db-modal-id">#{selectedBooking.id}</p>

            <h4>Patient Info</h4>
            <p>
              <strong>Name:</strong> {selectedBooking.patientName}
            </p>
            <p>
              <strong>Phone:</strong> {selectedBooking.phone}
            </p>
            <p>
              <strong>Status:</strong> {selectedBooking.status}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
