import React from "react";
import {
  Sparkles,
  Star,
  Award,
  CheckCircle,
  Users,
  BookOpen,
  PenTool,
  CalendarCheck,
  Layers,
  Heart,
  GraduationCap,
  Brain,
  Dumbbell,
  Flower2,
  Apple,
  Bed,
  GitBranch,
  UsersRound,
  LineChart,
  ClipboardCheck,
  Target
} from "lucide-react";
import EnrollButton from "./EnrollButton"; // Adjust path if needed

const MainsPrograms = () => {
  const programs = [
    // GEM 3.0 PREOGRAM
    {
      title: "GEM 3.0 Program",
      subtitle: "Guided Ecosystem for Mains - Answer Writing Program",
      description: (
        <p className="text-gray-600 leading-relaxed text-base md:text-lg mt-4 mb-4 text-justify">
          An Integral Multidimensional Result Oriented UPSC Mains Program Vovering Marks, Health, Sleep, Diet and Stress Management
        </p>
      ),
      features: [
        { name: "GS I, II, III, IV Coverage", icon: Users },
        { name: "Daily Answer Writing and Personalized Evaluation", icon: PenTool },
        { name: "11 Live Zoom Tests and Handwritten Toppers Answers", icon: Target },
        { name: "Introduction, Body and Conclusion Mastery", icon: ClipboardCheck },
        { name: "Personalized Integral Mentorship & Progress Monitoring", icon: LineChart },
        { name: "Data, Diagrams & Examples for Enrichment, ", icon: Layers },
        { name: "Structure and Sub part Training, ", icon: GitBranch },
        { name: "Peer Group Learning, ", icon: UsersRound },
      ],
      duration: "3 Months",
      price: { old: "₹15,000", new: "₹9,000" },
      friendOffer: "₹8,000",
      icon: BookOpen,
      gradient: "from-purple-500 to-indigo-500",
    },
    // FULL YEAR INTEGRAL MENTORSHIP PROGRAM
    {
      title: "Full Year Integral Mentorship Program",
      // subtitle: "Experience the Power of Right Mentorship",
      description: (
        <p className="text-gray-600 leading-relaxed text-base md:text-lg mt-4 mb-4 text-justify">
          A Complete mentorship Ecosystem. One Program | All Dimensions | Boundless Growth.
        </p>
      ),
      features: [
        { name: "Complete Access of GEM 3.0 Program", icon: GraduationCap },
        { name: "ACADEMIC: Conceptual clarity, Smart study plans, Answer writing, Test series", icon: GraduationCap },
        { name: "MENTAL: Mindset building, focus & Cofidence, Motivation, Stress control", icon: Brain },
        { name: "PHYSICAL: Energy & Fitness, Stamina building, Daily routine, Well-being", icon: Dumbbell },
        { name: "MEDITATION: Clarity & Calmness, Mindfulness, Emotional balance, Inner strength", icon: Flower2 },
        { name: "DIET: Balanced nutrition, Peak performance, Healthy habits, Sustainable energy", icon: Apple },
        { name: "SLEEP-PRESSURE MANAGEMENT: Quality sleep, Stress management, ", icon: Bed },
      ],
      duration: "1 Year",
      price: { old: "₹50,000", new: "₹27,000" },
      friendOffer: "₹26,000",
      icon: BookOpen,
      gradient: "from-purple-500 to-indigo-500",
    },
  ];

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50
                 py-16 px-6 sm:px-10 md:px-12 lg:px-20"
    >
      {/* Background sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-16 right-20 animate-pulse delay-300">
          <Sparkles className="w-8 h-8 text-purple-300 opacity-40" />
        </div>
        <div className="absolute bottom-20 left-16 animate-pulse delay-700">
          <Sparkles className="w-9 h-9 text-indigo-300 opacity-50" />
        </div>
        <div className="absolute top-10 left-10 w-80 h-80 bg-gradient-to-br from-purple-200 to-indigo-200 rounded-full opacity-10 blur-2xl animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto fade-in">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div
            className="inline-flex items-center gap-2 
                       bg-gradient-to-r from-purple-100 to-indigo-100 
                       px-6 py-3 rounded-full border border-purple-200 
                       shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
          >
            <Star className="w-5 h-5 text-purple-600 fill-current" />
            <span className="text-base font-semibold text-purple-700">
              Premium Programs
            </span>
            <Star className="w-5 h-5 text-purple-600 fill-current" />
          </div>
        </div>

        {/* Heading */}
        <h2
          className="text-center text-4xl sm:text-5xl md:text-6xl font-bold 
                     mb-16 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 
                     bg-clip-text text-transparent leading-tight tracking-tight"
        >
          Our Programs
        </h2>

        {/* Program Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {programs.map((program, idx) => {
            const IconComponent = program.icon;
            return (
              <div
                key={idx}
                className="group relative overflow-hidden
                           bg-white rounded-3xl shadow-lg hover:shadow-2xl
                           p-8 md:p-10 text-center
                           transition-all duration-500 hover:scale-105 hover:-translate-y-2
                           border border-gray-100 hover:border-purple-200
                           backdrop-blur-sm"
              >
                {/* Icon */}
                <div
                  className={`relative inline-flex items-center justify-center mx-auto
                              w-20 h-20 rounded-full bg-gradient-to-br ${program.gradient}
                              mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}
                >
                  <IconComponent className="w-10 h-10 text-white" />
                </div>

                <div className="space-y-6">
                  {/* Title & Subtitle */}
                  <div className="space-y-2">
                    <h3
                      className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent
                                 text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight"
                    >
                      {program.title}
                    </h3>
                    <p className="text-purple-500 font-medium text-lg">
                      {program.subtitle}
                    </p>

                    {/* Duration below subtitle */}
                    <div className="inline-flex items-center gap-2 justify-center mt-2 bg-gradient-to-r from-purple-100 to-indigo-100 px-4 py-1 rounded-full border border-purple-200 shadow-sm">
                      <CalendarCheck className="w-4 h-4 text-purple-700" />
                      <span className="text-sm font-semibold text-purple-700">
                        {program.duration}
                      </span>
                    </div>
                  </div>

                  {/* Description */}

                  {program.description}
                  {/* "What we offers" line */}
                  <h3 className="text-xl sm:text-2xl font-bold text-center text-purple-700 mt-6 mb-3">
                    What we offers
                  </h3>
                  {/* Features */}
                  <div className="space-y-3 text-left max-w-md mx-auto mb-4">
                    {program.features.map((feature, featureIdx) => {
                      const FeatureIcon = feature.icon || CheckCircle;
                      return (
                        <div
                          key={featureIdx}
                          className="flex items-center gap-3 text-gray-700"
                        >
                          <FeatureIcon className="w-5 h-5 text-purple-600 flex-shrink-0" />
                          <span className="font-medium text-base">
                            {feature.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Bring a Friend Offer */}
                  <div className="text-center mt-4 text-green-700 font-semibold text-lg">
                    Bring a Friend Offer: {program.friendOffer}
                  </div>

                  {/* Price (just above enroll button) */}
                  <div className="flex justify-center items-center gap-3 mt-2 mb-4">
                    <span className="text-purple-600 text-base line-through">
                      {program.price.old}
                    </span>
                    <span className="text-indigo-800 text-lg font-bold">
                      {program.price.new}
                    </span>
                  </div>

                  {/* Enroll Button */}
                  <div className="pt-4">
                    <EnrollButton />

                    {/* <EnrollButton title={program.title} amount={11999} /> */}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-center mt-16">
          <p className="text-gray-600 text-lg sm:text-xl md:text-2xl font-medium leading-relaxed max-w-2xl mx-auto">
            Choose the{" "}
            <span className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              PERFECT
            </span>{" "}
            program that matches your preparation level
          </p>
        </div>
      </div>
    </section>
  );
};

export default MainsPrograms;
