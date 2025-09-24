import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  const mainColor = "#9929EA"; // Brand color
  const hoverColor = "#B454FF"; // Hover color

  return (
    <footer className="bg-gradient-to-r from-purple-50 to-white text-gray-800 py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Links */}
        <div className="flex flex-col sm:flex-row gap-6 md:gap-8 text-center md:text-left">
          <Link
            to="/mains-programs"
            className="font-semibold transition-colors duration-300 text-lg"
            style={{ color: mainColor }}
            onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
            onMouseLeave={(e) => (e.currentTarget.style.color = mainColor)}
          >
            Mains Training
          </Link>
          <Link
            to="/mentors"
            className="font-semibold transition-colors duration-300 text-lg"
            style={{ color: mainColor }}
            onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
            onMouseLeave={(e) => (e.currentTarget.style.color = mainColor)}
          >
            Meet Mentors
          </Link>
          <Link
            to="/testimonials"
            className="font-semibold transition-colors duration-300 text-lg"
            style={{ color: mainColor }}
            onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
            onMouseLeave={(e) => (e.currentTarget.style.color = mainColor)}
          >
            Testimonials
          </Link>
          <Link
            to="/contactus"
            className="font-semibold transition-colors duration-300 text-lg"
            style={{ color: mainColor }}
            onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
            onMouseLeave={(e) => (e.currentTarget.style.color = mainColor)}
          >
            Contact Us
          </Link>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4">
          {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
            <Icon
              key={idx}
              size={24}
              className="transition-colors duration-300 cursor-pointer"
              style={{ color: mainColor }}
              onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
              onMouseLeave={(e) => (e.currentTarget.style.color = mainColor)}
            />
          ))}
        </div>
      </div>

      {/* Divider */}
      <hr className="my-6 max-w-6xl mx-auto" style={{ borderColor: mainColor }} />

      {/* Copyright */}
      <p className="text-center text-gray-600 text-sm sm:text-base">
        © {new Date().getFullYear()} Mentor/Sir | All Rights Reserved
      </p>
    </footer>
  );
};

export default Footer;
