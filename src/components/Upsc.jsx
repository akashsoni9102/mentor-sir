// pages/Upsc.jsx (title above sticky nav)
import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
    Building2,
    Users,
    Star,
    TrendingUp,
    Sparkles,
    BookOpen,
    GraduationCap,
    Award,
    ChevronRight,
    ChevronDown,
    Search,
    ArrowUp,
    X,
    Loader2,
} from "lucide-react";
import api from "../services/api/client";

// Backend contract (matches the admin portal's coaching/institute CRUD):
// GET /coachings?category=upsc&page=1&limit=200
// GET /coachings?category=mentorship&page=1&limit=100
// -> { success: true, data: [ { id, name, slug, description, logoUrl } ] }
const normalizeInstitute = (item, basePath) => ({
    id: item.id || item._id || item.slug,
    text: item.name || item.text || "Institute",
    path: item.path || `${basePath}/${item.slug || item.id || item._id}`,
});

// Subjects are the UPSC syllabus structure (not admin-managed content), so
// this stays static — only Coachings & Mentorship Institutes come from the backend.
const upscSubjects = {
    text: "Subjects",
    path: "/upsc/subjects",
    children: [
        { text: "GS1", path: "/upsc/subjects/gs1" },
        { text: "GS2", path: "/upsc/subjects/gs2" },
        { text: "GS3", path: "/upsc/subjects/gs3" },
        { text: "GS4", path: "/upsc/subjects/gs4" },
        {
            text: "Current Affairs",
            path: "/upsc/subjects/current-affairs",
            children: [{ text: "Dipin Sir", path: "/upsc/subjects/current-affairs/dipin-sir" }],
        },
        {
            text: "Optional",
            children: [
                {
                    text: "PSIR",
                    children: [
                        { text: "Subhra Ranjan IAS", path: "/upsc/subhra-ranjan-ias" },
                        { text: "Plutus IAS", path: "/upsc/plutus-ias" },
                        { text: "Sarswati IAS", path: "/upsc/sarswati-ias" },
                        { text: "Tathastu IAS", path: "/upsc/tathastu-ias" },
                    ],
                },
                {
                    text: "Sociology",
                    children: [
                        { text: "Praveen Kishore - NICE IAS", path: "/upsc/nice-ias" },
                        { text: "Vikash Ranjan - TRIUMPH IAS", path: "/upsc/triumph-ias" },
                        { text: "Sarrthi IAS Pranay Aggarwal", path: "/upsc/sarrthi-ias" },
                    ],
                },
                { text: "Anthropology", path: "/upsc/subjects/anthropology" },
                { text: "Public Administration", path: "/upsc/subjects/public-administration" },
                { text: "Philosophy", path: "/upsc/subjects/philosophy" },
                { text: "Mathematics", path: "/upsc/subjects/mathematics" },
            ],
        },
        { text: "Essay", path: "/upsc/subjects/essay" },
        { text: "CSAT", path: "/upsc/subjects/csat" },
    ],
};

// CountUp component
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

// Main Component
const Upsc = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [showBackToTop, setShowBackToTop] = useState(false);
    const [expandedOptionals, setExpandedOptionals] = useState({});
    const [activeSection, setActiveSection] = useState("coachings");

    const [allCoachings, setAllCoachings] = useState([]);
    const [coachingsLoading, setCoachingsLoading] = useState(true);
    const [coachingsError, setCoachingsError] = useState("");

    const [mentorships, setMentorships] = useState([]);
    const [mentorshipsLoading, setMentorshipsLoading] = useState(true);
    const [mentorshipsError, setMentorshipsError] = useState("");

    const subjects = upscSubjects.children;

    useEffect(() => {
        let isMounted = true;

        const loadCoachings = async () => {
            try {
                const response = await api.get("/coachings", {
                    params: { category: "upsc", page: 1, limit: 200 },
                });
                const items = Array.isArray(response?.data?.data) ? response.data.data : [];
                if (isMounted) {
                    setAllCoachings(items.map((item) => normalizeInstitute(item, "/upsc")));
                    setCoachingsError("");
                }
            } catch (loadError) {
                console.error("Failed to load UPSC coachings from backend:", loadError);
                if (isMounted) {
                    setAllCoachings([]);
                    setCoachingsError("Coaching institutes are being updated. Please check back in a moment.");
                }
            } finally {
                if (isMounted) setCoachingsLoading(false);
            }
        };

        const loadMentorships = async () => {
            try {
                const response = await api.get("/coachings", {
                    params: { category: "mentorship", page: 1, limit: 100 },
                });
                const items = Array.isArray(response?.data?.data) ? response.data.data : [];
                if (isMounted) {
                    setMentorships(items.map((item) => normalizeInstitute(item, "/upsc/mentorship-institutes")));
                    setMentorshipsError("");
                }
            } catch (loadError) {
                console.error("Failed to load mentorship institutes from backend:", loadError);
                if (isMounted) {
                    setMentorships([]);
                    setMentorshipsError("Mentorship institutes are being updated. Please check back in a moment.");
                }
            } finally {
                if (isMounted) setMentorshipsLoading(false);
            }
        };

        loadCoachings();
        loadMentorships();

        return () => {
            isMounted = false;
        };
    }, []);

    const filteredCoachings = allCoachings.filter((c) =>
        c.text.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const optionalSubject = subjects.find((s) => s.text === "Optional");
    const regularSubjects = subjects.filter((s) => s.text !== "Optional");

    const toggleOptional = (index) => {
        setExpandedOptionals((prev) => ({
            ...prev,
            [index]: !prev[index],
        }));
    };

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
            setActiveSection(id);
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 500);
            const sections = ["coachings", "subjects", "mentorship"];
            for (const section of sections) {
                const el = document.getElementById(section);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= 100 && rect.bottom >= 100) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const clearSearch = () => setSearchTerm("");

    return (
        <>
            <section className="relative min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50/30 to-blue-50 py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
                {/* Animated background blobs */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl opacity-10"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto">
                    {/* Hero Header - NOW ABOVE THE STICKY NAV */}
                    <div className="text-center mb-10 animate-fadeInUp">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 bg-clip-text text-transparent leading-tight">
                            Complete UPSC Resource Hub
                        </h1>
                        <p className="text-gray-600 mt-4 text-base sm:text-lg max-w-2xl mx-auto px-4">
                            Discover top coaching, comprehensive subject guides, and expert mentorship — all in one place.
                        </p>
                    </div>

                    {/* Sticky Section Navigation - NOW BELOW THE TITLE */}
                    <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-40 bg-white/95 backdrop-blur-xl rounded-full shadow-lg p-1.5 flex flex-wrap justify-center gap-2 max-w-lg w-auto border border-purple-200">
                        {[
                            { id: "coachings", label: "Coachings", icon: Building2 },
                            { id: "subjects", label: "Subjects", icon: BookOpen },
                            { id: "mentorship", label: "Mentorship", icon: Award },
                        ].map(({ id, label, icon: Icon }) => (
                            <button
                                key={id}
                                onClick={() => scrollToSection(id)}
                                className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2 ${activeSection === id
                                        ? `bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md`
                                        : `text-gray-700 hover:bg-purple-50`
                                    }`}
                            >
                                <Icon className="w-4 h-4" />
                                <span>{label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Section 1: Coachings */}
                    <div id="coachings" className="mb-20 scroll-mt-28 animate-fadeInUp animation-delay-100">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl shadow-md">
                                    <Building2 className="w-5 h-5 text-white" />
                                </div>
                                <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-700 to-indigo-700 bg-clip-text text-transparent">
                                    Top Coaching Institutes
                                </h2>
                            </div>
                            <div className="relative w-full sm:w-72">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search by name..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-9 pr-8 py-2.5 rounded-xl border-2 border-purple-300 bg-white shadow-md focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-200 transition-all text-sm placeholder-gray-500"
                                />
                                {searchTerm && (
                                    <button onClick={clearSearch} className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                        <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                                    </button>
                                )}
                            </div>
                        </div>
                        {coachingsLoading ? (
                            <div className="flex items-center justify-center gap-3 rounded-2xl border border-purple-100 bg-white/80 p-6 text-purple-700 shadow-sm">
                                <Loader2 className="h-5 w-5 animate-spin" />
                                <span className="font-medium">Loading coaching institutes...</span>
                            </div>
                        ) : coachingsError ? (
                            <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-red-700 shadow-sm">
                                {coachingsError}
                            </div>
                        ) : filteredCoachings.length === 0 ? (
                            <div className="text-center py-16 text-gray-500 bg-white/50 rounded-2xl backdrop-blur-sm">
                                No coaching institutes found.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {filteredCoachings.map((coaching) => (
                                    <Link
                                        key={coaching.id}
                                        to={coaching.path}
                                        className="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100 hover:border-purple-200 flex flex-col h-full"
                                    >
                                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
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
                                                {coaching.text}
                                            </h3>
                                            <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                                                Premier UPSC coaching with expert faculty, proven study material, and consistent results.
                                            </p>
                                            <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                                                <Users className="w-3.5 h-3.5 text-purple-500" />
                                                <span><CountUp end={5000} suffix="+" /> Selections</span>
                                                <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                                <TrendingUp className="w-3.5 h-3.5 text-purple-500" />
                                                <span>Top Ranks</span>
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

                    {/* Section 2: Subjects */}
                    <div id="subjects" className="mb-20 scroll-mt-28 animate-fadeInUp animation-delay-200">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-xl shadow-md">
                                <BookOpen className="w-5 h-5 text-white" />
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-indigo-700 to-blue-700 bg-clip-text text-transparent">
                                UPSC Subjects & Optional
                            </h2>
                        </div>

                        {/* Core Subjects */}
                        <div className="mb-12">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-indigo-500" />
                                Core Subjects
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                                {regularSubjects.map((subject, idx) => (
                                    <Link
                                        key={idx}
                                        to={subject.path || "#"}
                                        className="group bg-white/90 backdrop-blur-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100 hover:border-indigo-200 flex flex-col h-full"
                                    >
                                        <div className="p-4 flex-1">
                                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-100 to-blue-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                                                <BookOpen className="w-5 h-5 text-indigo-600" />
                                            </div>
                                            <h3 className="text-base font-bold text-gray-800 mt-3 group-hover:text-indigo-700">
                                                {subject.text}
                                            </h3>
                                            <p className="text-gray-500 text-xs mt-1">
                                                Comprehensive materials & guidance.
                                            </p>
                                        </div>
                                        <div className="bg-indigo-50 px-4 py-2 text-indigo-700 text-xs font-medium group-hover:bg-indigo-100 transition-colors">
                                            Explore →
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Optional Subjects */}
                        {optionalSubject && (
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                    <Award className="w-4 h-4 text-amber-600" />
                                    Optional Subjects
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                    {optionalSubject.children.map((optional, idx) => (
                                        <div
                                            key={idx}
                                            className="bg-white/90 backdrop-blur-sm rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all flex flex-col"
                                        >
                                            <div
                                                className="p-4 cursor-pointer flex-1"
                                                onClick={() => toggleOptional(idx)}
                                            >
                                                <div className="flex items-start justify-between">
                                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
                                                        <GraduationCap className="w-5 h-5 text-amber-600" />
                                                    </div>
                                                    {optional.children && (
                                                        <ChevronDown
                                                            className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${expandedOptionals[idx] ? "rotate-180" : ""
                                                                }`}
                                                        />
                                                    )}
                                                </div>
                                                <h3 className="text-base font-bold text-gray-800 mt-3">{optional.text}</h3>
                                            </div>
                                            {optional.children && (
                                                <div
                                                    className={`overflow-hidden transition-all duration-300 ${expandedOptionals[idx] ? "max-h-60" : "max-h-0"
                                                        }`}
                                                >
                                                    <div className="px-4 pb-4 space-y-1 border-t border-gray-100 pt-2">
                                                        {optional.children.map((sub, subIdx) => (
                                                            <Link
                                                                key={subIdx}
                                                                to={sub.path || "#"}
                                                                className="flex items-center justify-between text-xs text-gray-600 hover:text-amber-600 py-1"
                                                            >
                                                                <span>{sub.text}</span>
                                                                <ChevronRight className="w-3 h-3" />
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                            {!optional.children && (
                                                <Link
                                                    to={optional.path || "#"}
                                                    className="block px-4 pb-4 text-xs text-amber-600 font-medium hover:text-amber-700"
                                                >
                                                    View Details →
                                                </Link>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Section 3: Mentorship Institutes */}
                    <div id="mentorship" className="mb-12 scroll-mt-28 animate-fadeInUp animation-delay-300">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl shadow-md">
                                <Award className="w-5 h-5 text-white" />
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-amber-700 to-orange-700 bg-clip-text text-transparent">
                                Mentorship Institutes
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {mentorshipsLoading ? (
                                <div className="col-span-full flex items-center justify-center gap-3 rounded-2xl border border-amber-100 bg-white/80 p-6 text-amber-700 shadow-sm">
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                    <span className="font-medium">Loading mentorship institutes...</span>
                                </div>
                            ) : mentorshipsError ? (
                                <div className="col-span-full rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-red-700 shadow-sm">
                                    {mentorshipsError}
                                </div>
                            ) : mentorships.length === 0 ? (
                                <div className="col-span-full text-center py-16 text-gray-500 bg-white/50 rounded-2xl backdrop-blur-sm">
                                    No mentorship institutes are listed yet.
                                </div>
                            ) : (
                            mentorships.map((mentor) => (
                                <Link
                                    key={mentor.id}
                                    to={mentor.path}
                                    className="group bg-white/90 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100 hover:border-amber-200 flex flex-col h-full"
                                >
                                    <div className="p-5 flex-1">
                                        <div className="flex items-start justify-between">
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                                                <Award className="w-6 h-6 text-amber-600" />
                                            </div>
                                            <div className="flex gap-0.5">
                                                {[...Array(4)].map((_, i) => (
                                                    <Star key={i} className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                                                ))}
                                                <Star className="w-3.5 h-3.5 text-gray-300" />
                                            </div>
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-800 mt-4 group-hover:text-amber-700 line-clamp-1">
                                            {mentor.text}
                                        </h3>
                                        <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                                            Personalized mentorship, answer writing, and strategy.
                                        </p>
                                        <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                                            <Users className="w-3.5 h-3.5 text-amber-500" />
                                            <span><CountUp end={1000} suffix="+" /> Mentees</span>
                                            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                            <TrendingUp className="w-3.5 h-3.5 text-amber-500" />
                                            <span>High Success</span>
                                        </div>
                                    </div>
                                    <div className="bg-amber-50 px-5 py-2.5 text-amber-700 text-sm font-medium group-hover:bg-amber-100 transition-colors">
                                        View Mentorship →
                                    </div>
                                </Link>
                            ))
                            )}
                        </div>
                    </div>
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
            </section>

            <style jsx global>{`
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
        .animate-fadeInUp {
          animation: fadeInUp 0.7s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
        }
        .animation-delay-100 {
          animation-delay: 0.1s;
        }
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        .animation-delay-300 {
          animation-delay: 0.3s;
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
        </>
    );
};

export default Upsc;

// // pages/Upsc.jsx (title above sticky nav)
// import React, { useState, useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
// import {
//     Building2,
//     Users,
//     Star,
//     TrendingUp,
//     Sparkles,
//     BookOpen,
//     GraduationCap,
//     Award,
//     ChevronRight,
//     ChevronDown,
//     Search,
//     ArrowUp,
//     X,
// } from "lucide-react";

// // ----------------------------- Data (unchanged) -----------------------------
// const upscCategories = [
//     {
//         text: "Coachings",
//         path: "/upsc/coachings",
//         children: [
//             { text: "ALS IAS Academy", path: "/upsc/als-ias" },
//             { text: "Analog IAS Academy", path: "/upsc/analog-ias-academy" },
//             { text: "APTI PLUS Academy ", path: "/upsc/apti-plus" },
//             { text: "Chanakya IAS Academy", path: "/upsc/chanakya-ias-academy" },
//             { text: "ClearIAS", path: "/upsc/clearias" },
//             { text: "Civilsdaily", path: "/upsc/civilsdaily" },
//             { text: "Dhyeya IAS", path: "/upsc/dhyeya-ias" },
//             { text: "Drishti IAS", path: "/upsc/drishti-ias" },
//             { text: "Ekalavya IAS Academy", path: "/upsc/ekalavya-ias" },
//             { text: "Elite IAS Academy", path: "/upsc/elite-ias" },
//             { text: "ForumIAS", path: "/upsc/forumias" },
//             { text: "GS Score", path: "/upsc/gs-score" },
//             { text: "Insights IAS", path: "/upsc/insights-ias" },
//             { text: "IAS Parliament", path: "/upsc/ias-parliament" },
//             { text: "IASbaba", path: "/upsc/iasbaba" },
//             { text: "IASHub", path: "/upsc/iashub" },
//             { text: "Khan Study Group (KSG)", path: "/upsc/ksg" },
//             { text: "La Excellence IAS Academy", path: "/upsc/la-excellence" },
//             { text: "Legacy IAS Academy", path: "/upsc/legacy-ias" },
//             { text: "Lukman IAS", path: "/upsc/lukman-ias" },
//             { text: "Made Easy IAS", path: "/upsc/made-easy-ias" },
//             { text: "NEXT IAS", path: "/upsc/next-ias" },
//             { text: "Nirman IAS", path: "/upsc/nirman-ias" },
//             { text: "Nirnay IAS", path: "/upsc/nirnay-ias" },
//             { text: "O2 IAS Academy", path: "/upsc/o2-ias-academy" },
//             { text: "Plutus IAS", path: "/upsc/plutus-ias" },
//             { text: "Pragnya IAS Academy", path: "/upsc/pragnya-ias" },
//             { text: "PW Only IAS", path: "/upsc/pw-only-ias" },
//             { text: "Rau's IAS Study Circle", path: "/upsc/raus-ias" },
//             { text: "Saarthi IAS", path: "/upsc/saarthi-ias" },
//             { text: "Samkalp IAS Forum", path: "/upsc/samkalp-ias" },
//             { text: "Shankar IAS Academy", path: "/upsc/shankar-ias" },
//             { text: "Sriram's IAS", path: "/upsc/srirams-ias" },
//             { text: "Subhra Ranjan IAS", path: "/upsc/subhra-ranjan" },
//             { text: "Tathastu ICS", path: "/upsc/tathastu-ics" },
//             { text: "The Prayas India", path: "/upsc/the-prayas-india" },
//             { text: "Unacademy UPSC", path: "/upsc/unacademy-upsc" },
//             { text: "Vajirao & Reddy Institute", path: "/upsc/vajirao-reddy" },
//             { text: "Vajiram & Ravi", path: "/upsc/vajiram-ravi" },
//             { text: "Vision IAS", path: "/upsc/vision-ias" },
//             { text: "Vidyapeeth IAS", path: "/upsc/vidyapeeth-ias" },
//             { text: "Yojna IAS", path: "/upsc/yojna-ias" },
//         ],
//     },
//     {
//         text: "Subjects",
//         path: "/upsc/subjects",
//         children: [
//             { text: "GS1", path: "/upsc/subjects/gs1" },
//             { text: "GS2", path: "/upsc/subjects/gs2" },
//             { text: "GS3", path: "/upsc/subjects/gs3" },
//             { text: "GS4", path: "/upsc/subjects/gs4" },
//             {
//                 text: "Current Affairs",
//                 path: "/upsc/subjects/current-affairs",
//                 children: [{ text: "Dipin Sir", path: "/upsc/subjects/current-affairs/dipin-sir" }],
//             },
//             {
//                 text: "Optional",
//                 children: [
//                     {
//                         text: "PSIR",
//                         children: [
//                             { text: "Subhra Ranjan IAS", path: "/upsc/subhra-ranjan-ias" },
//                             { text: "Plutus IAS", path: "/upsc/plutus-ias" },
//                             { text: "Sarswati IAS", path: "/upsc/sarswati-ias" },
//                             { text: "Tathastu IAS", path: "/upsc/tathastu-ias" },
//                         ],
//                     },
//                     {
//                         text: "Sociology",
//                         children: [
//                             { text: "Praveen Kishore - NICE IAS", path: "/upsc/nice-ias" },
//                             { text: "Vikash Ranjan - TRIUMPH IAS", path: "/upsc/triumph-ias" },
//                             { text: "Sarrthi IAS Pranay Aggarwal", path: "/upsc/sarrthi-ias" },
//                         ],
//                     },
//                     { text: "Anthropology", path: "/upsc/subjects/anthropology" },
//                     { text: "Public Administration", path: "/upsc/subjects/public-administration" },
//                     { text: "Philosophy", path: "/upsc/subjects/philosophy" },
//                     { text: "Mathematics", path: "/upsc/subjects/mathematics" },
//                 ],
//             },
//             { text: "Essay", path: "/upsc/subjects/essay" },
//             { text: "CSAT", path: "/upsc/subjects/csat" },
//         ],
//     },
//     {
//         text: "Mentorship Institutes",
//         path: "/upsc/mentorship-institutes",
//         children: [{ text: "Chanakya IAS Academy", path: "/upsc/mentorship-institutes/chanakya-ias" }],
//     },
// ];

// // CountUp component
// const CountUp = ({ end, duration = 2000, suffix = "" }) => {
//     const [count, setCount] = useState(0);
//     const countRef = useRef(null);
//     const hasAnimated = useRef(false);

//     useEffect(() => {
//         const observer = new IntersectionObserver(
//             (entries) => {
//                 if (entries[0].isIntersecting && !hasAnimated.current) {
//                     hasAnimated.current = true;
//                     let start = 0;
//                     const step = end / (duration / 16);
//                     const timer = setInterval(() => {
//                         start += step;
//                         if (start >= end) {
//                             setCount(end);
//                             clearInterval(timer);
//                         } else {
//                             setCount(Math.floor(start));
//                         }
//                     }, 16);
//                     return () => clearInterval(timer);
//                 }
//             },
//             { threshold: 0.3 }
//         );
//         if (countRef.current) observer.observe(countRef.current);
//         return () => observer.disconnect();
//     }, [end, duration]);

//     return (
//         <span ref={countRef}>
//             {count}
//             {suffix}
//         </span>
//     );
// };

// // Main Component
// const Upsc = () => {
//     const [searchTerm, setSearchTerm] = useState("");
//     const [showBackToTop, setShowBackToTop] = useState(false);
//     const [expandedOptionals, setExpandedOptionals] = useState({});
//     const [activeSection, setActiveSection] = useState("coachings");

//     const coachingsCategory = upscCategories.find((c) => c.text === "Coachings");
//     const subjectsCategory = upscCategories.find((c) => c.text === "Subjects");
//     const mentorshipCategory = upscCategories.find((c) => c.text === "Mentorship Institutes");

//     const allCoachings = coachingsCategory?.children || [];
//     const subjects = subjectsCategory?.children || [];
//     const mentorships = mentorshipCategory?.children || [];

//     const filteredCoachings = allCoachings.filter((c) =>
//         c.text.toLowerCase().includes(searchTerm.toLowerCase())
//     );

//     const optionalSubject = subjects.find((s) => s.text === "Optional");
//     const regularSubjects = subjects.filter((s) => s.text !== "Optional");

//     const toggleOptional = (index) => {
//         setExpandedOptionals((prev) => ({
//             ...prev,
//             [index]: !prev[index],
//         }));
//     };

//     const scrollToSection = (id) => {
//         const element = document.getElementById(id);
//         if (element) {
//             element.scrollIntoView({ behavior: "smooth", block: "start" });
//             setActiveSection(id);
//         }
//     };

//     useEffect(() => {
//         const handleScroll = () => {
//             setShowBackToTop(window.scrollY > 500);
//             const sections = ["coachings", "subjects", "mentorship"];
//             for (const section of sections) {
//                 const el = document.getElementById(section);
//                 if (el) {
//                     const rect = el.getBoundingClientRect();
//                     if (rect.top <= 100 && rect.bottom >= 100) {
//                         setActiveSection(section);
//                         break;
//                     }
//                 }
//             }
//         };
//         window.addEventListener("scroll", handleScroll);
//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);

//     const scrollToTop = () => {
//         window.scrollTo({ top: 0, behavior: "smooth" });
//     };

//     const clearSearch = () => setSearchTerm("");

//     return (
//         <>
//             <section className="relative min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50/30 to-blue-50 py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
//                 {/* Animated background blobs */}
//                 <div className="absolute inset-0 overflow-hidden pointer-events-none">
//                     <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
//                     <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
//                     <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl opacity-10"></div>
//                 </div>

//                 <div className="relative z-10 max-w-7xl mx-auto">
//                     {/* Hero Header - NOW ABOVE THE STICKY NAV */}
//                     <div className="text-center mb-10 animate-fadeInUp">
//                         <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 bg-clip-text text-transparent leading-tight">
//                             Complete UPSC Resource Hub
//                         </h1>
//                         <p className="text-gray-600 mt-4 text-base sm:text-lg max-w-2xl mx-auto px-4">
//                             Discover top coaching, comprehensive subject guides, and expert mentorship — all in one place.
//                         </p>
//                     </div>

//                     {/* Sticky Section Navigation - NOW BELOW THE TITLE */}
//                     <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-40 bg-white/95 backdrop-blur-xl rounded-full shadow-lg p-1.5 flex flex-wrap justify-center gap-2 max-w-lg w-auto border border-purple-200">
//                         {[
//                             { id: "coachings", label: "Coachings", icon: Building2 },
//                             { id: "subjects", label: "Subjects", icon: BookOpen },
//                             { id: "mentorship", label: "Mentorship", icon: Award },
//                         ].map(({ id, label, icon: Icon }) => (
//                             <button
//                                 key={id}
//                                 onClick={() => scrollToSection(id)}
//                                 className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2 ${activeSection === id
//                                         ? `bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md`
//                                         : `text-gray-700 hover:bg-purple-50`
//                                     }`}
//                             >
//                                 <Icon className="w-4 h-4" />
//                                 <span>{label}</span>
//                             </button>
//                         ))}
//                     </div>

//                     {/* Section 1: Coachings */}
//                     <div id="coachings" className="mb-20 scroll-mt-28 animate-fadeInUp animation-delay-100">
//                         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
//                             <div className="flex items-center gap-3">
//                                 <div className="p-2 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl shadow-md">
//                                     <Building2 className="w-5 h-5 text-white" />
//                                 </div>
//                                 <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-700 to-indigo-700 bg-clip-text text-transparent">
//                                     Top Coaching Institutes
//                                 </h2>
//                             </div>
//                             <div className="relative w-full sm:w-72">
//                                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
//                                 <input
//                                     type="text"
//                                     placeholder="Search by name..."
//                                     value={searchTerm}
//                                     onChange={(e) => setSearchTerm(e.target.value)}
//                                     className="w-full pl-9 pr-8 py-2.5 rounded-xl border-2 border-purple-300 bg-white shadow-md focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-200 transition-all text-sm placeholder-gray-500"
//                                 />
//                                 {searchTerm && (
//                                     <button onClick={clearSearch} className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                                         <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
//                                     </button>
//                                 )}
//                             </div>
//                         </div>
//                         {filteredCoachings.length === 0 ? (
//                             <div className="text-center py-16 text-gray-500 bg-white/50 rounded-2xl backdrop-blur-sm">
//                                 No coaching institutes found.
//                             </div>
//                         ) : (
//                             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//                                 {filteredCoachings.map((coaching, idx) => (
//                                     <Link
//                                         key={idx}
//                                         to={coaching.path}
//                                         className="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100 hover:border-purple-200 flex flex-col h-full"
//                                     >
//                                         <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
//                                         <div className="p-5 flex-1">
//                                             <div className="flex items-start justify-between">
//                                                 <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md">
//                                                     <Building2 className="w-6 h-6 text-purple-600" />
//                                                 </div>
//                                                 <div className="flex gap-0.5">
//                                                     {[...Array(4)].map((_, i) => (
//                                                         <Star key={i} className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
//                                                     ))}
//                                                     <Star className="w-3.5 h-3.5 text-gray-300" />
//                                                 </div>
//                                             </div>
//                                             <h3 className="text-lg font-bold text-gray-800 mt-4 group-hover:text-purple-700 transition-colors line-clamp-1">
//                                                 {coaching.text}
//                                             </h3>
//                                             <p className="text-gray-500 text-sm mt-2 line-clamp-2">
//                                                 Premier UPSC coaching with expert faculty, proven study material, and consistent results.
//                                             </p>
//                                             <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
//                                                 <Users className="w-3.5 h-3.5 text-purple-500" />
//                                                 <span><CountUp end={5000} suffix="+" /> Selections</span>
//                                                 <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
//                                                 <TrendingUp className="w-3.5 h-3.5 text-purple-500" />
//                                                 <span>Top Ranks</span>
//                                             </div>
//                                         </div>
//                                         <div className="bg-gradient-to-r from-purple-50 to-indigo-50 px-5 py-2.5 text-purple-700 text-sm font-semibold group-hover:from-purple-100 group-hover:to-indigo-100 transition-colors flex items-center justify-between">
//                                             Explore Institute
//                                             <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
//                                         </div>
//                                     </Link>
//                                 ))}
//                             </div>
//                         )}
//                     </div>

//                     {/* Section 2: Subjects */}
//                     <div id="subjects" className="mb-20 scroll-mt-28 animate-fadeInUp animation-delay-200">
//                         <div className="flex items-center gap-3 mb-6">
//                             <div className="p-2 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-xl shadow-md">
//                                 <BookOpen className="w-5 h-5 text-white" />
//                             </div>
//                             <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-indigo-700 to-blue-700 bg-clip-text text-transparent">
//                                 UPSC Subjects & Optional
//                             </h2>
//                         </div>

//                         {/* Core Subjects */}
//                         <div className="mb-12">
//                             <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
//                                 <Sparkles className="w-4 h-4 text-indigo-500" />
//                                 Core Subjects
//                             </h3>
//                             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
//                                 {regularSubjects.map((subject, idx) => (
//                                     <Link
//                                         key={idx}
//                                         to={subject.path || "#"}
//                                         className="group bg-white/90 backdrop-blur-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100 hover:border-indigo-200 flex flex-col h-full"
//                                     >
//                                         <div className="p-4 flex-1">
//                                             <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-100 to-blue-100 flex items-center justify-center group-hover:scale-110 transition-transform">
//                                                 <BookOpen className="w-5 h-5 text-indigo-600" />
//                                             </div>
//                                             <h3 className="text-base font-bold text-gray-800 mt-3 group-hover:text-indigo-700">
//                                                 {subject.text}
//                                             </h3>
//                                             <p className="text-gray-500 text-xs mt-1">
//                                                 Comprehensive materials & guidance.
//                                             </p>
//                                         </div>
//                                         <div className="bg-indigo-50 px-4 py-2 text-indigo-700 text-xs font-medium group-hover:bg-indigo-100 transition-colors">
//                                             Explore →
//                                         </div>
//                                     </Link>
//                                 ))}
//                             </div>
//                         </div>

//                         {/* Optional Subjects */}
//                         {optionalSubject && (
//                             <div>
//                                 <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
//                                     <Award className="w-4 h-4 text-amber-600" />
//                                     Optional Subjects
//                                 </h3>
//                                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
//                                     {optionalSubject.children.map((optional, idx) => (
//                                         <div
//                                             key={idx}
//                                             className="bg-white/90 backdrop-blur-sm rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all flex flex-col"
//                                         >
//                                             <div
//                                                 className="p-4 cursor-pointer flex-1"
//                                                 onClick={() => toggleOptional(idx)}
//                                             >
//                                                 <div className="flex items-start justify-between">
//                                                     <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
//                                                         <GraduationCap className="w-5 h-5 text-amber-600" />
//                                                     </div>
//                                                     {optional.children && (
//                                                         <ChevronDown
//                                                             className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${expandedOptionals[idx] ? "rotate-180" : ""
//                                                                 }`}
//                                                         />
//                                                     )}
//                                                 </div>
//                                                 <h3 className="text-base font-bold text-gray-800 mt-3">{optional.text}</h3>
//                                             </div>
//                                             {optional.children && (
//                                                 <div
//                                                     className={`overflow-hidden transition-all duration-300 ${expandedOptionals[idx] ? "max-h-60" : "max-h-0"
//                                                         }`}
//                                                 >
//                                                     <div className="px-4 pb-4 space-y-1 border-t border-gray-100 pt-2">
//                                                         {optional.children.map((sub, subIdx) => (
//                                                             <Link
//                                                                 key={subIdx}
//                                                                 to={sub.path || "#"}
//                                                                 className="flex items-center justify-between text-xs text-gray-600 hover:text-amber-600 py-1"
//                                                             >
//                                                                 <span>{sub.text}</span>
//                                                                 <ChevronRight className="w-3 h-3" />
//                                                             </Link>
//                                                         ))}
//                                                     </div>
//                                                 </div>
//                                             )}
//                                             {!optional.children && (
//                                                 <Link
//                                                     to={optional.path || "#"}
//                                                     className="block px-4 pb-4 text-xs text-amber-600 font-medium hover:text-amber-700"
//                                                 >
//                                                     View Details →
//                                                 </Link>
//                                             )}
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>
//                         )}
//                     </div>

//                     {/* Section 3: Mentorship Institutes */}
//                     <div id="mentorship" className="mb-12 scroll-mt-28 animate-fadeInUp animation-delay-300">
//                         <div className="flex items-center gap-3 mb-6">
//                             <div className="p-2 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl shadow-md">
//                                 <Award className="w-5 h-5 text-white" />
//                             </div>
//                             <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-amber-700 to-orange-700 bg-clip-text text-transparent">
//                                 Mentorship Institutes
//                             </h2>
//                         </div>
//                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//                             {mentorships.map((mentor, idx) => (
//                                 <Link
//                                     key={idx}
//                                     to={mentor.path}
//                                     className="group bg-white/90 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100 hover:border-amber-200 flex flex-col h-full"
//                                 >
//                                     <div className="p-5 flex-1">
//                                         <div className="flex items-start justify-between">
//                                             <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center group-hover:scale-110 transition-transform">
//                                                 <Award className="w-6 h-6 text-amber-600" />
//                                             </div>
//                                             <div className="flex gap-0.5">
//                                                 {[...Array(4)].map((_, i) => (
//                                                     <Star key={i} className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
//                                                 ))}
//                                                 <Star className="w-3.5 h-3.5 text-gray-300" />
//                                             </div>
//                                         </div>
//                                         <h3 className="text-lg font-bold text-gray-800 mt-4 group-hover:text-amber-700 line-clamp-1">
//                                             {mentor.text}
//                                         </h3>
//                                         <p className="text-gray-500 text-sm mt-2 line-clamp-2">
//                                             Personalized mentorship, answer writing, and strategy.
//                                         </p>
//                                         <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
//                                             <Users className="w-3.5 h-3.5 text-amber-500" />
//                                             <span><CountUp end={1000} suffix="+" /> Mentees</span>
//                                             <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
//                                             <TrendingUp className="w-3.5 h-3.5 text-amber-500" />
//                                             <span>High Success</span>
//                                         </div>
//                                     </div>
//                                     <div className="bg-amber-50 px-5 py-2.5 text-amber-700 text-sm font-medium group-hover:bg-amber-100 transition-colors">
//                                         View Mentorship →
//                                     </div>
//                                 </Link>
//                             ))}
//                         </div>
//                     </div>
//                 </div>

//                 {/* Back to Top Button */}
//                 {showBackToTop && (
//                     <button
//                         onClick={scrollToTop}
//                         className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-3 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-110 focus:outline-none group"
//                     >
//                         <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
//                     </button>
//                 )}
//             </section>

//             <style jsx global>{`
//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//         .animate-fadeInUp {
//           animation: fadeInUp 0.7s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
//         }
//         .animation-delay-100 {
//           animation-delay: 0.1s;
//         }
//         .animation-delay-200 {
//           animation-delay: 0.2s;
//         }
//         .animation-delay-300 {
//           animation-delay: 0.3s;
//         }
//         .line-clamp-1 {
//           display: -webkit-box;
//           -webkit-line-clamp: 1;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }
//         .line-clamp-2 {
//           display: -webkit-box;
//           -webkit-line-clamp: 2;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }
//       `}</style>
//         </>
//     );
// };

// export default Upsc;