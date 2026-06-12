// import React, { useState } from "react";
// import Swal from "sweetalert2";
// import { User, Mail, Lock, Loader2 } from "lucide-react";
// import { authService } from "./AuthService";
// import { setToken, setUser } from "../../utils/auth";
// import { showRegistrationSuccess, showNetworkError } from "../../utils/sweetAlertConfig";

// const RegisterForm = ({ onSuccess, onSwitchToLogin, setCurrentUser, setOtpMode, setOtpEmail }) => {
//   const [formData, setFormData] = useState({
//     name: "",
//     lastname: "",
//     email: "",
//     password: "",
//   });
//   const [isLoading, setIsLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       const response = await authService.signup({
//         name: formData.name + " " + formData.lastname, // combine first + last
//         email: formData.email,
//         password: formData.password,
//       });

//       if (response.success) {
//         if (response.message.includes("OTP sent") || response.message.includes("OTP Sent")) {
//           // OTP required
//           Swal.fire({
//             title: "OTP Sent! ✅",
//             text: response.message,
//             icon: "success",
//             confirmButtonColor: "#9929EA",
//           });

//           if (setOtpMode && setOtpEmail) {
//             setOtpMode(true);
//             setOtpEmail(formData.email);
//           }
//         } else {
//           // Direct registration success
//           await showRegistrationSuccess(response.message || "Account created successfully!");
//           if (onSuccess) onSuccess();
//         }
//       } else {
//         await Swal.fire({
//           title: "Registration Failed ❌",
//           text: response.message || "Registration failed. Please try again.",
//           icon: "error",
//           confirmButtonColor: "#9929EA",
//         });
//       }
//     } catch (error) {
//       await showNetworkError(error.message || "Something went wrong.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-6">
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
//         {/* First Name Input */}
//         <div className="relative group">
//           <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//             <User className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
//           </div>
//           <input
//             type="text"
//             name="name"
//             placeholder="First Name"
//             value={formData.name}
//             onChange={handleChange}
//             className="w-full 
//                      pl-12 pr-4 py-3
//                      text-base
//                      border border-gray-300 hover:border-purple-300 focus:border-purple-500
//                      rounded-xl
//                      focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
//                      transition-all duration-300 hover:shadow-md focus:shadow-lg
//                      bg-white hover:bg-purple-50/30 focus:bg-white"
//             required
//           />
//         </div>
        
//         {/* Last Name Input */}
//         <div className="relative group">
//           <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//             <User className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
//           </div>
//           <input
//             type="text"
//             name="lastname"
//             placeholder="Last Name"
//             value={formData.lastname}
//             onChange={handleChange}
//             className="w-full 
//                      pl-12 pr-4 py-3
//                      text-base
//                      border border-gray-300 hover:border-purple-300 focus:border-purple-500
//                      rounded-xl
//                      focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
//                      transition-all duration-300 hover:shadow-md focus:shadow-lg
//                      bg-white hover:bg-purple-50/30 focus:bg-white"
//             required
//           />
//         </div>
//       </div>

//       {/* Email Input */}
//       <div className="relative group">
//         <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//           <Mail className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
//         </div>
//         <input
//           type="email"
//           name="email"
//           placeholder="Your Email Address"
//           value={formData.email}
//           onChange={handleChange}
//           className="w-full 
//                    pl-12 pr-4 py-3
//                    text-base
//                    border border-gray-300 hover:border-purple-300 focus:border-purple-500
//                    rounded-xl
//                    focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
//                    transition-all duration-300 hover:shadow-md focus:shadow-lg
//                    bg-white hover:bg-purple-50/30 focus:bg-white"
//           required
//         />
//       </div>

//       {/* Password Input */}
//       <div className="relative group">
//         <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//           <Lock className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
//         </div>
//         <input
//           type="password"
//           name="password"
//           placeholder="Your Password"
//           value={formData.password}
//           onChange={handleChange}
//           className="w-full 
//                    pl-12 pr-4 py-3
//                    text-base
//                    border border-gray-300 hover:border-purple-300 focus:border-purple-500
//                    rounded-xl
//                    focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
//                    transition-all duration-300 hover:shadow-md focus:shadow-lg
//                    bg-white hover:bg-purple-50/30 focus:bg-white"
//           required
//         />
//       </div>

//       {/* Submit Button */}
//       <button
//         type="submit"
//         disabled={isLoading}
//         className="group relative overflow-hidden w-full
//                   px-6 py-3
//                   rounded-xl
//                   font-bold text-base
//                   text-white shadow-xl hover:shadow-2xl
//                   transition-all duration-500 hover:scale-105 hover:-translate-y-1
//                   bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600
//                   hover:from-purple-700 hover:via-purple-800 hover:to-indigo-700
//                   border-2 border-purple-500 hover:border-purple-400
//                   disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:-translate-y-0"
//       >
//         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
//                        -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        
//         <span className="relative flex items-center justify-center gap-3">
//           {isLoading ? (
//             <>
//               <Loader2 className="w-5 h-5 animate-spin" />
//               Creating Account...
//             </>
//           ) : (
//             <>
//               <User className="w-5 h-5 group-hover:animate-bounce" />
//               Create Account
//             </>
//           )}
//         </span>
//       </button>
//     </form>
//   );
// };

// export default RegisterForm;
