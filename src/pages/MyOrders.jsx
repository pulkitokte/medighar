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
import "./MyOrders.css";

export default function MyOrders({ user }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [cancelling, setCancelling] = useState(null);

  useEffect(() => {
    if (!user?.email) {
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, "pharmacyOrders"),
      where("email", "==", user.email),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setOrders(list);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const cancelOrder = async (orderId) => {
    try {
      setCancelling(orderId);
      await updateDoc(doc(db, "pharmacyOrders", orderId), {
        status: "cancelled",
      });
    } catch (err) {
      console.error("Cancel error:", err);
    } finally {
      setCancelling(null);
    }
  };

  const steps = ["pending", "accepted", "ready", "delivered"];

  if (!user?.email) {
    return (
      <div className="orders-page">
        <h2>My Orders</h2>
        <p>Please login to view your orders.</p>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <h2>My Pharmacy Orders</h2>

      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        <p>No orders placed yet.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <span className="order-id">Order #{order.id.slice(0, 8)}</span>
                <span className={`status-badge status-${order.status}`}>
                  {order.status}
                </span>
              </div>

              <div className="order-body">
                <p>
                  <strong>Pharmacy:</strong> {order.pharmacyName}
                </p>
                <p>
                  <strong>Patient:</strong> {order.patientName}
                </p>
                <p>
                  <strong>Phone:</strong> {order.phone}
                </p>

                {order.medicines && (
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

                {order.createdAt?.toDate && (
                  <p className="order-date">
                    Placed on: {order.createdAt.toDate().toLocaleString()}
                  </p>
                )}
              </div>

              <div className="order-actions">
                <button
                  className="details-btn"
                  onClick={() => setSelectedOrder(order)}
                >
                  View Details
                </button>

                <button
                  className="cancel-btn"
                  disabled={
                    order.status !== "pending" || cancelling === order.id
                  }
                  onClick={() => cancelOrder(order.id)}
                >
                  {order.status === "cancelled"
                    ? "Cancelled"
                    : cancelling === order.id
                    ? "Cancelling..."
                    : "Cancel Order"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedOrder && (
        <div className="modal-bg" onClick={() => setSelectedOrder(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>Order Details</h2>

            <div className="timeline-container">
              {steps.map((step, i) => {
                const isCompleted = steps.indexOf(selectedOrder.status) >= i;
                return (
                  <div className="timeline-step" key={i}>
                    <div
                      className={`timeline-dot ${isCompleted ? "done" : ""}`}
                    ></div>
                    {i < steps.length - 1 && (
                      <div
                        className={`timeline-line ${
                          isCompleted ? "active" : ""
                        }`}
                      ></div>
                    )}
                    <span
                      className={`timeline-label ${
                        isCompleted ? "active-label" : ""
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>

            <button
              className="close-btn"
              onClick={() => setSelectedOrder(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
