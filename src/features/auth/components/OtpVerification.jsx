import React, { useEffect, useState } from "react";
import { Mail, Loader2, AlertTriangle, CheckCircle2 } from "lucide-react";
import { verifyEmail, resendVerification, extractErrorMessage } from "../services/auth.service";
import { completeAuthSession } from "../auth.utils";

const MIN_TOKEN_LENGTH = 32;
const RESEND_COOLDOWN_SECONDS = 30;

// If someone pastes the *entire* verification link (rather than just the
// token) into this field, pull the token out for them instead of making
// them go find it again in the email.
function extractTokenFromInput(value) {
  const trimmed = value.trim();
  if (!trimmed.includes("://")) return trimmed;
  try {
    const url = new URL(trimmed);
    return url.searchParams.get("token") || trimmed;
  } catch {
    return trimmed;
  }
}

const OtpVerification = ({ email, onVerify, setCurrentUser, onCancel }) => {
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resent, setResent] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 20);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (resendCooldown <= 0) return undefined;
    const timer = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const handleTokenChange = (e) => {
    setToken(extractTokenFromInput(e.target.value));
    if (error) setError("");
  };

  const handleVerify = async (e) => {
    e?.preventDefault();
    if (!token.trim() || token.trim().length < MIN_TOKEN_LENGTH) {
      setError("Paste the full verification token (or link) from your email.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      // verifyEmail() hits the same endpoint as the emailed-link flow and
      // returns a real access token + user on success (see
      // EmailVerificationHandler.jsx).
      const result = await verifyEmail({ token: token.trim() });
      if (!result.token || !result.user) {
        throw new Error("Verification succeeded, but your session could not be created. Please try logging in.");
      }
      completeAuthSession(result.token, result.user);
      if (setCurrentUser) setCurrentUser(result.user);
      onVerify(result.user);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    setError("");
    try {
      await resendVerification({ email });
      setResent(true);
      setResendCooldown(RESEND_COOLDOWN_SECONDS);
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  };

  return (
    <div
      className={`relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-purple-100 overflow-hidden
        transition-all duration-300 ease-out
        ${mounted ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2"}`}
    >
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 text-white">
        <div className="flex items-center gap-2">
          <Mail className="w-5 h-5" />
          <h3 className="text-xl font-bold">Verify Your Email</h3>
        </div>
        <p className="text-purple-100 text-sm mt-1 break-all">Verification sent to {email}</p>
      </div>

      <form onSubmit={handleVerify} className="p-6 space-y-4">
        <div>
          <label htmlFor="verification-token" className="block text-sm font-medium text-gray-700 mb-2">
            Verification token
          </label>
          <input
            id="verification-token"
            type="text"
            placeholder="Paste the token or the full link from your verification email"
            value={token}
            onChange={handleTokenChange}
            className="w-full p-4 border-2 border-purple-200 rounded-xl transition focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
            autoFocus
            required
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading || token.trim().length < MIN_TOKEN_LENGTH}
            className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2 transition"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? "Verifying..." : "Verify email"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="flex-1 py-3 border-2 border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition"
          >
            Cancel
          </button>
        </div>

        {error && (
          <p className="text-sm text-red-600 flex items-start gap-1.5">
            <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </p>
        )}

        <button
          type="button"
          onClick={handleResend}
          disabled={resendCooldown > 0}
          className="text-sm text-purple-600 hover:underline disabled:text-gray-400 disabled:no-underline flex items-center gap-1.5"
        >
          {resent && resendCooldown === 0 && <CheckCircle2 className="w-3.5 h-3.5" />}
          {resendCooldown > 0
            ? `Resend available in ${resendCooldown}s`
            : resent
            ? "Verification email resent — send another?"
            : "Resend verification email"}
        </button>
      </form>
    </div>
  );
};

export default OtpVerification;
