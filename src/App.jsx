import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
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
import "./App.css";

// 🆕 Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);

  // Search handling
  const handleSearch = (query) => {
    setSearchQuery(query);
    setShowResults(true);
  };

  const closeResults = () => {
    setShowResults(false);
    setSearchQuery("");
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50 relative">
        <Navbar onSearch={handleSearch} />

        <main className="flex-grow">
          <Routes>
            {/* 🏠 Home */}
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
                      <DoctorAdvice />
                    </AnimatedSection>

                    <AnimatedSection>
                      <HealthCategories />
                    </AnimatedSection>

                    <AnimatedSection>
                      <MapSection />
                    </AnimatedSection>

                    <AnimatedSection>
                      <ContactSection />
                    </AnimatedSection>
                  </div>
                </>
              }
            />

            {/* 🔑 Auth pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </main>

        <Footer />
        <BackToTopButton />

        {/* Search Results Modal */}
        {showResults && (
          <div className="search-overlay">
            <div className="search-modal">
              <button className="search-close" onClick={closeResults}>
                ✕
              </button>
              <SearchResults query={searchQuery} onClose={closeResults} />
            </div>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;
