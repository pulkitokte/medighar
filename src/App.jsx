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

import DoctorModal from "./components/DoctorModal";
import BookingModal from "./components/BookingModal";
import PharmacyRegister from "./pages/PharmacyRegister";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Category from "./pages/Category";

import MyOrders from "./pages/MyOrders";

import "./App.css";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [user, setUser] = useState(null);

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [bookingDoctor, setBookingDoctor] = useState(null);

  const openBooking = (doctor) => {
    setSelectedDoctor(null);
    setBookingDoctor(doctor);
    document.body.style.overflow = "hidden";
  };

  const closeBooking = () => {
    setBookingDoctor(null);
    document.body.style.overflow = "auto";
  };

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

  const handleSearch = (query) => {
    setSearchQuery(query);
    setShowResults(true);
  };

  const closeResults = () => {
    setShowResults(false);
    setSearchQuery("");
  };

  const ProtectedRoute = ({ children }) => {
    return user ? children : <Navigate to="/login" replace />;
  };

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

            <Route
              path="/signup"
              element={
                user ? (
                  <Navigate to="/" replace />
                ) : (
                  <Signup onAuthSuccess={handleAuthSuccess} />
                )
              }
            />

            <Route path="/category/:id" element={<Category />} />
            <Route path="/pharmacy" element={<PharmacyPage />} />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile user={user} onLogout={handleLogout} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/category/:id/doctors"
              element={<DoctorsPage openBooking={openBooking} />}
            />

            <Route path="/pharmacy-register" element={<PharmacyRegister />} />
            <Route path="/services" element={<ServicesPage />} />

            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <MyOrders user={user} />
                </ProtectedRoute>
              }
            />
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
