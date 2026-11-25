import React, { useEffect, useState } from "react";
import { Mail, Loader2, ArrowRight } from "lucide-react";
import { resendVerification, extractErrorMessage } from "../services/auth.service";
import { notify } from "../../../shared/notify";
import { FormAlert } from "../../../shared/FieldError";

const RESEND_COOLDOWN_SECONDS = 30;

const EmailVerificationPending = ({ email, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // After a resend the button waits 30s instead of being locked forever, so a
  // lost email can be requested again without reloading the page.
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleResend = async () => {
    setError("");
    setLoading(true);
    try {
      await resendVerification({ email });
      setCooldown(RESEND_COOLDOWN_SECONDS);
      notify.success("Verification email sent", `Check ${email} (and your spam folder).`);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-purple-100 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-8 text-white text-center">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-white/20 rounded-full">
            <Mail className="w-6 h-6" />
          </div>
        </div>
        <h3 className="text-2xl font-bold mb-2">Verification Email Sent</h3>
        <p className="text-purple-100">to {email}</p>
      </div>

      <div className="p-8 space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-800 flex items-start gap-2">
            <ArrowRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>
              Please click the verification link in your email to verify your account.
            </span>
          </p>
        </div>

        <FormAlert message={error} />

        <div className="space-y-3">
          <button
            type="button"
            onClick={onCancel}
            className="w-full py-3 border-2 border-gray-200 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleResend}
            disabled={loading || cooldown > 0}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2 transition"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {cooldown > 0 ? `Resend available in ${cooldown}s` : "Resend verification email"}
          </button>
        </div>

        <p className="text-xs text-gray-500 text-center">
          Didn't receive the email? Check your spam folder or resend.
        </p>
      </div>
    </div>
  );
};

export default EmailVerificationPending;
