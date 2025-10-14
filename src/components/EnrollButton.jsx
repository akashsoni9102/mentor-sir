import React from "react";

const EnrollButton = ({ formUrl }) => {
  const handleClick = () => {
    if (!formUrl) return;

    // Open Google Form in a new tab
    window.open(formUrl, "_blank", "noopener,noreferrer");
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
        transition: "transform 0.2s",
      }}
      onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
      onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      Enroll Now
    </button>
  );
};

export default EnrollButton;



// import React from "react";
// import Swal from "sweetalert2";

// const EnrollButton = ({ title, amount = 1000000 }) => {
//   // Function to dynamically load Razorpay script
//   const loadRazorpayScript = () => {
//     return new Promise((resolve) => {
//       if (document.getElementById("razorpay-script")) {
//         resolve(true);
//         return;
//       }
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

//     const options = {
//       key: "YOUR_RAZORPAY_KEY_ID", // Replace with your actual Razorpay Key ID
//       amount: amount, // in paise
//       currency: "INR",
//       name: "Course Enrollment",
//       description: title,
//       image: "/logo.png", // optional
//       handler: function (response) {
//         Swal.fire({
//           title: "Payment Successful 🎉",
//           text: "Payment ID: " + response.razorpay_payment_id,
//           icon: "success",
//           confirmButtonColor: "#9929EA",
//         });
//         // TODO: Call your backend to verify payment
//       },
//       prefill: {
//         name: "Student Name",
//         email: "student@email.com",
//         contact: "9876543210",
//       },
//       theme: { color: "#9929EA" },
//     };

//     const rzp = new window.Razorpay(options);
//     rzp.open();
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
