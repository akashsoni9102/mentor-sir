import React from "react";
import { Link } from "react-router-dom";
import randompdf from '../assets/randompdf.pdf';

const HeroSection = () => {
  const mainColor = "#9929EA";
  const hoverColor = "#B454FF";

  return (
    <section className="bg-white text-center py-12 px-4 sm:py-16">
      {/* Title */}
      <h2
        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
        style={{ color: mainColor }}
      >
        MAINS TRAINING PROGRAM
      </h2>

      {/* Subtitle */}
      <p className="text-gray-600 mb-8 text-sm sm:text-base md:text-lg lg:text-xl">
        ⭐ Experience the Power of Right Mentorship ⭐
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
        {/* Navigate to programs page */}
        <Link to="/mains-programs">
          <button
            className="px-6 py-3 rounded-full font-semibold transition-colors duration-300 text-white shadow"
            style={{ backgroundColor: mainColor }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = hoverColor)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = mainColor)}
          >
            View Details
          </button>
        </Link>

        {/* Brochure download */}
        <a
          href={randompdf}
          download="MainsTrainingBrochure.pdf"
          className="px-6 py-3 rounded-full font-semibold shadow transition-colors duration-300 flex items-center justify-center"
          style={{ color: mainColor, border: `2px solid ${mainColor}` }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = hoverColor;
            e.currentTarget.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.color = mainColor;
          }}
        >
          Download Brochure
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
