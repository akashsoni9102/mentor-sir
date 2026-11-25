import React, { useState } from "react";
import { Eye, EyeOff, User, Mail, Lock, Phone, Loader2 } from "lucide-react";
import { extractErrorMessage, registerMentor } from "../services/auth.service";
import {
  FieldError,
  FormAlert,
  PasswordRules,
  fieldA11y,
  invalidRing,
} from "../../../shared/FieldError";

const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,128}$/;
const EMAIL_PATTERN = /\S+@\S+\.\S+/;

const MentorRegisterForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    password: "",
  });
  // `acceptTerms` is collected for real (the backend requires it) — it used to
  // be hardcoded to `true` in the payload with no checkbox.
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  // Per-field messages shown inline, plus one banner for server-side failures.
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  const clearError = (name) =>
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    clearError(e.target.name);
    if (formError) setFormError("");
  };

  const validate = () => {
    const next = {};
    // Backend treats lastName as optional — only firstName is required.
    if (!formData.firstName.trim()) next.firstName = "Please enter your first name.";
    if (!EMAIL_PATTERN.test(formData.email)) next.email = "Please enter a valid email address.";
    if (!/^\+?[0-9]{7,15}$/.test(formData.mobile)) {
      next.mobile = "Enter a valid phone number (7–15 digits, optional + prefix).";
    }
    if (!PASSWORD_PATTERN.test(formData.password)) {
      next.password = "Password doesn't meet all the requirements below.";
    }
    if (!acceptTerms) next.acceptTerms = "Please accept the Terms & Conditions to continue.";
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    const next = validate();
    setErrors(next);
    const firstInvalid = Object.keys(next)[0];
    if (firstInvalid) {
      // Take the user straight to the first problem.
      document.getElementById(firstInvalid)?.focus();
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
      setFormError(extractErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <FormAlert message={formError} />
      <div className="grid grid-cols-2 gap-4">
        <InputField icon={User} name="firstName" placeholder="First Name" autoComplete="given-name"
          value={formData.firstName} onChange={handleChange} error={errors.firstName} />
        <InputField icon={User} name="lastName" placeholder="Last Name (optional)" autoComplete="family-name"
          value={formData.lastName} onChange={handleChange} />
      </div>
      <InputField icon={Mail} name="email" type="email" placeholder="Email" autoComplete="email"
        value={formData.email} onChange={handleChange} error={errors.email} />
      <InputField icon={Phone} name="mobile" type="tel" placeholder="Phone" autoComplete="tel"
        value={formData.mobile} onChange={handleChange} error={errors.mobile} />
      <PasswordInput
        icon={Lock}
        name="password"
        type={showPassword ? "text" : "password"}
        placeholder="Password"
        autoComplete="new-password"
        value={formData.password}
        onChange={handleChange}
        showPassword={showPassword}
        onToggle={() => setShowPassword((visible) => !visible)}
        error={errors.password}
        showRules
      />
      <TermsCheckbox
        checked={acceptTerms}
        onChange={(e) => {
          setAcceptTerms(e.target.checked);
          clearError("acceptTerms");
        }}
        error={errors.acceptTerms}
      />
      <SubmitButton isLoading={isLoading} text="Register as Mentor" />
    </form>
  );
};

const baseInput =
  "w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 bg-white hover:bg-purple-50/30 transition";

const InputField = ({ icon: Icon, error, ...props }) => (
  <div>
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center">
        <Icon className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600" />
      </div>
      <input
        id={props.name}
        {...props}
        {...fieldA11y(props.name, error)}
        className={`${baseInput} ${invalidRing(error)}`}
      />
    </div>
    <FieldError id={`${props.name}-error`} message={error} />
  </div>
);

const PasswordInput = ({ icon: Icon, showPassword, onToggle, error, showRules, ...props }) => (
  <div>
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center">
        <Icon className="w-5 h-5 text-purple-400" />
      </div>
      <input
        id={props.name}
        {...props}
        {...fieldA11y(props.name, error)}
        className={`w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 bg-white hover:bg-purple-50/30 transition ${invalidRing(error)}`}
      />
      <button
        type="button"
        onClick={onToggle}
        className="absolute right-3 top-3.5 text-gray-500 hover:text-purple-600"
        title={showPassword ? "Hide password" : "Show password"}
        aria-label={showPassword ? "Hide password" : "Show password"}
      >
        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
      </button>
    </div>
    <FieldError id={`${props.name}-error`} message={error} />
    {showRules && <PasswordRules value={props.value} />}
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

const TermsCheckbox = ({ checked, onChange, error }) => (
  <div>
    <label className="flex items-start gap-2 text-sm text-gray-600">
      <input
        id="acceptTerms"
        type="checkbox"
        checked={checked}
        onChange={onChange}
        {...fieldA11y("acceptTerms", error)}
        className="mt-0.5 h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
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
    <FieldError id="acceptTerms-error" message={error} />
  </div>
);

export default MentorRegisterForm;
