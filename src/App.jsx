// src/App.js
import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Carousel from "./components/Carousel";
import MedicineTypes from "./components/MedicineTypes";
import DoctorAdvice from "./components/DoctorAdvice";
import HealthCategories from "./components/HealthCategories";
import MapSection from "./components/MapSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import AnimatedSection from "./components/AnimatedSection";
import BackToTopButton from "./components/BackToTopButton";
import SearchResults from "./components/SearchResults";
import ServicesPage from "./components/ServicesPage";
import DoctorsPage from "./pages/DoctorsPage";
import PharmacyPage from "./pages/PharmacyPage";
import PharmacyOrdersAdmin from "./pages/PharmacyOrdersAdmin";
import DoctorDashboard from "./pages/DoctorDashboard";

import DoctorModal from "./components/DoctorModal";
import BookingModal from "./components/BookingModal";

import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Category from "./pages/Category";
import MyOrders from "./pages/MyOrders";

import SignupChoice from "./pages/SignupChoice";
import PatientSignup from "./pages/PatientSignup";
import PharmacistSignup from "./pages/PharmacistSignup";
import DoctorSignup from "./pages/DoctorSignup";

import "./App.css";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [user, setUser] = useState(null);

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [bookingDoctor, setBookingDoctor] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("medigharUser");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleAuthSuccess = (userData) => {
    localStorage.setItem("medigharUser", JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("medigharUser");
    setUser(null);
  };

  const openBooking = (doctor) => {
    setSelectedDoctor(null);
    setBookingDoctor(doctor);
    document.body.style.overflow = "hidden";
  };

  const closeBooking = () => {
    setBookingDoctor(null);
    document.body.style.overflow = "auto";
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setShowResults(true);
  };

  const closeResults = () => {
    setShowResults(false);
    setSearchQuery("");
  };

  const ProtectedRoute = ({ children }) =>
    user ? children : <Navigate to="/login" replace />;

  const PharmacistRoute = ({ children }) =>
    user?.role === "pharmacist" ? children : <Navigate to="/" replace />;

  const DoctorRoute = ({ children }) =>
    user?.role === "doctor" ? children : <Navigate to="/" replace />;

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50 relative">
        <Navbar user={user} onLogout={handleLogout} onSearch={handleSearch} />

        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Carousel autoPlay={4500} />
                  <div className="max-w-screen-xl mx-auto px-4 space-y-12">
                    <AnimatedSection>
                      <MedicineTypes />
                    </AnimatedSection>
                    <AnimatedSection>
                      <DoctorAdvice
                        setSelectedDoctor={setSelectedDoctor}
                        openBooking={openBooking}
                      />
                    </AnimatedSection>
                    <AnimatedSection>
                      <HealthCategories />
                    </AnimatedSection>
                    <AnimatedSection>
                      <MapSection />
                    </AnimatedSection>
                    <AnimatedSection>
                      <ContactSection user={user} />
                    </AnimatedSection>
                  </div>
                </>
              }
            />

            <Route
              path="/login"
              element={
                user ? (
                  <Navigate to="/" replace />
                ) : (
                  <Login onAuthSuccess={handleAuthSuccess} />
                )
              }
            />

            <Route path="/signup" element={<SignupChoice />} />
            <Route
              path="/signup/patient"
              element={<PatientSignup onAuthSuccess={handleAuthSuccess} />}
            />
            <Route
              path="/signup/pharmacist"
              element={<PharmacistSignup onAuthSuccess={handleAuthSuccess} />}
            />
            <Route
              path="/signup/doctor"
              element={<DoctorSignup onAuthSuccess={handleAuthSuccess} />}
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile user={user} onLogout={handleLogout} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <MyOrders user={user} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/pharmacy-orders"
              element={
                <PharmacistRoute>
                  <PharmacyOrdersAdmin user={user} />
                </PharmacistRoute>
              }
            />

            <Route
              path="/doctor/dashboard"
              element={
                <DoctorRoute>
                  <DoctorDashboard user={user} />
                </DoctorRoute>
              }
            />

            <Route path="/category/:id" element={<Category />} />
            <Route
              path="/category/:id/doctors"
              element={<DoctorsPage openBooking={openBooking} />}
            />
            <Route path="/pharmacy" element={<PharmacyPage />} />
          </Routes>
        </main>

        <Footer />
        <BackToTopButton />

        {showResults && (
          <div className="search-overlay">
            <div className="search-modal">
              <SearchResults
                query={searchQuery}
                onClose={closeResults}
                openBooking={openBooking}
                setSelectedDoctor={setSelectedDoctor}
              />
            </div>
          </div>
        )}

        {selectedDoctor && (
          <DoctorModal
            doctor={selectedDoctor}
            onClose={() => setSelectedDoctor(null)}
            openBooking={openBooking}
          />
        )}

        {bookingDoctor && (
          <BookingModal
            doctor={bookingDoctor}
            diseaseName=""
            onClose={closeBooking}
          />
        )}
      </div>
    </Router>
  );
}

export default App;
