import React, { useState, useEffect } from "react";
import { Menu, X, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import AuthModal from "./Auth/AuthModal";
import { logout } from "../utils/auth";
import logo from '../assets/logo.png'

const Navbar = ({ currentUser, setCurrentUser }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();

  const mainColor = "#9929EA";
  const hoverColor = "#B454FF";

  const navItems = [
    { path: "/mains-programs", text: "Mains Training" },
    { path: "/mentors", text: "Meet Mentors" },
    { path: "/testimonials", text: "Our Testimonials" },
    { path: "/contactus", text: "Call UPSC Expert" },
  ];

  // Handle navbar visibility on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < lastScrollY || currentScrollY < 10) {
        // Scrolling up or at top
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down and past 100px
        setIsVisible(false);
        setIsOpen(false); // Close mobile menu when hiding navbar
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return (
    <>
      {/* Comprehensive responsive navbar with all screen size support */}
      <nav className={`bg-white/95 backdrop-blur-md
                     px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16
                     py-2 sm:py-3 md:py-4
                     shadow-lg border-b border-purple-100
                     fixed top-0 left-0 right-0 z-50 
                     transition-all duration-500 ease-out transform
                     ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}
                     hover:shadow-xl hover:bg-white`}>
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          {/* Logo - Responsive sizing */}
          <Link to="/" className="flex items-center flex-shrink-0">
            <img
              src={logo}
              alt="Logo"
              className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-18 lg:h-18 object-contain transition-all duration-300"
            />
          </Link>

          {/* Desktop Menu - Hidden on mobile/tablet, visible on desktop+ */}
          <ul className="hidden lg:flex lg:gap-6 xl:gap-8 text-base lg:text-lg xl:text-xl">
            {navItems.map((item, idx) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={idx} className="relative">
                  <Link
                    to={item.path}
                    style={{ color: mainColor }}
                    className={`transition-all duration-300 hover:text-purple-500
                               whitespace-nowrap px-3 py-2 rounded-md hover:bg-purple-50
                               hover:scale-105 hover:shadow-md transform ease-out
                               inline-block min-w-fit
                               ${isActive ? 'font-bold' : 'font-semibold'}`}
                  >
                    {/* Invisible bold text to reserve space */}
                    <span className="invisible font-bold absolute inset-0 px-3 py-2 pointer-events-none">
                      {item.text}
                    </span>
                    {/* Visible text */}
                    <span className="relative">
                      {item.text}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Auth / Logout - Responsive sizing and positioning */}
          {currentUser ? (
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={() => { 
                  console.log('Logout clicked');
                  logout(); 
                  setCurrentUser(null); 
                  console.log('User state cleared');
                }}
                className="h-10 px-6 rounded-full font-semibold text-base
                          transition-all duration-300 flex-shrink-0 flex items-center
                          hover:scale-105 hover:shadow-lg transform ease-out"
                style={{ backgroundColor: mainColor, color: "#fff" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = hoverColor)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = mainColor)}
              >
                Logout
              </button>
              
              {/* Glass-like circular user icon with initials when logged in */}
              <div className="relative">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center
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
                    className="font-bold text-base uppercase"
                    style={{ color: mainColor }}
                  >
                    {currentUser.name?.charAt(0) || ''}{currentUser.lastname?.charAt(0) || ''}
                  </span>
                </div>
                
                {/* Glass reflection effect */}
                <div 
                  className="absolute top-1 left-1 w-4 h-4 rounded-full bg-white/40 blur-sm pointer-events-none"
                ></div>
              </div>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={() => setShowAuth(true)}
                className="h-10 px-6 rounded-full font-semibold text-base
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
                  className="w-10 h-10 rounded-full flex items-center justify-center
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
                    className="w-5 h-5" 
                    style={{ color: mainColor }}
                  />
                </div>
                
                {/* Glass reflection effect */}
                <div 
                  className="absolute top-1 left-1 w-4 h-4 rounded-full bg-white/40 blur-sm pointer-events-none"
                ></div>
              </div>
            </div>
          )}

          {/* Mobile User Icon and Menu Toggle */}
          <div className="lg:hidden flex items-center gap-3">
            {/* User Icon - Only show when logged in */}
            {currentUser && (
              <div className="relative">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center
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
                    className="font-bold text-base uppercase"
                    style={{ color: mainColor }}
                  >
                    {currentUser.name?.charAt(0) || ''}{currentUser.lastname?.charAt(0) || ''}
                  </span>
                </div>
                
                {/* Glass reflection effect */}
                <div 
                  className="absolute top-1 left-1 w-4 h-4 rounded-full bg-white/40 blur-sm pointer-events-none"
                ></div>
              </div>
            )}
            
            {/* Menu Toggle Button */}
            <button className="p-1 hover:bg-purple-50 rounded-md transition-colors duration-200" 
                    onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? (
                <X size={24} className="w-6 h-6 sm:w-7 sm:h-7" color={mainColor} />
              ) : (
                <Menu size={24} className="w-6 h-6 sm:w-7 sm:h-7" color={mainColor} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu - Comprehensive responsive design */}
        {isOpen && (
          <div className="lg:hidden 
                         mt-4 mx-4 flex flex-col gap-4
                         bg-white rounded-lg p-4
                         shadow-lg border border-gray-100
                         text-base max-h-screen overflow-y-auto">
            
            {/* Mobile Navigation Links */}
            <div className="flex flex-col gap-2">
              {navItems.map((item, idx) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={idx}
                    to={item.path}
                    style={{ color: mainColor }}
                    className={`transition-colors duration-300 hover:text-purple-500
                               p-3 rounded-md hover:bg-purple-50
                               border-b border-gray-100 last:border-b-0
                               relative inline-block w-full
                               ${isActive ? 'font-bold' : 'font-semibold'}`}
                    onClick={() => setIsOpen(false)}
                  >
                    {/* Invisible bold text to reserve space */}
                    <span className="invisible font-bold absolute inset-0 p-3 pointer-events-none">
                      {item.text}
                    </span>
                    {/* Visible text */}
                    <span className="relative">
                      {item.text}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Mobile Auth Section */}
            {currentUser ? (
              <div className="pt-4 border-t border-gray-200">
                <button
                  onClick={() => { 
                    console.log('Logout clicked (mobile)');
                    logout(); 
                    setCurrentUser(null); 
                    setIsOpen(false);
                    console.log('User state cleared (mobile)');
                  }}
                  className="w-full h-12 px-6 rounded-full font-semibold 
                            transition-colors duration-300 flex items-center justify-center"
                  style={{ backgroundColor: mainColor, color: "#fff" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = hoverColor)}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = mainColor)}
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="pt-4 border-t border-gray-200">
                <button
                  onClick={() => { setShowAuth(true); setIsOpen(false); }}
                  className="w-full h-12 px-6 rounded-full font-semibold 
                            transition-colors duration-300 flex items-center justify-center"
                  style={{ backgroundColor: mainColor, color: "#fff" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = hoverColor)}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = mainColor)}
                >
                  Login
                </button>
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