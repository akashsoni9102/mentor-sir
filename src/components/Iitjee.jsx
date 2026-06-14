// pages/IITJEECoachings.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Users,
  Star,
  TrendingUp,
  Sparkles,
  Search,
  ArrowUp,
  X,
  Zap,
  ChevronRight,
} from "lucide-react"; // Added ChevronRight

const iitjeeData = {
  text: "Top Coaching Institutes",
  path: "/iitjee/top-coaching-institutes",
  children: [
      { text: "Aakash Institute", path: "/iitjee/aakash-institute" },
      { text: "Aakash BYJU'S", path: "/iitjee/aakash-byjus" },
      { text: "ABC Classes", path: "/iitjee/abc-classes" },
      { text: "Ables Education", path: "/iitjee/ables-education" },
      { text: "AIMS Education", path: "/iitjee/aims-education" },
      { text: "Allen Career Institute", path: "/iitjee/allen" },
      { text: "Anugraham Classes", path: "/iitjee/anugraham-classes" },
      { text: "Arka Institutions", path: "/iitjee/arka-institutions" },
      { text: "Bakliwal Tutorials", path: "/iitjee/bakliwal-tutorials" },
      { text: "Bansal Classes", path: "/iitjee/bansal-classes" },
      { text: "BASE Educational Services", path: "/iitjee/base-educational-services" },
      { text: "Brilliant Tutorials", path: "/iitjee/brilliant-tutorials" },
      { text: "Byju's JEE", path: "/iitjee/byjus-jee" },
      { text: "Cambridge Classes", path: "/iitjee/cambridge-classes" },
      { text: "Career Avenues", path: "/iitjee/career-avenues" },
      { text: "Career Point", path: "/iitjee/career-point" },
      { text: "CatalyseR", path: "/iitjee/catalyser" },
      { text: "Dakshana Foundation", path: "/iitjee/dakshana-foundation" },
      { text: "Doubtnut", path: "/iitjee/doubtnut" },
      { text: "Engineers Study Circle", path: "/iitjee/engineers-study-circle" },
      { text: "FIITJEE", path: "/iitjee/fiitjee" },
      { text: "GATEIIT", path: "/iitjee/gateiit" },
      { text: "GIITJEE", path: "/iitjee/giitjee" },
      { text: "Gyanaj", path: "/iitjee/gyanaj" },
      { text: "Gupta Tutorials", path: "/iitjee/gupta-tutorials" },
      { text: "IIT Study Circle", path: "/iitjee/iit-study-circle" },
      { text: "IITians Pace Education", path: "/iitjee/iitians-pace" },
      { text: "IITians Spectrum Edutech", path: "/iitjee/iitians-spectrum-edutech" },
      { text: "Imbibe", path: "/iitjee/imbibe" },
      { text: "Insight Kota", path: "/iitjee/insight-kota" },
      { text: "Kalrashukla Classes", path: "/iitjee/kalrashukla-classes" },
      { text: "KLiit JEE Academy", path: "/iitjee/kliit-jee-academy" },
      { text: "Matrix JEE Academy", path: "/iitjee/matrix-jee-academy" },
      { text: "M. Prakash Institute", path: "/iitjee/m-prakash-institute" },
      { text: "Motion Education", path: "/iitjee/motion-education" },
      { text: "Narayana Coaching Centres", path: "/iitjee/narayana" },
      { text: "Nucleus Education", path: "/iitjee/nucleus-education" },
      { text: "PACE IIT & Medical", path: "/iitjee/pace-iit-medical" },
      { text: "Physics Wallah", path: "/iitjee/physics-wallah" },
      { text: "PIE Education", path: "/iitjee/pie-education" },
      { text: "Prime Academy", path: "/iitjee/prime-academy" },
      { text: "Rao IIT Academy", path: "/iitjee/rao-iit-academy" },
      { text: "Reliable Institute", path: "/iitjee/reliable-institute" },
      { text: "Resonance Eduventures", path: "/iitjee/resonance" },
      { text: "S. Chandrasekhar Academy", path: "/iitjee/s-chandrasekhar-academy" },
      { text: "Sahil Study Circle", path: "/iitjee/sahil-study-circle" },
      { text: "Shankar IAS JEE Programs", path: "/iitjee/shankar-ias-jee" },
      { text: "Sri Chaitanya", path: "/iitjee/sri-chaitanya" },
      { text: "Super 30", path: "/iitjee/super-30" },
      { text: "Takshila Institute", path: "/iitjee/takshila-institute" },
      { text: "TalentSprint", path: "/iitjee/talentsprint" },
      { text: "Talent-Sindia", path: "/iitjee/talent-sindia" },
      { text: "The Scholars Hub", path: "/iitjee/the-scholars-hub" },
      { text: "Toppers Academy", path: "/iitjee/toppers-academy" },
      { text: "Toppr", path: "/iitjee/toppr" },
      { text: "Unacademy JEE", path: "/iitjee/unacademy-jee" },
      { text: "Vedantu JEE", path: "/iitjee/vedantu-jee" },
      { text: "Vibrant Academy", path: "/iitjee/vibrant-academy" },
      { text: "Vidyamandir Classes", path: "/iitjee/vmc" },
      { text: "Vision Infinity", path: "/iitjee/vision-infinity" }
    ],
};

// CountUp Component (same as before)
const CountUp = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const step = end / (duration / 16);
          const timer = setInterval(() => {
            start += step;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
          return () => clearInterval(timer);
        }
      },
      { threshold: 0.3 }
    );
    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={countRef}>
      {count}
      {suffix}
    </span>
  );
};

// Helper to highlight search term
const highlightText = (text, search) => {
  if (!search.trim()) return text;
  const regex = new RegExp(`(${search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark key={i} className="bg-yellow-200 text-purple-900 px-0.5 rounded">
        {part}
      </mark>
    ) : (
      part
    )
  );
};

const Iitjee = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const coachings = iitjeeData.children;

  const filteredCoachings = coachings.filter((c) =>
    c.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearSearch = () => setSearchTerm("");

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50/30 to-blue-50 py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl opacity-10"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Hero Header */}
        <div className="text-center mb-12 fade-in-up">
          {/* <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-6 py-3 rounded-full border border-purple-200 shadow-lg mb-6 hover:scale-105 transition-transform">
            <Zap className="w-5 h-5 text-purple-600" />
            <span className="text-base font-semibold text-purple-700">IIT JEE</span>
            <Sparkles className="w-5 h-5 text-purple-600" />
          </div> */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 bg-clip-text text-transparent leading-tight">
            Top IIT JEE Coaching Institutes
          </h1>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
            Explore the best IIT JEE coaching centers across India. Compare, choose, and succeed.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-10 max-w-md mx-auto fade-in-up delay-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search coaching institutes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-10 py-3 rounded-xl border-2 border-purple-300 bg-white shadow-md focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-200 transition-all text-base placeholder-gray-500"
            />
            {searchTerm && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2"
              >
                <X className="w-5 h-5 text-gray-400 hover:text-gray-600" />
              </button>
            )}
          </div>
          {searchTerm && filteredCoachings.length > 0 && (
            <p className="text-sm text-gray-500 mt-2 text-center">
              Found {filteredCoachings.length} matching institute
              {filteredCoachings.length !== 1 && "s"}
            </p>
          )}
        </div>

        {/* Grid of coaching cards */}
        {filteredCoachings.length === 0 ? (
          <div className="text-center py-16 text-gray-500 bg-white/50 rounded-2xl backdrop-blur-sm">
            No coaching institutes found.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCoachings.map((coaching, idx) => (
              <Link
                key={idx}
                to={coaching.path}
                className="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100 hover:border-purple-200 flex flex-col h-full fade-in-up delay-2"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                <div className="p-5 flex-1">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md">
                      <Building2 className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(4)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                      ))}
                      <Star className="w-3.5 h-3.5 text-gray-300" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mt-4 group-hover:text-purple-700 transition-colors line-clamp-1">
                    {highlightText(coaching.text, searchTerm)}
                  </h3>
                  <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                    Premier coaching institute for IIT JEE preparation with experienced faculty and proven results.
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                    <Users className="w-3.5 h-3.5 text-purple-500" />
                    <span>
                      <CountUp end={10000} suffix="+" /> Students
                    </span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <TrendingUp className="w-3.5 h-3.5 text-purple-500" />
                    <span>Top Rankers</span>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-purple-50 to-indigo-50 px-5 py-2.5 text-purple-700 text-sm font-semibold group-hover:from-purple-100 group-hover:to-indigo-100 transition-colors flex items-center justify-between">
                  Explore Institute
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-3 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-110 focus:outline-none group"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}

      {/* Custom CSS (replaces <style jsx global>) */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .fade-in-up {
          animation: fadeInUp 0.7s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
        }
        .delay-1 {
          animation-delay: 0.1s;
        }
        .delay-2 {
          animation-delay: 0.2s;
        }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default Iitjee;