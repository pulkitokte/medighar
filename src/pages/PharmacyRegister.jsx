import React, { useState } from "react";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc, serverTimestamp } from "firebase/firestore";

export default function PharmacyRegister() {
  const [form, setForm] = useState({
    pharmacyName: "",
    ownerName: "",
    phone: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      setLoading(true);
      const res = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      await setDoc(doc(db, "users", res.user.uid), {
        pharmacyName: form.pharmacyName,
        ownerName: form.ownerName,
        phone: form.phone,
        email: form.email,
        role: "pharmacist",
        createdAt: serverTimestamp(),
      });

      setMsg("Pharmacy Registered Successfully. Please Login.");
    } catch (err) {
      console.error(err);
      setMsg("Error registering pharmacy");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "450px", margin: "40px auto", padding: "20px" }}>
      <h2>Pharmacy Registration</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="pharmacyName"
          placeholder="Pharmacy Name"
          value={form.pharmacyName}
          onChange={handleChange}
          required
        />
        <input
          name="ownerName"
          placeholder="Owner Full Name"
          value={form.ownerName}
          onChange={handleChange}
          required
        />
        <input
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

        {msg && <p>{msg}</p>}
      </form>
    </div>
  );
}
