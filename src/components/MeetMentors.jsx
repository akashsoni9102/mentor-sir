import React, { useEffect, useState } from "react";
import {
  Sparkles,
  Star,
  Calendar,
  Phone,
  Video,
  Clock,
  Users,
  TrendingUp,
  Loader2,
} from "lucide-react";
import api from "../services/api/client";

const normalizeMentor = (mentor) => {
  const name =
    mentor.name ||
    [mentor.firstName, mentor.lastName].filter(Boolean).join(" ") ||
    "Mentor";

  const email = mentor.email || "";
  const qualification =
    mentor.qualification || mentor.experience || "Verified Mentor";
  const bio =
    mentor.bio || "Helping aspirants build focused, realistic growth plans.";
  const rating = Number.isFinite(Number(mentor.averageRating))
    ? Number(mentor.averageRating)
    : 5;
  const reviewsCount = Number(mentor.totalReviews || 0);
  const studentsMentored = Number(mentor.studentsHandled || 0);
  const initials =
    name
      .split(" ")
      .slice(0, 2)
      .map((part) => part[0] || "")
      .join("")
      .toUpperCase() || "M";

  return {
    id: mentor.id || name,
    name,
    email,
    photo: mentor.photo || mentor.profilePhotoUrl || null,
    lines: [
      qualification,
      bio.length > 110 ? `${bio.slice(0, 107)}...` : bio,
      studentsMentored > 0
        ? `${studentsMentored}+ students mentored`
        : "Mentor profile approved by admin",
    ],
    experience: mentor.yearsOfExperience
      ? `${mentor.yearsOfExperience}+ Years Experience`
      : "Verified Mentor",
    rating: Number(rating.toFixed(1)),
    reviewsCount,
    studentsMentored: studentsMentored > 0 ? `${studentsMentored}+` : "New",
    topRated: rating >= 4.8 || reviewsCount >= 50,
    duration: "60 min",
    mode: "Video Call",
    price: "₹999 / session",
    initials,
  };
};

const PAGE_SIZE = 9;

const MeetMentors = () => {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    let isMounted = true;

    const loadMentors = async () => {
      try {
        const response = await api.get("/mentors/public");

        const items = Array.isArray(response?.data?.data)
          ? response.data.data
          : [];

        if (isMounted) {
          const approvedMentors = items.map(normalizeMentor);

          setMentors(approvedMentors);
          setVisibleCount(PAGE_SIZE);
          setError("");
        }
      } catch (loadError) {
        console.error("Failed to load approved mentors:", loadError);

        if (isMounted) {
          setMentors([]);
          setError(
            "New mentor profiles will appear here once they are approved by the admin team.",
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadMentors();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50 py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 animate-pulse delay-300">
          <Sparkles className="w-8 h-8 text-purple-300 opacity-30" />
        </div>
        <div className="absolute bottom-20 left-16 animate-pulse delay-700">
          <Sparkles className="w-9 h-9 text-indigo-300 opacity-40" />
        </div>
        <div className="absolute top-10 left-10 w-80 h-80 bg-gradient-to-br from-purple-200 to-indigo-200 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-indigo-100 to-purple-100 rounded-full opacity-20 blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-md px-6 py-3 rounded-full border border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <Star className="w-5 h-5 text-purple-600 fill-current" />
            <span className="text-base font-semibold text-purple-700">
              Expert Mentorship
            </span>
            <Star className="w-5 h-5 text-purple-600 fill-current" />
          </div>
        </div>

        <h2 className="text-center text-4xl sm:text-5xl md:text-6xl font-extrabold mb-12 md:mb-16 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent leading-tight tracking-tight">
          Meet Our Mentors
        </h2>

        {loading && (
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-purple-100 bg-white/80 p-6 text-purple-700 shadow-sm">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="font-medium">Loading approved mentors...</span>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-center text-slate-600 shadow-sm">
            {error}
          </div>
        )}

        {!loading && !error && mentors.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-center text-slate-600 shadow-sm">
            No approved mentors are available right now. Please check back soon.
          </div>
        )}

        {!loading && mentors.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {mentors.slice(0, visibleCount).map((mentor) => (
              <div
                key={mentor.id}
                className="group relative flex flex-col bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 hover:border-purple-300 overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                {mentor.topRated && (
                  <div className="absolute top-4 left-4 z-10">
                    <div className="flex items-center gap-1 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 text-xs px-2 py-1 rounded-full border border-amber-200 shadow-sm">
                      <TrendingUp className="w-3 h-3" />
                      <span className="font-medium">Top Rated</span>
                    </div>
                  </div>
                )}

                <div className="absolute top-4 right-4 z-10">
                  <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-bold text-sm text-gray-800">
                      {mentor.rating}
                    </span>
                    <span className="text-xs text-gray-500">
                      ({mentor.reviewsCount} reviews)
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center pt-10 pb-5 px-4">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-400 to-indigo-400 blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
                    {mentor.photo ? (
                      <img
                        src={mentor.photo}
                        alt={mentor.name}
                        className="relative w-28 h-28 rounded-full object-cover border-3 border-white shadow-lg ring-2 ring-purple-200 group-hover:ring-purple-400 transition-all"
                      />
                    ) : (
                      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-3 border-white bg-gradient-to-br from-purple-500 to-indigo-500 text-2xl font-bold text-white shadow-lg ring-2 ring-purple-200 group-hover:ring-purple-400 transition-all">
                        {mentor.initials}
                      </div>
                    )}
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-center text-gray-800 group-hover:text-purple-700 transition-colors">
                    {mentor.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1.5 text-sm text-gray-500 bg-gray-50/80 px-3 py-1 rounded-full">
                    <Users className="w-4 h-4 text-purple-500" />
                    <span className="font-medium">
                      {mentor.studentsMentored} students mentored
                    </span>
                  </div>
                </div>

                <div className="px-6 flex-1">
                  <div className="text-gray-600 text-sm space-y-2 border-t border-gray-100 pt-4">
                    {mentor.lines.map((line, idx) => (
                      <div
                        key={`${mentor.id}-${idx}`}
                        className="flex items-start gap-2"
                      >
                        <span className="text-purple-500 mt-0.5">✦</span>
                        <span className="leading-relaxed">{line}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 mx-4 p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl flex flex-wrap justify-between items-center text-sm gap-2 shadow-inner">
                  <div className="flex items-center gap-1.5 text-gray-700">
                    <Clock className="w-4 h-4 text-purple-500" />
                    <span className="font-medium">{mentor.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-700">
                    {mentor.mode.includes("Video") ? (
                      <Video className="w-4 h-4 text-purple-500" />
                    ) : (
                      <Phone className="w-4 h-4 text-purple-500" />
                    )}
                    <span className="font-medium">{mentor.mode}</span>
                  </div>
                  <div className="font-bold text-lg text-purple-700">
                    {mentor.price}
                  </div>
                </div>

                <div className="flex justify-center my-4">
                  <div className="inline-flex items-center gap-1.5 bg-white shadow-sm px-4 py-1.5 rounded-full border border-purple-100 text-purple-700 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{mentor.experience}</span>
                  </div>
                </div>

                <div className="p-5 pt-0 pb-6">
                  <button
                    className="w-full py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 group-hover:shadow-purple-200/50"
                    onClick={() => alert(`Booking session with ${mentor.name}`)}
                  >
                    <Calendar className="w-4 h-4" />
                    Book a 1:1 Call
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && visibleCount < mentors.length && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="px-8 py-3 rounded-full font-semibold text-sm bg-white border border-purple-200 text-purple-700 shadow-md hover:shadow-xl hover:bg-purple-50 transition-all duration-300 hover:scale-[1.02] active:scale-95"
            >
              Load More Mentors
            </button>
          </div>
        )}

        <div className="text-center mt-20">
          <div className="inline-block bg-white/60 backdrop-blur-sm rounded-2xl px-8 py-6 shadow-lg border border-purple-100">
            <p className="text-gray-700 text-lg sm:text-xl md:text-2xl font-medium leading-relaxed max-w-2xl">
              Learn from{" "}
              <span className="font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                EXPERIENCED
              </span>{" "}
              mentors who will guide you to success
            </p>
            <div className="flex justify-center gap-3 mt-4">
              <div className="w-2 h-2 rounded-full bg-purple-400"></div>
              <div className="w-2 h-2 rounded-full bg-indigo-400"></div>
              <div className="w-2 h-2 rounded-full bg-purple-400"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetMentors;

//     ],
//     experience: "3+ Years Experience",
//   },
//   {
//     name: "Mr. Rohit Patel",
//     photo: mentor3,
//     lines: [
//       "IIT Roorkee Alumunus",
//       "CSE and IFoS Mains",
//       "UPSC Strategy Mentor",

//     ],
//     experience: "5+ Years Experience",
//   },
//    {
//     name: "Mr. Wazid Hussain",
//     photo: mentor4,
//     lines: [
//       "IIT Roorkee Alumunus",
//       "HPSC Mains",
//       "Mentorship & Evaluation experience at Top UPSC coachings institutes",
//       "Fitness trainer for Army personnel &  Cricket coach",
//     ],
//     experience: "2+ Years Experience",
//   },
//   {
//     name: "Selected candidates and retired bureaucrats",
//     photo: mentor5,
//     lines: [
//       "Real-world policy & governance insights",
//       "Ethics mastery via case studies",

//     ],
//     experience: "Decades of Experience",
//   },
// ];

// const MeetMentors = () => {
//   return (
//     <section
//       className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50
//                  py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28
//                  px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16"
//     >
//       {/* Decorative Background */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-16 right-20 animate-pulse delay-300">
//           <Sparkles className="w-8 h-8 text-purple-300 opacity-40" />
//         </div>
//         <div className="absolute bottom-20 left-16 animate-pulse delay-700">
//           <Sparkles className="w-9 h-9 text-indigo-300 opacity-50" />
//         </div>
//         <div className="absolute top-10 left-10 w-80 h-80 bg-gradient-to-br from-purple-200 to-indigo-200 rounded-full opacity-10 blur-2xl animate-pulse"></div>
//       </div>

//       {/* Content */}
//       <div className="relative z-10 max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="flex justify-center mb-6">
//           <div
//             className="inline-flex items-center gap-2
//                        bg-gradient-to-r from-purple-100 to-indigo-100
//                        px-6 py-3 rounded-full border border-purple-200
//                        shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
//           >
//             <Star className="w-5 h-5 text-purple-600 fill-current" />
//             <span className="text-base font-semibold text-purple-700">Expert Mentorship</span>
//             <Star className="w-5 h-5 text-purple-600 fill-current" />
//           </div>
//         </div>

//         <h2
//           className="text-center text-4xl sm:text-5xl md:text-6xl font-bold
//                      mb-16 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600
//                      bg-clip-text text-transparent leading-tight tracking-tight"
//         >
//           Meet Your Mentors
//         </h2>

//         {/* Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
//           {mentors.map((mentor, idx) => (
//             <div
//               key={idx}
//               className="group relative flex flex-col justify-between items-center
//                          bg-white rounded-3xl shadow-lg hover:shadow-2xl
//                          p-8 md:p-10 text-center transition-all duration-500
//                          hover:scale-105 hover:-translate-y-2 border border-gray-100 hover:border-purple-200
//                          backdrop-blur-sm cursor-pointer min-h-[520px]"
//             >
//               {/* top-right icon */}
//               <div className="absolute top-5 right-5 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
//                 <Award className="w-8 h-8 text-purple-400" />
//               </div>

//               {/* Fixed-height image area -> keeps name aligned across cards */}
//               <div className="w-full flex items-center justify-center mb-4 h-40 md:h-44">
//                 <img
//                   src={mentor.photo}
//                   alt={mentor.name}
//                   className="w-32 h-32 md:w-36 md:h-36 rounded-full object-cover
//                              border-2 border-purple-400 shadow-lg ring-2 ring-purple-100"
//                 />
//               </div>

//               {/* content block (name + lines) */}
//               <div className="w-full flex-1 flex flex-col justify-start items-stretch">
//                 <h3 className="text-center font-bold text-2xl mb-4
//                                bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
//                   {mentor.name}
//                 </h3>

//                 <div className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed text-left space-y-2 max-w-xs mx-auto">
//                   {mentor.lines.map((line, i) => (
//                     <p key={i} className="pl-5 relative">
//                       <span className="absolute left-0 text-purple-600">–</span>
//                       {line}
//                     </p>
//                   ))}
//                 </div>
//               </div>

//               {/* experience badge stays at bottom */}
//               <div className="mt-6 w-full flex justify-center">
//                 <div className="inline-flex items-center gap-2
//                                 bg-gradient-to-r from-purple-100 to-indigo-100
//                                 px-4 py-2 rounded-full border border-purple-200
//                                 shadow-sm group-hover:shadow-md transition-all duration-300">
//                   <Sparkles className="w-4 h-4 text-purple-600" />
//                   <span className="text-sm font-semibold text-purple-700">{mentor.experience}</span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Footer */}
//         <div className="text-center mt-16">
//           <p className="text-gray-600 text-lg sm:text-xl md:text-2xl font-medium leading-relaxed max-w-2xl mx-auto">
//             Learn from{" "}
//             <span className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
//               EXPERIENCED
//             </span>{" "}
//             mentors who will guide you to success
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default MeetMentors;
