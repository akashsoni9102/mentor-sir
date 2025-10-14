import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Star,
  Download,
  ArrowRight,
  Sparkles,
  PhoneCall,
  Instagram,
  Youtube,
  Send,
} from "lucide-react";
import MTP_brochure from "../assets/brochure/MTP_brochure.pdf";

const HeroSection = () => {
  const mainColor = "#9929EA";
  const hoverColor = "#B454FF";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50 
                 text-center 
                 pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28
                 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28
                 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16"
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 animate-pulse">
          <Sparkles className="w-8 h-8 text-purple-300 opacity-60" />
        </div>
        <div className="absolute top-20 right-16 animate-pulse delay-1000">
          <Sparkles className="w-6 h-6 text-indigo-300 opacity-40" />
        </div>
        <div className="absolute bottom-16 left-20 animate-pulse delay-500">
          <Sparkles className="w-7 h-7 text-purple-400 opacity-50" />
        </div>
        <div
          className="absolute -top-32 -right-32 w-96 h-96 
                     bg-gradient-to-br from-purple-200 to-indigo-200 rounded-full opacity-20 blur-3xl animate-pulse"
        ></div>
        <div
          className="absolute -bottom-32 -left-32 w-80 h-80 
                     bg-gradient-to-tr from-indigo-200 to-purple-200 rounded-full opacity-15 blur-2xl animate-pulse delay-700"
        ></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 
                     bg-gradient-to-r from-purple-100 to-indigo-100 
                     px-6 py-3 rounded-full border border-purple-200 
                     mb-8 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
        >
          <Star className="w-5 h-5 text-purple-600 fill-current" />
          <span className="text-base font-semibold text-purple-700">
            MTP 2.0
          </span>
          <Star className="w-5 h-5 text-purple-600 fill-current" />
        </div>

        {/* Title */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl
                      font-bold mb-8
                      bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 
                      bg-clip-text text-transparent leading-tight tracking-tight"
        >
          MAINS TRAINING
          <br className="hidden sm:block" />
          <span className="block sm:inline"> PROGRAM</span>
        </h1>

        {/* Subtitle */}
        <div className="mb-12">
          <p
            className="text-gray-600 text-lg sm:text-xl md:text-2xl
                       font-medium leading-relaxed max-w-2xl mx-auto"
          >
            <span className="inline-flex items-center gap-3">
              <Star className="w-6 h-6 text-yellow-500 fill-current animate-pulse" />
              <span className="bg-gradient-to-r from-gray-700 to-gray-600 bg-clip-text text-transparent font-semibold">
                Experience the Power of Right Mentorship
              </span>
              <Star className="w-6 h-6 text-yellow-500 fill-current animate-pulse delay-300" />
            </span>
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <Link to="/mains-programs" className="w-auto sm:w-auto">
            <button
              className="relative overflow-hidden
                          w-full sm:w-auto px-8 py-4 rounded-full font-bold text-lg
                          bg-white hover:bg-gradient-to-r hover:from-purple-600 hover:to-indigo-600
                          text-purple-600 hover:text-white
                          border-2 border-purple-500 hover:border-purple-400
                          shadow-lg hover:shadow-2xl
                          transition-all duration-500 hover:scale-110 hover:-translate-y-2
                          active:scale-95 active:duration-75 backdrop-blur-sm"
            >
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-200/30 to-transparent 
                           -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
              ></div>
              <span className="relative flex items-center justify-center gap-3">
                Enroll Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
          </Link>

          {/* <a
            href={MTP_brochure}
            download="MainsTrainingBrochure.pdf"
            className="group w-auto sm:w-auto"
          > */}
            <button
              onClick={() => {
                const fileUrl = MTP_brochure;
                const fileName = "MainsTrainingBrochure.pdf";

                // Create a temporary link and trigger download
                const link = document.createElement("a");
                link.href = fileUrl;
                link.download = fileName;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                // Show desktop notification
                if (Notification.permission === "granted") {
                  new Notification("Download Complete", {
                    body: `${fileName} has been downloaded successfully!`,
                  });
                } else if (Notification.permission !== "denied") {
                  Notification.requestPermission().then((permission) => {
                    if (permission === "granted") {
                      new Notification("Download Complete", {
                        body: `${fileName} has been downloaded successfully!`,
                      });
                    }
                  });
                }
              }}
              className="group relative overflow-hidden
                          w-full sm:w-auto px-8 py-4 rounded-full font-bold text-lg
                          text-white shadow-lg hover:shadow-2xl
                          transition-all duration-500 hover:scale-110 hover:-translate-y-2
                          bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600
                          hover:from-purple-700 hover:via-purple-800 hover:to-indigo-700
                          border-2 border-purple-500 hover:border-purple-400
                          active:scale-95 active:duration-75"
              style={{
                background: `linear-gradient(135deg, ${mainColor}, ${hoverColor}, #6366f1)`,
              }}
            >
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                           -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
              ></div>
              <span className="relative flex items-center justify-center gap-3">
                <Download className="w-5 h-5 group-hover:animate-bounce" />
                Download Brochure
              </span>
            </button>
          {/* </a> */}
        </div>

        {/* Footer Info */}
        <div className="mt-16 pt-8 border-t border-purple-200 space-y-6">
          <p className="text-lg text-gray-500 font-medium flex justify-center items-center gap-3">
            <span className="flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-purple-600 animate-pulse" />
              Call for query:
            </span>
            <a
              href="tel:+919131470459"
              className="text-purple-700 font-semibold hover:text-purple-900 transition-colors duration-300"
            >
              +91 9131470459
            </a>
          </p>

          {/* Social Links */}
          <div className="flex justify-center items-center gap-6">
            <p className="text-gray-600 font-medium">Follow us on:</p>
            <div className="flex items-center gap-5">
              <a
                href="https://www.instagram.com/mentorsir.official?igsh=MWxqMXoycTBuam9tOQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-600 hover:text-pink-700 transition-transform duration-300 hover:scale-125"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="https://t.me/mentorsir"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-600 transition-transform duration-300 hover:scale-125"
              >
                <Send className="w-6 h-6" />
              </a>
              <a
                href="https://m.youtube.com/@mentorsir.official"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-600 hover:text-red-700 transition-transform duration-300 hover:scale-125"
              >
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
