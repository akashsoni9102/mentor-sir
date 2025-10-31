import React from "react";
import { useNavigate } from "react-router-dom";

const EnrollButton = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/payment");
  };

  return (
    <button
      onClick={handleClick}
      style={{
        padding: "10px 20px",
        background: "#9929EA",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        fontWeight: "600",
      }}
    >
      Enroll Now
    </button>
  );
};

export default EnrollButton;

// Payment Page Component
export const PaymentPage = () => {
  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      background: '#f9f9f9',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '15px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        padding: '20px',
        maxWidth: '400px',
        width: '100%',
        textAlign: 'center'
      }}>
        <h2>Scan & Pay</h2>
        <img 
          src='https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=PaymentInfo' 
          alt='QR Code'
          style={{ width: '250px', height: '250px', margin: '20px 0', borderRadius: '10px', border: '2px solid #eee' }}
        />
        <h3>Available Plans</h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          <li style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #ddd' }}><span>Basic</span><span>₹99</span></li>
          <li style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #ddd' }}><span>Standard</span><span>₹199</span></li>
          <li style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #ddd' }}><span>Premium</span><span>₹299</span></li>
        </ul>
        <footer style={{ marginTop: '15px', fontSize: '14px', color: '#555' }}>
          kindly took screenshot for need in future
        </footer>
      </div>
    </div>
  );
};


// import React from "react";

// const EnrollButton = () => {
//   return (
//     <button
//       style={{
//         padding: "10px 20px",
//         background: "#9929EA",
//         color: "#fff",
//         border: "none",
//         borderRadius: "5px",
//         cursor: "pointer",
//         fontWeight: "600",
//       }}
//     >
//       Enroll Now
//     </button>
//   );
// };

// export default EnrollButton;

// import React from "react";
// import Swal from "sweetalert2";
// import axios from "axios";

// const EnrollButton = ({ title, amount = 1 }) => {
//   const loadRazorpayScript = () => {
//     return new Promise((resolve) => {
//       if (document.getElementById("razorpay-script")) return resolve(true);
//       const script = document.createElement("script");
//       script.id = "razorpay-script";
//       script.src = "https://checkout.razorpay.com/v1/checkout.js";
//       script.onload = () => resolve(true);
//       script.onerror = () => resolve(false);
//       document.body.appendChild(script);
//     });
//   };

//   const openRazorpay = async () => {
//     const res = await loadRazorpayScript();
//     if (!res) {
//       Swal.fire({
//         title: "Error",
//         text: "Razorpay SDK failed to load. Are you online?",
//         icon: "error",
//         confirmButtonColor: "#9929EA",
//       });
//       return;
//     }

//     // ✅ Create order from backend
//     const { data } = await axios.post("http://localhost:5000/api/payment/create-order", {
//       amount,
//     });

//     const { order } = data;

//     const options = {
//       key: "rzp_live_RXO5B3MMVisGvA", // only public key
//       amount: order.amount,
//       currency: order.currency,
//       name: "Course Enrollment",
//       description: title,
//       order_id: order.id,
//       image: "/logo.png",
//       handler: async function (response) {
//         // ✅ Verify payment
//         const verify = await axios.post("http://localhost:5000/api/payment/verify-payment", response);
//         if (verify.data.success) {
//           Swal.fire({
//             title: "Payment Successful 🎉",
//             text: "Payment ID: " + response.razorpay_payment_id,
//             icon: "success",
//             confirmButtonColor: "#9929EA",
//           });
//         } else {
//           Swal.fire({
//             title: "Payment Failed",
//             text: "Verification failed. Please contact support.",
//             icon: "error",
//             confirmButtonColor: "#9929EA",
//           });
//         }
//       },
//       prefill: {
//         name: "Akash Soni",
//         email: "akashsoni9102@gmail.com",
//         contact: "7380594469",
//       },
//       theme: { color: "#9929EA" },
//     };

//     const paymentObject = new window.Razorpay(options);
//     paymentObject.open();
//   };

//   return (
//     <button
//       onClick={openRazorpay}
//       style={{
//         padding: "10px 20px",
//         background: "#9929EA",
//         color: "#fff",
//         border: "none",
//         borderRadius: "5px",
//         cursor: "pointer",
//         fontWeight: "600",
//       }}
//     >
//       Enroll Now
//     </button>
//   );
// };

// export default EnrollButton;
