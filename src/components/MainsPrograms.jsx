import React from "react";
import { Sparkles, Star, Award, CheckCircle, Users, BookOpen } from "lucide-react";
import EnrollButton from "./EnrollButton"; // Adjust the path if needed

const MainsPrograms = () => {
  const mainColor = "#9929EA"; // Primary color
  const hoverColor = "#B454FF"; // Slightly lighter for hover

  const programs = [
    {
      title: "Comprehensive Mains Program",
      subtitle: "Complete Foundation to Advanced",
      description:
        "A comprehensive program designed to strengthen your preparation with expert mentorship, structured study plans, and personalized guidance for UPSC Mains success.",
      features: [
        "Expert Mentorship",
        "Answer Writing Practice",
        "Mock Tests & Evaluation",
        "Study Material Provided",
        "Doubt Clearing Sessions"
      ],
      duration: "12 Months",
      batchSize: "Limited to 50 Students",
      icon: BookOpen,
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      title: "Advanced Mains Mastery",
      subtitle: "For Serious Aspirants",
      description:
        "Advanced mentorship program focusing on answer writing excellence, time management strategies, and intensive preparation for high-scoring performance in UPSC Mains.",
      features: [
        "1-on-1 Mentorship",
        "Advanced Answer Writing",
        "Strategy Sessions",
        "Current Affairs Updates",
        "Interview Preparation"
      ],
      duration: "8 Months",
      batchSize: "Limited to 30 Students",
      icon: Award,
      gradient: "from-indigo-500 to-purple-500"
    },
  ];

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
              Premium Programs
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
          Mains Training Programs
        </h2>

        {/* Program Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 
                       gap-8 lg:gap-12
                       max-w-6xl mx-auto">
          {programs.map((program, idx) => {
            const IconComponent = program.icon;
            return (
              <div
                key={idx}
                className="group relative overflow-hidden
                          bg-white hover:bg-gradient-to-br hover:from-white hover:to-purple-50
                          rounded-2xl lg:rounded-3xl
                          shadow-lg hover:shadow-2xl
                          p-8 lg:p-10
                          text-center
                          transition-all duration-500 hover:scale-105 hover:-translate-y-2
                          border border-gray-100 hover:border-purple-200
                          backdrop-blur-sm"
              >
                {/* Card shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                               -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                {/* Icon with gradient background */}
                <div className={`relative inline-flex items-center justify-center mx-auto
                               w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24
                               rounded-full bg-gradient-to-br ${program.gradient}
                               mb-6
                               shadow-lg group-hover:shadow-xl
                               transition-all duration-300 group-hover:scale-110 flex-shrink-0`}>
                  <IconComponent className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-white" />
                </div>

                {/* Program Content */}
                <div className="space-y-6">
                  
                  {/* Title & Subtitle */}
                  <div className="space-y-2">
                    <h3 className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent
                                 text-xl sm:text-2xl md:text-3xl lg:text-4xl
                                 leading-tight tracking-tight">
                      {program.title}
                    </h3>
                    <p className="text-purple-500 font-medium
                                 text-base sm:text-lg md:text-xl">
                      {program.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed
                               text-sm sm:text-base md:text-lg">
                    {program.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-3">
                    {program.features.map((feature, featureIdx) => (
                      <div key={featureIdx} className="flex items-center justify-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700 font-medium text-sm sm:text-base">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Program Details */}
                  <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                    <div className="inline-flex items-center gap-2 
                                   bg-gradient-to-r from-blue-100 to-cyan-100 
                                   px-3 py-2
                                   rounded-full border border-blue-200">
                      <span className="text-sm font-semibold text-blue-700">
                        {program.duration}
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-2 
                                   bg-gradient-to-r from-orange-100 to-yellow-100 
                                   px-3 py-2
                                   rounded-full border border-orange-200">
                      <Users className="w-4 h-4 text-orange-600" />
                      <span className="text-sm font-semibold text-orange-700">
                        {program.batchSize}
                      </span>
                    </div>
                  </div>

                  {/* Enroll Button */}
                  <div className="pt-4">
                    <EnrollButton title={program.title} amount={1000000} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enhanced Description */}
        <div className="text-center mt-16">
          <p className="text-gray-600 
                       text-lg sm:text-xl md:text-2xl
                       font-medium leading-relaxed
                       max-w-2xl mx-auto">
            Choose the{" "}
            <span className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              PERFECT
            </span>{" "}
            <br className="hidden sm:block" />
            program that matches your preparation level
          </p>
        </div>
      </div>
    </section>
  );
};

export default MainsPrograms;
