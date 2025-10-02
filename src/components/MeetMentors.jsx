import React from "react";
import { Sparkles, Star, Award } from "lucide-react";
import img1 from '../assets/img1.jpg';
import img2 from '../assets/img2.jpg';

const mentors = [
  { 
    name: "Dr. Rajesh Kumar", 
    photo: img1, 
    title: "IAS Officer & Strategy Expert",
    experience: "15+ Years Experience"
  },
  { 
    name: "Ms. Priya Sharma", 
    photo: img2, 
    title: "Answer Writing Specialist",
    experience: "12+ Years Experience"
  },
  { 
    name: "Mr. Arjun Singh", 
    photo: img1, 
    title: "Interview & Personality Expert",
    experience: "10+ Years Experience"
  },
];

const MeetMentors = () => {
  const mainColor = "#9929EA";

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50
                       py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28
                       px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating sparkles */}
        <div className="absolute top-16 right-20 xs:top-20 xs:right-24 sm:top-24 sm:right-28 md:top-28 md:right-32 lg:top-32 lg:right-40 xl:top-40 xl:right-48 2xl:top-48 2xl:right-56 3xl:top-56 3xl:right-64 4xl:top-64 4xl:right-80 animate-pulse delay-300">
          <Sparkles className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-10 xl:h-10 2xl:w-12 2xl:h-12 3xl:w-14 3xl:h-14 4xl:w-16 4xl:h-16 text-purple-300 opacity-40" />
        </div>
        <div className="absolute bottom-20 left-16 xs:bottom-24 xs:left-20 sm:bottom-28 sm:left-24 md:bottom-32 md:left-28 lg:bottom-40 lg:left-32 xl:bottom-48 xl:left-40 2xl:bottom-56 2xl:left-48 3xl:bottom-64 3xl:left-56 4xl:bottom-80 4xl:left-64 animate-pulse delay-700">
          <Sparkles className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 xl:w-11 xl:h-11 2xl:w-13 2xl:h-13 3xl:w-15 3xl:h-15 4xl:w-18 4xl:h-18 text-indigo-300 opacity-50" />
        </div>
        
        {/* Gradient orbs */}
        <div className="absolute top-10 left-10 xs:top-12 xs:left-12 sm:top-16 sm:left-16 md:top-20 md:left-20 lg:top-24 lg:left-24 xl:top-28 xl:left-28 2xl:top-32 2xl:left-32 3xl:top-40 3xl:left-40 4xl:top-48 4xl:left-48 
                       w-32 h-32 xs:w-40 xs:h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 2xl:w-112 2xl:h-112 3xl:w-128 3xl:h-128 4xl:w-144 4xl:h-144 
                       bg-gradient-to-br from-purple-200 to-indigo-200 rounded-full opacity-10 blur-2xl animate-pulse"></div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl 2xl:max-w-8xl 3xl:max-w-9xl 4xl:max-w-none mx-auto">
        
        {/* Section Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 
                         bg-gradient-to-r from-purple-100 to-indigo-100 
                         px-4 sm:px-6 md:px-8
                         py-2 sm:py-3
                         rounded-full border border-purple-200 
                         shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
            <Star className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 fill-current" />
            <span className="text-sm sm:text-base font-semibold text-purple-700">
              Expert Mentorship
            </span>
            <Star className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 fill-current" />
          </div>
        </div>

        {/* Main Heading */}
        <h2 className="text-center 
                      text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl
                      font-bold 
                      mb-12 sm:mb-16 md:mb-20
                      bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent
                      leading-tight tracking-tight">
          Meet Your Mentors
        </h2>

        {/* Mentors Grid - Optimized for 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 
                       gap-6 sm:gap-8 md:gap-10 lg:gap-12
                       max-w-6xl mx-auto">
          {mentors.map((mentor, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden
                        bg-white hover:bg-gradient-to-br hover:from-white hover:to-purple-50
                        rounded-2xl lg:rounded-3xl
                        shadow-lg hover:shadow-2xl
                        p-6 sm:p-8 md:p-10
                        text-center
                        transition-all duration-500 hover:scale-105 hover:-translate-y-2
                        border border-gray-100 hover:border-purple-200
                        backdrop-blur-sm cursor-pointer"
            >
              {/* Card shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                             -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              {/* Award icon decoration */}
              <div className="absolute top-3 right-3 xs:top-4 xs:right-4 sm:top-5 sm:right-5 md:top-6 md:right-6 lg:top-7 lg:right-7 xl:top-8 xl:right-8 2xl:top-10 2xl:right-10 3xl:top-12 3xl:right-12 4xl:top-14 4xl:right-14 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                <Award className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-9 xl:h-9 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 4xl:w-14 4xl:h-14 text-purple-400" />
              </div>

              {/* Profile Image */}
              <div className="relative mb-6">
                <div className="relative inline-block">
                  <img
                    src={mentor.photo}
                    alt={mentor.name}
                    className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36
                             mx-auto rounded-full object-cover 
                             border-2 border-purple-400
                             shadow-lg group-hover:shadow-xl
                             transition-all duration-300 group-hover:scale-110
                             ring-2 ring-purple-100 group-hover:ring-purple-200"
                  />
                  {/* Gradient ring effect */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 to-indigo-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </div>
              </div>

              {/* Mentor Info */}
              <div className="relative space-y-4">
                {/* Name */}
                <h3 className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent
                             text-lg sm:text-xl md:text-2xl lg:text-3xl
                             leading-tight tracking-tight">
                  {mentor.name}
                </h3>
                
                {/* Title */}
                <p className="text-gray-600 font-medium
                             text-sm sm:text-base md:text-lg
                             leading-relaxed">
                  {mentor.title}
                </p>
                
                {/* Experience */}
                <div className="inline-flex items-center gap-2 
                               bg-gradient-to-r from-purple-100 to-indigo-100 
                               px-4 py-2
                               rounded-full border border-purple-200 
                               shadow-sm group-hover:shadow-md transition-all duration-300">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-semibold text-purple-700">
                    {mentor.experience}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Description */}
        <div className="text-center mt-16">
          <p className="text-gray-600 
                       text-lg sm:text-xl md:text-2xl
                       font-medium leading-relaxed
                       max-w-2xl mx-auto">
            Learn from{" "}
            <span className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              EXPERIENCED
            </span>{" "}
            <br className="hidden sm:block" />
            mentors who will guide you to success
          </p>
        </div>
      </div>
    </section>
  );
};

export default MeetMentors;
