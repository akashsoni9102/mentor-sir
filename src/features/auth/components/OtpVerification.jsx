import React, { useState } from "react";
import { notify } from "../../../shared/notify";
import { FormAlert } from "../../../shared/FieldError";
import { Mail, Loader2 } from "lucide-react";
import { verifyEmail, resendVerification, extractErrorMessage } from "../services/auth.service";
import { completeAuthSession } from "../auth.utils";

const OtpVerification = ({ email, onVerify, setCurrentUser, onCancel }) => {
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resent, setResent] = useState(false);

  const handleVerify = async (e) => {
    e?.preventDefault();
    if (!token.trim() || token.trim().length < 32) {
      setError("That token looks too short. Paste the full verification token from your email.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      // verifyEmail() hits the same endpoint as the emailed-link flow and
      // returns a real access token + user on success (see
      // EmailVerificationHandler.jsx) — that session was previously
      // discarded here, so a person who verified via pasted token ended
      // up with the backend treating them as logged in (cookie set) while
      // the frontend had no token and immediately looked logged out.
      const result = await verifyEmail({ token: token.trim() });
      if (result.token && result.user) {
        completeAuthSession(result.token, result.user);
        if (setCurrentUser) setCurrentUser(result.user);
      }
      onVerify(result.user);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    try {
      await resendVerification({ email });
      setResent(true);
      notify.success("Verification email sent", `Check ${email} (and your spam folder).`);
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  };

  return (
    <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-purple-100 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 text-white">
        <div className="flex items-center gap-2">
          <Mail className="w-5 h-5" />
          <h3 className="text-xl font-bold">Verify Your Email</h3>
        </div>
        <p className="text-purple-100 text-sm mt-1">OTP sent to {email}</p>
      </div>

      <form onSubmit={handleVerify} className="p-6 space-y-4" noValidate>
        <div>
          <label htmlFor="verification-token" className="block text-sm font-medium text-gray-700 mb-2">
            Verification token
          </label>
          <input
            id="verification-token"
            type="text"
            placeholder="Paste the token from your verification email"
            value={token}
            onChange={(e) => {
              setToken(e.target.value);
              if (error) setError("");
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "verification-token-error" : undefined}
            className="w-full p-4 border-2 border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
            autoFocus
            required
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading || token.trim().length < 32}
            className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? "Verifying..." : "Verify email"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="flex-1 py-3 border-2 border-gray-200 rounded-xl font-medium hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
        <div id="verification-token-error"><FormAlert message={error} /></div>
        <button type="button" onClick={handleResend} className="text-sm text-purple-600 hover:underline">
          {resent ? "Verification email resent" : "Resend verification email"}
        </button>
      </form>
    </div>
  );
};

export default OtpVerification;
