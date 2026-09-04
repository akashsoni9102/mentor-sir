// pages/NEETCoachings.jsx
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
  Heart,
  ChevronRight,
  Loader2,
} from "lucide-react";
import api from "../services/api/client";

// Backend contract (matches the admin portal's coaching-institute CRUD):
// GET /coachings?category=neet&page=1&limit=100
// -> { success: true, data: [ { id, name, slug, description, studentsCount, logoUrl } ] }
const normalizeCoaching = (item) => ({
  id: item.id || item._id || item.slug,
  text: item.name || item.text || "Coaching Institute",
  path: item.path || `/neet/${item.slug || item.id || item._id}`,
  description:
    item.description ||
    "Premier NEET coaching institute with experienced faculty, comprehensive study material, and outstanding results.",
  studentsCount: item.studentsCount ?? item.students ?? 15000,
});

// CountUp Component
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

const Neet = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [coachings, setCoachings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadCoachings = async () => {
      try {
        const response = await api.get("/coachings", {
          params: { category: "neet", page: 1, limit: 100 },
        });
        const items = Array.isArray(response?.data?.data) ? response.data.data : [];

        if (isMounted) {
          setCoachings(items.map(normalizeCoaching));
          setError("");
        }
      } catch (loadError) {
        console.error("Failed to load NEET coachings from backend:", loadError);
        if (isMounted) {
          setCoachings([]);
          setError("Coaching institutes are being updated. Please check back in a moment.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadCoachings();

    return () => {
      isMounted = false;
    };
  }, []);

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
            <Heart className="w-5 h-5 text-purple-600" />
            <span className="text-base font-semibold text-purple-700">NEET (UG)</span>
            <Sparkles className="w-5 h-5 text-purple-600" />
          </div> */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 bg-clip-text text-transparent leading-tight">
            Top NEET Coaching Institutes
          </h1>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
            Discover the best NEET coaching centers across India. Expert guidance, comprehensive materials, and proven success.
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
        {loading ? (
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-purple-100 bg-white/80 p-6 text-purple-700 shadow-sm max-w-md mx-auto">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="font-medium">Loading coaching institutes...</span>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-red-700 shadow-sm max-w-md mx-auto">
            {error}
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
                className="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100 hover:border-purple-200 flex flex-col h-full fade-in-up delay-2"
              >
                {/* Animated top border */}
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
                    {coaching.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                    <Users className="w-3.5 h-3.5 text-purple-500" />
                    <span>
                      <CountUp end={coaching.studentsCount} suffix="+" /> Students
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

export default Neet;

// // pages/NEETCoachings.jsx
// import React, { useState, useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
// import {
//   Building2,
//   Users,
//   Star,
//   TrendingUp,
//   Sparkles,
//   Search,
//   ArrowUp,
//   X,
//   Heart,
//   ChevronRight,
// } from "lucide-react";

// const neetData = {
//   text: "Top Coaching Institutes",
//   path: "/neet/top-coaching-institutes",
//   children: [
//     { text: "Aakash Institute", path: "/neet/aakash-institute" },
//     { text: "Aakash BYJU'S", path: "/neet/aakash-byjus" },
//     { text: "Allen Career Institute", path: "/neet/allen" },
//     { text: "Anand Institute of Mathematics", path: "/neet/anand-institute-of-mathematics" },
//     { text: "Aptitude Classes", path: "/neet/aptitude-classes" },
//     { text: "Arjuna NEET Academy", path: "/neet/arjuna-neet-academy" },
//     { text: "Bansal Classes", path: "/neet/bansal-classes" },
//     { text: "Biology by Dr. Ali", path: "/neet/biology-by-dr-ali" },
//     { text: "Brilliant Tutorials", path: "/neet/brilliant-tutorials" },
//     { text: "Career Point", path: "/neet/career-point" },
//     { text: "CatalyseR", path: "/neet/catalyser" },
//     { text: "Chem Academy", path: "/neet/chem-academy" },
//     { text: "Darwin Education", path: "/neet/darwin-education" },
//     { text: "Dronacharya NEET Academy", path: "/neet/dronacharya-neet-academy" },
//     { text: "Etoos India", path: "/neet/etoos-india" },
//     { text: "FIITJEE Medical", path: "/neet/fiitjee-medical" },
//     { text: "Gurukripa Career Institute", path: "/neet/gurukripa-career-institute" },
//     { text: "IIB Career Institute", path: "/neet/iib-career-institute" },
//     { text: "Institute of Biology", path: "/neet/institute-of-biology" },
//     { text: "JRS Tutorials", path: "/neet/jrs-tutorials" },
//     { text: "Motion Education", path: "/neet/motion-education" },
//     { text: "M. Prakash Institute", path: "/neet/m-prakash-institute" },
//     { text: "Narayana Coaching Centre", path: "/neet/narayana" },
//     { text: "Narayana eTechno School", path: "/neet/narayana-etechno" },
//     { text: "Nucleus Education", path: "/neet/nucleus-education" },
//     { text: "PACE IIT & Medical", path: "/neet/pace-iit-medical" },
//     { text: "Physics Wallah", path: "/neet/physics-wallah" },
//     { text: "Prachand NEET Academy", path: "/neet/prachand-neet-academy" },
//     { text: "Rao IIT Academy Medical", path: "/neet/rao-iit-academy-medical" },
//     { text: "Reliable Institute", path: "/neet/reliable-institute" },
//     { text: "Resonance Eduventures", path: "/neet/resonance" },
//     { text: "Saksham Academy", path: "/neet/saksham-academy" },
//     { text: "Sri Chaitanya", path: "/neet/sri-chaitanya" },
//     { text: "Super 30", path: "/neet/super-30" },
//     { text: "Takshila Institute", path: "/neet/takshila-institute" },
//     { text: "Target PMT", path: "/neet/target-pmt" },
//     { text: "Toppr NEET", path: "/neet/toppr-neet" },
//     { text: "Unacademy NEET", path: "/neet/unacademy-neet" },
//     { text: "Vaidik Academy", path: "/neet/vaidik-academy" },
//     { text: "Vedantu NEET", path: "/neet/vedantu-neet" },
//     { text: "Vibrant Academy", path: "/neet/vibrant-academy" },
//     { text: "Vidyamandir Classes (VMC)", path: "/neet/vmc" },
//     { text: "Vision NEET Academy", path: "/neet/vision-neet-academy" },
//   ],
// };

// // CountUp Component
// const CountUp = ({ end, duration = 2000, suffix = "" }) => {
//   const [count, setCount] = useState(0);
//   const countRef = useRef(null);
//   const hasAnimated = useRef(false);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         if (entries[0].isIntersecting && !hasAnimated.current) {
//           hasAnimated.current = true;
//           let start = 0;
//           const step = end / (duration / 16);
//           const timer = setInterval(() => {
//             start += step;
//             if (start >= end) {
//               setCount(end);
//               clearInterval(timer);
//             } else {
//               setCount(Math.floor(start));
//             }
//           }, 16);
//           return () => clearInterval(timer);
//         }
//       },
//       { threshold: 0.3 }
//     );
//     if (countRef.current) observer.observe(countRef.current);
//     return () => observer.disconnect();
//   }, [end, duration]);

//   return (
//     <span ref={countRef}>
//       {count}
//       {suffix}
//     </span>
//   );
// };

// // Helper to highlight search term
// const highlightText = (text, search) => {
//   if (!search.trim()) return text;
//   const regex = new RegExp(`(${search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
//   const parts = text.split(regex);
//   return parts.map((part, i) =>
//     regex.test(part) ? (
//       <mark key={i} className="bg-yellow-200 text-purple-900 px-0.5 rounded">
//         {part}
//       </mark>
//     ) : (
//       part
//     )
//   );
// };

// const Neet = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [showBackToTop, setShowBackToTop] = useState(false);
//   const coachings = neetData.children;

//   const filteredCoachings = coachings.filter((c) =>
//     c.text.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   useEffect(() => {
//     const handleScroll = () => {
//       setShowBackToTop(window.scrollY > 500);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const clearSearch = () => setSearchTerm("");

//   return (
//     <section className="relative min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50/30 to-blue-50 py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
//       {/* Animated background blobs */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
//         <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl opacity-10"></div>
//       </div>

//       <div className="relative z-10 max-w-7xl mx-auto">
//         {/* Hero Header */}
//         <div className="text-center mb-12 fade-in-up">
//           {/* <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-6 py-3 rounded-full border border-purple-200 shadow-lg mb-6 hover:scale-105 transition-transform">
//             <Heart className="w-5 h-5 text-purple-600" />
//             <span className="text-base font-semibold text-purple-700">NEET (UG)</span>
//             <Sparkles className="w-5 h-5 text-purple-600" />
//           </div> */}
//           <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 bg-clip-text text-transparent leading-tight">
//             Top NEET Coaching Institutes
//           </h1>
//           <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
//             Discover the best NEET coaching centers across India. Expert guidance, comprehensive materials, and proven success.
//           </p>
//         </div>

//         {/* Search Bar */}
//         <div className="mb-10 max-w-md mx-auto fade-in-up delay-1">
//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search coaching institutes..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full pl-10 pr-10 py-3 rounded-xl border-2 border-purple-300 bg-white shadow-md focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-200 transition-all text-base placeholder-gray-500"
//             />
//             {searchTerm && (
//               <button
//                 onClick={clearSearch}
//                 className="absolute right-3 top-1/2 transform -translate-y-1/2"
//               >
//                 <X className="w-5 h-5 text-gray-400 hover:text-gray-600" />
//               </button>
//             )}
//           </div>
//           {searchTerm && filteredCoachings.length > 0 && (
//             <p className="text-sm text-gray-500 mt-2 text-center">
//               Found {filteredCoachings.length} matching institute
//               {filteredCoachings.length !== 1 && "s"}
//             </p>
//           )}
//         </div>

//         {/* Grid of coaching cards */}
//         {filteredCoachings.length === 0 ? (
//           <div className="text-center py-16 text-gray-500 bg-white/50 rounded-2xl backdrop-blur-sm">
//             No coaching institutes found.
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {filteredCoachings.map((coaching, idx) => (
//               <Link
//                 key={idx}
//                 to={coaching.path}
//                 className="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100 hover:border-purple-200 flex flex-col h-full fade-in-up delay-2"
//               >
//                 {/* Animated top border */}
//                 <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

//                 <div className="p-5 flex-1">
//                   <div className="flex items-start justify-between">
//                     <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md">
//                       <Building2 className="w-6 h-6 text-purple-600" />
//                     </div>
//                     <div className="flex gap-0.5">
//                       {[...Array(4)].map((_, i) => (
//                         <Star key={i} className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
//                       ))}
//                       <Star className="w-3.5 h-3.5 text-gray-300" />
//                     </div>
//                   </div>
//                   <h3 className="text-lg font-bold text-gray-800 mt-4 group-hover:text-purple-700 transition-colors line-clamp-1">
//                     {highlightText(coaching.text, searchTerm)}
//                   </h3>
//                   <p className="text-gray-500 text-sm mt-2 line-clamp-2">
//                     Premier NEET coaching institute with experienced faculty, comprehensive study material, and outstanding results.
//                   </p>
//                   <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
//                     <Users className="w-3.5 h-3.5 text-purple-500" />
//                     <span>
//                       <CountUp end={15000} suffix="+" /> Students
//                     </span>
//                     <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
//                     <TrendingUp className="w-3.5 h-3.5 text-purple-500" />
//                     <span>Top Rankers</span>
//                   </div>
//                 </div>
//                 <div className="bg-gradient-to-r from-purple-50 to-indigo-50 px-5 py-2.5 text-purple-700 text-sm font-semibold group-hover:from-purple-100 group-hover:to-indigo-100 transition-colors flex items-center justify-between">
//                   Explore Institute
//                   <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
//                 </div>
//               </Link>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Back to Top Button */}
//       {showBackToTop && (
//         <button
//           onClick={scrollToTop}
//           className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-3 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-110 focus:outline-none group"
//         >
//           <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
//         </button>
//       )}

//       <style>{`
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
//         .fade-in-up {
//           animation: fadeInUp 0.7s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
//         }
//         .delay-1 {
//           animation-delay: 0.1s;
//         }
//         .delay-2 {
//           animation-delay: 0.2s;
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
//     </section>
//   );
// };

// export default Neet;