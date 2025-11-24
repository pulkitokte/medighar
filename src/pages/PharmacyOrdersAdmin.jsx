// src/pages/PharmacyOrdersAdmin.jsx
import React, { useEffect, useState } from "react";
import {
  collection,
  query,
  orderBy,
  where,
  onSnapshot,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "../firebase";
import "./PharmacyOrdersAdmin.css";

export default function PharmacyOrdersAdmin({ user }) {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const isAdmin = user?.role === "pharmacist";

  // ===== REAL TIME DATA FETCH WITH FILTER =====
  useEffect(() => {
    if (!isAdmin || !user?.pharmacyName) return;

    const q = query(
      collection(db, "pharmacyOrders"),
      where("pharmacyName", "==", user.pharmacyName), // <<< IMPORTANT FILTER
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setOrders(list);
    });

    return () => unsubscribe();
  }, [isAdmin, user]);

  // ===== UPDATE STATUS (with cancelStage support) =====
  const updateStatus = async (order, newStatus) => {
    try {
      setUpdatingId(order.id);
      const ref = doc(db, "pharmacyOrders", order.id);

      if (newStatus === "cancelled") {
        const prevStage = order.status || "pending";
        await updateDoc(ref, {
          status: "cancelled",
          cancelStage: prevStage,
        });

        setOrders((prev) =>
          prev.map((o) =>
            o.id === order.id
              ? { ...o, status: "cancelled", cancelStage: prevStage }
              : o
          )
        );
      } else {
        await updateDoc(ref, {
          status: newStatus,
          cancelStage: null,
        });

        setOrders((prev) =>
          prev.map((o) =>
            o.id === order.id
              ? { ...o, status: newStatus, cancelStage: null }
              : o
          )
        );
      }
    } catch (err) {
      console.error("Status update error:", err);
    } finally {
      setUpdatingId(null);
    }
  };

  // ===== STATS =====
  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    accepted: orders.filter((o) => o.status === "accepted").length,
    ready: orders.filter((o) => o.status === "ready").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
  };

  // ===== SEARCH FILTER =====
  const filteredOrders = orders.filter(
    (o) =>
      o.patientName?.toLowerCase().includes(search.toLowerCase()) ||
      o.phone?.includes(search) ||
      o.id?.includes(search)
  );

  // ===== BLOCK UNAUTHORIZED USERS =====
  if (!isAdmin) {
    return (
      <div className="admin-orders-page">
        <h2>Pharmacy Orders Panel</h2>
        <p>You are not allowed to access this dashboard.</p>
      </div>
    );
  }

  const steps = ["pending", "accepted", "ready", "delivered"];

  const renderTimeline = (order) => {
    const currentStatus = order.status;
    const cancelStage = order.cancelStage || "pending";
    const activeIndex =
      currentStatus === "cancelled"
        ? steps.indexOf(cancelStage)
        : steps.indexOf(currentStatus);

    return (
      <div className="admin-timeline-container">
        {steps.map((step, idx) => {
          const isDone = activeIndex >= idx && activeIndex !== -1;
          const isLast = idx === steps.length - 1;
          const showCancelBranch =
            currentStatus === "cancelled" && step === cancelStage;

          return (
            <div className="admin-timeline-step" key={step}>
              <div
                className={`admin-timeline-dot ${isDone ? "done" : ""}`}
              ></div>

              {!isLast && (
                <div
                  className={`admin-timeline-line ${
                    activeIndex > idx ? "active" : ""
                  }`}
                ></div>
              )}

              <span
                className={`admin-timeline-label ${
                  isDone ? "active-label" : ""
                }`}
              >
                {step}
              </span>

              {showCancelBranch && (
                <div className="admin-cancel-branch">
                  <div className="admin-cancel-line"></div>
                  <div className="admin-cancel-dot"></div>
                  <span className="admin-cancel-label">cancelled</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="admin-orders-page">
      <h2 className="admin-page-title">📦 Pharmacy Orders</h2>

      {/* ===== STATS BAR ===== */}
      <div className="stats-row">
        <div className="stat-card total">Total: {stats.total}</div>
        <div className="stat-card pending">Pending: {stats.pending}</div>
        <div className="stat-card accepted">Accepted: {stats.accepted}</div>
        <div className="stat-card ready">Ready: {stats.ready}</div>
        <div className="stat-card delivered">Delivered: {stats.delivered}</div>
        <div className="stat-card cancelled">Cancelled: {stats.cancelled}</div>
      </div>

      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Search by patient name, phone or order ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredOrders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="admin-orders-table">
          {filteredOrders.map((order) => (
            <div key={order.id} className="admin-order-row">
              <div className="admin-order-main">
                <div className="admin-order-header-top">
                  <div className="admin-order-id">
                    Order #{order.id.slice(0, 8)}
                  </div>
                  <span className={`status-pill status-${order.status}`}>
                    {order.status}
                  </span>
                </div>

                <p>
                  <strong>Patient:</strong> {order.patientName}
                </p>
                <p>
                  <strong>Phone:</strong> {order.phone}
                </p>
                {order.email && (
                  <p>
                    <strong>Email:</strong> {order.email}
                  </p>
                )}
                <p>
                  <strong>Pharmacy:</strong> {order.pharmacyName}
                </p>

                {order.medicines?.length > 0 && (
                  <>
                    <p>
                      <strong>Medicines:</strong>
                    </p>
                    <ul className="med-list">
                      {order.medicines.map((m, i) => (
                        <li key={i}>
                          {m.name} {m.quantity && `- ${m.quantity}`}
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {order.notes && (
                  <p className="admin-notes">
                    <strong>Notes:</strong> {order.notes}
                  </p>
                )}

                {order.createdAt?.toDate && (
                  <p className="admin-order-date">
                    Placed: {order.createdAt.toDate().toLocaleString()}
                  </p>
                )}
              </div>

              <div className="admin-order-actions">
                <div className="admin-status-buttons">
                  <button
                    disabled={
                      updatingId === order.id || order.status !== "pending"
                    }
                    onClick={() => updateStatus(order, "accepted")}
                  >
                    Accept
                  </button>

                  <button
                    disabled={
                      updatingId === order.id || order.status !== "accepted"
                    }
                    onClick={() => updateStatus(order, "ready")}
                  >
                    Ready
                  </button>

                  <button
                    disabled={
                      updatingId === order.id || order.status !== "ready"
                    }
                    onClick={() => updateStatus(order, "delivered")}
                  >
                    Delivered
                  </button>

                  <button
                    disabled={
                      updatingId === order.id ||
                      order.status === "delivered" ||
                      order.status === "cancelled"
                    }
                    onClick={() => updateStatus(order, "cancelled")}
                  >
                    Cancel
                  </button>
                </div>

                <button
                  className="admin-details-btn"
                  onClick={() => setSelectedOrder(order)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===== DETAILS MODAL ===== */}
      {selectedOrder && (
        <div className="admin-modal-bg" onClick={() => setSelectedOrder(null)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              className="admin-modal-close"
              onClick={() => setSelectedOrder(null)}
            >
              ✕
            </button>

            <h2>Order Details</h2>
            <p className="admin-modal-id">
              Order #{selectedOrder.id.slice(0, 10)}
            </p>

            {renderTimeline(selectedOrder)}

            <div className="admin-modal-section">
              <h4>Patient & Pharmacy</h4>
              <p>
                <strong>Patient:</strong> {selectedOrder.patientName}
              </p>
              <p>
                <strong>Phone:</strong> {selectedOrder.phone}
              </p>
              {selectedOrder.email && (
                <p>
                  <strong>Email:</strong> {selectedOrder.email}
                </p>
              )}
              <p>
                <strong>Pharmacy:</strong> {selectedOrder.pharmacyName}
              </p>
              {selectedOrder.createdAt?.toDate && (
                <p>
                  <strong>Placed:</strong>{" "}
                  {selectedOrder.createdAt.toDate().toLocaleString()}
                </p>
              )}
            </div>

            {selectedOrder.medicines?.length > 0 && (
              <div className="admin-modal-section">
                <h4>Medicines</h4>
                <ul>
                  {selectedOrder.medicines.map((m, i) => (
                    <li key={i}>
                      {m.name} {m.quantity && `- ${m.quantity}`}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedOrder.notes && (
              <div className="admin-modal-section">
                <h4>Notes</h4>
                <p>{selectedOrder.notes}</p>
              </div>
            )}

            {selectedOrder.prescriptionImages &&
              selectedOrder.prescriptionImages.length > 0 && (
                <div className="admin-modal-section">
                  <h4>Prescription</h4>
                  <div className="admin-prescription-grid">
                    {selectedOrder.prescriptionImages.map((url, idx) => (
                      <a key={idx} href={url} target="_blank" rel="noreferrer">
                        <img src={url} alt={`Prescription ${idx + 1}`} />
                      </a>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </div>
      )}
    </div>
  );
}
