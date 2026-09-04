import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Swal from "sweetalert2";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { verifyEmail, extractErrorMessage } from "../services/auth.service";
import { completeAuthSession, getDashboardPath } from "../auth.utils";

const EmailVerificationHandler = ({ setCurrentUser, onClose }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("verifying"); // "verifying", "success", "error", "expired", "used"
  const [errorMessage, setErrorMessage] = useState("");

  // The verification token is single-use on the backend (it's marked
  // `usedAt` on the first successful call). This effect previously had no
  // guard against firing more than once, unlike AuthProtectedRoute.jsx's
  // isMounted pattern for the same kind of single-shot async call. Two
  // things can trigger a second fire here: React 18 StrictMode's
  // intentional double-invoke of effects in development, and
  // useSearchParams() not guaranteeing a referentially stable object
  // across renders (it sits in the dependency array below). When that
  // happened, the first call would succeed and mark the token used, and
  // the second (redundant) call would hit the already-used token and
  // fail with "invalid or expired" — whichever setStatus call landed
  // last decided what the person actually saw, so a real, successful
  // verification could still show as failed.
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;

    let isMounted = true;

    const handleVerification = async () => {
      try {
        const token = searchParams.get("token");

        if (!token) {
          if (isMounted) {
            setStatus("error");
            setErrorMessage("Verification token not found in the link.");
          }
          return;
        }

        // Call verify-email endpoint with the token
        const verifyResponse = await verifyEmail({ token });
        if (!isMounted) return;

        if (!verifyResponse.success) {
          setStatus("error");
          setErrorMessage(verifyResponse.message || "Verification failed.");
          return;
        }

        const user = verifyResponse.user;
        if (!verifyResponse.token || !user) {
          throw new Error("Verification succeeded, but your session could not be created.");
        }

        completeAuthSession(verifyResponse.token, user);
        setCurrentUser(user);
        setStatus("success");

        setTimeout(() => {
          if (onClose) onClose();
          navigate(getDashboardPath(user), { replace: true });
        }, 1500);
      } catch (err) {
        if (!isMounted) return;

        const message = extractErrorMessage(err);

        // Check for specific error types from backend
        if (message.includes("already")) {
          setStatus("used");
          setErrorMessage("This verification link has already been used.");
        } else if (message.includes("expired")) {
          setStatus("expired");
          setErrorMessage("This verification link has expired. Please request a new one.");
        } else {
          setStatus("error");
          setErrorMessage(message || "Email verification failed. Please try again.");
        }
      }
    };

    handleVerification();

    return () => {
      isMounted = false;
    };
    // Intentionally run once: the verification token is single-use, so this
    // must fire exactly one time regardless of how many times the effect
    // itself re-runs (StrictMode, searchParams identity, etc.).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Loading state
  if (status === "verifying") {
    return (
      <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
        <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-purple-100 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-12 text-white text-center">
            <div className="flex justify-center mb-4">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
            <h3 className="text-xl font-bold">Verifying Your Email</h3>
            <p className="text-purple-100 text-sm mt-2">Please wait...</p>
          </div>
        </div>
      </div>
    );
  }

  // Success state
  if (status === "success") {
    return (
      <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
        <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-purple-100 overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-12 text-white text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-white/20 rounded-full">
                <CheckCircle className="w-6 h-6" />
              </div>
            </div>
            <h3 className="text-2xl font-bold">Email Verification Successful!</h3>
            <p className="text-green-100 text-sm mt-2">Redirecting to your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  // Error states
  let bgGradient = "from-red-600 to-pink-600";
  let headingText = "Verification Failed";

  if (status === "expired") {
    bgGradient = "from-orange-600 to-red-600";
    headingText = "Verification Link Expired";
  } else if (status === "used") {
    bgGradient = "from-blue-600 to-indigo-600";
    headingText = "Link Already Used";
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-red-100 overflow-hidden">
        <div className={`bg-gradient-to-r ${bgGradient} px-6 py-12 text-white text-center`}>
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-white/20 rounded-full">
              <AlertCircle className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-2xl font-bold">{headingText}</h3>
        </div>

        <div className="p-8 space-y-6">
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="text-sm text-red-800">{errorMessage}</p>
          </div>

          {status === "expired" && (
            <p className="text-sm text-gray-600 text-center">
              Please register again or{" "}
              <button
                onClick={() => navigate("/?auth=login", { replace: true })}
                className="text-purple-600 hover:underline font-medium"
              >
                request a new verification email
              </button>
              .
            </p>
          )}

          {status === "used" && (
            <p className="text-sm text-gray-600 text-center">
              Your email is already verified. You can now{" "}
              <button
                onClick={() => navigate("/?auth=login", { replace: true })}
                className="text-purple-600 hover:underline font-medium"
              >
                log in
              </button>
              .
            </p>
          )}

          <button
            onClick={() => navigate("/?auth=login", { replace: true })}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl hover:opacity-90 transition"
          >
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmailVerificationHandler;
