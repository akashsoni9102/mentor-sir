// import React, { useEffect, useState } from "react";
// import { Routes, Route, useLocation } from "react-router-dom";
// import HeroSection from "../components/HeroSection";
// import MeetMentors from "../components/MeetMentors/MeetMentors";
// import TestimonialsPage from "../components/TestimonialsPage";
// import MainsPrograms from "../components/MainsPrograms";
// import ContactUs from "../components/ContactUs";
// import EnrollPage from "../components/EnrollPage";
// import Upsc from "../components/Upsc";
// import Iitjee from "../components/Iitjee";
// import Neet from "../components/Neet";

// import Gs1 from "../data/upscdata/subjectsdata/Gs1";
// import Gs2 from "../data/upscdata/subjectsdata/Gs2";
// import Gs3 from "../data/upscdata/subjectsdata/Gs3";
// import Gs4 from "../data/upscdata/subjectsdata/Gs4";
// import Essay from "../data/upscdata/subjectsdata/Essay";
// import Csat from "../data/upscdata/subjectsdata/Csat";
// import CurrentAffairs from "../data/upscdata/subjectsdata/CurrentAffairs";

// import PrivacyPolicy from "../components/PrivacyPolicy";
// import RefundPolicy from "../components/RefundPolicy";
// import TermsAndConditions from "../components/TermsAndConditions";
// import Coachings from "../components/Coachings";
// import Subjects from "../components/Subjects";

// import AuthProtectedRoute from "../features/auth/components/AuthProtectedRoute";
// import EmailVerificationHandler from "../features/auth/components/EmailVerificationHandler";
// import StudentDashboardPage from "../features/student/pages/StudentDashboard";
// import MentorDashboardPage from "../features/mentor/pages/MentorDashboard";
// import {
//   ForgotPasswordForm,
//   ResetPasswordForm,
//   ChangePasswordForm,
// } from "../features/auth/components/PasswordForms";
// import MainLayout from "../layouts/MainLayout";

// // Auth utils
// import { getAuthSession } from "../features/auth/auth.utils";

// function AppContent() {
//   // const location = useLocation();  // removed: unused
//   const [currentUser, setCurrentUser] = useState(null);
//   const [isAuthLoading, setIsAuthLoading] = useState(true);
//   // Initialize authentication state on app start
//   useEffect(() => {
//     try {
//       const { token, user } = getAuthSession();
//       if (token && user) {
//         setCurrentUser(user);
//       } else {
//         setCurrentUser(null);
//       }
//     } catch (error) {
//       setCurrentUser(null);
//       console.error("Auth initialization error:", error);
//     } finally {
//       setIsAuthLoading(false);
//     }
//   }, []);

//   // Listen for logout in another tab
//   useEffect(() => {
//     const handleStorageChange = (e) => {
//       if (e.key === "accessToken" && !e.newValue) {
//         setCurrentUser(null);
//       }
//     };
//     window.addEventListener("storage", handleStorageChange);
//     return () => window.removeEventListener("storage", handleStorageChange);
//   }, []);

//   // Show loading while auth initializes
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

//   const routes = (
//     <Routes>
//       {/* Home Page — HeroSection already renders Meet Mentors and
//               Testimonials internally, in the correct section order, so
//               they are not repeated here. */}
//       <Route
//         path="/"
//         element={
//           <div className="fade-in">
//             <HeroSection />
//           </div>
//         }
//       />

//       {/* Mains Programs */}
//       <Route
//         path="/mains-programs"
//         element={
//           <div className="fade-in">
//             <MainsPrograms />
//           </div>
//         }
//       />
//       <Route path="/upsc/*" element={<Upsc />} />
//       <Route path="/upsc/subjects/gs1" element={<Gs1 />} />
//       <Route path="/upsc/subjects/gs2" element={<Gs2 />} />
//       <Route path="/upsc/subjects/gs3" element={<Gs3 />} />
//       <Route path="/upsc/subjects/gs4" element={<Gs4 />} />
//       <Route path="/upsc/subjects/essay" element={<Essay />} />
//       <Route path="/upsc/subjects/csat" element={<Csat />} />
//       <Route
//         path="/upsc/subjects/current-affairs"
//         element={<CurrentAffairs />}
//       />
//       {/* <Route path="/upsc/subjects/current-affairs/dipin-sir" element={<DipinSir />} /> */}
//       <Route path="/iitjee/*" element={<Iitjee />} />
//       <Route path="/neet/*" element={<Neet />} />

//       {/* Meet Mentors */}
//       <Route
//         path="/mentors"
//         element={
//           <div className="fade-in">
//             <MeetMentors />
//           </div>
//         }
//       />

//       {/* Testimonials */}
//       <Route
//         path="/testimonials"
//         element={
//           <div className="fade-in">
//             <TestimonialsPage />
//           </div>
//         }
//       />

//       {/* Coachings & Subjects (linked from Footer) */}
//       <Route
//         path="/coachings"
//         element={
//           <div className="fade-in">
//             <Coachings />
//           </div>
//         }
//       />
//       <Route
//         path="/subjects"
//         element={
//           <div className="fade-in">
//             <Subjects />
//           </div>
//         }
//       />

//       {/* Contact Us */}
//       <Route
//         path="/contactus"
//         element={
//           <div className="fade-in">
//             <ContactUs />
//           </div>
//         }
//       />

//       {/* Payment Page */}

//       <Route path="/payment" element={<EnrollPage />} />

//       {/* Student & Mentor dashboards (auth flow) */}
//       <Route
//         path="/student/*"
//         element={
//           <AuthProtectedRoute requiredRole="student">
//             <StudentDashboardPage />
//           </AuthProtectedRoute>
//         }
//       />
//       <Route
//         path="/mentor/*"
//         element={
//           <AuthProtectedRoute requiredRole="mentor">
//             <MentorDashboardPage />
//           </AuthProtectedRoute>
//         }
//       />

//       {/* Email Verification Handler */}
//       <Route
//         path="/verify-email"
//         element={<EmailVerificationHandler setCurrentUser={setCurrentUser} />}
//       />

//       <Route path="/forgot-password" element={<ForgotPasswordForm />} />
//       <Route path="/reset-password" element={<ResetPasswordForm />} />
//       <Route
//         path="/change-password"
//         element={
//           <AuthProtectedRoute>
//             <ChangePasswordForm />
//           </AuthProtectedRoute>
//         }
//       />

//       <Route path="/privacy-policy" element={<PrivacyPolicy />} />
//       <Route path="/refund-policy" element={<RefundPolicy />} />
//       <Route path="/terms-and-conditions" element={<TermsAndConditions />} />

//       {/* routes of test project::
//           <Route
//             path="/student/*"
//             element={
//               <ProtectedRoute requiredRole="student">
//                 <StudentDashboard />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/test/:testId"
//             element={
//               <ProtectedRoute requiredRole="student">
//                 <TestAttempt />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/result/:attemptId"
//             element={
//               <ProtectedRoute requiredRole="student">
//                 <TestResult />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/leaderboard/:testId"
//             element={
//               <ProtectedRoute requiredRole="student">
//                 <Leaderboard />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/revision"
//             element={
//               <ProtectedRoute requiredRole="student">
//                 <Revision />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/test-payment"
//             element={
//               <ProtectedRoute requiredRole="student">
//                 <TestPayment />
//               </ProtectedRoute>
//             }
//           /> */}

//       {/* Fallback 404 */}
//       <Route
//         path="*"
//         element={
//           <div className="text-center py-20 text-xl">404 | Page Not Found</div>
//         }
//       />
//     </Routes>
//   );

//   return (
//     <MainLayout currentUser={currentUser} setCurrentUser={setCurrentUser}>
//       {routes}
//     </MainLayout>
//   );
// }

// export default AppContent;

import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import MeetMentors from "../components/MeetMentors/MeetMentors";
import TestimonialsPage from "../components/TestimonialsPage";
import MainsPrograms from "../components/MainsPrograms";
import ContactUs from "../components/ContactUs";
import EnrollPage from "../components/EnrollPage";
import Upsc from "../components/Upsc";
import Iitjee from "../components/Iitjee";
import Neet from "../components/Neet";

import Gs1 from "../data/upscdata/subjectsdata/Gs1";
import Gs2 from "../data/upscdata/subjectsdata/Gs2";
import Gs3 from "../data/upscdata/subjectsdata/Gs3";
import Gs4 from "../data/upscdata/subjectsdata/Gs4";
import Essay from "../data/upscdata/subjectsdata/Essay";
import Csat from "../data/upscdata/subjectsdata/Csat";
import CurrentAffairs from "../data/upscdata/subjectsdata/CurrentAffairs";

import PrivacyPolicy from "../components/PrivacyPolicy";
import RefundPolicy from "../components/RefundPolicy";
import TermsAndConditions from "../components/TermsAndConditions";
import Coachings from "../components/Coachings";
import Subjects from "../components/Subjects";

import AuthProtectedRoute from "../features/auth/components/AuthProtectedRoute";
import EmailVerificationHandler from "../features/auth/components/EmailVerificationHandler";
import StudentDashboardPage from "../features/student/pages/StudentDashboard";
import MentorDashboardPage from "../features/mentor/pages/MentorDashboard";
import {
  ForgotPasswordForm,
  ResetPasswordForm,
  ChangePasswordForm,
} from "../features/auth/components/PasswordForms";
import MainLayout from "../layouts/MainLayout";
import useMentorActions from "../hooks/useMentorActions";

// Auth utils
import { getAuthSession } from "../features/auth/auth.utils";

function AppContent() {
  // const location = useLocation();  // removed: unused
  const mentorActions = useMentorActions();
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  // Initialize authentication state on app start
  useEffect(() => {
    try {
      const { token, user } = getAuthSession();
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
      if (e.key === "accessToken" && !e.newValue) {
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

  const routes = (
    <Routes>
      {/* Home Page — HeroSection already renders Meet Mentors and
              Testimonials internally, in the correct section order, so
              they are not repeated here. */}
      <Route
        path="/"
        element={
          <div className="fade-in">
            <HeroSection />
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
      <Route path="/upsc/*" element={<Upsc />} />
      <Route path="/upsc/subjects/gs1" element={<Gs1 />} />
      <Route path="/upsc/subjects/gs2" element={<Gs2 />} />
      <Route path="/upsc/subjects/gs3" element={<Gs3 />} />
      <Route path="/upsc/subjects/gs4" element={<Gs4 />} />
      <Route path="/upsc/subjects/essay" element={<Essay />} />
      <Route path="/upsc/subjects/csat" element={<Csat />} />
      <Route
        path="/upsc/subjects/current-affairs"
        element={<CurrentAffairs />}
      />
      {/* <Route path="/upsc/subjects/current-affairs/dipin-sir" element={<DipinSir />} /> */}
      <Route path="/iitjee/*" element={<Iitjee />} />
      <Route path="/neet/*" element={<Neet />} />

      {/* Meet Mentors */}
      <Route
        path="/mentors"
        element={
          <div className="fade-in">
            <MeetMentors {...mentorActions} />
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

      {/* Coachings & Subjects (linked from Footer) */}
      <Route
        path="/coachings"
        element={
          <div className="fade-in">
            <Coachings />
          </div>
        }
      />
      <Route
        path="/subjects"
        element={
          <div className="fade-in">
            <Subjects />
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

      {/* Student & Mentor dashboards (auth flow) */}
      <Route
        path="/student/*"
        element={
          <AuthProtectedRoute requiredRole="student">
            <StudentDashboardPage />
          </AuthProtectedRoute>
        }
      />
      <Route
        path="/mentor/*"
        element={
          <AuthProtectedRoute requiredRole="mentor">
            <MentorDashboardPage />
          </AuthProtectedRoute>
        }
      />

      {/* Email Verification Handler */}
      <Route
        path="/verify-email"
        element={<EmailVerificationHandler setCurrentUser={setCurrentUser} />}
      />

      <Route path="/forgot-password" element={<ForgotPasswordForm />} />
      <Route path="/reset-password" element={<ResetPasswordForm />} />
      <Route
        path="/change-password"
        element={
          <AuthProtectedRoute>
            <ChangePasswordForm />
          </AuthProtectedRoute>
        }
      />

      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/refund-policy" element={<RefundPolicy />} />
      <Route path="/terms-and-conditions" element={<TermsAndConditions />} />

      {/* routes of test project::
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

      {/* Fallback 404 */}
      <Route
        path="*"
        element={
          <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
            <div className="w-20 h-20 rounded-full bg-purple-100 flex items-center justify-center mb-6">
              <span className="text-4xl font-black text-purple-600">404</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h1>
            <p className="text-gray-500 mb-6 max-w-sm">
              The page you are looking for doesn&apos;t exist or has been moved.
            </p>
            <a
              href="/"
              className="px-6 py-3 bg-purple-600 text-white rounded-full font-semibold hover:bg-purple-700 transition-colors"
            >
              Go to Home
            </a>
          </div>
        }
      />
    </Routes>
  );

  return (
    <MainLayout currentUser={currentUser} setCurrentUser={setCurrentUser}>
      {routes}
    </MainLayout>
  );
}

export default AppContent;
