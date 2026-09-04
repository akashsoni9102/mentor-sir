import React, { useState } from "react";
import Swal from "sweetalert2";
import { Eye, EyeOff, User, Mail, Lock, Phone, Loader2 } from "lucide-react";
import { extractErrorMessage, registerMentor } from "../services/auth.service";

const MentorRegisterForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  // Was previously hardcoded to `true` in the submit payload with no
  // checkbox anywhere in the UI — see the identical fix and note in
  // StudentRegisterForm.jsx.
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    // Backend schema treats lastName as optional for mentors too
    // (auth.validation.js#registerMentorSchema) — only firstName is
    // actually required.
    if (!formData.firstName.trim()) return "First name is required";
    if (!formData.email.includes("@")) return "Valid email required";
    if (!/^\+?[0-9]{7,15}$/.test(formData.mobile)) return "Valid phone number required";
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,128}$/.test(formData.password)) {
      return "Password must be 10+ characters with uppercase, lowercase, number, and special character";
    }
    if (!acceptTerms) return "Please accept the Terms & Conditions to continue.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      Swal.fire("Validation Error", validationError, "error");
      return;
    }

    setIsLoading(true);
    try {
      const response = await registerMentor({
        firstName: formData.firstName,
        lastName: formData.lastName || undefined,
        email: formData.email,
        phone: formData.mobile,
        password: formData.password,
        acceptTerms,
      });

      if (response.success) {
        onSuccess(response);
      } else {
        throw new Error(response.message);
      }
    } catch (err) {
      Swal.fire("Registration Failed", extractErrorMessage(err), "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <InputField icon={User} name="firstName" placeholder="First Name"
          value={formData.firstName} onChange={handleChange} required />
        <InputField icon={User} name="lastName" placeholder="Last Name (optional)"
          value={formData.lastName} onChange={handleChange} />
      </div>
      <InputField icon={Mail} name="email" type="email" placeholder="Email"
        value={formData.email} onChange={handleChange} required />
      <InputField icon={Phone} name="mobile" type="tel" placeholder="Phone"
        value={formData.mobile} onChange={handleChange} required />
      <PasswordInput icon={Lock} name="password" type={showPassword ? "text" : "password"} placeholder="Password"
        value={formData.password} onChange={handleChange} showPassword={showPassword} onToggle={() => setShowPassword((visible) => !visible)} required />

      <label className="flex items-start gap-2 text-sm text-gray-600">
        <input
          type="checkbox"
          checked={acceptTerms}
          onChange={(e) => setAcceptTerms(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
          required
        />
        <span>
          I agree to the{" "}
          <a href="/terms-and-conditions" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">
            Terms &amp; Conditions
          </a>{" "}
          and{" "}
          <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">
            Privacy Policy
          </a>
          .
        </span>
      </label>

      <SubmitButton isLoading={isLoading} text="Register as Mentor" />
    </form>
  );
};

// Reusable components (same as StudentRegisterForm)
const InputField = ({ icon: Icon, ...props }) => (
  <div className="relative group">
    <div className="absolute inset-y-0 left-0 pl-4 flex items-center">
      <Icon className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600" />
    </div>
    <input {...props}
      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 bg-white hover:bg-purple-50/30 transition" />
  </div>
);

const PasswordInput = ({ icon: Icon, showPassword, onToggle, ...props }) => (
  <div className="relative group">
    <div className="absolute inset-y-0 left-0 pl-4 flex items-center"><Icon className="w-5 h-5 text-purple-400" /></div>
    <input {...props} className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 bg-white hover:bg-purple-50/30 transition" />
    <button type="button" onClick={onToggle} className="absolute right-3 top-3.5 text-gray-500 hover:text-purple-600" title={showPassword ? "Hide password" : "Show password"} aria-label={showPassword ? "Hide password" : "Show password"}>
      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
    </button>
  </div>
);

const SubmitButton = ({ isLoading, text }) => (
  <button type="submit" disabled={isLoading}
    className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:scale-105 transition disabled:opacity-70">
    {isLoading && <Loader2 className="animate-spin inline mr-2" />}
    {isLoading ? "Creating..." : text}
  </button>
);

export default MentorRegisterForm;