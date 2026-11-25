import React, { useEffect, useState } from "react";
import { Loader2, CreditCard } from "lucide-react";
import api from "../services/api/client";
import { useNavigate } from "react-router-dom";
import { getStoredToken, getStoredUser } from "../features/auth/auth.utils";
import { notify, errorMessage } from "../shared/notify";

export default function EnrollPage() {
  const [processing, setProcessing] = useState(false);
  const PROGRAM_PRICE = 11999; // Mains Training Program 2.0 — price in INR (paise sent to Razorpay)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    const token = getStoredToken();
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
    const token = getStoredToken();

    if (!isTokenValid(token)) {
      // A modal is right here: the user has to make a choice.
      const { isConfirmed } = await notify.modal.warning(
        "Login required",
        "Please log in to continue to checkout.",
        { showCancelButton: true, confirmButtonText: "Log in", cancelButtonText: "Not now" },
      );
      if (isConfirmed) {
        navigate("/");
        window.dispatchEvent(new CustomEvent("openLoginModal"));
      }
      return;
    }

    setProcessing(true);

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error("We couldn't load the payment gateway. Check your internet connection and try again.");
      }

      const orderRes = await api.post("/payment/create-order", { amount: PROGRAM_PRICE });

      const { order, key } = orderRes.data;
      const user = getStoredUser() || {};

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
          try {
            await api.post("/payment/verify", {
              razorpay_order_id: res.razorpay_order_id,
              razorpay_payment_id: res.razorpay_payment_id,
              razorpay_signature: res.razorpay_signature,
            });
          } catch {
            // Money may already have left the account, so never fail silently
            // (this used to be an unhandled rejection with no message at all).
            setProcessing(false);
            await notify.modal.warning(
              "We couldn't confirm your payment yet",
              `Your payment may have gone through. Please don't pay again. Check your dashboard in a few minutes, and if the course doesn't appear contact support with this payment ID: ${res.razorpay_payment_id}`,
              { confirmButtonText: "Go to dashboard" },
            );
            navigate("/student");
            return;
          }
          // Brief confirmation, then straight to the dashboard.
          await notify.modal.success("Payment successful 🎉", "Taking you to your dashboard…", {
            timer: 2500,
            timerProgressBar: true,
            showConfirmButton: false,
          });
          navigate("/student");
        },
        modal: {
          // Razorpay shows its own failure / retry screen inside the checkout.
          ondismiss: () => setProcessing(false),
        },
      };

      new window.Razorpay(options).open();
    } catch (err) {
      setProcessing(false);
      notify.modal.error(
        "Couldn't start payment",
        errorMessage(err, "Something went wrong while starting your payment. Please try again."),
        { confirmButtonText: "OK" },
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* 🛒 CART ITEM */}
        <div className="lg:col-span-2 bg-white p-4 sm:p-6 rounded-2xl shadow-lg">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
            🛒 Your Cart
          </h2>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 p-4 sm:p-6 border border-gray-200 rounded-xl">
            <div className="flex-1">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">
                Mains Training Program 2.0
              </h3>
              <p className="text-sm text-gray-600">
                Full access • Recorded + Live
              </p>
            </div>
            <strong className="text-lg sm:text-xl font-bold text-gray-900">
              ₹11,999
            </strong>
          </div>
        </div>

        {/* 💳 ORDER SUMMARY */}
        <div className="lg:col-span-1 bg-white p-4 sm:p-6 rounded-2xl shadow-lg h-fit">
          <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">
            Order Summary
          </h3>

          <div className="flex justify-between text-sm sm:text-base mb-2">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium text-gray-900">₹11,999</span>
          </div>

          <div className="flex justify-between text-sm sm:text-base mb-3">
            <span className="text-gray-600">Tax</span>
            <span className="font-medium text-gray-900">₹0</span>
          </div>

          <hr className="my-3 sm:my-4 border-gray-200" />

          <div className="flex justify-between font-bold text-base sm:text-lg mb-4 sm:mb-6">
            <span className="text-gray-900">Total</span>
            <span className="text-gray-900">₹11,999</span>
          </div>

          <button
            onClick={handlePayment}
            disabled={processing}
            className={`w-full py-3 sm:py-4 px-4 rounded-xl border-none text-white text-sm sm:text-base font-bold transition-all ${
              processing
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 cursor-pointer active:scale-95"
            } flex items-center justify-center gap-2`}
          >
            {processing ? (
              <>
                <Loader2 size={18} className="animate-spin" />{" "}
                <span>Processing...</span>
              </>
            ) : isLoggedIn ? (
              <>
                <CreditCard size={18} /> <span>Pay Securely</span>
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


// import React, { useEffect, useState } from "react";
// import { Loader2, CreditCard } from "lucide-react";
// import api from "../services/api/client";
// // import { useNavigate } from "react-router-dom";

// const API_URL =
//   import.meta.env.VITE_API_URL ||
//   "http://127.0.0.1:5000";

// const API = `${API_URL}/api`;

// export default function EnrollPage() {
//   const [processing, setProcessing] = useState(false);
//   const PROGRAM_PRICE = 11999; // Mains Training Program 2.0 — price in INR (paise sent to Razorpay)
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     window.scrollTo(0, 0);
//     const token = localStorage.getItem("token");
//     setIsLoggedIn(isTokenValid(token));
//   }, []);

//   const isTokenValid = (token) => {
//     try {
//       if (!token) return false;
//       const payload = JSON.parse(atob(token.split(".")[1]));
//       return !payload.exp || Date.now() < payload.exp * 1000;
//     } catch {
//       return false;
//     }
//   };

//   const loadRazorpayScript = () =>
//     new Promise((resolve) => {
//       if (window.Razorpay) return resolve(true);
//       const script = document.createElement("script");
//       script.src = "https://checkout.razorpay.com/v1/checkout.js";
//       script.onload = () => resolve(true);
//       script.onerror = () => resolve(false);
//       document.body.appendChild(script);
//     });

//   const handlePayment = async () => {
//     const token = localStorage.getItem("token");

//     if (!isTokenValid(token)) {
//       Swal.fire({
//         title: "Login Required",
//         text: "Please login to continue checkout",
//         icon: "warning",
//         confirmButtonColor: "#9929EA",
//       }).then(() => {
//         navigate("/");
//         window.dispatchEvent(new CustomEvent("openLoginModal"));
//       });
//       return;
//     }

//     setProcessing(true);

//     try {
//       await loadRazorpayScript();

//       const orderRes = await axios.post(
//         `${API}/payment/create-order`,
//         { amount: PROGRAM_PRICE },
//         { headers: { Authorization: `Bearer ${token}` } },
//       );

//       const { order, key } = orderRes.data;
//       const user = JSON.parse(localStorage.getItem("user") || "{}");

//       const options = {
//         key,
//         amount: order.amount,
//         currency: "INR",
//         name: "MentorSir",
//         description: "Mains Training Program 2.0",
//         order_id: order.id,
//         prefill: {
//           name: user.name,
//           email: user.email,
//           contact: user.phone,
//         },
//         theme: { color: "#9929EA" },
//         handler: async (res) => {
//           await axios.post(
//             `${API}/payment/verify`,
//             {
//               razorpay_order_id: res.razorpay_order_id,
//               razorpay_payment_id: res.razorpay_payment_id,
//               razorpay_signature: res.razorpay_signature,
//             },
//             { headers: { Authorization: `Bearer ${token}` } },
//           );
//           Swal.fire("Payment Successful 🎉", "", "success");
//           navigate("/student");
//         },
//         modal: {
//           ondismiss: () => setProcessing(false),
//         },
//       };

//       new window.Razorpay(options).open();
//     } catch {
//       setProcessing(false);
//       Swal.fire("Payment Failed", "", "error");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-6 sm:py-8 px-4 sm:px-6">
//       <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
//         {/* 🛒 CART ITEM */}
//         <div className="lg:col-span-2 bg-white p-4 sm:p-6 rounded-2xl shadow-lg">
//           <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
//             🛒 Your Cart
//           </h2>

//           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 p-4 sm:p-6 border border-gray-200 rounded-xl">
//             <div className="flex-1">
//               <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">
//                 Mains Training Program 2.0
//               </h3>
//               <p className="text-sm text-gray-600">
//                 Full access • Recorded + Live
//               </p>
//             </div>
//             <strong className="text-lg sm:text-xl font-bold text-gray-900">
//               ₹11,999
//             </strong>
//           </div>
//         </div>

//         {/* 💳 ORDER SUMMARY */}
//         <div className="lg:col-span-1 bg-white p-4 sm:p-6 rounded-2xl shadow-lg h-fit">
//           <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">
//             Order Summary
//           </h3>

//           <div className="flex justify-between text-sm sm:text-base mb-2">
//             <span className="text-gray-600">Subtotal</span>
//             <span className="font-medium text-gray-900">₹11,999</span>
//           </div>

//           <div className="flex justify-between text-sm sm:text-base mb-3">
//             <span className="text-gray-600">Tax</span>
//             <span className="font-medium text-gray-900">₹0</span>
//           </div>

//           <hr className="my-3 sm:my-4 border-gray-200" />

//           <div className="flex justify-between font-bold text-base sm:text-lg mb-4 sm:mb-6">
//             <span className="text-gray-900">Total</span>
//             <span className="text-gray-900">₹11,999</span>
//           </div>

//           <button
//             onClick={handlePayment}
//             disabled={processing}
//             className={`w-full py-3 sm:py-4 px-4 rounded-xl border-none text-white text-sm sm:text-base font-bold transition-all ${
//               processing
//                 ? "bg-gray-400 cursor-not-allowed"
//                 : "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 cursor-pointer active:scale-95"
//             } flex items-center justify-center gap-2`}
//           >
//             {processing ? (
//               <>
//                 <Loader2 size={18} className="animate-spin" />{" "}
//                 <span>Processing...</span>
//               </>
//             ) : isLoggedIn ? (
//               <>
//                 <CreditCard size={18} /> <span>Pay Securely</span>
//               </>
//             ) : (
//               "Login to Continue"
//             )}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

