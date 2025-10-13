import React from "react";
import { Users, PenTool, Target, UserCheck, Shield, RotateCcw, Download, Sparkles, Star } from "lucide-react";
import MTP_brochure from "../assets/brochure/MTP_brochure.pdf";

const trainings = [
  { name: "Mentorship", icon: Users, color: "from-purple-500 to-indigo-500" },
  { name: "Answer Writing", icon: PenTool, color: "from-indigo-500 to-blue-500" },
  { name: "Daily Tracking", icon: Target, color: "from-blue-500 to-cyan-500" },
  { name: "Thematic Test", icon: UserCheck, color: "from-cyan-500 to-teal-500" },
  { name: "Peer Group Learning", icon: Shield, color: "from-teal-500 to-green-500" },
  { name: "Meditation", icon: RotateCcw, color: "from-green-500 to-purple-500" },
];

const MainsTraining = () => {
  const mainColor = "#9929EA";
  const hoverColor = "#B454FF";

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50
                       py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28
                       px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-16 right-20 animate-pulse delay-300">
          <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-10 xl:h-10 text-purple-300 opacity-40" />
        </div>
        <div className="absolute bottom-20 left-16 animate-pulse delay-700">
          <Sparkles className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 xl:w-11 xl:h-11 text-indigo-300 opacity-50" />
        </div>
        <div className="absolute top-10 left-10 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 
                        bg-gradient-to-br from-purple-200 to-indigo-200 rounded-full opacity-10 blur-2xl animate-pulse"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto fade-in">
        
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
              Training Excellence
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
          Features of MTP 2.0
        </h2>

        {/* Training Cards Grid - 3 per row on medium+ screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 
                        gap-4 sm:gap-6 md:gap-8 lg:gap-10
                        mb-12 sm:mb-16 md:mb-20
                        max-w-6xl mx-auto">
          {trainings.map((training, idx) => {
            const IconComponent = training.icon;
            return (
              <div
                key={idx}
                className="group relative overflow-hidden flex flex-col
                           bg-white hover:bg-gradient-to-br hover:from-white hover:to-purple-50
                           rounded-2xl lg:rounded-3xl
                           shadow-lg hover:shadow-2xl
                           p-6 sm:p-8 md:p-10
                           text-center font-bold 
                           aspect-square
                           transition-all duration-500 hover:scale-105 hover:-translate-y-2
                           border border-gray-100 hover:border-purple-200
                           backdrop-blur-sm cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                                -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                <div className={`relative inline-flex items-center justify-center mx-auto
                                w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24
                                rounded-full bg-gradient-to-br ${training.color}
                                mb-4 sm:mb-6
                                shadow-lg group-hover:shadow-xl
                                transition-all duration-300 group-hover:scale-110 flex-shrink-0`}>
                  <IconComponent className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white" />
                </div>
                
                <div className="relative flex-1 flex items-center justify-center">
                  <h3 className="bg-gradient-to-r from-gray-700 to-purple-700 bg-clip-text text-transparent font-bold 
                               leading-tight tracking-tight text-center
                               text-lg sm:text-xl md:text-2xl lg:text-3xl">
                    {training.name}
                  </h3>
                </div>

                <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Description */}
        <div className="text-center mb-16">
          <p className="text-gray-600 
                       text-lg sm:text-xl md:text-2xl
                       font-medium leading-relaxed
                       max-w-2xl mx-auto">
            This is the{" "}
            <span className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              MASTER
            </span>{" "}
            <br className="hidden sm:block" />
            plan to make you Mains Ready
          </p>
        </div>

        {/* Download Button */}
        <div className="flex justify-center">
          <a href={MTP_brochure} download="MainsTrainingBrochure.pdf" className="group">
            <button className="relative overflow-hidden
                              px-8 py-4 rounded-full font-bold text-lg
                              text-white shadow-xl hover:shadow-2xl
                              transition-all duration-500 hover:scale-105 hover:-translate-y-2
                              bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600
                              hover:from-purple-700 hover:via-purple-800 hover:to-indigo-700
                              border-2 border-purple-500 hover:border-purple-400">
              
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                             -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              <span className="relative flex items-center justify-center gap-3">
                <Download className="w-5 h-5 group-hover:animate-bounce" />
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
