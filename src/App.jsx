import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MainsTraining from "./components/MainsTraining";
import MeetMentors from "./components/MeetMentors";
import TestimonialsPage from "./components/TestimonialsPage";
import Footer from "./components/Footer";
import MainsPrograms from "./components/MainsPrograms";
import ContactUs from "./components/ContactUs"; // new page

function App() {
  return (
    <Router>
      <Navbar />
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

        {/* Call UPSC Expert Page */}
        <Route path="/contactus" element={<ContactUs />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
