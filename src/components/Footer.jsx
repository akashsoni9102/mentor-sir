// import React, { useEffect } from "react";
// import { Link } from "react-router-dom";
// import { Instagram, Youtube, Send } from "lucide-react"; // Send = Telegram icon substitute

// const Footer = () => {
//   const mainColor = "#9929EA"; // Brand color
//   const hoverColor = "#B454FF"; // Hover color

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   return (
//     <footer
//       className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900
//                  py-6 sm:py-8 md:py-10 lg:py-12 xl:py-16
//                  px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16"
//     >
//       {/* Subtle Background Pattern */}
//       <div className="absolute inset-0 opacity-5">
//         <div
//           className="absolute inset-0"
//           style={{
//             backgroundImage: `radial-gradient(circle at 25% 25%, ${mainColor} 2px, transparent 2px)`,
//             backgroundSize: "50px 50px",
//           }}
//         ></div>
//       </div>

//       {/* Main Content Container */}
//       <div className="relative z-10 max-w-6xl mx-auto">
//         {/* Main Footer Content */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
//           {/* Brand Section */}
//           <div className="text-center md:text-left">
//             <Link
//               to="/"
//               onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//               className="inline-block group"
//             >
//               <h3
//                 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4
//                              bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent
//                              hover:from-purple-300 hover:to-indigo-300 transition-all duration-300
//                              group-hover:scale-110 cursor-pointer"
//               >
//                 m|s
//               </h3>
//             </Link>
//             <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-xs mx-auto md:mx-0">
//               Empowering UPSC aspirants with expert guidance and proven
//               strategies for success.
//             </p>
//           </div>

//           {/* Quick Links */}
//           <div className="text-center">
//             <h4 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4">
//               Quick Links
//             </h4>
//             <div className="space-y-2 sm:space-y-3">
//               {[
//                 { to: "/mains-programs", text: "Mains Training" },
//                 { to: "/mentors", text: "Meet Mentors" },
//                 { to: "/testimonials", text: "Testimonials" },
//                 { to: "/contactus", text: "Contact Us" },
//               ].map((link, idx) => (
//                 <Link
//                   key={idx}
//                   to={link.to}
//                   onClick={() =>
//                     window.scrollTo({ top: 0, behavior: "smooth" })
//                   }
//                   className="block text-gray-300 hover:text-purple-400 
//                                text-sm sm:text-base font-medium
//                                transition-all duration-300 hover:translate-x-1
//                                hover:drop-shadow-sm"
//                 >
//                   {link.text}
//                 </Link>
//               ))}
//             </div>
//           </div>

//           {/* Connect Section */}
//           <div className="text-center md:text-right">
//             <h4 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4">
//               Connect With Us
//             </h4>

//             {/* Social Media Icons */}
//             <div className="flex justify-center md:justify-end gap-3 sm:gap-4 mb-4">
//               {[
//                 {
//                   Icon: Instagram,
//                   label: "Instagram",
//                   color: "hover:text-pink-400",
//                   link: "https://www.instagram.com/mentorsir.official?igsh=MWxqMXoycTBuam9tOQ==",
//                 },
//                 {
//                   Icon: Send, // Telegram
//                   label: "Telegram",
//                   color: "hover:text-sky-400",
//                   link: "https://t.me/mentorsir",
//                 },
//                 {
//                   Icon: Youtube,
//                   label: "YouTube",
//                   color: "hover:text-red-500",
//                   link: "https://m.youtube.com/@mentorsir.official",
//                 },
//               ].map(({ Icon, label, color, link }, idx) => (
//                 <a
//                   key={idx}
//                   href={link}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   aria-label={label}
//                   className={`p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20
//                                backdrop-blur-sm border border-white/20 hover:border-white/40
//                                transition-all duration-300 hover:scale-110 hover:-translate-y-1
//                                cursor-pointer group ${color}`}
//                 >
//                   <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300 group-hover:text-current transition-colors duration-300" />
//                 </a>
//               ))}
//             </div>

//             <p className="text-gray-400 text-xs sm:text-sm">
//               Follow us for updates and tips
//             </p>
//           </div>
//         </div>

//         {/* Divider */}
//         <div className="border-t border-gray-700 pt-6 sm:pt-8">
//           <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
//             {/* Copyright */}
//             <p className="text-gray-400 text-xs sm:text-sm text-center sm:text-left">
//               © {new Date().getFullYear()}{" "}
//               <span className="font-semibold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
//                 m|s
//               </span>
//               . All rights reserved.
//             </p>

//             {/* Additional Links */}
//             <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm">
//               <a
//                 href="#"
//                 className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
//               >
//                 Privacy Policy
//               </a>
//               <a
//                 href="#"
//                 className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
//               >
//                 Terms of Service
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Instagram, Youtube, Send } from "lucide-react";

const Footer = () => {
  const mainColor = "#9929EA";
  const hoverColor = "#B454FF";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <footer
      className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900
                 py-6 sm:py-8 md:py-10 lg:py-12 xl:py-16
                 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16"
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, ${mainColor} 2px, transparent 2px)`,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-block group"
            >
              <h3
                className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4
                           bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent
                           hover:from-purple-300 hover:to-indigo-300 transition-all duration-300
                           group-hover:scale-110 cursor-pointer"
              >
                m|s
              </h3>
            </Link>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-xs mx-auto md:mx-0">
              Empowering UPSC aspirants with expert guidance and proven strategies for success.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4">
              Quick Links
            </h4>
            <div className="space-y-2 sm:space-y-3">
              {[
                { to: "/mains-programs", text: "Mains Training" },
                { to: "/mentors", text: "Meet Mentors" },
                { to: "/testimonials", text: "Testimonials" },
                { to: "/contactus", text: "Contact Us" },
              ].map((link, idx) => (
                <Link
                  key={idx}
                  to={link.to}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="block text-gray-300 hover:text-purple-400 
                             text-sm sm:text-base font-medium
                             transition-all duration-300 hover:translate-x-1
                             hover:drop-shadow-sm"
                >
                  {link.text}
                </Link>
              ))}
            </div>
          </div>

          {/* Connect Section */}
          <div className="text-center md:text-right">
            <h4 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4">
              Connect With Us
            </h4>

            <div className="flex justify-center md:justify-end gap-3 sm:gap-4 mb-4">
              {[
                {
                  Icon: Instagram,
                  label: "Instagram",
                  color: "hover:text-pink-400",
                  link: "https://www.instagram.com/mentorsir.official?igsh=MWxqMXoycTBuam9tOQ==",
                },
                {
                  Icon: Send,
                  label: "Telegram",
                  color: "hover:text-sky-400",
                  link: "https://t.me/mentorsir",
                },
                {
                  Icon: Youtube,
                  label: "YouTube",
                  color: "hover:text-red-500",
                  link: "https://m.youtube.com/@mentorsir.official",
                },
              ].map(({ Icon, label, color, link }, idx) => (
                <a
                  key={idx}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20
                               backdrop-blur-sm border border-white/20 hover:border-white/40
                               transition-all duration-300 hover:scale-110 hover:-translate-y-1
                               cursor-pointer group ${color}`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300 group-hover:text-current transition-colors duration-300" />
                </a>
              ))}
            </div>

            <p className="text-gray-400 text-xs sm:text-sm">
              Follow us for updates and tips
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-xs sm:text-sm text-center sm:text-left">
              © {new Date().getFullYear()}{" "}
              <span className="font-semibold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                m|s
              </span>
              . All rights reserved.
            </p>

            {/* Legal Links */}
            <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm">
              <Link
                to="/privacy-policy"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
              >
                Privacy Policy
              </Link>

              {/* <Link
                to="/refund-policy"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
              >
                Refund Policy
              </Link> */}

              <Link
                to="/terms-and-conditions"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
              >
                Terms and Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
