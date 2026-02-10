import React, { useState, useEffect } from "react";
import { Menu, X, User } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthModal from "./Auth/AuthModal";
import { logout } from "../utils/auth";
import mentorsir_logo from "../assets/logo/mentorsir_logo.png";

const Navbar = ({ currentUser, setCurrentUser }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  const mainColor = "#9929EA";
  const hoverColor = "#B454FF";

  const navItems = [
    { path: "/mains-programs", text: "Our Programs" },
    { path: "/mentors", text: "Meet Mentors" },
    { path: "/testimonials", text: "Our Testimonials" },
    { path: "/contactus", text: "Call UPSC Expert" },
    {
      path: "https://ms-test-portal.vercel.app/login",
      text: "Test",
      external: true,
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < lastScrollY || currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setIsOpen(false);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Listen for custom event to open login modal
  useEffect(() => {
    const handleOpenLoginModal = () => {
      setShowAuth(true);
    };
    window.addEventListener("openLoginModal", handleOpenLoginModal);
    return () =>
      window.removeEventListener("openLoginModal", handleOpenLoginModal);
  }, []);

  return (
    <>
      <nav
        className={`bg-white/95 backdrop-blur-md
                     px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16
                     py-2 sm:py-3 md:py-4
                     shadow-lg border-b border-purple-100
                     fixed top-0 left-0 right-0 z-50 
                     transition-all duration-500 ease-out transform
                     ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
                     hover:shadow-xl hover:bg-white`}
      >
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center flex-shrink-0 h-10 overflow-hidden"
          >
            <img
              src={mentorsir_logo}
              alt="Mentorsir Logo"
              className="object-contain transition-transform duration-300 hover:scale-105"
              style={{
                height: "40px",
                width: "auto",
                transform: "translateY(2px)",
              }}
            />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex lg:gap-6 xl:gap-8 text-base lg:text-lg xl:text-xl">
            {navItems.map((item, idx) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={idx}>
                  <Link
                    to={item.path}
                    style={{ color: mainColor }}
                    className={`transition-all duration-300 hover:text-purple-500
                               whitespace-nowrap px-3 py-2 rounded-md hover:bg-purple-50
                               hover:scale-105 hover:shadow-md transform ease-out
                               inline-block min-w-fit
                               ${isActive ? "font-bold" : "font-semibold"}`}
                  >
                    {item.text}
                  </Link>
                </li>
              );
            })}
            {/* Test Link - redirects to student dashboard if logged in, or opens login modal */}
            {/* <li>
              {currentUser ? (
                <Link
                  to={currentUser.role === "admin" ? "/admin" : "/student"}
                  style={{ color: mainColor }}
                  className="transition-all duration-300 hover:text-purple-500
                             whitespace-nowrap px-3 py-2 rounded-md hover:bg-purple-50
                             hover:scale-105 hover:shadow-md transform ease-out
                             inline-block min-w-fit font-semibold"
                >
                  Test
                </Link>
              ) : (
                <button
                  onClick={() => setShowAuth(true)}
                  style={{ color: mainColor }}
                  className="transition-all duration-300 hover:text-purple-500
                             whitespace-nowrap px-3 py-2 rounded-md hover:bg-purple-50
                             hover:scale-105 hover:shadow-md transform ease-out
                             inline-block min-w-fit font-semibold"
                >
                  Test
                </button>
              )}
            </li> */}
          </ul>

          {/* Desktop Auth Buttons */}
          {currentUser ? (
            <div className="hidden lg:flex items-center gap-4">
              {/* Logout Button */}
              <button
                onClick={() => {
                  logout();
                  setCurrentUser(null);
                  navigate("/");
                }}
                className="h-10 px-6 rounded-full font-semibold text-base
                          transition-all duration-300 flex-shrink-0 flex items-center
                          hover:scale-105 hover:shadow-lg transform ease-out"
                style={{ backgroundColor: mainColor, color: "#fff" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = hoverColor)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = mainColor)
                }
              >
                Logout
              </button>

              {/* User Avatar */}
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
                    borderColor: `${mainColor}30`,
                  }}
                >
                  <span
                    className="font-bold text-base uppercase"
                    style={{ color: mainColor }}
                  >
                    {currentUser.name?.charAt(0) || ""}
                    {currentUser.lastname?.charAt(0) || ""}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="hidden lg:flex items-center gap-4">
              {/* Desktop Login Button */}
              {/* <button
                onClick={() => setShowAuth(true)}
                className="h-10 px-6 rounded-full font-semibold text-base
                          transition-colors duration-300 flex-shrink-0 flex items-center"
                style={{ backgroundColor: mainColor, color: "#fff" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = hoverColor)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = mainColor)
                }
              >
                Login
              </button> */}

              {/* Desktop User Icon */}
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
                    borderColor: `${mainColor}30`,
                  }}
                  onClick={() => setShowAuth(true)}
                >
                  <User className="w-5 h-5" style={{ color: mainColor }} />
                </div>
              </div>
            </div>
          )}

          {/* Mobile Auth Button + Menu Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            {currentUser ? (
              <>
                {/* Logout Button */}
                <button
                  onClick={() => {
                    logout();
                    setCurrentUser(null);
                    setIsOpen(false);
                    navigate("/");
                  }}
                  className="h-9 px-4 rounded-full font-semibold text-sm
                             bg-purple-700 text-white
                             transition-colors duration-300 hover:bg-purple-600"
                >
                  Logout
                </button>

                {/* User Avatar */}
                {/* <div
                  className="w-8 h-8 rounded-full flex items-center justify-center
                             bg-gradient-to-br from-white/20 to-white/5
                             backdrop-blur-md border border-white/30
                             shadow-lg hover:shadow-xl
                             transition-all duration-300 hover:scale-105
                             cursor-pointer"
                  style={{
                    background: `linear-gradient(135deg, ${mainColor}15, ${mainColor}05)`,
                    borderColor: `${mainColor}30`,
                  }}
                >
                  <span
                    className="font-bold text-sm uppercase"
                    style={{ color: mainColor }}
                  >
                    {currentUser.name?.charAt(0) || ""}
                    {currentUser.lastname?.charAt(0) || ""}
                  </span>
                </div> */}
              </>
            ) : (
              <button
                onClick={() => setShowAuth(true)}
                disabled
                className="h-9 px-4 rounded-full font-semibold text-sm
                           bg-purple-700 text-white
                           transition-colors duration-300 hover:bg-purple-600"
              >
                Login
              </button>
            )}

            {/* Menu Toggle */}
            <button
              className="p-1 hover:bg-purple-50 rounded-md transition-colors duration-200"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? (
                <X size={24} color={mainColor} />
              ) : (
                <Menu size={24} color={mainColor} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            className="lg:hidden 
                       mt-4 mx-4 flex flex-col gap-4
                       bg-white rounded-lg p-4
                       shadow-lg border border-gray-100
                       text-base max-h-screen overflow-y-auto"
          >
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
                               ${isActive ? "font-bold" : "font-semibold"}`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.text}
                </Link>
              );
            })}
            {/* Test Link for Mobile */}
            {/* {currentUser ? (
              <Link
                to={currentUser.role === "admin" ? "/admin" : "/student"}
                style={{ color: mainColor }}
                className="transition-colors duration-300 hover:text-purple-500
                           p-3 rounded-md hover:bg-purple-50
                           border-b border-gray-100 font-semibold"
                onClick={() => setIsOpen(false)}
              >
                Test
              </Link>
            ) : (
              <button
                onClick={() => {
                  setShowAuth(true);
                  setIsOpen(false);
                }}
                style={{ color: mainColor }}
                className="transition-colors duration-300 hover:text-purple-500
                           p-3 rounded-md hover:bg-purple-50
                           border-b border-gray-100 text-left font-semibold"
              >
                Test
              </button>
            )} */}
          </div>
        )}
      </nav>

      {/* Auth Modal */}
      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
          setCurrentUser={setCurrentUser}
        />
      )}
    </>
  );
};

export default Navbar;
