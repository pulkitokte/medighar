// src/components/ContactSection.jsx
import React, { useEffect, useState } from "react";
import "./ContactSection.css";

import { db } from "../firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

const emptyMedicineRow = { name: "", quantity: "" };

export default function ContactSection({ selectedPharmacy, user }) {
  const [formData, setFormData] = useState({
    patientName: "",
    phone: "",
    email: "",
    pharmacyName: "",
    notes: "",
  });

  const [medicines, setMedicines] = useState([emptyMedicineRow]);
  const [files, setFiles] = useState([]);
  const [prescriptionURLs, setPrescriptionURLs] = useState([]);

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const pharmacyList = [
    "Apollo Pharmacy",
    "MedPlus",
    "Wellness Forever",
    "NetMeds Store",
    "1MG Healthcare",
    "Guardian Pharmacy",
  ];

  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredPharmacies, setFilteredPharmacies] = useState([]);

  useEffect(() => {
    setFilteredPharmacies(
      pharmacyList.filter((p) =>
        p.toLowerCase().includes(formData.pharmacyName.toLowerCase())
      )
    );
  }, [formData.pharmacyName]);

  useEffect(() => {
    if (selectedPharmacy?.name) {
      setFormData((prev) => ({ ...prev, pharmacyName: selectedPharmacy.name }));
    }
  }, [selectedPharmacy]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMedicineChange = (index, field, value) => {
    setMedicines((prev) => {
      const list = [...prev];
      list[index] = { ...list[index], [field]: value };
      return list;
    });
  };

  const addMedicineRow = () =>
    setMedicines((prev) => [...prev, emptyMedicineRow]);
  const removeMedicineRow = (index) =>
    setMedicines((prev) => prev.filter((_, i) => i !== index));

  const handleFileChange = (e) => setFiles(Array.from(e.target.files || []));

  const uploadToCloudinary = async (file) => {
    const form = new FormData();
    form.append("file", file);
    form.append("upload_preset", "medighar_prescriptions");

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/djakh6eyo/image/upload`,
      {
        method: "POST",
        body: form,
      }
    );

    const data = await response.json();
    return data.secure_url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!formData.patientName || !formData.phone || !formData.pharmacyName) {
      setErrorMsg("Please fill Patient Name, Phone & Pharmacy Name.");
      return;
    }

    try {
      setSubmitting(true);
      const uploadedURLs = [];

      for (const file of files) {
        const url = await uploadToCloudinary(file);
        uploadedURLs.push(url);
      }

      await addDoc(collection(db, "pharmacyOrders"), {
        ...formData,
        email: user?.email || formData.email, // <-- KEY FIX
        medicines: medicines.filter(
          (m) => m.name.trim() !== "" || m.quantity.trim() !== ""
        ),
        prescriptionImages: uploadedURLs,
        status: "pending",
        createdAt: serverTimestamp(),
      });

      setSuccessMsg("Your request has been sent to the pharmacy!");
      setFormData({
        patientName: "",
        phone: "",
        email: "",
        pharmacyName: "",
        notes: "",
      });
      setMedicines([emptyMedicineRow]);
      setFiles([]);
      setPrescriptionURLs([]);
    } catch (err) {
      console.error(err);
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title">Order Medicines Online</h2>
        <p className="contact-subtitle">
          Share your details or upload a prescription and we’ll forward it
          securely.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Patient Name *</label>
              <input
                type="text"
                name="patientName"
                value={formData.patientName}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Mobile Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email (optional)</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group" style={{ position: "relative" }}>
              <label>Pharmacy Name *</label>
              <input
                type="text"
                name="pharmacyName"
                value={formData.pharmacyName}
                onChange={(e) => {
                  handleChange(e);
                  setShowSuggestions(true);
                }}
                autoComplete="off"
              />

              {showSuggestions && filteredPharmacies.length > 0 && (
                <ul className="autocomplete">
                  {filteredPharmacies.map((pharmacy, idx) => (
                    <li
                      key={idx}
                      onClick={() => {
                        setFormData((prev) => ({
                          ...prev,
                          pharmacyName: pharmacy,
                        }));
                        setShowSuggestions(false);
                      }}
                    >
                      {pharmacy}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="section-divider"></div>
          <div className="section-title">Medicine Details</div>

          {medicines.map((med, index) => (
            <div className="medicine-row-fixed" key={index}>
              <input
                className="medicine-input"
                type="text"
                placeholder="Medicine Name"
                value={med.name}
                onChange={(e) =>
                  handleMedicineChange(index, "name", e.target.value)
                }
              />

              <input
                className="qty-input"
                type="text"
                placeholder="Qty"
                value={med.quantity}
                onChange={(e) =>
                  handleMedicineChange(index, "quantity", e.target.value)
                }
              />

              {medicines.length > 1 && (
                <button
                  type="button"
                  className="remove-med-btn"
                  onClick={() => removeMedicineRow(index)}
                >
                  ✕
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            className="add-medicine-btn"
            onClick={addMedicineRow}
          >
            + Add another medicine
          </button>

          <div className="form-group">
            <label>Dosage Instructions / Remarks</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
            />
          </div>

          <input
            type="file"
            multiple
            accept="image/*,.pdf"
            onChange={handleFileChange}
          />

          <div className="preview-wrapper">
            {files.map((file, index) => (
              <div className="preview-item" key={index}>
                <img src={URL.createObjectURL(file)} alt="preview" />
                <button
                  type="button"
                  className="remove-file-btn"
                  onClick={() =>
                    setFiles((prev) => prev.filter((_, i) => i !== index))
                  }
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {errorMsg && <div className="form-error">{errorMsg}</div>}
          {successMsg && <div className="form-success">{successMsg}</div>}

          <div className="form-actions">
            <button type="submit" disabled={submitting} className="submit-btn">
              {submitting ? "Sending..." : "Send to Pharmacy"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
