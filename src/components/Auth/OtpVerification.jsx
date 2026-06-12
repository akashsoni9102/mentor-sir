import React, { useState } from "react";
import Swal from "sweetalert2";
import  authService  from "./AuthService";
import { setToken, setUser } from "../../utils/auth";

const OtpVerification = ({ email, onVerify, onCancel, tempUserData }) => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    setLoading(true);
    try {
      const res = await authService.verifyOTP({ email, otp });
      if (res.token && res.user) {
        setToken(res.token);
        setUser(res.user);
        Swal.fire("Verified!", "Account created successfully", "success");
        onVerify(res.token, res.user);
      } else throw new Error(res.message);
    } catch (err) {
      Swal.fire("OTP Failed", err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-60">
      <div className="bg-white p-6 rounded-2xl max-w-md w-full shadow-2xl border-t-4 border-purple-600">
        <h3 className="text-xl font-bold mb-2">Verify OTP</h3>
        <p className="text-gray-600 mb-4">Sent to {email}</p>
        <input type="text" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} className="w-full p-3 border rounded-xl mb-4" autoFocus />
        <div className="flex gap-3">
          <button onClick={handleVerify} disabled={loading} className="flex-1 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700">Verify</button>
          <button onClick={onCancel} className="flex-1 py-2 border rounded-xl">Cancel</button>
        </div>
      </div>
    </div>
  );
};
export default OtpVerification;