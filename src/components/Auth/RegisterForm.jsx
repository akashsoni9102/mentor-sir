import React, { useState } from "react";
import Swal from "sweetalert2"; // ✅ Import SweetAlert2
import { User, Mail, Lock, UserPlus, Sparkles } from "lucide-react";
import { authService } from "./AuthService";
import { setToken, setUser } from "../../utils/auth";
import { showRegistrationSuccess, showNetworkError } from "../../utils/sweetAlertConfig";

const RegisterForm = ({ onSuccess, onSwitchToLogin, setCurrentUser, setOtpMode, setOtpEmail }) => {
  const [formData, setFormData] = useState({
    name: "",
    lastname: "",
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      console.log('Submitting registration:', { ...formData, password: '***' });
      const response = await authService.signup(formData);
      console.log('Registration response:', response);

      if (response.success) {
        // Check if OTP verification is required
        if (response.requiresOtp || (response.message && response.message.includes("OTP sent"))) {
          console.log('OTP required, switching to OTP mode');
          
          // Show OTP sent message
          await Swal.fire({
            title: "OTP Sent! ✅",
            text: response.message || "Please check your email for the OTP code.",
            icon: "info",
            confirmButtonColor: "#9929EA",
            background: 'linear-gradient(145deg, #ffffff 0%, #f0f9ff 100%)',
            customClass: {
              popup: 'animate__animated animate__fadeIn shadow-2xl border-2 border-blue-200',
              title: 'text-blue-800 font-bold text-xl',
              content: 'text-blue-700 font-medium'
            }
          });
          
          // Switch to OTP mode
          if (setOtpMode && setOtpEmail) {
            setOtpMode(true);
            setOtpEmail(formData.email);
          }
        } else {
          // Direct registration success - show success and handle token
          await showRegistrationSuccess(response.message || "Account created successfully!");
          
          if (response.data.token && response.data.user) {
            // Save token and user to localStorage
            setToken(response.data.token);
            setUser(response.data.user);

            // Update parent state if callback provided
            if (setCurrentUser) {
              setCurrentUser(response.data.user);
            }

            // Close modal
            onSuccess();
          } else {
            // Registration successful but no immediate login
            // Switch to login form
            if (onSwitchToLogin) {
              onSwitchToLogin();
            } else {
              onSuccess();
            }
          }
        }
      } else {
        // Show error for unsuccessful registration
        console.error('Registration failed:', response.message);
        await Swal.fire({
          title: "Registration Failed!",
          text: response.message || "Registration failed. Please try again.",
          icon: "error",
          confirmButtonColor: "#9929EA",
          background: 'linear-gradient(145deg, #ffffff 0%, #fef2f2 100%)',
          customClass: {
            popup: 'animate__animated animate__shakeX shadow-2xl border-2 border-red-200',
            title: 'text-red-800 font-bold text-xl',
            content: 'text-red-700 font-medium'
          }
        });
      }
    } catch (error) {
      // Enhanced error alert for network/server errors
      await showNetworkError(
        error.message || 'Registration failed. Please check your connection and try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative overflow-hidden w-full max-w-sm sm:max-w-md md:max-w-lg mx-auto">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-4 -right-4 w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-purple-200 to-indigo-200 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute -bottom-4 -left-4 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-tr from-indigo-200 to-purple-200 rounded-full opacity-15 blur-lg"></div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="relative z-10 flex flex-col gap-4 sm:gap-6 w-full 
                   p-6 sm:p-8 md:p-10
                   bg-white hover:bg-gradient-to-br hover:from-white hover:to-purple-50
                   rounded-2xl lg:rounded-3xl shadow-xl hover:shadow-2xl
                   border border-gray-100 hover:border-purple-200
                   transition-all duration-500 hover:scale-105
                   backdrop-blur-sm"
      >
        {/* Header */}
        <div className="text-center mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
            <div className="p-2 sm:p-3 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 shadow-lg">
              <UserPlus className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500 animate-pulse" />
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold 
                        bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent
                        leading-tight tracking-tight">
            Create Account
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2">
            Join our UPSC preparation community
          </p>
        </div>

        {/* Name Fields */}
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

        {/* Email Field */}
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

        {/* Password Field */}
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

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="group relative overflow-hidden w-full
                    px-6 py-3 sm:py-4 rounded-xl font-bold
                    text-sm sm:text-base
                    text-white shadow-xl hover:shadow-2xl
                    transition-all duration-500 hover:scale-105 hover:-translate-y-1
                    bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600
                    hover:from-purple-700 hover:via-purple-800 hover:to-indigo-700
                    border-2 border-purple-500 hover:border-purple-400
                    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:translate-y-0"
        >
          {/* Button shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                         -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          
          <span className="relative flex items-center justify-center gap-2 sm:gap-3">
            {isLoading ? (
              <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <UserPlus className="w-4 h-4 sm:w-5 sm:h-5 group-hover:animate-bounce" />
            )}
            {isLoading ? "Creating Account..." : "Create Account"}
          </span>
        </button>

        {/* Footer */}
        <p className="text-xs sm:text-sm text-gray-600 text-center mt-2 sm:mt-4">
          Already have an account?{" "}
          <span 
            onClick={onSwitchToLogin}
            className="font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent 
                       cursor-pointer hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 hover:underline"
          >
            Sign In
          </span>
        </p>
      </form>
    </div>
  );
};

export default RegisterForm;
