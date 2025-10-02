import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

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

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  // Load user from localStorage on app start
  useEffect(() => {
    const user = getUser();
    if (user) setCurrentUser(user);
  }, []);

  return (
    <Router>
      <Navbar currentUser={currentUser} setCurrentUser={setCurrentUser} />

      {/* Main content wrapper with top padding to account for fixed navbar */}
      <main className="pt-16 sm:pt-18 md:pt-20 lg:pt-22">
        <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <MainsTraining />
              <MeetMentors />
              <TestimonialsPage />
            </>
          }
        />

        {/* Mains Programs Page */}
        <Route path="/mains-programs" element={<MainsPrograms />} />

        {/* Meet Mentors Page */}
        <Route path="/mentors" element={<MeetMentors />} />

        {/* Testimonials Page */}
        <Route path="/testimonials" element={<TestimonialsPage />} />

        {/* Contact Us Page */}
        <Route path="/contactus" element={<ContactUs />} />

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
    </Router>
  );
}

export default App;
