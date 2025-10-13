import React, { useState } from "react";
import Swal from "sweetalert2";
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
      const response = await authService.signup({
        name: formData.name + " " + formData.lastname, // combine first + last
        email: formData.email,
        password: formData.password,
      });

      if (response.success) {
        if (response.message.includes("OTP sent") || response.message.includes("OTP Sent")) {
          // OTP required
          Swal.fire({
            title: "OTP Sent! ✅",
            text: response.message,
            icon: "success",
            confirmButtonColor: "#9929EA",
          });

          if (setOtpMode && setOtpEmail) {
            setOtpMode(true);
            setOtpEmail(formData.email);
          }
        } else {
          // Direct registration success
          await showRegistrationSuccess(response.message || "Account created successfully!");
          if (onSuccess) onSuccess();
        }
      } else {
        await Swal.fire({
          title: "Registration Failed ❌",
          text: response.message || "Registration failed. Please try again.",
          icon: "error",
          confirmButtonColor: "#9929EA",
        });
      }
    } catch (error) {
      await showNetworkError(error.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <User className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
          </div>
          <input
            type="text"
            name="name"
            placeholder="First Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full pl-10 pr-3 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
        </div>
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <User className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
          </div>
          <input
            type="text"
            name="lastname"
            placeholder="Last Name"
            value={formData.lastname}
            onChange={handleChange}
            className="w-full pl-10 pr-3 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
        </div>
      </div>

      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Mail className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
        </div>
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className="w-full pl-10 pr-3 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        />
      </div>

      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Lock className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
        </div>
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full pl-10 pr-3 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold hover:scale-105 transition-all"
      >
        {isLoading ? "Creating Account..." : "Create Account"}
      </button>
    </form>
  );
};

export default RegisterForm;
