import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle, AlertCircle, Loader2, Mail } from "lucide-react";
import { verifyEmail, resendVerification, extractErrorMessage } from "../services/auth.service";
import { completeAuthSession, getDashboardPath } from "../auth.utils";

const FRIENDLY_FALLBACK = "Something went wrong on our end. Please try again in a moment.";

const EmailVerificationHandler = ({ setCurrentUser, onClose }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("verifying"); // "verifying" | "success" | "error" | "expired" | "used"
  const [errorMessage, setErrorMessage] = useState("");
  const [email, setEmail] = useState("");
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [countdown, setCountdown] = useState(3);
  const [mounted, setMounted] = useState(false);
  const [verifiedUser, setVerifiedUser] = useState(null);

  // Guards against verifyEmail() firing twice for the same token — e.g.
  // React 18 StrictMode's dev-only double-invoke of effects, or any parent
  // re-render that remounts this component. Without this, the second call
  // hits an already-consumed (single-use) token and can overwrite a
  // genuinely successful verification with a false "link already used"
  // error, since both requests race and whichever resolves last wins.
  const verificationStartedRef = useRef(false);

  // Smooth entrance — toggled a tick after mount so the transition actually runs.
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 20);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (verificationStartedRef.current) return;
    verificationStartedRef.current = true;

    const handleVerification = async () => {
      const token = searchParams.get("token");

      if (!token) {
        setStatus("error");
        setErrorMessage("This verification link looks incomplete. Please use the link from your email.");
        return;
      }

      try {
        const verifyResponse = await verifyEmail({ token });

        if (!verifyResponse.success) {
          throw new Error(verifyResponse.message || "used");
        }

        const user = verifyResponse.user;
        if (!verifyResponse.token || !user) {
          throw new Error("Verification succeeded, but your session could not be created.");
        }

        completeAuthSession(verifyResponse.token, user);
        setCurrentUser(user);
        setVerifiedUser(user);
        setStatus("success");
      } catch (err) {
        const message = extractErrorMessage(err).toLowerCase();
        const statusCode = err?.response?.status;

        if (message.includes("already")) {
          setStatus("used");
          setErrorMessage("This link has already been used to verify an account.");
        } else if (message.includes("expired")) {
          setStatus("expired");
          setErrorMessage("This verification link has expired.");
        } else if (statusCode >= 500) {
          // Never surface raw backend/server error text to the user.
          setStatus("error");
          setErrorMessage(FRIENDLY_FALLBACK);
        } else {
          setStatus("error");
          setErrorMessage(extractErrorMessage(err) || FRIENDLY_FALLBACK);
        }
      }
    };

    handleVerification();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Countdown + redirect on success
  useEffect(() => {
    if (status !== "success") return undefined;
    if (countdown <= 0) {
      // Navigate first, then let the parent close/unmount this component —
      // doing it in the other order risked calling navigate() after this
      // component (and its router context) had already been torn down.
      navigate(getDashboardPath(verifiedUser), { replace: true });
      if (onClose) onClose();
      return undefined;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [status, countdown, navigate, onClose, verifiedUser]);

  // Mirrors the 30s cooldown pattern used by EmailVerificationPending /
  // OtpVerification, instead of a one-shot "already resent" flag that
  // permanently disabled the button after a single click — someone whose
  // link legitimately expired (or whose first email got lost) had no way
  // to ask for another one without reloading the page.
  useEffect(() => {
    if (resendCooldown <= 0) return undefined;
    const timer = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const handleResend = async (e) => {
    e?.preventDefault();
    if (!email.trim() || resending || resendCooldown > 0) return;
    setResending(true);
    try {
      await resendVerification({ email: email.trim() });
      setResent(true);
      setResendCooldown(30);
    } catch (err) {
      setErrorMessage(extractErrorMessage(err) || FRIENDLY_FALLBACK);
    } finally {
      setResending(false);
    }
  };

  const goHome = () => navigate("/?auth=login", { replace: true });

  if (status === "verifying") {
    return (
      <Shell mounted={mounted}>
        <div
          className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-12 text-white text-center"
          role="status"
          aria-live="polite"
        >
          <div className="flex justify-center mb-4">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
          <h3 className="text-xl font-bold">Verifying Your Email</h3>
          <p className="text-purple-100 text-sm mt-2">This only takes a second...</p>
        </div>
      </Shell>
    );
  }

  if (status === "success") {
    return (
      <Shell mounted={mounted}>
        <div
          className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-12 text-white text-center"
          role="status"
          aria-live="polite"
        >
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-white/20 rounded-full animate-[scaleIn_0.35s_ease-out]">
              <CheckCircle className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-2xl font-bold">Email Verified!</h3>
          <p className="text-green-100 text-sm mt-2">
            Taking you to your dashboard in {countdown}...
          </p>
        </div>
        <style>{`@keyframes scaleIn { from { transform: scale(0.5); opacity: 0; } to { transform: scale(1); opacity: 1; } }`}</style>
      </Shell>
    );
  }

  const headingMap = {
    expired: { gradient: "from-orange-600 to-red-600", text: "Link Expired" },
    used: { gradient: "from-blue-600 to-indigo-600", text: "Link Already Used" },
    error: { gradient: "from-red-600 to-pink-600", text: "Verification Failed" },
  };
  const { gradient, text: headingText } = headingMap[status] || headingMap.error;
  const canResend = status === "expired" || status === "error";

  return (
    <Shell mounted={mounted} onClose={onClose}>
      <div
        className={`bg-gradient-to-r ${gradient} px-6 py-12 text-white text-center`}
        role="status"
        aria-live="polite"
      >
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-white/20 rounded-full">
            <AlertCircle className="w-6 h-6" />
          </div>
        </div>
        <h3 className="text-2xl font-bold">{headingText}</h3>
      </div>

      <div className="p-8 space-y-5">
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="text-sm text-red-800">{errorMessage}</p>
        </div>

        {status === "used" && (
          <p className="text-sm text-gray-600 text-center">
            Your email is already verified. You can{" "}
            <button onClick={goHome} className="text-purple-600 hover:underline font-medium">
              log in
            </button>
            .
          </p>
        )}

        {canResend && (
          <form onSubmit={handleResend} className="space-y-3 border-t border-gray-100 pt-5">
            <p className="text-sm font-medium text-gray-700">Get a new verification link</p>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-purple-400" />
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={resendCooldown > 0}
                autoFocus
                className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-xl text-sm transition focus:ring-2 focus:ring-purple-500 disabled:bg-gray-50"
              />
            </div>
            <button
              type="submit"
              disabled={resending || resendCooldown > 0 || !email.trim()}
              className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2 transition"
            >
              {resending && <Loader2 className="w-4 h-4 animate-spin" />}
              {resendCooldown > 0
                ? `Resend available in ${resendCooldown}s`
                : resent
                ? "Send another link"
                : "Send new link"}
            </button>
            {resent && resendCooldown === 0 && (
              <p className="text-xs text-green-700 text-center">New link sent — check your inbox.</p>
            )}
          </form>
        )}

        <button
          onClick={goHome}
          className="w-full py-3 border-2 border-gray-200 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition"
        >
          Go to Home
        </button>
      </div>
    </Shell>
  );
};

const Shell = ({ children, onClose, mounted }) => (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
    <div
      className={`relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-purple-100 overflow-hidden
        transition-all duration-300 ease-out
        ${mounted ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2"}`}
    >
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition"
          aria-label="Close"
        >
          ✕
        </button>
      )}
      {children}
    </div>
  </div>
);

export default EmailVerificationHandler;
