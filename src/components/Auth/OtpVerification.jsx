import React, { useState } from "react";
import Swal from "sweetalert2";
import { Mail, Loader2 } from "lucide-react";
import authService from "./AuthService";
import { setToken, setUser } from "../../utils/auth";

const OtpVerification = ({ email, onVerify, onCancel }) => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e?.preventDefault();
    if (!otp.trim() || otp.trim().length < 6) {
      Swal.fire("Invalid OTP", "Please enter the 6-digit OTP", "warning");
      return;
    }

    setLoading(true);
    try {
      const res = await authService.verifyOTP({ email, otp: otp.trim() });
      if (res.token && res.user) {
        setToken(res.token);
        setUser(res.user);
        Swal.fire("Verified!", "Account created successfully", "success");
        onVerify(res.token, res.user);
      } else {
        throw new Error(res.message || "Verification failed");
      }
    } catch (err) {
      Swal.fire("OTP Failed", err.message || "Invalid OTP", "error");
    } finally {
      setLoading(false);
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

      <form onSubmit={handleVerify} className="p-6 space-y-4">
        <div>
          <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">
            Enter 6-digit OTP
          </label>
          <input
            id="otp"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            placeholder="000000"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            className="w-full p-4 border-2 border-purple-200 rounded-xl text-center text-2xl font-bold tracking-[0.5em] focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
            autoFocus
            required
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading || otp.length < 6}
            className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? "Verifying..." : "Verify OTP"}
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
      </form>
    </div>
  );
};

export default OtpVerification;
