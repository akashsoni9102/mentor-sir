import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MainsTraining from "./components/MainsTraining";
import MeetMentors from "./components/MeetMentors";
import TestimonialsPage from "./components/TestimonialsPage";
import Footer from "./components/Footer";
import MainsPrograms from "./components/MainsPrograms";
import ContactUs from "./components/ContactUs";

// Optional: auth utils for persistent login
import { getUser } from "./utils/auth";

// Component to handle redirect logic
function AppContent() {
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Load user from localStorage on app start
  useEffect(() => {
    const user = getUser();
    if (user) setCurrentUser(user);
  }, []);

  // Redirect to home on page reload (except for home page)
  useEffect(() => {
    const hasReloaded = sessionStorage.getItem('hasReloaded');
    
    if (!hasReloaded && location.pathname !== '/') {
      sessionStorage.setItem('hasReloaded', 'true');
      navigate('/', { replace: true });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [navigate, location.pathname]);

  return (
    <>
      <Navbar currentUser={currentUser} setCurrentUser={setCurrentUser} />

      {/* Main content wrapper with top padding to account for fixed navbar */}
      <main className="pt-16 sm:pt-18 md:pt-20 lg:pt-22 transition-all duration-500 ease-out">
        <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <div className="fade-in">
              <HeroSection />
              <MainsTraining />
              <MeetMentors />
              <TestimonialsPage />
            </div>
          }
        />

        {/* Mains Programs Page */}
        <Route path="/mains-programs" element={<div className="fade-in"><MainsPrograms /></div>} />

        {/* Meet Mentors Page */}
        <Route path="/mentors" element={<div className="fade-in"><MeetMentors /></div>} />

        {/* Testimonials Page */}
        <Route path="/testimonials" element={<div className="fade-in"><TestimonialsPage /></div>} />

        {/* Contact Us Page */}
        <Route path="/contactus" element={<div className="fade-in"><ContactUs /></div>} />

        {/* Fallback route (optional) */}
        <Route
          path="*"
          element={
            <div className="text-center py-20 text-xl">
              404 | Page Not Found
            </div>
          }
        />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
