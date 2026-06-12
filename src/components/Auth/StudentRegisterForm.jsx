import React, { useState } from "react";
import Swal from "sweetalert2";
import { User, Mail, Lock, Phone, Loader2, Target } from "lucide-react";
import authService from "./AuthService";

const StudentRegisterForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    password: "",
    interestedProgram: "gem",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateMobile = (num) => /^[6-9]\d{9}$/.test(num);
  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      Swal.fire("Missing Info", "First and last name are required", "error");
      return;
    }
    if (!validateEmail(formData.email)) {
      Swal.fire("Invalid Email", "Please enter a valid email address", "error");
      return;
    }
    if (!validateMobile(formData.mobile)) {
      Swal.fire("Invalid Mobile", "Enter a valid 10-digit number starting with 6-9", "error");
      return;
    }
    if (formData.password.length < 6) {
      Swal.fire("Weak Password", "Password must be at least 6 characters", "error");
      return;
    }

    setIsLoading(true);
    try {
      const payload = {
        role: "student",
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        mobile: formData.mobile,
        password: formData.password,
        program: formData.interestedProgram,
      };
      const response = await authService.signup(payload);

      if (response.success) {
        const userData = response.user || { email: formData.email };
        onSuccess(formData.email, userData);
      } else {
        throw new Error(response.message);
      }
    } catch (err) {
      Swal.fire("Registration Failed", err.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <InputField
          icon={User} name="firstName" placeholder="First Name"
          value={formData.firstName} onChange={handleChange} required
        />
        <InputField
          icon={User} name="lastName" placeholder="Last Name"
          value={formData.lastName} onChange={handleChange} required
        />
      </div>
      <InputField icon={Mail} name="email" type="email" placeholder="Email"
        value={formData.email} onChange={handleChange} required />
      <InputField icon={Phone} name="mobile" type="tel" placeholder="Mobile (10 digits)"
        value={formData.mobile} onChange={handleChange} required />
      <InputField icon={Lock} name="password" type="password" placeholder="Password (min 6 chars)"
        value={formData.password} onChange={handleChange} required />

      <div className="relative group">
        <div className="flex items-center gap-3 p-2">
          <Target className="w-5 h-5 text-purple-500" />
          <span className="font-medium">Interested in which program?</span>
        </div>
        <div className="flex gap-6 pl-8">
          <label className="flex items-center gap-2">
            <input
              type="radio" name="interestedProgram" value="gem"
              checked={formData.interestedProgram === "gem"} onChange={handleChange}
              className="accent-purple-600"
            />
            <span>GEM 3.0 Program</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio" name="interestedProgram" value="integral"
              checked={formData.interestedProgram === "integral"} onChange={handleChange}
              className="accent-purple-600"
            />
            <span>Full Year Integral Mentorship</span>
          </label>
        </div>
      </div>

      <SubmitButton isLoading={isLoading} text="Register as Student" />
    </form>
  );
};

const InputField = ({ icon: Icon, ...props }) => (
  <div className="relative group">
    <div className="absolute inset-y-0 left-0 pl-4 flex items-center">
      <Icon className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600" />
    </div>
    <input
      {...props}
      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 bg-white hover:bg-purple-50/30 transition"
    />
  </div>
);

const SubmitButton = ({ isLoading, text }) => (
  <button
    type="submit"
    disabled={isLoading}
    className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:scale-105 transition disabled:opacity-70"
  >
    {isLoading && <Loader2 className="animate-spin inline mr-2" />}
    {isLoading ? "Creating..." : text}
  </button>
);

export default StudentRegisterForm;