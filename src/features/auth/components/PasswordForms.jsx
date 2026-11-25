import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { notify } from "../../../shared/notify";
import { FormAlert } from "../../../shared/FieldError";
import { Eye, EyeOff } from "lucide-react";
import {
  changePassword,
  extractErrorMessage,
  forgotPassword,
  resetPassword,
} from "../services/auth.service";
import { clearAuthSession } from "../auth.utils";

const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,128}$/;
const fieldClass = "w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none";

function PasswordField({ name, value, onChange, placeholder }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input name={name} type={visible ? "text" : "password"} value={value} onChange={onChange} placeholder={placeholder} className={`${fieldClass} pr-12`} required />
      <button type="button" onClick={() => setVisible((isVisible) => !isVisible)} className="absolute right-3 top-3 text-gray-500 hover:text-purple-600" title={visible ? "Hide password" : "Show password"} aria-label={visible ? "Hide password" : "Show password"}>
        {visible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
      </button>
    </div>
  );
}

function AuthPanel({ title, children }) {
  return (
    <section className="max-w-md mx-auto mt-10 mb-16 bg-white rounded-2xl shadow-xl border border-purple-100 p-6 sm:p-8">
      <h1 className="text-2xl font-bold text-purple-700 mb-6">{title}</h1>
      {children}
    </section>
  );
}

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setIsError(false);
    try {
      const result = await forgotPassword({ email });
      setMessage(result.message || "If an account exists, a reset link has been sent.");
    } catch (error) {
      // Failures were shown in the same purple text as success — now red + announced.
      setIsError(true);
      setMessage(extractErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthPanel title="Forgot password">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" className={fieldClass} required />
        <FormAlert message={message} tone={isError ? "error" : "success"} />
        <button disabled={loading} className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 disabled:opacity-60">
          {loading ? "Sending..." : "Send reset link"}
        </button>
      </form>
    </AuthPanel>
  );
}

export function ResetPasswordForm() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (!passwordPattern.test(password)) {
      setError("Password must be 10+ characters and include lowercase, uppercase, number, and special character.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await resetPassword({ token: searchParams.get("token") || "", password });
      await notify.modal.success("Password reset", "Please log in with your new password.", { confirmButtonText: "Go to login" });
      navigate("/", { replace: true });
    } catch (errorResponse) {
      setError(extractErrorMessage(errorResponse));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthPanel title="Reset password">
      <form onSubmit={handleSubmit} className="space-y-4">
        <PasswordField name="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="New password" />
        <PasswordField name="confirmPassword" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Confirm new password" />
        <FormAlert message={error} />
        <button disabled={loading} className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 disabled:opacity-60">
          {loading ? "Resetting..." : "Reset password"}
        </button>
      </form>
    </AuthPanel>
  );
}

export function ChangePasswordForm() {
  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (!passwordPattern.test(newPassword)) {
      setError("Password must be 10+ characters and include lowercase, uppercase, number, and special character.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await changePassword({ currentPassword, newPassword });
      clearAuthSession();
      await notify.modal.success("Password changed", "Please log in again.", { confirmButtonText: "Go to login" });
      navigate("/", { replace: true });
    } catch (errorResponse) {
      setError(extractErrorMessage(errorResponse));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthPanel title="Change password">
      <form onSubmit={handleSubmit} className="space-y-4">
        <PasswordField name="currentPassword" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} placeholder="Current password" />
        <PasswordField name="newPassword" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} placeholder="New password" />
        <PasswordField name="confirmPassword" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Confirm new password" />
        <FormAlert message={error} />
        <button disabled={loading} className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 disabled:opacity-60">
          {loading ? "Changing..." : "Change password"}
        </button>
      </form>
    </AuthPanel>
  );
}
