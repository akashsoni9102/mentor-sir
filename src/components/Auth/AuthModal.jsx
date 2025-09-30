import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2"; // ✅ Import SweetAlert2
import { setToken, setUser } from "../../utils/auth";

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

  const mainColor = "#9929EA";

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

        Swal.fire({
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

      // ✅ Show green check only when login is successful
      if (isLogin && response.data.token) {
        Swal.fire({
          title: "Login Successful",
          text: response.data.msg,
          icon: "success", // green check
          confirmButtonColor: mainColor,
        });

        // Save token and user to localStorage
        setToken(response.data.token);
        setUser(response.data.user);

        // Update parent state
        setCurrentUser(response.data.user);

        onClose();
      } else {
        // For signup or OTP case
        Swal.fire({
          title: isLogin ? "Login" : "Registration",
          text: response.data.msg,
          icon: response.data.success ? "info" : "error",
          confirmButtonColor: mainColor,
        });

        if (!isLogin && response.data.msg.includes("OTP sent")) {
          setOtpMode(true);
        }
      }
    } catch (err) {
      Swal.fire({
        title: "Error",
        text: err.response?.data?.msg || "Something went wrong",
        icon: "error",
        confirmButtonColor: mainColor,
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4 overflow-auto">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md sm:max-w-lg p-6 sm:p-10">
        <h2
          className="text-2xl sm:text-3xl font-bold mb-6 text-center"
          style={{ color: mainColor }}
        >
          {otpMode ? "Verify OTP" : isLogin ? "Login" : "Register"}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {!isLogin && !otpMode && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="First Name"
                value={formData.name}
                onChange={handleChange}
                className="border border-gray-300 rounded-full p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                required
              />
              <input
                type="text"
                name="lastname"
                placeholder="Last Name"
                value={formData.lastname}
                onChange={handleChange}
                className="border border-gray-300 rounded-full p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                required
              />
            </div>
          )}

          {!otpMode && (
            <>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="border border-gray-300 rounded-full p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="border border-gray-300 rounded-full p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                required
              />
            </>
          )}

          {otpMode && (
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="border border-gray-300 rounded-full p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              required
            />
          )}

          <button
            type="submit"
            className="bg-[#9929EA] hover:bg-[#B454FF] text-white py-3 rounded-full text-lg font-semibold transition"
          >
            {otpMode ? "Verify OTP" : isLogin ? "Login" : "Register"}
          </button>
        </form>

        {!otpMode && (
          <p className="mt-4 text-center text-sm sm:text-base text-gray-600">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-[#9929EA] font-semibold hover:underline"
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </p>
        )}

        <button
          onClick={onClose}
          className="mt-4 w-full text-center text-red-500 underline text-sm hover:text-red-600"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default AuthModal;
