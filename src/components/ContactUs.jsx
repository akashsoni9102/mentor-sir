import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Sparkles, Star, Send, Mail, User, MessageCircle, Loader2 } from "lucide-react";

const API_URL =
  import.meta.env.VITE_BACKEND_URL ||
  import.meta.env.VITE_API_URL ||
  "http://127.0.0.1:5000";

const API = `${API_URL}/api`;

const ContactUs = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const mainColor = "#9929EA";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      Swal.fire({
        title: "Validation Error ❌",
        text: "Please fill in all fields before sending.",
        icon: "warning",
        confirmButtonColor: mainColor,
      });
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(`${API}/send-message`, formData);

      Swal.fire({
        title: "Message Sent ✅",
        text: response.data.msg || response.data.message || "Your message has been sent successfully! We'll get back to you soon.",
        icon: "success",
        confirmButtonColor: mainColor,
        background: 'linear-gradient(145deg, #ffffff 0%, #f0fdf4 100%)',
        customClass: {
          popup: 'animate__animated animate__bounceIn shadow-2xl border-2 border-green-200',
          title: 'text-green-800 font-bold text-xl',
          content: 'text-green-700 font-medium'
        }
      });

      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("Failed to send message:", err);

      Swal.fire({
        title: "Message Failed ❌",
        text: err.response?.data?.msg || err.response?.data?.message || err.response?.data?.error || "Failed to send message. Please try again later or contact us directly.",
        icon: "error",
        confirmButtonColor: mainColor,
        background: 'linear-gradient(145deg, #ffffff 0%, #fef2f2 100%)',
        customClass: {
          popup: 'animate__animated animate__shakeX shadow-2xl border-2 border-red-200',
          title: 'text-red-800 font-bold text-xl',
          content: 'text-red-700 font-medium'
        },
        footer: '<p class="text-sm text-gray-600">You can also call us at <strong>+91 9131470459</strong></p>'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50
                       min-h-screen flex items-center justify-center
                       py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28
                       px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating sparkles */}
        <div className="absolute top-16 right-20 xs:top-20 xs:right-24 sm:top-24 sm:right-28 md:top-28 md:right-32 lg:top-32 lg:right-40 xl:top-40 xl:right-48 2xl:top-48 2xl:right-56 3xl:top-56 3xl:right-64 4xl:top-64 4xl:right-80 animate-pulse delay-300">
          <Sparkles className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-10 xl:h-10 2xl:w-12 2xl:h-12 3xl:w-14 3xl:h-14 4xl:w-16 4xl:h-16 text-purple-300 opacity-40" />
        </div>
        <div className="absolute bottom-20 left-16 xs:bottom-24 xs:left-20 sm:bottom-28 sm:left-24 md:bottom-32 md:left-28 lg:bottom-40 lg:left-32 xl:bottom-48 xl:left-40 2xl:bottom-56 2xl:left-48 3xl:bottom-64 3xl:left-56 4xl:bottom-80 4xl:left-64 animate-pulse delay-700">
          <Sparkles className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 xl:w-11 xl:h-11 2xl:w-13 2xl:h-13 3xl:w-15 3xl:h-15 4xl:w-18 4xl:h-18 text-indigo-300 opacity-50" />
        </div>
        {/* Gradient orbs */}
        <div className="absolute top-10 left-10 xs:top-12 xs:left-12 sm:top-16 sm:left-16 md:top-20 md:left-20 lg:top-24 lg:left-24 xl:top-28 xl:left-28 2xl:top-32 2xl:left-32 3xl:top-40 3xl:left-40 4xl:top-48 4xl:left-48 
                       w-32 h-32 xs:w-40 xs:h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 2xl:w-112 2xl:h-112 3xl:w-128 3xl:h-128 4xl:w-144 4xl:h-144 
                       bg-gradient-to-br from-purple-200 to-indigo-200 rounded-full opacity-10 blur-2xl animate-pulse"></div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl mx-auto">
        
        {/* Contact Form Card */}
        <div className="group relative overflow-hidden
                      bg-white hover:bg-gradient-to-br hover:from-white hover:to-purple-50
                      rounded-2xl lg:rounded-3xl
                      shadow-2xl hover:shadow-3xl
                      p-6 sm:p-8 md:p-10 lg:p-12
                      transition-all duration-500 hover:scale-105
                      border border-gray-100 hover:border-purple-200
                      backdrop-blur-sm fade-in">
          
          {/* Card shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                         -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          
          {/* Section Badge */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 
                           bg-gradient-to-r from-purple-100 to-indigo-100 
                           px-4 sm:px-6 md:px-8
                           py-2 sm:py-3
                           rounded-full border border-purple-200 
                           shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
              <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
              <span className="text-sm sm:text-base font-semibold text-purple-700">
                Get In Touch
              </span>
              <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
            </div>
          </div>

          {/* Main Heading */}
          <h2 className="text-center 
                        text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl
                        font-bold 
                        mb-8 sm:mb-10 md:mb-12
                        bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent
                        leading-tight tracking-tight">
            Have Query? Send Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Name Input */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <User className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
              </div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full 
                         pl-12 pr-4 py-3
                         text-base
                         border border-gray-300 hover:border-purple-300 focus:border-purple-500
                         rounded-xl
                         focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
                         transition-all duration-300 hover:shadow-md focus:shadow-lg
                         bg-white hover:bg-purple-50/30 focus:bg-white"
              />
            </div>

            {/* Email Input */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
              </div>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full 
                         pl-12 pr-4 py-3
                         text-base
                         border border-gray-300 hover:border-purple-300 focus:border-purple-500
                         rounded-xl
                         focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
                         transition-all duration-300 hover:shadow-md focus:shadow-lg
                         bg-white hover:bg-purple-50/30 focus:bg-white"
              />
            </div>

            {/* Message Textarea */}
            <div className="relative group">
              <div className="absolute top-4 left-0 pl-4 flex items-start pointer-events-none">
                <MessageCircle className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
              </div>
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full 
                         pl-12 pr-4 py-3
                         text-base
                         border border-gray-300 hover:border-purple-300 focus:border-purple-500
                         rounded-xl
                         focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
                         transition-all duration-300 hover:shadow-md focus:shadow-lg
                         bg-white hover:bg-purple-50/30 focus:bg-white
                         resize-none min-h-[120px]"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`group relative overflow-hidden w-full
                        px-6 py-3
                        rounded-xl
                        font-bold text-base
                        text-white shadow-xl hover:shadow-2xl
                        transition-all duration-500 hover:scale-105 hover:-translate-y-1
                        bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600
                        hover:from-purple-700 hover:via-purple-800 hover:to-indigo-700
                        border-2 border-purple-500 hover:border-purple-400
                        ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                             -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              <span className="relative flex items-center justify-center gap-3">
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5 group-hover:animate-bounce" />
                )}
                {loading ? "Sending..." : "Send Message"}
              </span>
            </button>
          </form>

          {/* Footer Message */}
          <div className="text-center mt-8 space-y-4">
            <p className="text-gray-600 text-base font-medium leading-relaxed">
              We'll respond to your queries{" "}
              <span className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                as soon as possible
              </span>{" "}
              📩
            </p>
            
            {/* Call Us Section */}
<div className="flex justify-center">
  <div className="space-y-2 text-sm text-center">

    <div className="flex items-center justify-center gap-2">
      <span className="font-medium text-gray-600">📞 Phone:</span>
      <a
        href="tel:+918826629459"
        className="font-semibold text-blue-600 hover:text-blue-800 transition-colors"
      >
        +91 8826629459
      </a>
    </div>

    <div className="flex items-center justify-center gap-2">
      <span className="font-medium text-gray-600">✉️ Email:</span>
      <a
        href="mailto:contact.mentorsir@gmail.com"
        className="font-semibold text-blue-600 hover:text-blue-800 transition-colors"
      >
        contact.mentorsir@gmail.com
      </a>
    </div>

  </div>
</div>



          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import Swal from "sweetalert2";
// import { Sparkles, Star, Send, Mail, User, MessageCircle, Loader2 } from "lucide-react";

// const API_URL = import.meta.env.VITE_API_URL;

// const ContactUs = () => {
//   const [formData, setFormData] = useState({ name: "", email: "", message: "" });
//   const [loading, setLoading] = useState(false);

//   const mainColor = "#9929EA";

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
//       Swal.fire({
//         title: "Validation Error ❌",
//         text: "Please fill in all fields before sending.",
//         icon: "warning",
//         confirmButtonColor: mainColor,
//       });
//       setLoading(false);
//       return;
//     }

//     try {
//       const response = await axios.post(`${API_URL}/send-message`, formData);

//       Swal.fire({
//         title: "Message Sent ✅",
//         text: response.data.msg || response.data.message || "Your message has been sent successfully! We'll get back to you soon.",
//         icon: "success",
//         confirmButtonColor: mainColor,
//         background: 'linear-gradient(145deg, #ffffff 0%, #f0fdf4 100%)',
//         customClass: {
//           popup: 'animate__animated animate__bounceIn shadow-2xl border-2 border-green-200',
//           title: 'text-green-800 font-bold text-xl',
//           content: 'text-green-700 font-medium'
//         }
//       });

//       setFormData({ name: "", email: "", message: "" });
//     } catch (err) {
//       console.error("Failed to send message:", err);

//       Swal.fire({
//         title: "Message Failed ❌",
//         text: err.response?.data?.msg || err.response?.data?.message || err.response?.data?.error || "Failed to send message. Please try again later or contact us directly.",
//         icon: "error",
//         confirmButtonColor: mainColor,
//         background: 'linear-gradient(145deg, #ffffff 0%, #fef2f2 100%)',
//         customClass: {
//           popup: 'animate__animated animate__shakeX shadow-2xl border-2 border-red-200',
//           title: 'text-red-800 font-bold text-xl',
//           content: 'text-red-700 font-medium'
//         },
//         footer: '<p class="text-sm text-gray-600">You can also call us at <strong>+91 9131470459</strong></p>'
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50
//                        min-h-screen flex items-center justify-center
//                        py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28
//                        px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      
//       {/* Background Decorative Elements */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {/* Floating sparkles */}
//         <div className="absolute top-16 right-20 xs:top-20 xs:right-24 sm:top-24 sm:right-28 md:top-28 md:right-32 lg:top-32 lg:right-40 xl:top-40 xl:right-48 2xl:top-48 2xl:right-56 3xl:top-56 3xl:right-64 4xl:top-64 4xl:right-80 animate-pulse delay-300">
//           <Sparkles className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-10 xl:h-10 2xl:w-12 2xl:h-12 3xl:w-14 3xl:h-14 4xl:w-16 4xl:h-16 text-purple-300 opacity-40" />
//         </div>
//         <div className="absolute bottom-20 left-16 xs:bottom-24 xs:left-20 sm:bottom-28 sm:left-24 md:bottom-32 md:left-28 lg:bottom-40 lg:left-32 xl:bottom-48 xl:left-40 2xl:bottom-56 2xl:left-48 3xl:bottom-64 3xl:left-56 4xl:bottom-80 4xl:left-64 animate-pulse delay-700">
//           <Sparkles className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 xl:w-11 xl:h-11 2xl:w-13 2xl:h-13 3xl:w-15 3xl:h-15 4xl:w-18 4xl:h-18 text-indigo-300 opacity-50" />
//         </div>
//         {/* Gradient orbs */}
//         <div className="absolute top-10 left-10 xs:top-12 xs:left-12 sm:top-16 sm:left-16 md:top-20 md:left-20 lg:top-24 lg:left-24 xl:top-28 xl:left-28 2xl:top-32 2xl:left-32 3xl:top-40 3xl:left-40 4xl:top-48 4xl:left-48 
//                        w-32 h-32 xs:w-40 xs:h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 2xl:w-112 2xl:h-112 3xl:w-128 3xl:h-128 4xl:w-144 4xl:h-144 
//                        bg-gradient-to-br from-purple-200 to-indigo-200 rounded-full opacity-10 blur-2xl animate-pulse"></div>
//       </div>

//       {/* Main Content Container */}
//       <div className="relative z-10 w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl mx-auto">
        
//         {/* Contact Form Card */}
//         <div className="group relative overflow-hidden
//                       bg-white hover:bg-gradient-to-br hover:from-white hover:to-purple-50
//                       rounded-2xl lg:rounded-3xl
//                       shadow-2xl hover:shadow-3xl
//                       p-6 sm:p-8 md:p-10 lg:p-12
//                       transition-all duration-500 hover:scale-105
//                       border border-gray-100 hover:border-purple-200
//                       backdrop-blur-sm fade-in">
          
//           {/* Card shine effect */}
//           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
//                          -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          
//           {/* Section Badge */}
//           <div className="flex justify-center mb-6">
//             <div className="inline-flex items-center gap-2 
//                            bg-gradient-to-r from-purple-100 to-indigo-100 
//                            px-4 sm:px-6 md:px-8
//                            py-2 sm:py-3
//                            rounded-full border border-purple-200 
//                            shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
//               <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
//               <span className="text-sm sm:text-base font-semibold text-purple-700">
//                 Get In Touch
//               </span>
//               <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
//             </div>
//           </div>

//           {/* Main Heading */}
//           <h2 className="text-center 
//                         text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl
//                         font-bold 
//                         mb-8 sm:mb-10 md:mb-12
//                         bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent
//                         leading-tight tracking-tight">
//             Have Query? Send Message
//           </h2>

//           <form onSubmit={handleSubmit} className="space-y-6">
            
//             {/* Name Input */}
//             <div className="relative group">
//               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                 <User className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
//               </div>
//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Your Name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required
//                 className="w-full 
//                          pl-12 pr-4 py-3
//                          text-base
//                          border border-gray-300 hover:border-purple-300 focus:border-purple-500
//                          rounded-xl
//                          focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
//                          transition-all duration-300 hover:shadow-md focus:shadow-lg
//                          bg-white hover:bg-purple-50/30 focus:bg-white"
//               />
//             </div>

//             {/* Email Input */}
//             <div className="relative group">
//               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                 <Mail className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
//               </div>
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Your Email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 required
//                 className="w-full 
//                          pl-12 pr-4 py-3
//                          text-base
//                          border border-gray-300 hover:border-purple-300 focus:border-purple-500
//                          rounded-xl
//                          focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
//                          transition-all duration-300 hover:shadow-md focus:shadow-lg
//                          bg-white hover:bg-purple-50/30 focus:bg-white"
//               />
//             </div>

//             {/* Message Textarea */}
//             <div className="relative group">
//               <div className="absolute top-4 left-0 pl-4 flex items-start pointer-events-none">
//                 <MessageCircle className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors" />
//               </div>
//               <textarea
//                 name="message"
//                 placeholder="Your Message"
//                 value={formData.message}
//                 onChange={handleChange}
//                 required
//                 rows="5"
//                 className="w-full 
//                          pl-12 pr-4 py-3
//                          text-base
//                          border border-gray-300 hover:border-purple-300 focus:border-purple-500
//                          rounded-xl
//                          focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20
//                          transition-all duration-300 hover:shadow-md focus:shadow-lg
//                          bg-white hover:bg-purple-50/30 focus:bg-white
//                          resize-none min-h-[120px]"
//               />
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={loading}
//               className={`group relative overflow-hidden w-full
//                         px-6 py-3
//                         rounded-xl
//                         font-bold text-base
//                         text-white shadow-xl hover:shadow-2xl
//                         transition-all duration-500 hover:scale-105 hover:-translate-y-1
//                         bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600
//                         hover:from-purple-700 hover:via-purple-800 hover:to-indigo-700
//                         border-2 border-purple-500 hover:border-purple-400
//                         ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
//             >
//               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
//                              -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
//               <span className="relative flex items-center justify-center gap-3">
//                 {loading ? (
//                   <Loader2 className="w-5 h-5 animate-spin" />
//                 ) : (
//                   <Send className="w-5 h-5 group-hover:animate-bounce" />
//                 )}
//                 {loading ? "Sending..." : "Send Message"}
//               </span>
//             </button>
//           </form>

//           {/* Footer Message */}
//           <div className="text-center mt-8 space-y-4">
//             <p className="text-gray-600 text-base font-medium leading-relaxed">
//               We'll respond to your queries{" "}
//               <span className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
//                 as soon as possible
//               </span>{" "}
//               📩
//             </p>
            
//             {/* Call Us Section */}
// <div className="flex justify-center">
//   <div className="space-y-2 text-sm text-center">

//     <div className="flex items-center justify-center gap-2">
//       <span className="font-medium text-gray-600">📞 Phone:</span>
//       <a
//         href="tel:+918826629459"
//         className="font-semibold text-blue-600 hover:text-blue-800 transition-colors"
//       >
//         +91 8826629459
//       </a>
//     </div>

//     <div className="flex items-center justify-center gap-2">
//       <span className="font-medium text-gray-600">✉️ Email:</span>
//       <a
//         href="mailto:contact.mentorsir@gmail.com"
//         className="font-semibold text-blue-600 hover:text-blue-800 transition-colors"
//       >
//         contact.mentorsir@gmail.com
//       </a>
//     </div>

//   </div>
// </div>



//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ContactUs;
