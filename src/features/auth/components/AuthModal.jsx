import React, { useState } from "react";
import { X, Sparkles, Users, UserCheck } from "lucide-react";
import Swal from "sweetalert2";
import StudentLoginForm from "./StudentLoginForm";
import MentorLoginForm from "./MentorLoginForm";
import StudentRegisterForm from "./StudentRegisterForm";
import MentorRegisterForm from "./MentorRegisterForm";
import EmailVerificationPending from "./EmailVerificationPending";

const AuthModal = ({
  onClose,
  setCurrentUser,
  initialRole = "student",
  initialIsLogin = true,
}) => {
  const [isLogin, setIsLogin] = useState(initialIsLogin);
  const [role, setRole] = useState(initialRole);
  const [showOtp, setShowOtp] = useState(false);
  const [otpEmail, setOtpEmail] = useState("");

  const flipRole = () => {
    setRole(role === "student" ? "mentor" : "student");
    // Optional: reset to login view when switching role? Keep as is.
  };

  const handleRegisterSuccess = (response) => {
    const email = response?.email || response?.user?.email || "";
    setOtpEmail(email);
    setShowOtp(true);
    // Don't show a message here - let EmailVerificationPending component show the message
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
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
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
      ) : (
        <EmailVerificationPending
          email={otpEmail}
          onCancel={() => setShowOtp(false)}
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
            <span className="font-semibold text-purple-700 capitalize">
              {role}
            </span>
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
            <StudentLoginForm
              setCurrentUser={setCurrentUser}
              onClose={onClose}
            />
          ) : (
            <MentorLoginForm
              setCurrentUser={setCurrentUser}
              onClose={onClose}
            />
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

// import React, { useState } from "react";
// import { X, Sparkles, Users, UserCheck } from "lucide-react";
// import Swal from "sweetalert2";
// import StudentLoginForm from "./StudentLoginForm";
// import MentorLoginForm from "./MentorLoginForm";
// import StudentRegisterForm from "./StudentRegisterForm";
// import MentorRegisterForm from "./MentorRegisterForm";
// import EmailVerificationPending from "./EmailVerificationPending";

// const AuthModal = ({ onClose, setCurrentUser, initialRole = "student", initialIsLogin = true }) => {
//   const [isLogin, setIsLogin] = useState(initialIsLogin);
//   const [role, setRole] = useState(initialRole);
//   const [showOtp, setShowOtp] = useState(false);
//   const [otpEmail, setOtpEmail] = useState("");

//   const flipRole = () => {
//     setRole(role === "student" ? "mentor" : "student");
//     // Optional: reset to login view when switching role? Keep as is.
//   };

//   const handleRegisterSuccess = (response) => {
//     const email = response?.email || response?.user?.email || "";
//     setOtpEmail(email);
//     setShowOtp(true);
//     // Don't show a message here - let EmailVerificationPending component show the message
//   };

//   return (
//     <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 overflow-auto">
//       {!showOtp ? (
//         <div className="relative w-full max-w-2xl perspective-1000">
//           <div className="absolute inset-0 pointer-events-none">
//             <Sparkles className="absolute top-4 right-8 w-6 h-6 text-purple-300 animate-pulse" />
//             <Sparkles className="absolute bottom-4 left-8 w-8 h-8 text-indigo-300 animate-pulse delay-700" />
//           </div>

//           <div
//             className={`relative w-full transition-all duration-700 ease-out transform-gpu
//             ${role === "student" ? "rotate-y-0" : "rotate-y-180"}`}
//             style={{ transformStyle: "preserve-3d" }}
//           >
//             {/* FRONT: Student */}
//             <div
//               className="backface-hidden bg-white rounded-2xl shadow-2xl border border-purple-100 overflow-hidden"
//               style={{ backfaceVisibility: "hidden" }}
//             >
//               <CardContent
//                 isLogin={isLogin}
//                 setIsLogin={setIsLogin}
//                 role="student"
//                 onFlipRole={flipRole}
//                 onClose={onClose}
//                 onRegisterSuccess={handleRegisterSuccess}
//                 setCurrentUser={setCurrentUser}
//               />
//             </div>

//             {/* BACK: Mentor */}
//             <div
//               className="absolute top-0 left-0 w-full backface-hidden bg-white rounded-2xl shadow-2xl border border-purple-100 overflow-hidden"
//               style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
//             >
//               <CardContent
//                 isLogin={isLogin}
//                 setIsLogin={setIsLogin}
//                 role="mentor"
//                 onFlipRole={flipRole}
//                 onClose={onClose}
//                 onRegisterSuccess={handleRegisterSuccess}
//                 setCurrentUser={setCurrentUser}
//               />
//             </div>
//           </div>
//         </div>
//       ) : (
//         <EmailVerificationPending
//           email={otpEmail}
//           onCancel={() => setShowOtp(false)}
//         />
//       )}
//     </div>
//   );
// };

// const CardContent = ({
//   isLogin,
//   setIsLogin,
//   role,
//   onFlipRole,
//   onClose,
//   onRegisterSuccess,
//   setCurrentUser,
// }) => {
//   return (
//     <>
//       <button
//         onClick={onClose}
//         className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-gray-100 hover:bg-red-100 flex items-center justify-center transition hover:rotate-90"
//       >
//         <X className="w-5 h-5" />
//       </button>

//       <div className="p-6 sm:p-8 md:p-10">
//         <div className="flex justify-between items-center mb-6">
//           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 border border-purple-200">
//             {role === "student" ? (
//               <Users className="w-4 h-4 text-purple-600" />
//             ) : (
//               <UserCheck className="w-4 h-4 text-purple-600" />
//             )}
//             <span className="font-semibold text-purple-700 capitalize">{role}</span>
//           </div>
//           <button
//             onClick={onFlipRole}
//             className="text-sm font-medium text-purple-600 hover:text-purple-800 underline decoration-purple-300"
//           >
//             Switch to {role === "student" ? "Mentor" : "Student"}
//           </button>
//         </div>

//         <div className="flex justify-center gap-4 mb-8">
//           <button
//             onClick={() => setIsLogin(true)}
//             className={`text-lg font-bold pb-2 border-b-2 transition ${
//               isLogin
//                 ? "border-purple-600 text-purple-700"
//                 : "border-transparent text-gray-400 hover:text-purple-400"
//             }`}
//             disabled={isLogin}
//           >
//             Login
//           </button>
//           <button
//             onClick={() => setIsLogin(false)}
//             className={`text-lg font-bold pb-2 border-b-2 transition ${
//               !isLogin
//                 ? "border-purple-600 text-purple-700"
//                 : "border-transparent text-gray-400 hover:text-purple-400"
//             }`}
//             disabled={!isLogin}
//           >
//             Register
//           </button>
//         </div>

//         {isLogin ? (
//           role === "student" ? (
//             <StudentLoginForm setCurrentUser={setCurrentUser} onClose={onClose} />
//           ) : (
//             <MentorLoginForm setCurrentUser={setCurrentUser} onClose={onClose} />
//           )
//         ) : role === "student" ? (
//           <StudentRegisterForm onSuccess={onRegisterSuccess} />
//         ) : (
//           <MentorRegisterForm onSuccess={onRegisterSuccess} />
//         )}
//       </div>
//     </>
//   );
// };

// export default AuthModal;

// // import React, { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { Mail, Lock, Sparkles, User, Loader2, X } from "lucide-react";
// // import { completeAuthSession, getDashboardPath } from "../../utils/auth";
// // import { showLoginSuccess, showLoginError, showNetworkError } from "../../utils/sweetAlertConfig";
// // import RegisterForm from "./RegisterForm";
// // import Swal from "sweetalert2";

// // const AuthModal = ({ onClose, setCurrentUser }) => {
// //   const navigate = useNavigate();
// //   const [isLogin, setIsLogin] = useState(true);
// //   const [otpMode, setOtpMode] = useState(false);
// //   const [otp, setOtp] = useState("");
// //   const [otpEmail, setOtpEmail] = useState("");
// //   const [formData, setFormData] = useState({ email: "", password: "" });
// //   const mainColor = "#9929EA";

// //   const handleChange = (e) =>
// //     setFormData({ ...formData, [e.target.name]: e.target.value.trim() });

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       // OTP verification
// //       if (otpMode) {
// //         const response = await authService.verifyOTP({ email: otpEmail, otp: otp.trim() });
// //         if (response.token && response.user) {
// //           const normalizedUser = response.user;

// //           setToken(response.token);
// //           setUser(normalizedUser);
// //           setCurrentUser(normalizedUser);
// //           setOtpMode(false);
// //           setOtp("");
// //           await Swal.fire({
// //             title: "OTP Verified! ✅",
// //             text: response.message || "Account verified successfully",
// //             icon: "success",
// //             confirmButtonColor: mainColor,
// //           });
// //           onClose();
// //           if (normalizedUser.role === "student") navigate("/student");
// //         } else {
// //           await Swal.fire({
// //             title: "OTP Verification Failed ❌",
// //             text: response.message || "Invalid OTP",
// //             icon: "error",
// //             confirmButtonColor: mainColor,
// //           });
// //         }
// //         return;
// //       }

// //       // Login mode
// //       if (isLogin) {
// //         const response = await authService.login(formData);
// //         if (response.success && response.token) {
// //           const normalizedUser = response.user;

// //           setToken(response.token);
// //           setUser(normalizedUser);
// //           setCurrentUser(normalizedUser);
// //           await showLoginSuccess(response.message || "Login successful!");
// //           onClose();
// //           if (normalizedUser.role === "student") navigate("/student");
// //         } else {
// //           await showLoginError(response.message || "Invalid credentials.");
// //         }
// //       }
// //     } catch (err) {
// //       console.error(err);
// //       await showNetworkError(err.message || "Something went wrong.");
// //     }
// //   };

// //   return (
// //     <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4 overflow-auto">
// //       <div className="relative w-full max-w-lg sm:max-w-xl md:max-w-2xl">
// //         {/* Background Decorative Elements */}
// //         <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
// //           {/* Floating sparkles */}
// //           <div className="absolute top-4 right-8 animate-pulse delay-300">
// //             <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-purple-300 opacity-40" />
// //           </div>
// //           <div className="absolute bottom-4 left-8 animate-pulse delay-700">
// //             <Sparkles className="w-7 h-7 sm:w-9 sm:h-9 text-indigo-300 opacity-50" />
// //           </div>
// //           {/* Gradient orbs */}
// //           <div className="absolute top-0 left-0 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-gradient-to-br from-purple-200 to-indigo-200 rounded-full opacity-10 blur-2xl animate-pulse"></div>
// //         </div>

// //         {/* Main Card */}
// //         <div className="group relative overflow-hidden
// //                       bg-white hover:bg-gradient-to-br hover:from-white hover:to-purple-50
// //                       rounded-2xl lg:rounded-3xl
// //                       shadow-2xl hover:shadow-3xl
// //                       p-6 sm:p-8 md:p-10 lg:p-12
// //                       transition-all duration-500
// //                       border border-gray-100 hover:border-purple-200
// //                       backdrop-blur-sm">

// //           {/* Card shine effect */}
// //           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent
// //                          -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

// //           {/* Close Button */}
// //           <button
// //             onClick={onClose}
// //             className="absolute top-4 right-4 sm:top-6 sm:right-6
// //                      w-8 h-8 sm:w-10 sm:h-10
// //                      flex items-center justify-center
// //                      rounded-full
// //                      bg-gray-100 hover:bg-red-100
// //                      text-gray-600 hover:text-red-600
// //                      transition-all duration-300
// //                      hover:scale-110 hover:rotate-90
// //                      z-10"
// //           >
// //             <X className="w-5 h-5" />
// //           </button>

// //           {/* Section Badge */}
// //           <div className="flex justify-center mb-6">
// //             <div className="inline-flex items-center gap-2
// //                            bg-gradient-to-r from-purple-100 to-indigo-100
// //                            px-4 sm:px-6 md:px-8
// //                            py-2 sm:py-3
// //                            rounded-full border border-purple-200
// //                            shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
// //               {otpMode ? (
// //                 <>
// //                   <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
// //                   <span className="text-sm sm:text-base font-semibold text-purple-700">
// //                     Verify Your Email
// //                   </span>
// //                   <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
// //                 </>
// //               ) : isLogin ? (
// //                 <>
// //                   <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
// //                   <span className="text-sm sm:text-base font-semibold text-purple-700">
// //                     Welcome Back
// //                   </span>
// //                   <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
// //                 </>
// //               ) : (
// //                 <>
// //                   <User className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
// //                   <span className="text-sm sm:text-base font-semibold text-purple-700">
// //                     Create Account
// //                   </span>
// //                   <User className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
// //                 </>
// //               )}
// //             </div>
// //           </div>

// //           {/* Main Heading */}
// //           <h2 className="text-center
// //                         text-2xl sm:text-3xl md:text-4xl lg:text-5xl
// //                         font-bold
// //                         mb-8 sm:mb-10 md:mb-12
// //                         bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent
// //                         leading-tight tracking-tight">
// //             {otpMode ? "Verify OTP" : isLogin ? "Login to Your Account" : "Create New Account"}
// //           </h2>

// //         {/* Registration Form */}
// //         {!isLogin && !otpMode && (
// //           <RegisterForm
// //             onSuccess={() => setIsLogin(true)}
// //             onSwitchToLogin={() => setIsLogin(true)}
// //             setCurrentUser={setCurrentUser}
// //             setOtpMode={setOtpMode}
// //             setOtpEmail={setOtpEmail}
// //           />
// //         )}

// //         {/* Login / OTP Form */}
// //         {(isLogin || otpMode) && (
// //           <form onSubmit={handleSubmit} className="space-y-6">
// //             {!otpMode && (
// //               <>
// //                 {/* Email Input */}
// //                 <div className="relative group">
// //                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
// //                     <Mail className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
// //                   </div>
// //                   <input
// //                     type="email"
// //                     name="email"
// //                     placeholder="Your Email Address"
// //                     value={formData.email}
// //                     onChange={handleChange}
// //                     required
// //                     className="w-full
// //                              pl-12 pr-4 py-3
// //                              text-base
// //                              border border-gray-300 hover:border-purple-300 focus:border-purple-500
// //                              rounded-xl
// //                              focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
// //                              transition-all duration-300 hover:shadow-md focus:shadow-lg
// //                              bg-white hover:bg-purple-50/30 focus:bg-white"
// //                   />
// //                 </div>

// //                 {/* Password Input */}
// //                 <div className="relative group">
// //                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
// //                     <Lock className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
// //                   </div>
// //                   <input
// //                     type="password"
// //                     name="password"
// //                     placeholder="Your Password"
// //                     value={formData.password}
// //                     onChange={handleChange}
// //                     required
// //                     className="w-full
// //                              pl-12 pr-4 py-3
// //                              text-base
// //                              border border-gray-300 hover:border-purple-300 focus:border-purple-500
// //                              rounded-xl
// //                              focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
// //                              transition-all duration-300 hover:shadow-md focus:shadow-lg
// //                              bg-white hover:bg-purple-50/30 focus:bg-white"
// //                   />
// //                 </div>
// //               </>
// //             )}

// //             {otpMode && (
// //               <div className="space-y-4">
// //                 <p className="text-center text-purple-700 font-medium text-base">
// //                   Enter OTP sent to <span className="font-bold">{otpEmail}</span>
// //                 </p>
// //                 <div className="relative group">
// //                   <input
// //                     type="text"
// //                     placeholder="Enter 6-digit OTP"
// //                     value={otp}
// //                     onChange={(e) => setOtp(e.target.value.trim())}
// //                     className="w-full
// //                              pl-4 pr-4 py-3
// //                              text-base text-center tracking-widest
// //                              border border-gray-300 hover:border-purple-300 focus:border-purple-500
// //                              rounded-xl
// //                              focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
// //                              transition-all duration-300 hover:shadow-md focus:shadow-lg
// //                              bg-white hover:bg-purple-50/30 focus:bg-white"
// //                     maxLength="6"
// //                     pattern="[0-9]{6}"
// //                     required
// //                   />
// //                 </div>
// //               </div>
// //             )}

// //             {/* Submit Button */}
// //             <button
// //               type="submit"
// //               className="group relative overflow-hidden w-full
// //                         px-6 py-3
// //                         rounded-xl
// //                         font-bold text-base
// //                         text-white shadow-xl hover:shadow-2xl
// //                         transition-all duration-500 hover:scale-105 hover:-translate-y-1
// //                         bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600
// //                         hover:from-purple-700 hover:via-purple-800 hover:to-indigo-700
// //                         border-2 border-purple-500 hover:border-purple-400"
// //             >
// //               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent
// //                              -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

// //               <span className="relative flex items-center justify-center gap-3">
// //                 {otpMode ? (
// //                   <>
// //                     <Mail className="w-5 h-5 group-hover:animate-bounce" />
// //                     Verify OTP
// //                   </>
// //                 ) : (
// //                   <>
// //                     <Lock className="w-5 h-5 group-hover:animate-bounce" />
// //                     Login
// //                   </>
// //                 )}
// //               </span>
// //             </button>

// //           </form>
// //         )}

// //           {/* Footer Message */}
// //           <div className="text-center mt-8 space-y-4">
// //             <p className="text-gray-600 text-base font-medium">
// //               {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
// //               <button
// //                 onClick={() => setIsLogin(!isLogin)}
// //                 className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent hover:underline transition-all duration-300"
// //               >
// //                 {isLogin ? "Register Now" : "Login Here"}
// //               </button>
// //             </p>

// //             {otpMode && (
// //               <div className="inline-flex items-center gap-2
// //                              bg-gradient-to-r from-blue-100 to-indigo-100
// //                              px-4 py-2
// //                              rounded-full border border-blue-200
// //                              shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
// //                 <span className="text-sm font-semibold text-blue-700">
// //                   Check your email for the OTP code
// //                 </span>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default AuthModal;
