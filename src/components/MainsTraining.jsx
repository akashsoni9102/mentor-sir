import React from "react";
import {
  Users,
  PenTool,
  Target,
  UserCheck,
  ClipboardCheck,
  Brain,
  Download,
  Sparkles,
  Star,
} from "lucide-react";
import MTP_brochure from "../assets/brochure/MTP_brochure.pdf";

const trainings = [
  {
    name: "Mentorship",
    icon: UserCheck,
    color: "from-purple-500 to-indigo-500",
    points: [
      "By Selected officers & Experienced mentors",
      "Safe space to discuss all your concerns",
    ],
  },
  {
    name: "Answer Writing",
    icon: PenTool,
    color: "from-indigo-500 to-blue-500",
    points: [
      "Deliberate practice based on sports methodology",
      "Workshops for sub-parts, intro-conclusion, diagrams, flowcharts etc.",
      "Doubt clearing classes",
    ],
  },
  {
    name: "Daily Tracking",
    icon: Target,
    color: "from-blue-500 to-cyan-500",
    points: [
      "Reminder calls by Mentors",
      "Live Tracker for Discipline",
      "Appreciation for consistency",
    ],
  },
  {
    name: "Thematic Test",
    icon: ClipboardCheck,
    color: "from-cyan-500 to-teal-500",
    points: [
      "Sectional tests and simulator FLTs",
      "Evaluation with Personalized feedback",
    ],
  },
  {
    name: "Peer Group Learning",
    icon: Users,
    color: "from-teal-500 to-green-500",
    points: [
      "Buddy Group of 3 Students",
      "Group Discussions and Peer evaluation",
    ],
  },
  {
    name: "Meditation",
    icon: Brain,
    color: "from-green-500 to-purple-500",
    points: [
      "Guided meditation sessions",
      "Learn stress management",
      "Handling exam pressure for optimum performance",
    ],
  },
];

const MainsTraining = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      {/* Decorative Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-16 right-20 animate-pulse delay-300">
          <Sparkles className="w-6 h-6 text-purple-300 opacity-40" />
        </div>
        <div className="absolute bottom-20 left-16 animate-pulse delay-700">
          <Sparkles className="w-7 h-7 text-indigo-300 opacity-50" />
        </div>
        <div className="absolute top-10 left-10 w-80 h-80 bg-gradient-to-br from-purple-200 to-indigo-200 rounded-full opacity-10 blur-2xl animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-indigo-100 px-6 py-3 rounded-full border border-purple-200 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
            <Star className="w-5 h-5 text-purple-600 fill-current" />
            <span className="text-base font-semibold text-purple-700">
              Training Excellence
            </span>
            <Star className="w-5 h-5 text-purple-600 fill-current" />
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-center text-4xl sm:text-5xl md:text-6xl font-bold mb-16 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent">
          Features of MTP 2.0
        </h2>

        {/* Training Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {trainings.map((training, idx) => {
            const IconComponent = training.icon;
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-start bg-white rounded-3xl shadow-lg p-6 md:p-8 text-center border border-gray-100 hover:border-purple-200 transition-all duration-500 hover:scale-105 hover:-translate-y-2 cursor-pointer"
              >
                {/* Icon */}
                <div
                  className={`mx-auto mb-5 w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br ${training.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}
                >
                  <IconComponent className="w-12 h-12 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-gray-700 to-purple-700 bg-clip-text text-transparent">
                  {training.name}
                </h3>

                {/* Points with stylish arrow bullets */}
                <ul className="flex-1 flex flex-col gap-3 text-left px-4">
                  {training.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      {/* Arrow bullet */}
                      <span className="flex-shrink-0 mt-1">
                        <svg
                          className="w-4 h-4 text-purple-500"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10.293 15.707a1 1 0 010-1.414L13.586 11H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 111.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                      <span className="text-gray-700 text-sm sm:text-base md:text-lg">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Sparkles */}
                <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Description */}
        <div className="text-center mt-16 mb-12">
          <p className="text-gray-600 text-lg sm:text-xl md:text-2xl font-medium max-w-2xl mx-auto leading-relaxed">
            This is the{" "}
            <span className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              MASTER
            </span>{" "}
            plan to make you Mains Ready
          </p>
        </div>

        {/* Download Button */}
        <div className="flex justify-center">
          {/* <a
            href={MTP_brochure}
            download="MainsTrainingBrochure.pdf"
            className="group"
          > */}
            <button
              onClick={() => {
    const fileUrl = MTP_brochure;
    const fileName = "MainsTrainingBrochure.pdf";

    // Create a temporary link and trigger download
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Show desktop notification
    if (Notification.permission === "granted") {
      new Notification("Download Complete", {
        body: `${fileName} has been downloaded successfully!`,
      });
    } else if (Notification.permission !== "denied") {
      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          new Notification("Download Complete", {
            body: `${fileName} has been downloaded successfully!`,
          });
        }
      });
    }
  }}
              className="relative overflow-hidden px-8 py-4 rounded-full font-bold text-lg text-white shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 border-2 border-purple-500 hover:border-purple-400"
            >
              <span className="relative flex items-center justify-center gap-3">
                <Download className="w-5 h-5 group-hover:animate-bounce" />
                Download Training Guide
              </span>
            </button>
          {/* </a> */}
        </div>
      </div>
    </section>
  );
};

export default MainsTraining;
