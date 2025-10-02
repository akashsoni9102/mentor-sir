import React from "react";
import { Users, PenTool, Target, UserCheck, Shield, RotateCcw, Download, Sparkles, Star } from "lucide-react";
import randompdf from "../assets/randompdf.pdf";

const trainings = [
  { name: "Mentorship", icon: Users, color: "from-purple-500 to-indigo-500" },
  { name: "Answer Writing", icon: PenTool, color: "from-indigo-500 to-blue-500" },
  { name: "Strategy", icon: Target, color: "from-blue-500 to-cyan-500" },
  { name: "Teamwork", icon: UserCheck, color: "from-cyan-500 to-teal-500" },
  { name: "Enforced Discipline", icon: Shield, color: "from-teal-500 to-green-500" },
  { name: "Revision", icon: RotateCcw, color: "from-green-500 to-purple-500" },
];

const MainsTraining = () => {
  const mainColor = "#9929EA";
  const hoverColor = "#B454FF";

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-purple-50
                       py-8 xs:py-10 sm:py-12 md:py-16 lg:py-20 xl:py-24 2xl:py-28 3xl:py-32 4xl:py-40
                       px-3 xs:px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 3xl:px-24 4xl:px-32">
      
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
        <div className="flex justify-center mb-4 xs:mb-5 sm:mb-6 md:mb-7 lg:mb-8 xl:mb-9 2xl:mb-10">
          <div className="inline-flex items-center gap-1 xs:gap-1.5 sm:gap-2 md:gap-2.5 lg:gap-3 xl:gap-3.5 2xl:gap-4 
                         bg-gradient-to-r from-purple-100 to-indigo-100 
                         px-3 xs:px-4 sm:px-5 md:px-6 lg:px-7 xl:px-8 2xl:px-9
                         py-1.5 xs:py-2 sm:py-2.5 md:py-3 lg:py-3.5 xl:py-4 2xl:py-4.5
                         rounded-full border border-purple-200 
                         shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
            <Star className="w-3 h-3 xs:w-4 xs:h-4 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-5 lg:h-5 xl:w-6 xl:h-6 2xl:w-6 2xl:h-6 text-purple-600 fill-current" />
            <span className="text-xs xs:text-sm sm:text-sm md:text-base lg:text-base xl:text-lg 2xl:text-lg font-semibold text-purple-700">
              Training Excellence
            </span>
            <Star className="w-3 h-3 xs:w-4 xs:h-4 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-5 lg:h-5 xl:w-6 xl:h-6 2xl:w-6 2xl:h-6 text-purple-600 fill-current" />
          </div>
        </div>

        {/* Main Heading */}
        <h2 className="text-center 
                      text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl 3xl:text-9xl 4xl:text-10xl 
                      font-bold 
                      mb-3 xs:mb-4 sm:mb-5 md:mb-6 lg:mb-7 xl:mb-8 2xl:mb-9 3xl:mb-10 4xl:mb-12
                      bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent
                      leading-tight tracking-tight">
          We Train You
        </h2>

        {/* Training Cards Grid */}
        <div className="grid auto-cols-fr
                       grid-cols-6 
                       gap-1 xs:gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 3xl:gap-8 4xl:gap-9
                       mb-8 xs:mb-10 sm:mb-12 md:mb-14 lg:mb-16 xl:mb-18 2xl:mb-20 3xl:mb-24 4xl:mb-28
                       w-full max-w-full overflow-visible"
             style={{ gridTemplateColumns: 'repeat(6, minmax(0, 1fr))' }}>
          {trainings.map((training, idx) => {
            const IconComponent = training.icon;
            return (
              <div
                key={idx}
                className="group relative overflow-hidden flex flex-col
                          bg-white hover:bg-gradient-to-br hover:from-white hover:to-purple-50
                          rounded-lg xs:rounded-xl sm:rounded-2xl md:rounded-2xl lg:rounded-3xl xl:rounded-3xl 2xl:rounded-3xl 3xl:rounded-4xl 4xl:rounded-4xl
                          shadow-lg hover:shadow-2xl
                          p-1 xs:p-2 sm:p-3 md:p-4 lg:p-5 xl:p-6 2xl:p-7 3xl:p-8 4xl:p-10
                          text-center font-bold 
                          text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl 3xl:text-4xl 4xl:text-5xl
                          min-h-[80px] xs:min-h-[90px] sm:min-h-[100px] md:min-h-[120px] lg:min-h-[140px] xl:min-h-[160px] 2xl:min-h-[180px] 3xl:min-h-[200px] 4xl:min-h-[240px]
                          w-full min-w-0 max-w-full
                          leading-tight
                          transition-all duration-500 hover:scale-105 hover:-translate-y-2
                          border border-gray-100 hover:border-purple-200
                          backdrop-blur-sm"
              >
                {/* Card shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                               -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                {/* Icon with gradient background */}
                <div className={`relative inline-flex items-center justify-center mx-auto
                               w-6 h-6 xs:w-8 xs:h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 2xl:w-18 2xl:h-18 3xl:w-20 3xl:h-20 4xl:w-24 4xl:h-24
                               rounded-full bg-gradient-to-br ${training.color}
                               mb-1 xs:mb-2 sm:mb-2 md:mb-3 lg:mb-3 xl:mb-4 2xl:mb-4 3xl:mb-5 4xl:mb-6
                               shadow-lg group-hover:shadow-xl
                               transition-all duration-300 group-hover:scale-110 flex-shrink-0`}>
                  <IconComponent className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 xl:w-8 xl:h-8 2xl:w-9 2xl:h-9 3xl:w-10 3xl:h-10 4xl:w-12 4xl:h-12 text-white" />
                </div>
                
                {/* Training name */}
                <div className="relative flex-1 flex items-center justify-center">
                  <h3 className="bg-gradient-to-r from-gray-700 to-purple-700 bg-clip-text text-transparent font-bold 
                               leading-tight tracking-tight break-words hyphens-auto
                               min-w-0 w-full text-center
                               px-0.5 xs:px-1 sm:px-1 md:px-2 lg:px-2 xl:px-3 2xl:px-3 3xl:px-4 4xl:px-4
                               text-[10px] xs:text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl 2xl:text-2xl 3xl:text-3xl 4xl:text-4xl
                               overflow-hidden text-ellipsis whitespace-nowrap">
                    {training.name}
                  </h3>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-2 right-2 xs:top-3 xs:right-3 sm:top-4 sm:right-4 md:top-5 md:right-5 lg:top-6 lg:right-6 xl:top-7 xl:right-7 2xl:top-8 2xl:right-8 3xl:top-10 3xl:right-10 4xl:top-12 4xl:right-12 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                  <Sparkles className="w-3 h-3 xs:w-4 xs:h-4 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-5 lg:h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7 3xl:w-8 3xl:h-8 4xl:w-9 4xl:h-9 text-purple-400" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Enhanced Description */}
        <div className="text-center mb-6 xs:mb-7 sm:mb-8 md:mb-10 lg:mb-12 xl:mb-14 2xl:mb-16 3xl:mb-18 4xl:mb-20">
          <p className="text-gray-600 
                       text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl 3xl:text-5xl 4xl:text-6xl 
                       font-medium leading-relaxed
                       max-w-2xl 2xl:max-w-3xl 3xl:max-w-4xl 4xl:max-w-5xl mx-auto">
            This is the{" "}
            <span className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              MASTER
            </span>{" "}
            <br className="hidden sm:block" />
            plan to make you Mains Ready
          </p>
        </div>

        {/* Enhanced Download Button */}
        <div className="flex justify-center">
          <a href={randompdf} 
             download="MainsTrainingBrochure.pdf" 
             className="group">
            <button className="relative overflow-hidden
                              px-6 xs:px-7 sm:px-8 md:px-10 lg:px-12 xl:px-14 2xl:px-16 3xl:px-18 4xl:px-20
                              py-3 xs:py-3.5 sm:py-4 md:py-4.5 lg:py-5 xl:py-5.5 2xl:py-6 3xl:py-7 4xl:py-8
                              rounded-full font-bold
                              text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl 3xl:text-5xl 4xl:text-6xl
                              text-white shadow-xl hover:shadow-2xl
                              transition-all duration-500 hover:scale-105 hover:-translate-y-2
                              bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600
                              hover:from-purple-700 hover:via-purple-800 hover:to-indigo-700
                              border-2 border-purple-500 hover:border-purple-400">
              
              {/* Button shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                             -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              <span className="relative flex items-center justify-center gap-2 xs:gap-2.5 sm:gap-3 md:gap-3.5 lg:gap-4 xl:gap-4.5 2xl:gap-5 3xl:gap-5.5 4xl:gap-6">
                <Download className="w-4 h-4 xs:w-5 xs:h-5 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 xl:w-8 xl:h-8 2xl:w-9 2xl:h-9 3xl:w-10 3xl:h-10 4xl:w-12 4xl:h-12 
                                   group-hover:animate-bounce" />
                Download Training Guide
              </span>
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default MainsTraining;
