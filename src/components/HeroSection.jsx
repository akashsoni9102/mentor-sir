import React from "react";
import { Link } from "react-router-dom";
import { Star, Download, ArrowRight, Sparkles, PhoneCall } from "lucide-react";
import randompdf from "../assets/randompdf.pdf";

const HeroSection = () => {
  const mainColor = "#9929EA";
  const hoverColor = "#B454FF";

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
        {/* Floating sparkles */}
        <div className="absolute top-10 left-10 xs:top-12 xs:left-12 sm:top-16 sm:left-16 md:top-20 md:left-20 lg:top-24 lg:left-24 xl:top-28 xl:left-28 2xl:top-32 2xl:left-32 3xl:top-40 3xl:left-40 4xl:top-48 4xl:left-48 animate-pulse">
          <Sparkles className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-10 xl:h-10 2xl:w-12 2xl:h-12 3xl:w-14 3xl:h-14 4xl:w-16 4xl:h-16 text-purple-300 opacity-60" />
        </div>
        <div className="absolute top-20 right-16 xs:top-24 xs:right-20 sm:top-32 sm:right-24 md:top-40 md:right-28 lg:top-48 lg:right-32 xl:top-56 xl:right-40 2xl:top-64 2xl:right-48 3xl:top-80 3xl:right-56 4xl:top-96 4xl:right-64 animate-pulse delay-1000">
          <Sparkles className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 xl:w-8 xl:h-8 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 4xl:w-14 4xl:h-14 text-indigo-300 opacity-40" />
        </div>
        <div className="absolute bottom-16 left-20 xs:bottom-20 xs:left-24 sm:bottom-24 sm:left-28 md:bottom-28 md:left-32 lg:bottom-32 lg:left-40 xl:bottom-40 xl:left-48 2xl:bottom-48 2xl:left-56 3xl:bottom-56 3xl:left-64 4xl:bottom-64 4xl:left-80 animate-pulse delay-500">
          <Sparkles className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 xl:w-11 xl:h-11 2xl:w-13 2xl:h-13 3xl:w-15 3xl:h-15 4xl:w-18 4xl:h-18 text-purple-400 opacity-50" />
        </div>

        {/* Gradient orbs */}
        <div
          className="absolute -top-20 -right-20 xs:-top-24 xs:-right-24 sm:-top-32 sm:-right-32 md:-top-40 md:-right-40 lg:-top-48 lg:-right-48 xl:-top-56 xl:-right-56 2xl:-top-64 2xl:-right-64 3xl:-top-80 3xl:-right-80 4xl:-top-96 4xl:-right-96 
                       w-40 h-40 xs:w-48 xs:h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-112 xl:h-112 2xl:w-128 2xl:h-128 3xl:w-144 3xl:h-144 4xl:w-160 4xl:h-160 
                       bg-gradient-to-br from-purple-200 to-indigo-200 rounded-full opacity-20 blur-3xl animate-pulse"
        ></div>
        <div
          className="absolute -bottom-20 -left-20 xs:-bottom-24 xs:-left-24 sm:-bottom-32 sm:-left-32 md:-bottom-40 md:-left-40 lg:-bottom-48 lg:-left-48 xl:-bottom-56 xl:-left-56 2xl:-bottom-64 2xl:-left-64 3xl:-bottom-80 3xl:-left-80 4xl:-bottom-96 4xl:-left-96 
                       w-32 h-32 xs:w-40 xs:h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 2xl:w-112 2xl:h-112 3xl:w-128 3xl:h-128 4xl:w-144 4xl:h-144 
                       bg-gradient-to-tr from-indigo-200 to-purple-200 rounded-full opacity-15 blur-2xl animate-pulse delay-700"
        ></div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Badge/Tag */}
        <div
          className="inline-flex items-center gap-2 
                       bg-gradient-to-r from-purple-100 to-indigo-100 
                       px-4 sm:px-6 md:px-8
                       py-2 sm:py-3
                       rounded-full border border-purple-200 
                       mb-6 sm:mb-8 md:mb-10
                       shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
        >
          <Star className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 fill-current" />
          <span className="text-sm sm:text-base font-semibold text-purple-700">
            Premium Training Program
          </span>
          <Star className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 fill-current" />
        </div>

        {/* Main Title */}
        <h1
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl
                      font-bold 
                      mb-6 sm:mb-8 md:mb-10
                      bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent
                      leading-tight tracking-tight
                      animate-fade-in"
        >
          MAINS TRAINING
          <br className="hidden sm:block" />
          <span className="block sm:inline"> PROGRAM [MTP 2.0]</span>
        </h1>

        {/* Subtitle with enhanced styling */}
        <div className="mb-10 sm:mb-12 md:mb-16">
          <p
            className="text-gray-600 
                       text-lg sm:text-xl md:text-2xl
                       font-medium leading-relaxed
                       max-w-2xl mx-auto"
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

        {/* Enhanced Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
          {/* Primary CTA Button */}
          <Link to="/mains-programs" className="w-full sm:w-auto">
            <button
              className="group relative overflow-hidden
                              w-full sm:w-auto
                              px-8 py-4 rounded-full font-bold text-lg
                              text-white shadow-lg hover:shadow-2xl
                              transition-all duration-500 hover:scale-110 hover:-translate-y-2
                              bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600
                              hover:from-purple-700 hover:via-purple-800 hover:to-indigo-700
                              border-2 border-purple-500 hover:border-purple-400
                              active:scale-95 active:duration-75
                              hover-smooth"
              style={{
                background: `linear-gradient(135deg, ${mainColor}, ${hoverColor}, #6366f1)`,
              }}
            >
              {/* Button shine effect */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                             -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
              ></div>

              <span className="relative flex items-center justify-center gap-3">
                View Details
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
          </Link>

          {/* Secondary Button */}
          <a
            href={randompdf}
            download="MainsTrainingBrochure.pdf"
            className="group w-full sm:w-auto"
          >
            <button
              className="relative overflow-hidden
                              w-full sm:w-auto
                              px-8 py-4 rounded-full font-bold text-lg
                              bg-white hover:bg-gradient-to-r hover:from-purple-600 hover:to-indigo-600
                              text-purple-600 hover:text-white
                              border-2 border-purple-500 hover:border-purple-400
                              shadow-lg hover:shadow-2xl
                              transition-all duration-500 hover:scale-110 hover:-translate-y-2
                              active:scale-95 active:duration-75
                              backdrop-blur-sm hover-smooth"
            >
              {/* Button shine effect */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-200/30 to-transparent 
                             -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
              ></div>

              <span className="relative flex items-center justify-center gap-3">
                <Download className="w-5 h-5 group-hover:animate-bounce" />
                Download Brochure
              </span>
            </button>
          </a>
        </div>

        {/* Additional Info Section */}
        <div className="mt-12 sm:mt-16 pt-8 sm:pt-10 border-t border-purple-200">
          <p className="text-base sm:text-lg md:text-xl text-gray-500 font-medium flex justify-center items-center gap-3">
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
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
