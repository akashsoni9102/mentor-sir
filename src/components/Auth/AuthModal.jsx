import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2"; // ✅ Import SweetAlert2
import { User, Mail, Lock, UserPlus, Sparkles } from "lucide-react";
import { setToken, setUser } from "../../utils/auth";
import { showLoginSuccess, showLoginError, showNetworkError, showRegistrationSuccess } from "../../utils/sweetAlertConfig";
import { authService } from "./AuthService";
import RegisterForm from "./RegisterForm";

const API_URL = import.meta.env.VITE_API_URL;


const AuthModal = ({ onClose, setCurrentUser }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [otpMode, setOtpMode] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpEmail, setOtpEmail] = useState("");
  const [formData, setFormData] = useState({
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
        console.log('Verifying OTP for:', otpEmail || formData.email, 'OTP:', otp);
        
        try {
          // Try AuthService first
          const response = await authService.verifyOTP(otpEmail || formData.email, otp);
          console.log('OTP verification response:', response);

          await Swal.fire({
            title: response.success ? "OTP Verified! ✅" : "OTP Verification Failed ❌",
            text: response.message,
            icon: response.success ? "success" : "error",
            confirmButtonColor: mainColor,
            background: response.success ? 
              'linear-gradient(145deg, #ffffff 0%, #f0fdf4 100%)' : 
              'linear-gradient(145deg, #ffffff 0%, #fef2f2 100%)',
            customClass: {
              popup: `animate__animated ${response.success ? 'animate__bounceIn' : 'animate__shakeX'} shadow-2xl border-2 ${response.success ? 'border-green-200' : 'border-red-200'}`,
              title: `${response.success ? 'text-green-800' : 'text-red-800'} font-bold text-xl`,
              content: `${response.success ? 'text-green-700' : 'text-red-700'} font-medium`
            }
          });

          if (response.success) {
            // Check if OTP verification completed registration (token and user provided)
            if (response.token && response.user) {
              console.log('OTP verification completed registration, logging user in');
              
              // Save token and user to localStorage
              setToken(response.token);
              setUser(response.user);
              
              // Update parent state
              setCurrentUser(response.user);
              
              // Clear OTP state
              setOtpMode(false);
              setOtp("");
              
              // Close modal
              onClose();
            } else {
              console.log('OTP verification successful but no login data, switching to login');
              
              // OTP verified but no immediate login - switch to login form
              setOtpMode(false);
              setOtp("");
              setIsLogin(true); // Switch to login mode
            }
          }
        } catch (authServiceError) {
          console.error('OTP verification via AuthService failed:', authServiceError);
          
          // Fallback to direct API call
          try {
            console.log('Falling back to direct OTP API call');
            const directResponse = await axios.post(`${API_URL}/auth/verifyOtp`, {
              email: otpEmail || formData.email,
              otp: otp
            });
            
            console.log('Direct OTP API response:', directResponse.data);
            
            const success = directResponse.data.success !== false;
            
            await Swal.fire({
              title: success ? "OTP Verified! ✅" : "OTP Verification Failed ❌",
              text: directResponse.data.msg || directResponse.data.message,
              icon: success ? "success" : "error",
              confirmButtonColor: mainColor,
              background: success ? 
                'linear-gradient(145deg, #ffffff 0%, #f0fdf4 100%)' : 
                'linear-gradient(145deg, #ffffff 0%, #fef2f2 100%)',
              customClass: {
                popup: `animate__animated ${success ? 'animate__bounceIn' : 'animate__shakeX'} shadow-2xl border-2 ${success ? 'border-green-200' : 'border-red-200'}`,
                title: `${success ? 'text-green-800' : 'text-red-800'} font-bold text-xl`,
                content: `${success ? 'text-green-700' : 'text-red-700'} font-medium`
              }
            });
            
            if (success) {
              // Check if direct API provided token and user
              if (directResponse.data.token && directResponse.data.user) {
                console.log('Direct OTP verification completed registration, logging user in');
                
                // Save token and user to localStorage
                setToken(directResponse.data.token);
                setUser(directResponse.data.user);
                
                // Update parent state
                setCurrentUser(directResponse.data.user);
                
                // Clear OTP state
                setOtpMode(false);
                setOtp("");
                
                // Close modal
                onClose();
              } else {
                console.log('Direct OTP verification successful but no login data, switching to login');
                
                // OTP verified but no immediate login - switch to login form
                setOtpMode(false);
                setOtp("");
                setIsLogin(true); // Switch to login mode
              }
            }
            
          } catch (directError) {
            console.error('Direct OTP verification also failed:', directError);
            await Swal.fire({
              title: "OTP Verification Failed ❌",
              text: directError.response?.data?.msg || "Failed to verify OTP. Please try again.",
              icon: "error",
              confirmButtonColor: mainColor,
            });
          }
        }
        return;
      }

      // Only handle login here since registration is handled by RegisterForm
      if (isLogin) {
        console.log('Starting login process...');
        console.log('API_URL:', API_URL);
        console.log('Login data:', { email: formData.email, password: '***' });
        
        // Use direct axios call (revert to original working approach)
        const response = await axios.post(`${API_URL}/auth/login`, {
          email: formData.email,
          password: formData.password
        });
        
        console.log('Login response:', response.data);

        // Check for successful login
        if (response.data.token) {
          console.log('Login successful, saving token and user...');
          console.log('Token:', response.data.token.substring(0, 20) + '...');
          console.log('User:', response.data.user);
          
          // Save token and user to localStorage
          setToken(response.data.token);
          setUser(response.data.user);
          
          // Verify they were saved
          const savedToken = localStorage.getItem('token');
          const savedUser = localStorage.getItem('user');
          console.log('Verified - Token saved:', !!savedToken);
          console.log('Verified - User saved:', !!savedUser);

          // SUCCESS: Show success message
          await showLoginSuccess(response.data.msg || 'Login successful! Welcome back.');

          // Update parent state
          setCurrentUser(response.data.user);

          onClose();
        } else {
          // FAILURE: Show error message
          await showLoginError(response.data.msg || 'Invalid credentials. Please check your email and password.');
        }
      }
    } catch (err) {
      // Enhanced error alert for network/server errors
      if (isLogin) {
        await showLoginError(err.response?.data?.msg || 'Login failed. Please check your credentials.');
      } else {
        await showNetworkError(
          err.response?.data?.msg || 'Network error occurred. Please check your connection and try again.'
        );
      }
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

        {/* Show RegisterForm for registration */}
        {!isLogin && !otpMode && (
          <RegisterForm 
            onSuccess={onClose}
            onSwitchToLogin={() => setIsLogin(true)}
            setCurrentUser={setCurrentUser}
            setOtpMode={setOtpMode}
            setOtpEmail={setOtpEmail}
          />
        )}

        {/* Show Login/OTP form */}
        {(isLogin || otpMode) && (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-6">
            {!otpMode && (
              <>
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
              </>
            )}

            {otpMode && (
              <>
                {/* OTP Instructions */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Mail className="w-5 h-5 text-blue-500" />
                    <p className="text-blue-700 font-medium text-sm">
                      We've sent a verification code to: 
                      <span className="font-bold">{otpEmail || formData.email}</span>
                    </p>
                  </div>
                  <p className="text-blue-600 text-xs mt-1">
                    Please check your email and enter the 6-digit code below.
                  </p>
                </div>

                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
                    <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
                  </div>
                  <input
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4
                              text-sm sm:text-base text-center tracking-widest
                              border border-gray-300 hover:border-purple-300 focus:border-purple-500
                              rounded-xl
                              focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
                              transition-all duration-300 hover:shadow-md focus:shadow-lg
                              bg-white hover:bg-purple-50/30 focus:bg-white"
                    maxLength="6"
                    pattern="[0-9]{6}"
                    required
                  />
                </div>
              </>
            )}

            {/* Submit Button */}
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
                ) : (
                  <User className="w-4 h-4 sm:w-5 sm:h-5 group-hover:animate-bounce" />
                )}
                {otpMode ? "Verify OTP" : "Login"}
              </span>
            </button>
          </form>
        )}

        {/* Toggle between Login/Register or Go Back from OTP */}
        {!otpMode && (isLogin || !isLogin) && (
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
        
        {/* Go Back from OTP mode */}
        {otpMode && (
          <div className="mt-4 text-center">
            <button
              onClick={() => {
                setOtpMode(false);
                setOtp("");
                setIsLogin(false); // Go back to registration
              }}
              className="text-sm text-gray-600 hover:text-purple-600 transition-colors duration-300 underline"
            >
              ← Go back to registration
            </button>
          </div>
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
