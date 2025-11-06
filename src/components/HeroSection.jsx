import React, { useEffect, useRef, useState } from "react";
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
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import MTP_brochure from "../assets/brochure/MTP_brochure.pdf";

const HeroSection = () => {
  const [isMuted, setIsMuted] = useState(false); // ✅ Default unmuted
  const [isVisible, setIsVisible] = useState(true);
  const [position, setPosition] = useState({ x: 20, y: 20 });
  const videoRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0, dragging: false });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // --- Dragging logic ---
  const handleMouseDown = (e) => {
    posRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
      dragging: true,
    };
  };

  const handleMouseMove = (e) => {
    if (!posRef.current.dragging) return;
    setPosition({
      x: e.clientX - posRef.current.x,
      y: e.clientY - posRef.current.y,
    });
  };

  const handleMouseUp = () => {
    posRef.current.dragging = false;
  };

  useEffect(() => {
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  // --- Try to play sound automatically (for browsers that support it) ---
  useEffect(() => {
    const tryUnmute = setTimeout(() => {
      setIsMuted(false);
    }, 1000);
    return () => clearTimeout(tryUnmute);
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50 
                 text-center pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28
                 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28
                 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16"
    >
      {/* Background sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 animate-pulse">
          <Sparkles className="w-8 h-8 text-purple-300 opacity-60" />
        </div>
        <div className="absolute top-20 right-16 animate-pulse delay-1000">
          <Sparkles className="w-6 h-6 text-indigo-300 opacity-40" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <div
          className="inline-flex items-center gap-2 
                     bg-gradient-to-r from-purple-100 to-indigo-100 
                     px-6 py-3 rounded-full border border-purple-200 
                     mb-8 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
        >
          <Star className="w-5 h-5 text-purple-600 fill-current" />
          <span className="text-base font-semibold text-purple-700">MTP 2.0</span>
          <Star className="w-5 h-5 text-purple-600 fill-current" />
        </div>

        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl
                      font-bold mb-8
                      bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 
                      bg-clip-text text-transparent leading-tight tracking-tight"
        >
          MAINS TRAINING <br className="hidden sm:block" />
          <span className="block sm:inline"> PROGRAM</span>
        </h1>

        <p
          className="text-gray-600 text-lg sm:text-xl md:text-2xl
                     font-medium leading-relaxed max-w-2xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-3">
            <Star className="w-6 h-6 text-yellow-500 fill-current animate-pulse" />
            <span className="bg-gradient-to-r from-gray-700 to-gray-600 bg-clip-text text-transparent font-semibold">
              Experience the Power of Right Mentorship
            </span>
            <Star className="w-6 h-6 text-yellow-500 fill-current animate-pulse delay-300" />
          </span>
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <Link to="/mains-programs">
            <button
              className="relative overflow-hidden
                          px-8 py-4 rounded-full font-bold text-lg
                          bg-white hover:bg-gradient-to-r hover:from-purple-600 hover:to-indigo-600
                          text-purple-600 hover:text-white
                          border-2 border-purple-500 hover:border-purple-400
                          shadow-lg hover:shadow-2xl
                          transition-all duration-500 hover:scale-110 hover:-translate-y-2
                          active:scale-95"
            >
              <span className="flex items-center justify-center gap-3">
                Enroll Now
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </button>
          </Link>

          <button
            onClick={() => {
              const link = document.createElement("a");
              link.href = MTP_brochure;
              link.download = "MainsTrainingBrochure.pdf";
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
            className="relative overflow-hidden
                        px-8 py-4 rounded-full font-bold text-lg text-white
                        shadow-lg hover:shadow-2xl
                        transition-all duration-500 hover:scale-110 hover:-translate-y-2
                        bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600
                        border-2 border-purple-500 hover:border-purple-400
                        active:scale-95"
          >
            <span className="flex items-center justify-center gap-3">
              <Download className="w-5 h-5" /> Download Brochure
            </span>
          </button>
        </div>

        {/* Contact Info */}
        <div className="mt-16 pt-8 border-t border-purple-200 space-y-6">
          <p className="text-lg text-gray-500 font-medium flex justify-center items-center gap-3">
            <PhoneCall className="w-5 h-5 text-purple-600 animate-pulse" />
            Call for query:{" "}
            <a
              href="tel:+918826629459"
              className="text-purple-700 font-semibold hover:text-purple-900"
            >
              +91 8826629459
            </a>
          </p>

          <div className="flex justify-center items-center gap-6">
            <p className="text-gray-600 font-medium">Follow us on:</p>
            <div className="flex items-center gap-5">
              <a
                href="https://www.instagram.com/mentorsir.official"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-600 hover:text-pink-700 hover:scale-125 transition-transform duration-300"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="https://t.me/mentorsir"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-600 hover:scale-125 transition-transform duration-300"
              >
                <Send className="w-6 h-6" />
              </a>
              <a
                href="https://m.youtube.com/@mentorsir.official"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-600 hover:text-red-700 hover:scale-125 transition-transform duration-300"
              >
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Floating YouTube Reel Player */}
      {isVisible && (
        <div
          ref={videoRef}
          onMouseDown={handleMouseDown}
          style={{
            position: "fixed",
            bottom: position.y,
            right: position.x,
            width: "min(220px, 35vw)",
            aspectRatio: "9 / 16",
            backgroundColor: "#000",
            zIndex: 1000,
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
            cursor: "grab",
          }}
        >
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/videoseries?list=PLbkA9YClSB_pdzSKyPvIvpJRx1EybrM_Z&autoplay=1&loop=1&playlist=PLbkA9YClSB_pdzSKyPvIvpJRx1EybrM_Z&mute=${isMuted ? 1 : 0}&playsinline=1`}
            title="MTP Playlist"
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            style={{
              border: "none",
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          ></iframe>

          {/* Mute / Close Buttons */}
          <div
            style={{
              position: "absolute",
              top: "8px",
              right: "8px",
              display: "flex",
              gap: "6px",
            }}
          >
            <button
              onClick={() => setIsMuted(!isMuted)}
              style={{
                background: "rgba(255,255,255,0.85)",
                border: "none",
                borderRadius: "6px",
                padding: "4px",
                cursor: "pointer",
              }}
            >
              {isMuted ? (
                <VolumeX size={16} color="#000" />
              ) : (
                <Volume2 size={16} color="#000" />
              )}
            </button>
            <button
              onClick={() => setIsVisible(false)}
              style={{
                background: "rgba(255,255,255,0.85)",
                border: "none",
                borderRadius: "6px",
                padding: "4px",
                cursor: "pointer",
              }}
            >
              <X size={16} color="#000" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroSection;
