import React, { useState } from "react";
import { Mail, Lock } from "lucide-react";
import { setToken, setUser } from "../../utils/auth";
import { showLoginSuccess, showLoginError, showNetworkError } from "../../utils/sweetAlertConfig";
import { authService } from "./AuthService";
import RegisterForm from "./RegisterForm";
import Swal from "sweetalert2";

const AuthModal = ({ onClose, setCurrentUser }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [otpMode, setOtpMode] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpEmail, setOtpEmail] = useState("");
  const [formData, setFormData] = useState({ email: "", password: "" });
  const mainColor = "#9929EA";

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value.trim() });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // OTP verification
      if (otpMode) {
        const response = await authService.verifyOTP({ email: otpEmail, otp: otp.trim() });
        if (response.token && response.user) {
          setToken(response.token);
          setUser(response.user);
          setCurrentUser(response.user);
          setOtpMode(false);
          setOtp("");
          await Swal.fire({
            title: "OTP Verified! ✅",
            text: response.message || "Account verified successfully",
            icon: "success",
            confirmButtonColor: mainColor,
          });
          onClose();
        } else {
          await Swal.fire({
            title: "OTP Verification Failed ❌",
            text: response.message || "Invalid OTP",
            icon: "error",
            confirmButtonColor: mainColor,
          });
        }
        return;
      }

      // Login mode
      if (isLogin) {
        const response = await authService.login(formData);
        if (response.success && response.token) {
          setToken(response.token);
          setUser(response.user);
          setCurrentUser(response.user);
          await showLoginSuccess(response.message || "Login successful!");
          onClose();
        } else {
          await showLoginError(response.message || "Invalid credentials.");
        }
      }
    } catch (err) {
      console.error(err);
      await showNetworkError(err.message || "Something went wrong.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4 overflow-auto">
      <div className="relative overflow-hidden bg-white rounded-3xl shadow-2xl w-full max-w-md sm:max-w-lg p-6 sm:p-10">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
          {otpMode ? "Verify OTP" : isLogin ? "Login" : "Register"}
        </h2>

        {/* Registration Form */}
        {!isLogin && !otpMode && (
          <RegisterForm
            onSuccess={() => setIsLogin(true)}
            onSwitchToLogin={() => setIsLogin(true)}
            setCurrentUser={setCurrentUser}
            setOtpMode={setOtpMode}
            setOtpEmail={setOtpEmail}
          />
        )}

        {/* Login / OTP Form */}
        {(isLogin || otpMode) && (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-6">
            {!otpMode && (
              <>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-purple-400" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-3 py-3 border rounded-xl"
                  />
                </div>

                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="w-5 h-5 text-purple-400" />
                  </div>
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-3 py-3 border rounded-xl"
                  />
                </div>
              </>
            )}

            {otpMode && (
              <div className="flex flex-col gap-4">
                <p className="text-center text-blue-700 font-medium">Enter OTP sent to {otpEmail}</p>
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.trim())}
                  className="w-full pl-3 pr-3 py-3 border rounded-xl text-center tracking-widest"
                  maxLength="6"
                  pattern="[0-9]{6}"
                  required
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold"
            >
              {otpMode ? "Verify OTP" : "Login"}
            </button>
          </form>
        )}

        <p className="mt-4 text-center text-sm text-gray-600">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button onClick={() => setIsLogin(!isLogin)} className="font-semibold text-purple-600">
            {isLogin ? "Register" : "Login"}
          </button>
        </p>

        <button onClick={onClose} className="mt-4 w-full text-center text-red-500 underline">
          Close
        </button>
      </div>
    </div>
  );
};

export default AuthModal;
