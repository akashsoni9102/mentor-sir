import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import AuthModal from "./Auth/AuthModal";
import { logout } from "../utils/auth";
import logo from "../assets/logo1.jpg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const mainColor = "#9929EA";
  const hoverColor = "#B454FF";

  const navItems = [
    { path: "/mains-programs", text: "Mains Training" },
    { path: "/mentors", text: "Meet Mentors" },
    { path: "/testimonials", text: "Our Testimonials" },
    { path: "/contactus", text: "Call UPSC Expert" },
  ];

  return (
    <>
      <nav className="bg-white px-4 sm:px-6 lg:px-12 py-3 sm:py-4 shadow-md">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="Logo"
              className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
            />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 text-lg sm:text-xl">
            {navItems.map((item, idx) => (
              <li key={idx}>
                <Link
                  to={item.path}
                  style={{ color: mainColor }}
                  className="transition-colors duration-300 hover:text-purple-500 font-semibold"
                >
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>

          {/* Auth / Logout */}
          {currentUser ? (
            <div className="flex items-center gap-4 text-lg sm:text-xl">
              <span style={{ color: mainColor }}>
                Welcome, {currentUser.name} {currentUser.lastname}
              </span>
              <button
                onClick={() => { logout(); setCurrentUser(null); }}
                className="px-6 py-2 rounded-full font-semibold text-lg sm:text-xl transition-colors duration-300"
                style={{ backgroundColor: mainColor, color: "#fff" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = hoverColor)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = mainColor)}
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowAuth(true)}
              className="hidden md:block px-6 py-2 rounded-full font-semibold text-lg sm:text-xl transition-colors duration-300"
              style={{ backgroundColor: mainColor, color: "#fff" }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = hoverColor)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = mainColor)}
            >
              Register/Login
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} color={mainColor} /> : <Menu size={28} color={mainColor} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 flex flex-col gap-4 bg-white rounded-lg p-4 shadow text-lg">
            {navItems.map((item, idx) => (
              <Link
                key={idx}
                to={item.path}
                style={{ color: mainColor }}
                className="transition-colors duration-300 hover:text-purple-500 font-semibold"
              >
                {item.text}
              </Link>
            ))}
            {!currentUser && (
              <button
                onClick={() => setShowAuth(true)}
                className="px-6 py-2 rounded-full font-semibold transition-colors duration-300 text-lg"
                style={{ backgroundColor: mainColor, color: "#fff" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = hoverColor)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = mainColor)}
              >
                Register/Login
              </button>
            )}
          </div>
        )}
      </nav>

      {showAuth && (
        <AuthModal onClose={() => setShowAuth(false)} setCurrentUser={setCurrentUser} />
      )}
    </>
  );
};

export default Navbar;
