import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import OfferBanner from "./components/OfferBanner";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MeetMentors from "./components/MeetMentors";
import TestimonialsPage from "./components/TestimonialsPage";
import Footer from "./components/Footer";
import MainsPrograms from "./components/MainsPrograms";
import ContactUs from "./components/ContactUs";
import EnrollPage from "./components/EnrollPage";
import Upsc from "./components/Upsc";
import Iitjee from "./components/Iitjee";
import Neet from "./components/Neet";

import PrivacyPolicy from './components/PrivacyPolicy';
import RefundPolicy from './components/RefundPolicy';
import TermsAndConditions from "./components/TermsAndConditions";


import AdminDashboard from './test/pages/AdminDashboard';
import StudentDashboard from './test/pages/StudentDashboard';
import TestAttempt from './test/pages/TestAttempt';
import TestResult from './test/pages/TestResult';
import Leaderboard from './test/pages/Leaderboard';
import Revision from './test/pages/Revision';
import TestPayment from './test/pages/TestPayment';
import ProtectedRoute from './test/components/ProtectedRoute';

// Auth utils
import { getUser, getToken } from "./utils/auth";

function AppContent() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  // Initialize authentication state on app start
  useEffect(() => {
    try {
      const token = getToken();
      const user = getUser();
      if (token && user) {
        setCurrentUser(user);
      } else {
        setCurrentUser(null);
      }
    } catch (error) {
      setCurrentUser(null);
      console.error("Auth initialization error:", error);
    } finally {
      setIsAuthLoading(false);
    }
  }, []);

  // Listen for logout in another tab
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === "token" && !e.newValue) {
        setCurrentUser(null);
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Show loading while auth initializes
  if (isAuthLoading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-purple-50 to-indigo-50 flex items-center justify-center z-50">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-4 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-lg font-semibold text-purple-700">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <OfferBanner />
      <Navbar currentUser={currentUser} setCurrentUser={setCurrentUser} />

      <main className="pt-16 sm:pt-18 md:pt-20 lg:pt-22 transition-all duration-500 ease-out">
        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <div className="fade-in">
                <HeroSection />
                <MeetMentors />
                <TestimonialsPage />
              </div>
            }
          />

          {/* Mains Programs */}
          <Route
            path="/mains-programs"
            element={
              <div className="fade-in">
                <MainsPrograms />
              </div>
            }
          />
          <Route
            path="/upsc/*"
            element={<Upsc />} />
          <Route
            path="/iitjee/*"
            element={<Iitjee />} />
          <Route
            path="/neet/*"
            element={<Neet />} />

          {/* Meet Mentors */}
          <Route
            path="/mentors"
            element={
              <div className="fade-in">
                <MeetMentors />
              </div>
            }
          />

          {/* Testimonials */}
          <Route
            path="/testimonials"
            element={
              <div className="fade-in">
                <TestimonialsPage />
              </div>
            }
          />

          {/* Contact Us */}
          <Route
            path="/contactus"
            element={
              <div className="fade-in">
                <ContactUs />
              </div>
            }
          />

          {/* Payment Page */}

          <Route path="/payment" element={<EnrollPage />} />

          {/* Fallback 404 */}
          <Route
            path="*"
            element={
              <div className="text-center py-20 text-xl">
                404 | Page Not Found
              </div>
            }
          />

          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route
            path="/terms-and-conditions"
            element={<TermsAndConditions />}
          />

          {/* routes of test project::
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/*"
            element={
              <ProtectedRoute requiredRole="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/test/:testId"
            element={
              <ProtectedRoute requiredRole="student">
                <TestAttempt />
              </ProtectedRoute>
            }
          />
          <Route
            path="/result/:attemptId"
            element={
              <ProtectedRoute requiredRole="student">
                <TestResult />
              </ProtectedRoute>
            }
          />
          <Route
            path="/leaderboard/:testId"
            element={
              <ProtectedRoute requiredRole="student">
                <Leaderboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/revision"
            element={
              <ProtectedRoute requiredRole="student">
                <Revision />
              </ProtectedRoute>
            }
          />
          <Route
            path="/test-payment"
            element={
              <ProtectedRoute requiredRole="student">
                <TestPayment />
              </ProtectedRoute>
            }
          /> */}
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default AppContent;
