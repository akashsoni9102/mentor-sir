import React, { useState, useEffect } from "react";
import { Mail, Loader2, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { resendVerification, extractErrorMessage } from "../services/auth.service";

const COOLDOWN_SECONDS = 30;

const EmailVerificationPending = ({ email, onCancel, onManualEntry }) => {
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [banner, setBanner] = useState(null); // { type: "success" | "error", text }
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 20);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  // Banners auto-dismiss so they don't linger and clutter the screen.
  useEffect(() => {
    if (!banner) return undefined;
    const timer = setTimeout(() => setBanner(null), 4000);
    return () => clearTimeout(timer);
  }, [banner]);

  const handleResend = async () => {
    if (loading || cooldown > 0) return;
    setLoading(true);
    setBanner(null);
    try {
      await resendVerification({ email });
      setCooldown(COOLDOWN_SECONDS);
      setBanner({ type: "success", text: "Verification email sent — check your inbox." });
    } catch (err) {
      setBanner({ type: "error", text: extractErrorMessage(err) || "Couldn't resend right now. Try again shortly." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-purple-100 overflow-hidden
        transition-all duration-300 ease-out
        ${mounted ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2"}`}
    >
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-8 text-white text-center">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-white/20 rounded-full">
            <Mail className="w-6 h-6" />
          </div>
        </div>
        <h3 className="text-2xl font-bold mb-2">Verification Email Sent</h3>
        <p className="text-purple-100 break-all">to {email}</p>
      </div>

      <div className="p-8 space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-800 flex items-start gap-2">
            <ArrowRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>Please click the verification link in your email to verify your account.</span>
          </p>
        </div>

        {/* Inline status banner replaces the old sweetalert2 popup — stays
            within the card so it doesn't feel like a separate, jarring dialog. */}
        <div
          className={`grid transition-all duration-300 ease-out ${
            banner ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
          aria-live="polite"
        >
          <div className="overflow-hidden">
            {banner && (
              <div
                className={`rounded-xl p-3 flex items-center gap-2 text-sm ${
                  banner.type === "success"
                    ? "bg-green-50 border border-green-200 text-green-800"
                    : "bg-red-50 border border-red-200 text-red-800"
                }`}
              >
                {banner.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                )}
                <span>{banner.text}</span>
              </div>
            )}
          </div>
        </div>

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

        {onManualEntry && (
          <p className="text-xs text-gray-500 text-center">
            Link won't open?{" "}
            <button type="button" onClick={onManualEntry} className="text-purple-600 hover:underline font-medium">
              Paste it here instead
            </button>
          </p>
        )}
      </div>
    </div>
  );
};

export default EmailVerificationPending;
