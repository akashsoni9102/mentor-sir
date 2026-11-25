import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, Loader2 } from "lucide-react";
import { extractErrorMessage, loginUser } from "../services/auth.service";
import {
  completeAuthSession,
  consumePostLoginPath,
  getDashboardPath,
  getUserDisplayName,
} from "../auth.utils";
import { ROLES } from "../auth.constants";
import { notify } from "../../../shared/notify";
import { FormAlert } from "../../../shared/FieldError";

const StudentLoginForm = ({ setCurrentUser, onClose }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  // Login problems show above the form (the user keeps what they typed and
  // sees the message right where they are looking) instead of a modal.
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await loginUser({ email, password, loginAs: ROLES.STUDENT });
      if (res.success && res.token) {
        completeAuthSession(res.token, res.user);
        setCurrentUser(res.user || JSON.parse(localStorage.getItem("user")));
        onClose();
        navigate(consumePostLoginPath() || getDashboardPath(res.user), { replace: true });
        // Non-blocking: a quick toast instead of a modal the user must dismiss.
        notify.success(`Welcome back, ${getUserDisplayName(res.user)}!`, undefined, { timer: 2500 });
      } else {
        throw new Error(res.message || "Login failed");
      }
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => error && setError("");

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <FormAlert message={error} />
      <div className="relative group">
        <Mail className="absolute left-4 top-3.5 w-5 h-5 text-purple-400" />
        <input
          type="email"
          placeholder="Email"
          aria-label="Email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            clearError();
          }}
          className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500"
          required
        />
      </div>
      <div className="relative group">
        <Lock className="absolute left-4 top-3.5 w-5 h-5 text-purple-400" />
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          aria-label="Password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            clearError();
          }}
          className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500"
          required
        />
        <button
          type="button"
          onClick={() => setShowPassword((visible) => !visible)}
          className="absolute right-3 top-3.5 text-gray-500 hover:text-purple-600"
          title={showPassword ? "Hide password" : "Show password"}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </button>
      </div>
      <div className="text-right -mt-2">
        <button
          type="button"
          onClick={() => {
            onClose();
            navigate("/forgot-password");
          }}
          className="text-sm font-medium text-purple-600 hover:underline"
        >
          Forgot password?
        </button>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:scale-105 transition disabled:opacity-70"
      >
        {loading && <Loader2 className="animate-spin inline mr-2" />}
        {loading ? "Logging in..." : "Login as Student"}
      </button>
    </form>
  );
};

export default StudentLoginForm;
