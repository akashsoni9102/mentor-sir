import React from "react";
import { useNavigate } from "react-router-dom";

const EnrollButton = () => {
  const navigate = useNavigate();

  const handlePayment = () => {
    // Redirect to QR code payment page
    navigate("/payment");
  };

  return (
    <button
      onClick={handlePayment}
      className="group relative overflow-hidden w-full
                px-6 py-3
                rounded-xl
                font-bold text-base
                text-white shadow-xl hover:shadow-2xl
                transition-all duration-500 hover:scale-105 hover:-translate-y-1
                bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600
                hover:from-purple-700 hover:via-purple-800 hover:to-indigo-700
                border-2 border-purple-500 hover:border-purple-400"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                     -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      
      <span className="relative flex items-center justify-center gap-3">
        Enroll Now
      </span>
    </button>
  );
};

export default EnrollButton;


// import React from "react";
// import { useNavigate } from "react-router-dom";

// const EnrollButton = () => {
//   const navigate = useNavigate();

//   const handlePayment = () => {
//     // Redirect to QR code payment page
//     navigate("/payment");
//   };

//   return (
//     <button
//       onClick={handlePayment}
//       disabled
//       className="group relative overflow-hidden w-full
//                 px-6 py-3
//                 rounded-xl
//                 font-bold text-base
//                 text-white shadow-xl hover:shadow-2xl
//                 transition-all duration-500 hover:scale-105 hover:-translate-y-1
//                 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600
//                 hover:from-purple-700 hover:via-purple-800 hover:to-indigo-700
//                 border-2 border-purple-500 hover:border-purple-400"
//     >
//       <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
//                      -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      
//       <span className="relative flex items-center justify-center gap-3">
//         Enroll Now
//       </span>
//     </button>
//   );
// };

// export default EnrollButton;
