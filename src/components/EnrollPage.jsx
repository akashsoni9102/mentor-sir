import React, { useEffect, useState } from "react";
import { Loader2, CreditCard } from "lucide-react";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const API_URL =
  import.meta.env.VITE_BACKEND_URL ||
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000";

const API = `${API_URL}/api`;

export default function EnrollPage() {
  const [processing, setProcessing] = useState(false);
  const [amount] = useState(1);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    const token = localStorage.getItem("token");
    setIsLoggedIn(isTokenValid(token));
  }, []);

  const isTokenValid = (token) => {
    try {
      if (!token) return false;
      const payload = JSON.parse(atob(token.split(".")[1]));
      return !payload.exp || Date.now() < payload.exp * 1000;
    } catch {
      return false;
    }
  };

  const loadRazorpayScript = () =>
    new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handlePayment = async () => {
    const token = localStorage.getItem("token");

    if (!isTokenValid(token)) {
      Swal.fire({
        title: "Login Required",
        text: "Please login to continue checkout",
        icon: "warning",
        confirmButtonColor: "#9929EA",
      }).then(() => {
        navigate("/");
        window.dispatchEvent(new CustomEvent("openLoginModal"));
      });
      return;
    }

    setProcessing(true);

    try {
      await loadRazorpayScript();

      const orderRes = await axios.post(
        `${API}/payment/create-order`,
        { amount },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const { order, key } = orderRes.data;
      const user = JSON.parse(localStorage.getItem("user") || "{}");

      const options = {
        key,
        amount: order.amount,
        currency: "INR",
        name: "MentorSir",
        description: "Mains Training Program 2.0",
        order_id: order.id,
        prefill: {
          name: user.name,
          email: user.email,
          contact: user.phone,
        },
        theme: { color: "#9929EA" },
        handler: async (res) => {
          await axios.post(
            `${API}/payment/verify`,
            {
              razorpay_order_id: res.razorpay_order_id,
              razorpay_payment_id: res.razorpay_payment_id,
              razorpay_signature: res.razorpay_signature,
            },
            { headers: { Authorization: `Bearer ${token}` } }
          );
          Swal.fire("Payment Successful 🎉", "", "success");
          navigate("/student");
        },
        modal: {
          ondismiss: () => setProcessing(false),
        },
      };

      new window.Razorpay(options).open();
    } catch {
      setProcessing(false);
      Swal.fire("Payment Failed", "", "error");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f5f6fa", padding: 24 }}>
      <div
        style={{
          maxWidth: 1100,
          margin: "auto",
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 24,
        }}
      >
        {/* 🛒 CART ITEM */}
        <div
          style={{
            background: "#fff",
            padding: 24,
            borderRadius: 16,
            boxShadow: "0 8px 24px rgba(0,0,0,.08)",
          }}
        >
          <h2 style={{ marginBottom: 16 }}>🛒 Your Cart</h2>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: 16,
              border: "1px solid #eee",
              borderRadius: 12,
            }}
          >
            <div>
              <h3>Mains Training Program 2.0</h3>
              <p style={{ color: "#666", fontSize: 14 }}>
                Full access • Recorded + Live
              </p>
            </div>
            <strong style={{ fontSize: 18 }}>₹11,999</strong>
          </div>
        </div>

        {/* 💳 ORDER SUMMARY */}
        <div
          style={{
            background: "#fff",
            padding: 24,
            borderRadius: 16,
            boxShadow: "0 8px 24px rgba(0,0,0,.08)",
            height: "fit-content",
          }}
        >
          <h3 style={{ marginBottom: 16 }}>Order Summary</h3>

          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Subtotal</span>
            <span>₹11,999</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Tax</span>
            <span>₹0</span>
          </div>

          <hr style={{ margin: "12px 0" }} />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontWeight: 700,
              fontSize: 18,
            }}
          >
            <span>Total</span>
            <span>₹11,999</span>
          </div>

          <button
            onClick={handlePayment}
            disabled={processing}
            style={{
              marginTop: 20,
              width: "100%",
              padding: 14,
              borderRadius: 12,
              border: "none",
              background: processing
                ? "#ccc"
                : "linear-gradient(135deg,#9929EA,#6A1B9A)",
              color: "#fff",
              fontSize: 16,
              fontWeight: 700,
              cursor: processing ? "not-allowed" : "pointer",
            }}
          >
            {processing ? (
              <>
                <Loader2 size={18} className="animate-spin" /> Processing...
              </>
            ) : isLoggedIn ? (
              <>
                <CreditCard size={18} /> Pay Securely
              </>
            ) : (
              "Login to Continue"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
