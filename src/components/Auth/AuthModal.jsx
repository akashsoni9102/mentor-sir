import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2"; // ✅ Import SweetAlert2
import { User, Mail, Lock, UserPlus, Sparkles } from "lucide-react";
import { setToken, setUser } from "../../utils/auth";
import { showLoginSuccess, showLoginError, showNetworkError, showRegistrationSuccess } from "../../utils/sweetAlertConfig";

const API_URL = import.meta.env.VITE_API_URL;

const AuthModal = ({ onClose, setCurrentUser }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [otpMode, setOtpMode] = useState(false);
  const [otp, setOtp] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    lastname: "",
    email: "",
    password: "",
  });

  const mainColor = "#9929EA"; // Brand color

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (otpMode) {
        const response = await axios.post(`${API_URL}/auth/verifyOtp`, {
          email: formData.email,
          otp,
        });

        await Swal.fire({
          title: "OTP Verification",
          text: response.data.msg,
          icon: response.data.success ? "success" : "error",
          confirmButtonColor: mainColor,
        });

        if (response.data.success) {
          setOtpMode(false);
          onClose();
        }
        return;
      }

      const url = isLogin
        ? `${API_URL}/auth/login`
        : `${API_URL}/auth/signup`;

      const data = isLogin
        ? { email: formData.email, password: formData.password }
        : formData;

      const response = await axios.post(url, data);

      // Enhanced SweetAlert2 with custom styling for login
      if (isLogin) {
        if (response.data.success) {
          // SUCCESS: Green tick with celebration 🎉
          await showLoginSuccess(response.data.msg || 'Login successful! Welcome back.');
        } else {
          // FAILURE: Red cross with shake animation ❌
          await showLoginError(response.data.msg || 'Invalid credentials. Please check your email and password.');
        }
      } else {
        // Registration alert with enhanced styling
        if (response.data.success) {
          await showRegistrationSuccess(response.data.msg || 'Account created successfully!');
        } else {
          await Swal.fire({
            title: "Registration Failed!",
            text: response.data.msg,
            icon: "error",
            confirmButtonColor: mainColor,
            background: 'linear-gradient(145deg, #ffffff 0%, #fef2f2 100%)',
            customClass: {
              popup: 'animate__animated animate__shakeX shadow-2xl border-2 border-red-200',
              title: 'text-red-800 font-bold text-xl',
              content: 'text-red-700 font-medium'
            }
          });
        }
      }

      if (!isLogin && response.data.msg.includes("OTP sent")) {
        setOtpMode(true);
      } else if (isLogin && response.data.token) {
        // Save token and user to localStorage
        setToken(response.data.token);
        setUser(response.data.user);

        // Update parent state
        setCurrentUser(response.data.user);

        onClose();
      }
    } catch (err) {
      // Enhanced error alert for network/server errors using utility function
      await showNetworkError(
        err.response?.data?.msg || 'Network error occurred. Please check your connection and try again.'
      );
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4 overflow-auto">
      <div className="relative overflow-hidden bg-white rounded-3xl shadow-2xl w-full max-w-md sm:max-w-lg p-6 sm:p-10
                      hover:bg-gradient-to-br hover:from-white hover:to-purple-50
                      hover:shadow-3xl transition-all duration-500 hover:scale-[1.02]
                      backdrop-blur-sm border border-gray-100 hover:border-purple-200">
        
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-4 -right-4 w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-purple-200 to-indigo-200 rounded-full opacity-20 blur-xl"></div>
          <div className="absolute -bottom-4 -left-4 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-tr from-indigo-200 to-purple-200 rounded-full opacity-15 blur-lg"></div>
          <div className="absolute top-1/2 right-8 w-8 h-8 bg-gradient-to-br from-purple-300 to-indigo-300 rounded-full opacity-10 blur-md"></div>
        </div>
        
        <div className="relative z-10">
          <h2
            className="text-2xl sm:text-3xl font-bold mb-6 text-center
                      bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent
                      leading-tight tracking-tight"
          >
            {otpMode ? "Verify OTP" : isLogin ? "Login" : "Register"}
          </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-6">
          {!isLogin && !otpMode && (
            <>
              {/* Header for Registration */}
              <div className="text-center mb-4 sm:mb-6">
                <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
                  <div className="p-2 sm:p-3 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 shadow-lg">
                    <UserPlus className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500 animate-pulse" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold 
                              bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent
                              leading-tight tracking-tight">
                  Join our UPSC preparation community
                </h3>
              </div>
              
              {/* Name Fields with RegisterForm styling */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
                    <User className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    placeholder="First Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4
                              text-sm sm:text-base
                              border border-gray-300 hover:border-purple-300 focus:border-purple-500
                              rounded-xl
                              focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
                              transition-all duration-300 hover:shadow-md focus:shadow-lg
                              bg-white hover:bg-purple-50/30 focus:bg-white"
                    required
                  />
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
                    <User className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
                  </div>
                  <input
                    type="text"
                    name="lastname"
                    placeholder="Last Name"
                    value={formData.lastname}
                    onChange={handleChange}
                    className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4
                              text-sm sm:text-base
                              border border-gray-300 hover:border-purple-300 focus:border-purple-500
                              rounded-xl
                              focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
                              transition-all duration-300 hover:shadow-md focus:shadow-lg
                              bg-white hover:bg-purple-50/30 focus:bg-white"
                    required
                  />
                </div>
              </div>
            </>
          )}

          {!otpMode && (
            <>
              {/* Email Field with RegisterForm styling */}
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4
                            text-sm sm:text-base
                            border border-gray-300 hover:border-purple-300 focus:border-purple-500
                            rounded-xl
                            focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
                            transition-all duration-300 hover:shadow-md focus:shadow-lg
                            bg-white hover:bg-purple-50/30 focus:bg-white"
                  required
                />
              </div>
              
              {/* Password Field with RegisterForm styling */}
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
                  <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
                </div>
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4
                            text-sm sm:text-base
                            border border-gray-300 hover:border-purple-300 focus:border-purple-500
                            rounded-xl
                            focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
                            transition-all duration-300 hover:shadow-md focus:shadow-lg
                            bg-white hover:bg-purple-50/30 focus:bg-white"
                  required
                />
              </div>
            </>
          )}

          {otpMode && (
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
                <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4
                          text-sm sm:text-base
                          border border-gray-300 hover:border-purple-300 focus:border-purple-500
                          rounded-xl
                          focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
                          transition-all duration-300 hover:shadow-md focus:shadow-lg
                          bg-white hover:bg-purple-50/30 focus:bg-white"
                required
              />
            </div>
          )}

          {/* Submit Button with RegisterForm styling */}
          <button
            type="submit"
            className="group relative overflow-hidden w-full
                      px-6 py-3 sm:py-4 rounded-xl font-bold
                      text-sm sm:text-base
                      text-white shadow-xl hover:shadow-2xl
                      transition-all duration-500 hover:scale-105 hover:-translate-y-1
                      bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600
                      hover:from-purple-700 hover:via-purple-800 hover:to-indigo-700
                      border-2 border-purple-500 hover:border-purple-400"
          >
            {/* Button shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                           -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            
            <span className="relative flex items-center justify-center gap-2 sm:gap-3">
              {otpMode ? (
                <Lock className="w-4 h-4 sm:w-5 sm:h-5 group-hover:animate-bounce" />
              ) : isLogin ? (
                <User className="w-4 h-4 sm:w-5 sm:h-5 group-hover:animate-bounce" />
              ) : (
                <UserPlus className="w-4 h-4 sm:w-5 sm:h-5 group-hover:animate-bounce" />
              )}
              {otpMode ? "Verify OTP" : isLogin ? "Login" : "Create Account"}
            </span>
          </button>
        </form>

          {!otpMode && (
            <p className="mt-4 text-center text-sm sm:text-base text-gray-600">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent 
                          hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 hover:underline"
              >
                {isLogin ? "Register" : "Login"}
              </button>
            </p>
          )}

          <button
            onClick={onClose}
            className="mt-4 w-full text-center text-red-500 underline text-sm hover:text-red-600 
                      transition-all duration-300 hover:text-red-700 hover:scale-105"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
