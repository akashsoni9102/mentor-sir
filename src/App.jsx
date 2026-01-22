import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import AppContent from "./AppContent";




function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;


// import React, { useEffect, useState } from "react";
// import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import HeroSection from "./components/HeroSection";
// import MainsTraining from "./components/MainsTraining";
// import MeetMentors from "./components/MeetMentors";
// import TestimonialsPage from "./components/TestimonialsPage";
// import Footer from "./components/Footer";
// import MainsPrograms from "./components/MainsPrograms";
// import ContactUs from "./components/ContactUs";

// // Auth utils for persistent login
// import { getUser, getToken, initializeAuth } from "./utils/auth";

// // Component to handle redirect logic
// function AppContent() {
//   const [currentUser, setCurrentUser] = useState(null);
//   const [isAuthLoading, setIsAuthLoading] = useState(true);
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Initialize authentication state on app start
//   useEffect(() => {
//     console.log('App initializing...');
    
//     try {
//       // Check for stored token and user
//       const token = getToken();
//       const user = getUser();
      
//       console.log('Stored token:', !!token);
//       console.log('Stored user:', !!user);
      
//       if (token && user) {
//         console.log('User found, setting current user:', user);
//         setCurrentUser(user);
//       } else {
//         console.log('No valid session found');
//         setCurrentUser(null);
//       }
//     } catch (error) {
//       console.error('Failed to initialize auth:', error);
//       setCurrentUser(null);
//     } finally {
//       setIsAuthLoading(false);
//     }
//   }, []);

//   // Optional: Add a listener for storage changes (when user logs out in another tab)
//   useEffect(() => {
//     const handleStorageChange = (e) => {
//       if (e.key === 'token' && !e.newValue) {
//         // Token was removed, user logged out
//         setCurrentUser(null);
//       }
//     };

//     window.addEventListener('storage', handleStorageChange);
//     return () => window.removeEventListener('storage', handleStorageChange);
//   }, []);

//   // Redirect to home on page reload (except for home page)
//   useEffect(() => {
//     const hasReloaded = sessionStorage.getItem('hasReloaded');
    
//     if (!hasReloaded && location.pathname !== '/') {
//       sessionStorage.setItem('hasReloaded', 'true');
//       navigate('/', { replace: true });
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   }, [navigate, location.pathname]);

//   // Show loading screen while initializing authentication
//   if (isAuthLoading) {
//     return (
//       <div className="fixed inset-0 bg-gradient-to-br from-purple-50 to-indigo-50 flex items-center justify-center z-50">
//         <div className="text-center">
//           <div className="w-12 h-12 mx-auto mb-4 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
//           <p className="text-lg font-semibold text-purple-700">Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <>
//       <Navbar currentUser={currentUser} setCurrentUser={setCurrentUser} />

//       {/* Main content wrapper with top padding to account for fixed navbar */}
//       <main className="pt-16 sm:pt-18 md:pt-20 lg:pt-22 transition-all duration-500 ease-out">
//         <Routes>
//         {/* Home Page */}
//         <Route
//           path="/"
//           element={
//             <div className="fade-in">
//               <HeroSection />
//               <MainsTraining />
//               <MeetMentors />
//               <TestimonialsPage />
//             </div>
//           }
//         />

//         {/* Mains Programs Page */}
//         <Route path="/mains-programs" element={<div className="fade-in"><MainsPrograms /></div>} />

//         {/* Meet Mentors Page */}
//         <Route path="/mentors" element={<div className="fade-in"><MeetMentors /></div>} />

//         {/* Testimonials Page */}
//         <Route path="/testimonials" element={<div className="fade-in"><TestimonialsPage /></div>} />

//         {/* Contact Us Page */}
//         <Route path="/contactus" element={<div className="fade-in"><ContactUs /></div>} />

//         {/* Fallback route (optional) */}
//         <Route
//           path="*"
//           element={
//             <div className="text-center py-20 text-xl">
//               404 | Page Not Found
//             </div>
//           }
//         />
//         </Routes>
//       </main>

//       <Footer />
//     </>
//   );
// }

// function App() {
//   return (
//     <Router>
//       <AppContent />
//     </Router>
//   );
// }

// export default App;
