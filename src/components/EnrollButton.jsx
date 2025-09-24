import React from "react";

const EnrollButton = ({ title, amount = 1000000 }) => {
  // Function to dynamically load Razorpay script
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (document.getElementById("razorpay-script")) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.id = "razorpay-script";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const openRazorpay = async () => {
    const res = await loadRazorpayScript();

    if (!res) {
      alert("Razorpay SDK failed to load. Are you online?");
      return;
    }

    const options = {
      key: "YOUR_RAZORPAY_KEY_ID", // Replace with your actual Razorpay Key ID
      amount: amount, // in paise
      currency: "INR",
      name: "Course Enrollment",
      description: title,
      image: "/logo.png", // optional
      handler: function (response) {
        alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
        // TODO: Call your backend to verify payment
      },
      prefill: {
        name: "Student Name",
        email: "student@email.com",
        contact: "9876543210",
      },
      theme: { color: "#3399cc" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <button
      onClick={openRazorpay}
      style={{
        padding: "10px 20px",
        background: "#9929EA",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
      }}
    >
      Enroll Now
    </button>
  );
};

export default EnrollButton;
