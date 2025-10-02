import React, { useState } from "react";
import { Menu, X, User } from "lucide-react";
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
      {/* Comprehensive responsive navbar with all screen size support */}
      <nav className="bg-white
                     px-3 xs:px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 3xl:px-24 4xl:px-32
                     py-0 xs:py-0.5 sm:py-1 md:py-1.5 lg:py-2 xl:py-2.5 2xl:py-3 3xl:py-3.5 4xl:py-4
                     shadow-md sticky top-0 z-50 transition-all duration-300">
        <div className="flex justify-between items-center max-w-7xl 2xl:max-w-8xl 3xl:max-w-9xl 4xl:max-w-none mx-auto">
          {/* Logo - Responsive sizing */}
          <Link to="/" className="flex items-center flex-shrink-0">
            <img
              src={logo}
              alt="Logo"
              className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-18 xl:h-18 2xl:w-20 2xl:h-20 3xl:w-22 3xl:h-22 4xl:w-24 4xl:h-24 object-contain transition-all duration-300"
            />
          </Link>

          {/* Desktop Menu - Hidden on mobile/tablet, visible on desktop+ */}
          <ul className="hidden lg:flex lg:gap-4 xl:gap-6 2xl:gap-8 3xl:gap-10 4xl:gap-12
                        text-sm lg:text-base xl:text-lg 2xl:text-xl 3xl:text-2xl 4xl:text-3xl">
            {navItems.map((item, idx) => (
              <li key={idx}>
                <Link
                  to={item.path}
                  style={{ color: mainColor }}
                  className="transition-colors duration-300 hover:text-purple-500 font-semibold
                           whitespace-nowrap px-2 py-1 lg:px-3 lg:py-2 xl:px-4 xl:py-2 2xl:px-5 2xl:py-3 3xl:px-6 3xl:py-3 4xl:px-8 4xl:py-4
                           rounded-md hover:bg-purple-50"
                >
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>

          {/* Auth / Logout - Responsive sizing and positioning */}
          {currentUser ? (
            <div className="hidden md:flex items-center gap-2 md:gap-3 lg:gap-4 xl:gap-5 2xl:gap-6 3xl:gap-8 4xl:gap-10
                           text-xs md:text-sm lg:text-base xl:text-lg 2xl:text-xl 3xl:text-2xl 4xl:text-3xl">
              <span style={{ color: mainColor }} 
                    className="font-medium truncate max-w-32 md:max-w-40 lg:max-w-48 xl:max-w-none">
                Welcome, {currentUser.name} {currentUser.lastname}
              </span>
              <button
                onClick={() => { logout(); setCurrentUser(null); }}
                className="h-8 md:h-9 lg:h-10 xl:h-11 2xl:h-12 3xl:h-14 4xl:h-16
                          px-3 md:px-4 lg:px-6 xl:px-8 2xl:px-10 3xl:px-12 4xl:px-16
                          rounded-full font-semibold 
                          text-xs md:text-sm lg:text-base xl:text-lg 2xl:text-xl 3xl:text-2xl 4xl:text-3xl
                          transition-colors duration-300 flex-shrink-0 flex items-center"
                style={{ backgroundColor: mainColor, color: "#fff" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = hoverColor)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = mainColor)}
              >
                Logout
              </button>
              
              {/* Glass-like circular user icon with initials when logged in */}
              <div className="relative">
                <div 
                  className="w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 xl:w-11 xl:h-11 2xl:w-12 2xl:h-12 3xl:w-14 3xl:h-14 4xl:w-16 4xl:h-16
                           rounded-full flex items-center justify-center
                           bg-gradient-to-br from-white/20 to-white/5
                           backdrop-blur-md border border-white/30
                           shadow-lg hover:shadow-xl
                           transition-all duration-300 hover:scale-105
                           cursor-pointer"
                  style={{ 
                    background: `linear-gradient(135deg, ${mainColor}15, ${mainColor}05)`,
                    borderColor: `${mainColor}30`
                  }}
                >
                  <span 
                    className="font-bold text-xs md:text-sm lg:text-base xl:text-lg 2xl:text-xl 3xl:text-2xl 4xl:text-3xl uppercase"
                    style={{ color: mainColor }}
                  >
                    {currentUser.name?.charAt(0) || ''}{currentUser.lastname?.charAt(0) || ''}
                  </span>
                </div>
                
                {/* Glass reflection effect */}
                <div 
                  className="absolute top-1 left-1 w-3 h-3 md:w-4 md:h-4 lg:w-4 lg:h-4 xl:w-5 xl:h-5 2xl:w-5 2xl:h-5 3xl:w-6 3xl:h-6 4xl:w-7 4xl:h-7
                           rounded-full bg-white/40 blur-sm pointer-events-none"
                ></div>
              </div>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2 lg:gap-3 xl:gap-4">
              <button
                onClick={() => setShowAuth(true)}
                className="h-8 md:h-9 lg:h-10 xl:h-11 2xl:h-12 3xl:h-14 4xl:h-16
                          px-3 md:px-4 lg:px-6 xl:px-8 2xl:px-10 3xl:px-12 4xl:px-16
                          rounded-full font-semibold 
                          text-xs md:text-sm lg:text-base xl:text-lg 2xl:text-xl 3xl:text-2xl 4xl:text-3xl
                          transition-colors duration-300 flex-shrink-0 flex items-center"
                style={{ backgroundColor: mainColor, color: "#fff" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = hoverColor)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = mainColor)}
              >
                Login
              </button>
              
              {/* Glass-like circular user icon */}
              <div className="relative">
                <div 
                  className="w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 xl:w-11 xl:h-11 2xl:w-12 2xl:h-12 3xl:w-14 3xl:h-14 4xl:w-16 4xl:h-16
                           rounded-full flex items-center justify-center
                           bg-gradient-to-br from-white/20 to-white/5
                           backdrop-blur-md border border-white/30
                           shadow-lg hover:shadow-xl
                           transition-all duration-300 hover:scale-105
                           cursor-pointer"
                  style={{ 
                    background: `linear-gradient(135deg, ${mainColor}15, ${mainColor}05)`,
                    borderColor: `${mainColor}30`
                  }}
                  onClick={() => setShowAuth(true)}
                >
                  <User 
                    className="w-4 h-4 md:w-5 md:h-5 lg:w-5 lg:h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7 3xl:w-8 3xl:h-8 4xl:w-9 4xl:h-9" 
                    style={{ color: mainColor }}
                  />
                </div>
                
                {/* Glass reflection effect */}
                <div 
                  className="absolute top-1 left-1 w-3 h-3 md:w-4 md:h-4 lg:w-4 lg:h-4 xl:w-5 xl:h-5 2xl:w-5 2xl:h-5 3xl:w-6 3xl:h-6 4xl:w-7 4xl:h-7
                           rounded-full bg-white/40 blur-sm pointer-events-none"
                ></div>
              </div>
            </div>
          )}

          {/* Mobile Menu Toggle - Responsive icon sizing */}
          <button className="lg:hidden p-1 hover:bg-purple-50 rounded-md transition-colors duration-200" 
                  onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <X size={24} className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" color={mainColor} />
            ) : (
              <Menu size={24} className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" color={mainColor} />
            )}
          </button>
        </div>

        {/* Mobile Menu - Comprehensive responsive design */}
        {isOpen && (
          <div className="lg:hidden 
                         mt-3 xs:mt-4 sm:mt-5 md:mt-6
                         mx-2 xs:mx-3 sm:mx-4 md:mx-6
                         flex flex-col 
                         gap-2 xs:gap-3 sm:gap-4 md:gap-5
                         bg-white rounded-lg 
                         p-3 xs:p-4 sm:p-5 md:p-6
                         shadow-lg border border-gray-100
                         text-sm xs:text-base sm:text-lg md:text-xl
                         max-h-screen overflow-y-auto">
            
            {/* Mobile Navigation Links */}
            <div className="flex flex-col gap-1 xs:gap-2 sm:gap-3">
              {navItems.map((item, idx) => (
                <Link
                  key={idx}
                  to={item.path}
                  style={{ color: mainColor }}
                  className="transition-colors duration-300 hover:text-purple-500 font-semibold
                           p-2 xs:p-3 sm:p-4 rounded-md hover:bg-purple-50
                           border-b border-gray-100 last:border-b-0"
                  onClick={() => setIsOpen(false)}
                >
                  {item.text}
                </Link>
              ))}
            </div>

            {/* Mobile Auth Section */}
            {currentUser ? (
              <div className="pt-2 xs:pt-3 sm:pt-4 border-t border-gray-200">
                <div className="flex flex-col gap-2 xs:gap-3 sm:gap-4">
                  <span style={{ color: mainColor }} 
                        className="font-medium text-center p-2">
                    Welcome, {currentUser.name} {currentUser.lastname}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => { logout(); setCurrentUser(null); setIsOpen(false); }}
                      className="flex-1 h-10 xs:h-11 sm:h-12 md:h-14
                                px-4 xs:px-5 sm:px-6 md:px-8
                                rounded-full font-semibold 
                                transition-colors duration-300 flex items-center justify-center"
                      style={{ backgroundColor: mainColor, color: "#fff" }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = hoverColor)}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = mainColor)}
                    >
                      Logout
                    </button>
                    
                    {/* Mobile Glass-like circular user icon with initials when logged in */}
                    <div className="relative">
                      <div 
                        className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 md:w-14 md:h-14
                                 rounded-full flex items-center justify-center
                                 bg-gradient-to-br from-white/20 to-white/5
                                 backdrop-blur-md border border-white/30
                                 shadow-lg hover:shadow-xl
                                 transition-all duration-300 hover:scale-105
                                 cursor-pointer"
                        style={{ 
                          background: `linear-gradient(135deg, ${mainColor}15, ${mainColor}05)`,
                          borderColor: `${mainColor}30`
                        }}
                      >
                        <span 
                          className="font-bold text-sm xs:text-base sm:text-lg md:text-xl uppercase"
                          style={{ color: mainColor }}
                        >
                          {currentUser.name?.charAt(0) || ''}{currentUser.lastname?.charAt(0) || ''}
                        </span>
                      </div>
                      
                      {/* Glass reflection effect */}
                      <div 
                        className="absolute top-1 left-1 w-4 h-4 xs:w-5 xs:h-5 sm:w-5 sm:h-5 md:w-6 md:h-6
                                 rounded-full bg-white/40 blur-sm pointer-events-none"
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="pt-2 xs:pt-3 sm:pt-4 border-t border-gray-200">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => { setShowAuth(true); setIsOpen(false); }}
                    className="flex-1 h-10 xs:h-11 sm:h-12 md:h-14
                              px-4 xs:px-5 sm:px-6 md:px-8
                              rounded-full font-semibold 
                              transition-colors duration-300 flex items-center justify-center"
                    style={{ backgroundColor: mainColor, color: "#fff" }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = hoverColor)}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = mainColor)}
                  >
                    Login
                  </button>
                  
                  {/* Mobile Glass-like circular user icon */}
                  <div className="relative">
                    <div 
                      className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 md:w-14 md:h-14
                               rounded-full flex items-center justify-center
                               bg-gradient-to-br from-white/20 to-white/5
                               backdrop-blur-md border border-white/30
                               shadow-lg hover:shadow-xl
                               transition-all duration-300 hover:scale-105
                               cursor-pointer"
                      style={{ 
                        background: `linear-gradient(135deg, ${mainColor}15, ${mainColor}05)`,
                        borderColor: `${mainColor}30`
                      }}
                      onClick={() => { setShowAuth(true); setIsOpen(false); }}
                    >
                      <User 
                        className="w-5 h-5 xs:w-6 xs:h-6 sm:w-6 sm:h-6 md:w-7 md:h-7" 
                        style={{ color: mainColor }}
                      />
                    </div>
                    
                    {/* Glass reflection effect */}
                    <div 
                      className="absolute top-1 left-1 w-4 h-4 xs:w-5 xs:h-5 sm:w-5 sm:h-5 md:w-6 md:h-6
                               rounded-full bg-white/40 blur-sm pointer-events-none"
                    ></div>
                  </div>
                </div>
              </div>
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