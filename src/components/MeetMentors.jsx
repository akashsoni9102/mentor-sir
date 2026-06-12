import React from "react";
import { Sparkles, Star, Award } from "lucide-react";
import mentor1 from "../assets/mentors/mentor1.jpeg";
import mentor2 from "../assets/mentors/mentor2.jpeg";
import mentor3 from "../assets/mentors/mentor3.jpeg";
import mentor4 from "../assets/mentors/mentor4.jpeg"
import mentor5 from "../assets/mentors/mentor5.jpg";
import mentor6 from "../assets/mentors/mentor6.jpeg";

const mentors = [
   {
    name: "Mr. Abhishek Tiwari",
    photo: mentor1,
    lines: [
      "2 Interviews, IIM NIT",
      "GS + CSAT Mentor",
      "TEDx Speaker",
    ],
    experience: "5+ Years Experience",
  },
  {
    name: "Mr. Amit Kumar Kardam",
    photo: mentor6,
    lines: [
      //  <span><strong>118+</strong> Scorer in Prelims</span>,
      "3 UPSC CSE Interviews/5 Mains",
      "4 times 430+ Marks in GS",
      "CAPF AIR 441",
      "State Award in Scouting",
      
    ],
    experience: "4+ Years Experience",
  },
  {
    name: "Mr. Abhishek Goswami",
    photo: mentor2,
    lines: [
       <span><strong>118+</strong> Scorer in Prelims</span>,
      "3 CSE and 2 IFoS Mains",
      "GS Faculty",
      
    ],
    experience: "3+ Years Experience",
  },
  {
    name: "Mr. Rohit Patel",
    photo: mentor3,
    lines: [
      "IIT Roorkee Alumunus",
      "CSE and IFoS Mains",
      "UPSC Strategy Mentor",
   
    ],
    experience: "5+ Years Experience",
  },
   {
    name: "Mr. Wazid Hussain",
    photo: mentor4,
    lines: [
      "IIT Roorkee Alumunus",
      "HPSC Mains",
      "Mentorship & Evaluation experience at Top UPSC coachings institutes",
      "Fitness trainer for Army personnel &  Cricket coach",
    ],
    experience: "2+ Years Experience",
  },
  {
    name: "Selected candidates and retired bureaucrats",
    photo: mentor5,
    lines: [
      "Real-world policy & governance insights",
      "Ethics mastery via case studies",
      
    ],
    experience: "Decades of Experience",
  },
];

const MeetMentors = () => {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50
                 py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28
                 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16"
    >
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-16 right-20 animate-pulse delay-300">
          <Sparkles className="w-8 h-8 text-purple-300 opacity-40" />
        </div>
        <div className="absolute bottom-20 left-16 animate-pulse delay-700">
          <Sparkles className="w-9 h-9 text-indigo-300 opacity-50" />
        </div>
        <div className="absolute top-10 left-10 w-80 h-80 bg-gradient-to-br from-purple-200 to-indigo-200 rounded-full opacity-10 blur-2xl animate-pulse"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-center mb-6">
          <div
            className="inline-flex items-center gap-2 
                       bg-gradient-to-r from-purple-100 to-indigo-100 
                       px-6 py-3 rounded-full border border-purple-200 
                       shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
          >
            <Star className="w-5 h-5 text-purple-600 fill-current" />
            <span className="text-base font-semibold text-purple-700">Expert Mentorship</span>
            <Star className="w-5 h-5 text-purple-600 fill-current" />
          </div>
        </div>

        <h2
          className="text-center text-4xl sm:text-5xl md:text-6xl font-bold 
                     mb-16 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 
                     bg-clip-text text-transparent leading-tight tracking-tight"
        >
          Meet Your Mentors
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {mentors.map((mentor, idx) => (
            <div
              key={idx}
              className="group relative flex flex-col justify-between items-center
                         bg-white rounded-3xl shadow-lg hover:shadow-2xl
                         p-8 md:p-10 text-center transition-all duration-500
                         hover:scale-105 hover:-translate-y-2 border border-gray-100 hover:border-purple-200
                         backdrop-blur-sm cursor-pointer min-h-[520px]"
            >
              {/* top-right icon */}
              <div className="absolute top-5 right-5 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                <Award className="w-8 h-8 text-purple-400" />
              </div>

              {/* Fixed-height image area -> keeps name aligned across cards */}
              <div className="w-full flex items-center justify-center mb-4 h-40 md:h-44">
                <img
                  src={mentor.photo}
                  alt={mentor.name}
                  className="w-32 h-32 md:w-36 md:h-36 rounded-full object-cover
                             border-2 border-purple-400 shadow-lg ring-2 ring-purple-100"
                />
              </div>

              {/* content block (name + lines) */}
              <div className="w-full flex-1 flex flex-col justify-start items-stretch">
                <h3 className="text-center font-bold text-2xl mb-4
                               bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  {mentor.name}
                </h3>

                <div className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed text-left space-y-2 max-w-xs mx-auto">
                  {mentor.lines.map((line, i) => (
                    <p key={i} className="pl-5 relative">
                      <span className="absolute left-0 text-purple-600">–</span>
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              {/* experience badge stays at bottom */}
              <div className="mt-6 w-full flex justify-center">
                <div className="inline-flex items-center gap-2 
                                bg-gradient-to-r from-purple-100 to-indigo-100 
                                px-4 py-2 rounded-full border border-purple-200 
                                shadow-sm group-hover:shadow-md transition-all duration-300">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-semibold text-purple-700">{mentor.experience}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-16">
          <p className="text-gray-600 text-lg sm:text-xl md:text-2xl font-medium leading-relaxed max-w-2xl mx-auto">
            Learn from{" "}
            <span className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              EXPERIENCED
            </span>{" "}
            mentors who will guide you to success
          </p>
        </div>
      </div>
    </section>
  );
};

export default MeetMentors;
