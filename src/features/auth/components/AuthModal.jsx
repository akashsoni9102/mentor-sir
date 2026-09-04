import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, Sparkles, Users, UserCheck } from "lucide-react";
import StudentLoginForm from "./StudentLoginForm";
import MentorLoginForm from "./MentorLoginForm";
import StudentRegisterForm from "./StudentRegisterForm";
import MentorRegisterForm from "./MentorRegisterForm";
import EmailVerificationPending from "./EmailVerificationPending";
import OtpVerification from "./OtpVerification";
import { getDashboardPath } from "../auth.utils";

const AuthModal = ({ onClose, setCurrentUser, initialRole = "student", initialIsLogin = true }) => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(initialIsLogin);
  const [role, setRole] = useState(initialRole);
  const [showOtp, setShowOtp] = useState(false);
  // "pending": waiting-for-click screen with resend. "manual": paste-the-token
  // fallback (OtpVerification) for anyone whose emailed link won't open in
  // place (webview restrictions, wrong device, etc.) — lets them finish
  // verifying without ever leaving this modal.
  const [verificationView, setVerificationView] = useState("pending");
  const [otpEmail, setOtpEmail] = useState("");

  const flipRole = () => {
    setRole(role === "student" ? "mentor" : "student");
    // Optional: reset to login view when switching role? Keep as is.
  };

  const handleRegisterSuccess = (response) => {
    const email = response?.email || response?.user?.email || "";
    setOtpEmail(email);
    setVerificationView("pending");
    setShowOtp(true);
    // Don't show a message here - let EmailVerificationPending component show the message
  };

  // Fires when someone completes verification in-app (via the "paste it
  // here" fallback) instead of by clicking the emailed link. Mirrors what
  // EmailVerificationHandler does after a link-based verification: the
  // session is already stored and setCurrentUser already called by
  // OtpVerification itself, so this just closes the modal and sends them
  // to their dashboard.
  const handleVerifiedInApp = (user) => {
    onClose();
    navigate(getDashboardPath(user), { replace: true });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 overflow-auto">
      {!showOtp ? (
        <div className="relative w-full max-w-2xl perspective-1000">
          <div className="absolute inset-0 pointer-events-none">
            <Sparkles className="absolute top-4 right-8 w-6 h-6 text-purple-300 animate-pulse" />
            <Sparkles className="absolute bottom-4 left-8 w-8 h-8 text-indigo-300 animate-pulse delay-700" />
          </div>

          <div
            className={`relative w-full transition-all duration-700 ease-out transform-gpu
            ${role === "student" ? "rotate-y-0" : "rotate-y-180"}`}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* FRONT: Student */}
            <div
              className="backface-hidden bg-white rounded-2xl shadow-2xl border border-purple-100 overflow-hidden"
              style={{ backfaceVisibility: "hidden" }}
            >
              <CardContent
                isLogin={isLogin}
                setIsLogin={setIsLogin}
                role="student"
                onFlipRole={flipRole}
                onClose={onClose}
                onRegisterSuccess={handleRegisterSuccess}
                setCurrentUser={setCurrentUser}
              />
            </div>

            {/* BACK: Mentor */}
            <div
              className="absolute top-0 left-0 w-full backface-hidden bg-white rounded-2xl shadow-2xl border border-purple-100 overflow-hidden"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            >
              <CardContent
                isLogin={isLogin}
                setIsLogin={setIsLogin}
                role="mentor"
                onFlipRole={flipRole}
                onClose={onClose}
                onRegisterSuccess={handleRegisterSuccess}
                setCurrentUser={setCurrentUser}
              />
            </div>
          </div>
        </div>
      ) : verificationView === "manual" ? (
        <OtpVerification
          email={otpEmail}
          setCurrentUser={setCurrentUser}
          onVerify={handleVerifiedInApp}
          onCancel={() => setVerificationView("pending")}
        />
      ) : (
        <EmailVerificationPending
          email={otpEmail}
          onCancel={() => setShowOtp(false)}
          onManualEntry={() => setVerificationView("manual")}
        />
      )}
    </div>
  );
};

const CardContent = ({
  isLogin,
  setIsLogin,
  role,
  onFlipRole,
  onClose,
  onRegisterSuccess,
  setCurrentUser,
}) => {
  return (
    <>
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-gray-100 hover:bg-red-100 flex items-center justify-center transition hover:rotate-90"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="p-6 sm:p-8 md:p-10">
        <div className="flex justify-between items-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 border border-purple-200">
            {role === "student" ? (
              <Users className="w-4 h-4 text-purple-600" />
            ) : (
              <UserCheck className="w-4 h-4 text-purple-600" />
            )}
            <span className="font-semibold text-purple-700 capitalize">{role}</span>
          </div>
          <button
            onClick={onFlipRole}
            className="text-sm font-medium text-purple-600 hover:text-purple-800 underline decoration-purple-300"
          >
            Switch to {role === "student" ? "Mentor" : "Student"}
          </button>
        </div>

        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setIsLogin(true)}
            className={`text-lg font-bold pb-2 border-b-2 transition ${
              isLogin
                ? "border-purple-600 text-purple-700"
                : "border-transparent text-gray-400 hover:text-purple-400"
            }`}
            disabled={isLogin}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`text-lg font-bold pb-2 border-b-2 transition ${
              !isLogin
                ? "border-purple-600 text-purple-700"
                : "border-transparent text-gray-400 hover:text-purple-400"
            }`}
            disabled={!isLogin}
          >
            Register
          </button>
        </div>

        {isLogin ? (
          role === "student" ? (
            <StudentLoginForm setCurrentUser={setCurrentUser} onClose={onClose} />
          ) : (
            <MentorLoginForm setCurrentUser={setCurrentUser} onClose={onClose} />
          )
        ) : role === "student" ? (
          <StudentRegisterForm onSuccess={onRegisterSuccess} />
        ) : (
          <MentorRegisterForm onSuccess={onRegisterSuccess} />
        )}
      </div>
    </>
  );
};

export default AuthModal;