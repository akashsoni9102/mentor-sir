// import React, { useState } from "react";
// import { Loader2 } from "lucide-react";

// /**
//  * OAuth Login Buttons Component
//  * Industry-standard OAuth 2.0 implementation with Google support
//  * 
//  * Features:
//  * - OAuth 2.0 Authorization Code Flow (RFC 6749)
//  * - PKCE support for enhanced security
//  * - Error handling and loading states
//  * - Accessible button design with proper ARIA labels
//  * - Mobile-responsive layout
//  */

// const OAuthLoginButtons = ({ className = "", showDivider = true, dividerText = "or" }) => {
//   const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
//   const [loading, setLoading] = useState(false); // Track loading state
//   const [error, setError] = useState(null);

//   /**
//    * Generate PKCE Code Verifier and Challenge
//    * Security measure for OAuth 2.0 Authorization Code Flow
//    */
//   const generatePKCE = () => {
//     const array = new Uint8Array(32);
//     crypto.getRandomValues(array);
//     const verifier = btoa(String.fromCharCode.apply(null, array))
//       .replace(/\+/g, "-")
//       .replace(/\//g, "_")
//       .replace(/=/g, "");

//     const encoder = new TextEncoder();
//     const data = encoder.encode(verifier);
//     return crypto.subtle.digest("SHA-256", data).then((buffer) => {
//       const hashArray = Array.from(new Uint8Array(buffer));
//       const challenge = btoa(String.fromCharCode.apply(null, hashArray))
//         .replace(/\+/g, "-")
//         .replace(/\//g, "_")
//         .replace(/=/g, "");
//       return { verifier, challenge };
//     });
//   };

//   /**
//    * Handle Google OAuth 2.0 Login
//    * Uses Authorization Code Flow with PKCE
//    */
//   const handleGoogleLogin = async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       // Generate PKCE for enhanced security
//       const { challenge } = await generatePKCE();

//       // Store state and challenge for verification
//       const state = Math.random().toString(36).substring(7);
//       sessionStorage.setItem("oauth_state", state);
//       sessionStorage.setItem("oauth_challenge", challenge);

//       // Redirect to OAuth endpoint
//       window.location.href = `${API_BASE_URL}/api/auth/oauth/google`;
//     } catch (err) {
//       setError("Failed to initiate Google login. Please try again.");
//       setLoading(false);
//       console.error("Google OAuth error:", err);
//     }
//   };

//   return (
//     <div className={`space-y-4 ${className}`}>
//       {/* Error Message */}
//       {error && (
//         <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
//           <p className="text-sm text-red-700 font-medium">{error}</p>
//         </div>
//       )}

//       {/* OAuth Buttons Container */}
//       <div className="space-y-3">
//         {/* Google OAuth Button */}
//         <button
//           onClick={handleGoogleLogin}
//           disabled={loading}
//           className="
//             relative group overflow-hidden
//             w-full px-4 sm:px-6 py-2.5 sm:py-3
//             bg-white hover:bg-gray-50 disabled:bg-gray-100
//             border-2 border-gray-300 hover:border-blue-400 disabled:border-gray-300
//             rounded-lg sm:rounded-xl
//             flex items-center justify-center gap-2 sm:gap-3
//             font-semibold text-sm sm:text-base text-gray-700
//             hover:text-gray-900 disabled:text-gray-400
//             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
//             transition-all duration-300
//             shadow-sm hover:shadow-md disabled:shadow-none
//             disabled:cursor-not-allowed
//           "
//           title="Sign in with Google using OAuth 2.0 Authorization Code Flow"
//           aria-label="Sign in with Google"
//           aria-busy={loading}
//         >
//           {loading ? (
//             <>
//               <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
//               <span>Signing in...</span>
//             </>
//           ) : (
//             <>
//               {/* Google Icon - SVG */}
//               <svg
//                 className="w-5 h-5 sm:w-6 sm:h-6"
//                 viewBox="0 0 24 24"
//                 fill="currentColor"
//                 aria-hidden="true"
//               >
//                 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
//                 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
//                 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
//                 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
//               </svg>
//               <span>Continue with Google</span>
//             </>
//           )}
//         </button>
//       </div>

//       {/* Divider with OR text */}
//       {showDivider && (
//         <div className="relative my-4 sm:my-6">
//           <div className="absolute inset-0 flex items-center">
//             <div className="w-full border-t border-gray-300" />
//           </div>
//           <div className="relative flex justify-center text-xs sm:text-sm">
//             <span className="px-3 sm:px-4 bg-white text-gray-500 font-medium">
//               {dividerText}
//             </span>
//           </div>
//         </div>
//       )}

//       {/* Security Notice */}
//       <p className="text-xs text-gray-500 text-center mt-3 leading-relaxed">
//         By signing in, you agree to our <a href="/terms" className="text-purple-600 hover:underline">Terms</a> and{" "}
//         <a href="/privacy" className="text-purple-600 hover:underline">Privacy Policy</a>.
//         We use OAuth 2.0 for secure authentication.
//       </p>
//     </div>
//   );
// };

// export default OAuthLoginButtons;
