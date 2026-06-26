// components/SubjectPage.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  ArrowUp,
  Users,
  Star,
  TrendingUp,
  Download,
  CheckCircle,
} from "lucide-react";



// Helper: CountUp component (same as before)
const CountUp = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const countRef = React.useRef(null);
  const hasAnimated = React.useRef(false);

  React.useEffect(() => {
    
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

const SubjectData = ({
  title,
  subtitle,
  description,
  icon: Icon,
  gradientFrom = "purple",
  gradientTo = "indigo",
  resources = [],
  studyTips = [],
  stats = [],
}) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50/30 to-blue-50 py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 fade-in-up">
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-6 py-3 rounded-full border border-purple-200 shadow-lg mb-6 hover:scale-105 transition-transform">
            <Icon className="w-5 h-5 text-purple-600" />
            <span className="text-base font-semibold text-purple-700">{subtitle || title}</span>
            <BookOpen className="w-5 h-5 text-purple-600" />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 bg-clip-text text-transparent leading-tight">
            {title}
          </h1>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">{description}</p>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Left: Study tips & resources */}
          <div className="lg:col-span-2 space-y-8">
            {studyTips.length > 0 && (
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 fade-in-up delay-1">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-purple-600" />
                  Expert Study Tips
                </h2>
                <ul className="space-y-3">
                  {studyTips.map((tip, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="text-purple-500">•</span>
                      <span className="text-gray-700">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {resources.length > 0 && (
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 fade-in-up delay-2">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Download className="w-6 h-6 text-purple-600" />
                  Recommended Resources
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {resources.map((resource, idx) => (
                    <a
                      key={idx}
                      href={resource.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-purple-50 rounded-xl hover:bg-purple-100 transition"
                    >
                      <span className="font-medium text-purple-700">{resource.name}</span>
                      <Download className="w-4 h-4 text-purple-600" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Stats */}
          <div className="space-y-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 text-center fade-in-up"
                style={{ animationDelay: `${0.1 * (idx + 1)}s` }}
              >
                <stat.icon className={`w-10 h-10 text-${stat.color}-600 mx-auto mb-2`} />
                <div className="text-3xl font-bold text-purple-700">
                  <CountUp end={stat.value} suffix={stat.suffix || ""} />
                </div>
                <p className="text-gray-600 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Backlinks to other subjects (optional) */}
        <div className="text-center mt-12">
          <Link
            to="/upsc/subjects"
            className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium transition"
          >
            ← Back to All Subjects
          </Link>
        </div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-3 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-110"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in-up { animation: fadeInUp 0.7s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards; }
        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.2s; }
      `}</style>
    </section>
  );
};

export default SubjectData;