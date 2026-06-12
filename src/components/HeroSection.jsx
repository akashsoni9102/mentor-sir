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
  Target,
  PenTool,
  ClipboardCheck,
  Brain,
  Users,
  Heart,
  Dumbbell,
  Apple,
  Moon,
  LineChart,
  Layers,
  GitBranch,
  UsersRound,
} from "lucide-react";
import MTP_brochure from "../assets/brochure/MTP_brochure.pdf";
import PTP_Brochure from '../assets/brochure/PTPBrochure.pdf'

const HeroSection = () => {
  const [isMuted, setIsMuted] = useState(false); // ✅ Default unmuted
  const [isVisible, setIsVisible] = useState(true);
  const [position, setPosition] = useState({ x: 20, y: 20 });
  const videoRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0, dragging: false });



  // Features data for gem program
  const gemprogram = [
    {
      name: "GS I, II, III, IV Coverage",
      icon: Users,              // Represents broad subject coverage
      color: "from-purple-500 to-indigo-500",
    },
    {
      name: "Daily Answer Writing and Personalized Evaluation",
      icon: PenTool,           // Writing & evaluation
      color: "from-indigo-500 to-blue-500",
    },
    {
      name: "11 Live Zoom Tests and Handwritten Toppers Answers",
      icon: Target,            // Tests & goal achievement
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "Introduction, Body and Conclusion Mastery",
      icon: ClipboardCheck,    // Structure & checking
      color: "from-cyan-500 to-teal-500",
    },
    {
      name: "Personalized Integral Mentorship & Progress Monitoring",
      icon: LineChart,         // Progress tracking / growth
      color: "from-green-500 to-purple-500",
    },
    {
      name: "Data, Diagrams & Examples for Enrichment",
      icon: Layers,            // Visual data & layers of examples
      color: "from-green-500 to-purple-500",
    },
    {
      name: "Structure and Sub part Training",
      icon: GitBranch,         // Branching structure / sub-parts
      color: "from-green-500 to-purple-500",
    },
    {
      name: "Peer Group Learning",
      icon: UsersRound,        // Collaborative learning
      color: "from-teal-500 to-green-500",
    },
  ];

  // Features data for mentorship program
  const mentorshipprogram = [
    {
      name: "Academic",
      icon: Target,
      color: "from-purple-500 to-indigo-500",
      points: [
        "Conceptual Clarity",
        "Smart Study Plans",
        "Answer Writing",
        "Test Series",
      ],
    },
    {
      name: "Meditation",
      icon: Heart,        // or Flower2 / Sparkles
      color: "from-indigo-500 to-blue-500",
      points: [
        "Clarity & Calmness",
        "Mindfulness",
        "Emotional Balance",
        "Inner Strength",
      ],
    },
    {
      name: "Physical",
      icon: Dumbbell,     // or Activity / Bike
      color: "from-blue-500 to-cyan-500",
      points: [
        "Energy & Fitness",
        "Stamina Building",
        "Daily Routine",
        "Well-being",
      ],
    },
    {
      name: "Mental",
      icon: Brain,
      color: "from-cyan-500 to-teal-500",
      points: [
        "Mindset Building",
        "Focus & Confidence",
        "Motivation",
        "Stress Control",
      ],
    },
    {
      name: "Diet",
      icon: Apple,        // or Utensils / Salad
      color: "from-green-500 to-emerald-500",
      points: [
        "Balanced Nutrition",
        "Peak Performance",
        "Health Habits",
        "Sustainable Energy",
      ],
    },
    {
      name: "Sleep-Pressure Management",
      icon: Moon,         // or Bed / AlarmClock
      color: "from-slate-500 to-gray-700",
      points: [
        "Quality Sleep",
        "Sleep Management",
        "Resilience & Recovery",
        "Peak Productivity",
      ],
    },
  ];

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
    <section className="relative bg-white text-gray-800">
      {/* ==================== GEM 3.0 PROGRAM SECTION ==================== */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50 pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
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
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-indigo-100 px-6 py-3 rounded-full border border-purple-200 mb-8 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
            <Star className="w-5 h-5 text-purple-600 fill-current" />
            <span className="text-base font-semibold text-purple-700">GEM 3.0</span>
            <Star className="w-5 h-5 text-purple-600 fill-current" />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent leading-tight tracking-tight">
            GEM 3.0 <br className="hidden sm:block" />
            <span className="block sm:inline">PROGRAM</span>
          </h1>

          <p className="text-gray-600 text-lg sm:text-xl md:text-2xl font-medium leading-relaxed max-w-2xl mx-auto mb-12">
            Guided Ecosystem for Mains - Answer Writing Program
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Link to="/mains-programs">
              <button className="relative overflow-hidden px-8 py-4 rounded-full font-bold text-lg bg-white hover:bg-gradient-to-r hover:from-purple-600 hover:to-indigo-600 text-purple-600 hover:text-white border-2 border-purple-500 hover:border-purple-400 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-110 hover:-translate-y-2 active:scale-95">
                <span className="flex items-center justify-center gap-3">
                  Enroll Now
                  <ArrowRight className="w-5 h-5" />
                </span>
              </button>
            </Link>

            <button
              onClick={() => {
                const link = document.createElement("a");
                link.href = PTP_Brochure;
                link.download = "PrelimsTrainingBrochure.pdf";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
              className="relative overflow-hidden px-8 py-4 rounded-full font-bold text-lg text-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-110 hover:-translate-y-2 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 border-2 border-purple-500 hover:border-purple-400 active:scale-95"
            >
              <span className="flex items-center justify-center gap-3">
                <Download className="w-5 h-5" /> Download Brochure
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ==================== FEATURES OF GEM 3.0 SECTION ==================== */}
      <div className="relative overflow-hidden bg-white pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="relative z-10 max-w-7xl mx-auto">
          <h2 className="text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-16 px-4 break-words leading-tight bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent">
            Features of GEM 3.0 Program
          </h2>
          {/* 2 CARDS PER ROW */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {gemprogram.map((training, idx) => {
              const IconComponent = training.icon;
              return (
                <div
                  key={idx}
                  className="group bg-white rounded-3xl shadow-lg p-6 md:p-8 border border-gray-100 hover:border-purple-200 transition-all duration-500 hover:scale-105 hover:-translate-y-2"
                >
                  <div
                    className={`mx-auto mb-5 w-20 h-20 rounded-full bg-gradient-to-br ${training.color} flex items-center justify-center shadow-lg`}
                  >
                    <IconComponent className="w-12 h-12 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-gray-700 to-purple-700 bg-clip-text text-transparent text-center">
                    {training.name}
                  </h3>

                  {/* <ul className="flex flex-col gap-3 text-left px-2">
                    {training.points.map((point, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="text-purple-500 mt-1">➤</span>
                        <span className="text-gray-700 text-sm md:text-base">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul> */}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ==================== INTEGRAL MENTORSHIP PROGRAM SECTION ==================== */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50 pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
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
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-indigo-100 px-6 py-3 rounded-full border border-purple-200 mb-8 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
            <Star className="w-5 h-5 text-purple-600 fill-current" />
            <span className="text-base font-semibold text-purple-700">Integral Mentorship Program</span>
            <Star className="w-5 h-5 text-purple-600 fill-current" />
          </div>

          <div className="mb-8">
            <span className="block sm:inline-block text-xl sm:text-2xl md:text-3xl font-semibold italic tracking-wide text-purple-600 uppercase mb-1 sm:mb-0 sm:mr-3">
              full year
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent leading-tight tracking-tight">
              INTEGRAL MENTORSHIP <span className="whitespace-nowrap">PROGRAM</span>
            </h1>
          </div>

          <p className="text-gray-600 text-lg sm:text-xl md:text-2xl font-medium leading-relaxed max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-3">
              <Star className="w-6 h-6 text-yellow-500 fill-current animate-pulse" />
              <span className="bg-gradient-to-r from-gray-700 to-gray-600 bg-clip-text text-transparent font-semibold">
                One Program | All Dimensions | Bounless Growth
              </span>
              <Star className="w-6 h-6 text-yellow-500 fill-current animate-pulse delay-300" />
            </span>
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Link to="/mains-programs">
              <button className="relative overflow-hidden px-8 py-4 rounded-full font-bold text-lg bg-white hover:bg-gradient-to-r hover:from-purple-600 hover:to-indigo-600 text-purple-600 hover:text-white border-2 border-purple-500 hover:border-purple-400 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-110 hover:-translate-y-2 active:scale-95">
                <span className="flex items-center justify-center gap-3">
                  Enroll Now
                  <ArrowRight className="w-5 h-5" />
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
              className="relative overflow-hidden px-8 py-4 rounded-full font-bold text-lg text-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-110 hover:-translate-y-2 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 border-2 border-purple-500 hover:border-purple-400 active:scale-95"
            >
              <span className="flex items-center justify-center gap-3">
                <Download className="w-5 h-5" /> Download Brochure
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ==================== FEATURES OF INTEGRAL MENTORSHIP PROGRAM SECTION ==================== */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="relative z-10 max-w-7xl mx-auto">
          <h2 className="text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-16 px-4 break-words leading-tight bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent">
            Features of Integral Mentorship Program
          </h2>

          {/* 3 CARDS PER ROW */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {mentorshipprogram.map((training, idx) => {
              const IconComponent = training.icon;
              return (
                <div
                  key={idx}
                  className="group bg-white rounded-3xl shadow-lg p-6 md:p-8 border border-gray-100 hover:border-purple-200 transition-all duration-500 hover:scale-105 hover:-translate-y-2"
                >
                  <div
                    className={`mx-auto mb-5 w-20 h-20 rounded-full bg-gradient-to-br ${training.color} flex items-center justify-center shadow-lg`}
                  >
                    <IconComponent className="w-12 h-12 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-gray-700 to-purple-700 bg-clip-text text-transparent text-center">
                    {training.name}
                  </h3>

                  <ul className="flex flex-col gap-3 text-left px-2">
                    {training.points.map((point, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="text-purple-500 mt-1">➤</span>
                        <span className="text-gray-700 text-sm md:text-base">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Download Training Guide Button */}
          <div className="flex justify-center mt-12">
            <button
              onClick={() => {
                const link = document.createElement("a");
                link.href = MTP_brochure;
                link.download = "TrainingGuide.pdf";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
              className="px-8 py-4 rounded-full font-bold text-lg text-white bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 shadow-xl hover:scale-105 transition-all"
            >
              <Download className="inline-block mr-2" />
              Download Training Guide
            </button>
          </div>
        </div>
      </div>

      {/* ==================== CONTACT DETAILS SECTION ==================== */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 text-white">
            Get in Touch With Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Phone Section */}
            <div className="bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <PhoneCall className="w-12 h-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-4">Call Us</h3>
              <a
                href="tel:+918826629459"
                className="text-2xl font-semibold text-purple-400 hover:text-purple-300 transition-colors duration-300"
              >
                +91 8826629459
              </a>
              <p className="text-gray-400 mt-2">Available for queries anytime</p>
            </div>

            {/* Social Links Section */}
            <div className="bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <h3 className="text-xl font-bold mb-6">Follow Us</h3>
              <div className="flex justify-center items-center gap-8">
                <a
                  href="https://www.instagram.com/mentorsir.official"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-500 hover:text-pink-400 hover:scale-125 transition-transform duration-300"
                  title="Instagram"
                >
                  <Instagram className="w-8 h-8" />
                </a>
                <a
                  href="https://t.me/mentorsir"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 hover:scale-125 transition-transform duration-300"
                  title="Telegram"
                >
                  <Send className="w-8 h-8" />
                </a>
                <a
                  href="https://m.youtube.com/@mentorsir.official"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-500 hover:text-red-400 hover:scale-125 transition-transform duration-300"
                  title="YouTube"
                >
                  <Youtube className="w-8 h-8" />
                </a>
              </div>
              <p className="text-gray-400 mt-4">Stay updated with latest content</p>
            </div>
          </div>

          {/* Quick Contact Info */}
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-8 shadow-lg">
            <p className="text-lg font-medium mb-4">
              Have any questions? Reach out to our support team!
            </p>
            <p className="text-gray-100 text-sm">
              We're here to help you prepare for your UPSC exams with the best mentorship and guidance.
            </p>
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
            src={`https://www.youtube.com/embed/huGvplIo_XQ?autoplay=1&mute=${isMuted ? 1 : 0
              }&playsinline=1`}
            title="MTP Playlist"
            // allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            // allowFullScreen
             allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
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
