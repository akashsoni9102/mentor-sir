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
  Monitor,
  BookOpen,
  // comparison table icons
  Check,
  FileText,
  MessageCircle,
  Newspaper,
  ListChecks,
  Bookmark,
  TrendingUp,
  IndianRupee,
  Atom,
} from "lucide-react";
import { motion } from "framer-motion";
import MTP_brochure from "../assets/brochure/MTP_brochure.pdf";
import PTP_Brochure from "../assets/brochure/PTPBrochure.pdf";

// ---- AnimatedCounter component ----
const AnimatedCounter = ({ target, label, suffix }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 2000; // ms
    const stepTime = 16;
    const totalSteps = duration / stepTime;
    const increment = target / totalSteps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [isVisible, target]);

  return (
    <div ref={ref} className="text-center p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow">
      <div className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
        {count}
        {suffix}
      </div>
      <div className="text-gray-600 font-medium mt-2">{label}</div>
    </div>
  );
};

// ---- Comparison Table (plain JavaScript, no TypeScript) ----
const rows = [
  {
    icon: FileText,
    feature: "Focus",
    traditionalcoaching: { type: "text", label: "Content Delivery" },
    traditionalmentorship: { type: "text", label: "Strategy & Guidance" },
    mentorsir: { type: "text", label: "Complete Aspirant Development" },
  },
  {
    icon: BookOpen,
    feature: "Academics",
    traditionalcoaching: { type: "text", label: "Generic" },
    traditionalmentorship: { type: "text", label: "Personalized" },
    mentorsir: { type: "text", label: "Personalized + Data Backed" },
  },
  {
    icon: MessageCircle,
    feature: "Mentor Accessibility",
    traditionalcoaching: { type: "text", label: "Limited" },
    traditionalmentorship: { type: "text", label: "Moderate" },
    mentorsir: { type: "text", label: "Continuous Ecosystem" },
  },
  {
    icon: Newspaper,
    feature: "Accountability",
    traditionalcoaching: { type: "text", label: "Weak" },
    traditionalmentorship: { type: "text", label: "Moderate" },
    mentorsir: { type: "text", label: "Strong" },
  },
  {
    icon: ListChecks,
    feature: "Physical & Mental Well-being",
    traditionalcoaching: { type: "text", label: "Not Included" },
    traditionalmentorship: { type: "text", label: "Not Included" },
    mentorsir: { type: "text", label: "Core Pillar" },
  },
  {
    icon: Bookmark,
    feature: "Performance Analytics Basics",
    traditionalcoaching: { type: "text", label: "Basic" },
    traditionalmentorship: { type: "text", label: "Minimal" },
    mentorsir: { type: "text", label: "Data-Driven Tracking" },
  },
  {
    icon: IndianRupee,
    feature: "Pricing",
    traditionalcoaching: { type: "text", label: "₹1.5 lakhs - 3.0 lakhs+" },
    traditionalmentorship: { type: "text", label: "₹75k - 1.0 lakh+" },
    mentorsir: { type: "text", label: "Aim to reduce cost of coaching by ₹0.0" },
  },
];

function CellView({ cell, highlight = false }) {
  if (!cell) return null;

  switch (cell.type) {
    case "yes":
      return (
        <div className="flex justify-center">
          <span className="font-semibold text-green-600 text-xs sm:text-sm md:text-base">
            Yes
          </span>
        </div>
      );
    case "no":
      return (
        <div className="flex justify-center">
          <span className="font-semibold text-red-500 text-xs sm:text-sm md:text-base">
            No
          </span>
        </div>
      );
    case "text":
    default:
      return (
        <div
          className={`text-center text-[10px] xs:text-xs sm:text-sm md:text-base font-medium leading-tight ${highlight ? "text-purple-700" : "text-gray-700"
            }`}
        >
          <div>{cell.label}</div>
          {cell.sub && <div className="text-[9px] xs:text-[10px] sm:text-xs text-gray-500">{cell.sub}</div>}
        </div>
      );
  }
}
function ComparisonSection() {
  return (
    <section className="bg-white py-12 sm:py-16 md:py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-slate-900">
          How MentorSir stands apart
        </h2>
        <p className="mt-2 sm:mt-3 text-center font-serif text-base sm:text-lg md:text-xl lg:text-2xl text-red-400 italic">
          Traditional Coaching vs. Traditional Mentorship vs. MentorSir
        </p>

        <div className="mt-8 sm:mt-10 md:mt-12">
          {/* Horizontal scroll wrapper */}
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <div className="inline-block min-w-full align-middle">
              <div className="relative">
                {/* Highlighted MentorSir column background */}
                <div
                  className="pointer-events-none absolute top-0 bottom-0 rounded-2xl border-2 border-purple-400 bg-purple-50/70"
                  style={{
                    left: "calc(40% + (60% / 3) * 2)",
                    width: "calc(60% / 3)",
                  }}
                />

                <table className="relative w-full table-fixed border-separate border-spacing-y-1 sm:border-spacing-y-2">
                  <colgroup>
                    <col className="w-[40%] min-w-[140px] sm:min-w-[180px]" />
                    <col className="w-[20%] min-w-[100px] sm:min-w-[120px]" />
                    <col className="w-[20%] min-w-[100px] sm:min-w-[120px]" />
                    <col className="w-[20%] min-w-[100px] sm:min-w-[120px]" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th className="py-2 sm:py-3 md:py-4 text-left text-xs sm:text-sm md:text-base lg:text-lg font-extrabold text-slate-800 px-2 sm:px-3">
                        Features
                      </th>
                      <th className="py-2 sm:py-3 md:py-4 text-center text-xs sm:text-sm md:text-base lg:text-lg font-extrabold text-slate-800 px-2 sm:px-3">
                        <span className="whitespace-nowrap">Traditional</span>
                        <br className="sm:hidden" />
                        <span className="hidden sm:inline"> </span>
                        <span>Coaching</span>
                      </th>
                      <th className="py-2 sm:py-3 md:py-4 text-center text-xs sm:text-sm md:text-base lg:text-lg font-extrabold text-slate-800 px-2 sm:px-3">
                        <span className="whitespace-nowrap">Traditional</span>
                        <br className="sm:hidden" />
                        <span className="hidden sm:inline"> </span>
                        <span>Mentorship</span>
                      </th>
                      <th className="py-2 sm:py-3 md:py-4 text-center text-xs sm:text-sm md:text-base lg:text-lg font-extrabold text-purple-700 px-2 sm:px-3">
                        {/* Icon removed — only text remains */}
                        <span className="whitespace-nowrap">MentorSir</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r, i) => {
                      const Icon = r.icon;
                      return (
                        <tr key={i}>
                          <td className="border-b border-slate-200 py-2 sm:py-3 md:py-4 pr-2 sm:pr-3">
                            <div className="flex items-center gap-2 sm:gap-3">
                              <Icon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-purple-600 shrink-0" />
                              <span className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-slate-800 leading-tight">
                                {r.feature}
                              </span>
                            </div>
                          </td>
                          <td className="border-b border-slate-200 py-2 sm:py-3 md:py-4 px-2 sm:px-3">
                            <CellView cell={r.traditionalcoaching} />
                          </td>
                          <td className="border-b border-slate-200 py-2 sm:py-3 md:py-4 px-2 sm:px-3">
                            <CellView cell={r.traditionalmentorship} />
                          </td>
                          <td className="border-b border-slate-200 py-2 sm:py-3 md:py-4 px-2 sm:px-3">
                            <CellView cell={r.mentorsir} highlight={true} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---- Community Section helpers ----
const testimonials = [
  {
    name: "Aarav",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aarav",
    text: "After taking the membership I can really see that it made me better in the topics that I used to be weak in and skip them because I was scared to make mistakes. The answer evaluation is also so quick and effective with the feedback mechanism. My favourite accountability partner ❤️",
  },
  {
    name: "Vidhi",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vidhi",
    text: "Brilliant app for upsc aspirants, I am motivated to maintain streaks 😉 and upgraded my upsc journey. Superkalam is helping me with this. Thank you superkalam for making my journey a bit easier. 😎😅🤗",
  },
  {
    name: "Nainesh",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nainesh",
    text: "Very Useful App you will definitely boost your preparation with timely feedback, daily current affairs and the doubt resolution feature is just amazing!",
  },
  {
    name: "Priya",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    text: "The personalised revision area and the way SuperKalam tracks my weak topics is game changing. I finally feel in control of my preparation.",
  },
  {
    name: "Rohan",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan",
    text: "Mains answer evaluation within minutes — earlier I used to wait days for feedback. The AI feedback is sharp and on point.",
  },
];

const pins = [
  { top: "12%", left: "45%", seed: "p1", star: false },
  { top: "20%", left: "32%", seed: "p2", star: true },
  { top: "24%", left: "55%", seed: "p3", star: false },
  { top: "33%", left: "25%", seed: "p4", star: true },
  { top: "36%", left: "48%", seed: "p5", star: false },
  { top: "40%", left: "65%", seed: "p6", star: false },
  { top: "30%", left: "78%", seed: "p7", star: false },
  { top: "52%", left: "40%", seed: "p8", star: false },
  { top: "56%", left: "58%", seed: "p9", star: true },
  { top: "62%", left: "28%", seed: "p10", star: false },
  { top: "72%", left: "46%", seed: "p11", star: false },
  { top: "85%", left: "42%", seed: "p12", star: false },
  { top: "58%", left: "80%", seed: "p13", star: false },
];

function Stars() {
  return (
    <div className="flex gap-1 text-orange-400">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-5 w-5 fill-orange-400" />
      ))}
    </div>
  );
}

function TestimonialCard({ t }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img src={t.avatar} alt={t.name} className="h-8 w-8 rounded-full bg-orange-100" />
          <span className="font-semibold text-slate-800">{t.name}</span>
        </div>
        <div className="flex h-6 w-6 items-center justify-center rounded bg-gradient-to-br from-green-400 to-blue-500 text-white text-[10px]">▶</div>
      </div>
      <p className="text-sm text-slate-700 leading-relaxed">{t.text}</p>
      <div className="mt-3"><Stars /></div>
    </div>
  );
}

// ---- Main HeroSection ----
const HeroSection = () => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [position, setPosition] = useState({ x: 20, y: 20 });
  const videoRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0, dragging: false });

  // Features data for gem program
  const gemprogram = [
    {
      name: "GS I, II, III, IV Coverage",
      icon: BookOpen,
      color: "from-purple-500 to-indigo-500",
    },
    {
      name: "Daily Answer Writing and Personalized Evaluation",
      icon: PenTool,
      color: "from-indigo-500 to-blue-500",
    },
    {
      name: "11 Live Zoom Tests and Handwritten Toppers Answers",
      icon: Monitor,
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "Mastering Introduction, Body, Conclusion and Value addition",
      icon: ClipboardCheck,
      color: "from-cyan-500 to-teal-500",
    },
    {
      name: "Personalized Integral Mentorship & Progress Monitoring",
      icon: LineChart,
      color: "from-green-500 to-purple-500",
    },
    {
      name: "Peer Group Learning",
      icon: UsersRound,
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
      icon: Heart,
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
      icon: Dumbbell,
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
      icon: Apple,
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
      icon: Moon,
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

  // Dragging logic for floating video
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

  // Try to unmute after a short delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMuted(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative bg-white text-gray-800">
      {/* ========== GEM 3.0 PROGRAM SECTION ========== */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50 pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 animate-pulse">
            <Sparkles className="w-8 h-8 text-purple-300 opacity-60" />
          </div>
          <div className="absolute top-20 right-16 animate-pulse delay-1000">
            <Sparkles className="w-6 h-6 text-indigo-300 opacity-40" />
          </div>
        </div>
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

      {/* ========== FEATURES OF GEM 3.0 ========== */}
      <div className="relative overflow-hidden bg-white pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="relative z-10 max-w-7xl mx-auto">
          <h2 className="text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-16 px-4 break-words leading-tight bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent">
            Features of GEM 3.0 Program
          </h2>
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
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ========== INTEGRAL MENTORSHIP PROGRAM SECTION ========== */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50 pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 animate-pulse">
            <Sparkles className="w-8 h-8 text-purple-300 opacity-60" />
          </div>
          <div className="absolute top-20 right-16 animate-pulse delay-1000">
            <Sparkles className="w-6 h-6 text-indigo-300 opacity-40" />
          </div>
        </div>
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

      {/* ========== FEATURES OF INTEGRAL MENTORSHIP ========== */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="relative z-10 max-w-7xl mx-auto">
          <h2 className="text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-16 px-4 break-words leading-tight bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent">
            Features of Integral Mentorship Program
          </h2>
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

      {/* ========== OUR IMPACT IN NUMBERS ========== */}
      <section className="relative overflow-hidden py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-white to-purple-50/40">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-purple-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-indigo-200/30 rounded-full blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-block"
            >
              <span className="text-sm font-semibold tracking-widest text-purple-600 uppercase bg-purple-100/70 px-4 py-1.5 rounded-full">
                Our Impact
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight"
            >
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Numbers That Speak
              </span>
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "5rem" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full mx-auto mt-4"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <AnimatedCounter target={50000} label="Users" suffix="+" />
            <AnimatedCounter target={25000} label="Sessions Completed" suffix="+" />
            <AnimatedCounter target={95} label="Success Rate" suffix="%" />
            <AnimatedCounter target={500} label="Mentors" suffix="+" />
          </div>
        </div>
      </section>

      {/* ========== COMPARISON TABLE ========== */}
      <ComparisonSection />

      {/* ========== COMMUNITY SECTION (NEW) ========== */}
      <section className="bg-white py-20 px-4">
        <style>{`
    @keyframes community-scroll-y {
      0% { transform: translateY(0); }
      100% { transform: translateY(-50%); }
    }
    .community-scroll-track {
      animation: community-scroll-y 30s linear infinite;
    }
    .community-scroll-wrapper:hover .community-scroll-track {
      animation-play-state: paused;
    }
  `}</style>
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center font-serif text-4xl md:text-5xl text-slate-900">
            India's Most Disciplined Community
          </h2>

          <div className="mt-12 grid md:grid-cols-2 gap-10 items-start">
            {/* India Map */}
            <div className="relative aspect-square w-full max-w-lg mx-auto">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/India_locator_map_blank.svg/1200px-India_locator_map_blank.svg.png"
                alt="Map of India"
                className="w-full h-full object-contain"
              />
              {pins.map((p, i) => (
                <div
                  key={i}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ top: p.top, left: p.left }}
                >
                  <div className="relative">
                    <div className="flex items-center gap-1 rounded-full bg-white px-1.5 py-1 shadow-md ring-1 ring-slate-200">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${p.seed}`} alt="" className="h-6 w-6 rounded-full" />
                      {p.star && (
                        <span className="flex items-center gap-0.5 pr-1 text-xs font-bold text-slate-700">
                          5<Star className="h-3 w-3 fill-orange-400 text-orange-400" />
                        </span>
                      )}
                    </div>
                    <div className="absolute left-1/2 -bottom-1 h-2 w-2 -translate-x-1/2 rotate-45 bg-white ring-1 ring-slate-200" />
                  </div>
                </div>
              ))}
            </div>

            {/* Testimonials — infinite vertical loop, pause on hover */}
            <div className="community-scroll-wrapper relative h-[500px] overflow-hidden">
              <div className="community-scroll-track flex flex-col gap-4">
                {[...testimonials, ...testimonials].map((t, i) => (
                  <TestimonialCard key={i} t={t} />
                ))}
              </div>
              <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-white to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* ========== CONTACT DETAILS ========== */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 text-white">
            Get in Touch With Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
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

      {/* ========== FLOATING YOUTUBE REEL PLAYER ========== */}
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
            src={`https://www.youtube.com/embed/huGvplIo_XQ?autoplay=1&mute=${isMuted ? 1 : 0}&playsinline=1`}
            title="MTP Playlist"
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            style={{
              border: "none",
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          ></iframe>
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