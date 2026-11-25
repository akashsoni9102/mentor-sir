import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  FileText,
  Newspaper,
  Layers,
  PenTool,
  Calculator,
  ChevronDown,
  ChevronRight,
  Users,
  Globe,
  Landmark,
  Scale,
  Microscope,
  Atom,
} from "lucide-react";

const Subjects = () => {
  const mainColor = "#9929EA";
  const [openOptional, setOpenOptional] = useState(false);

  // Main subject cards (flat)
  const mainSubjects = [
    { text: "GS1", path: "/upsc/subjects/gs1", icon: Landmark, description: "History, Geography, Society" },
    { text: "GS2", path: "/upsc/subjects/gs2", icon: Scale, description: "Polity, Governance, IR" },
    { text: "GS3", path: "/upsc/subjects/gs3", icon: Microscope, description: "Economy, Environment, Security" },
    { text: "GS4", path: "/upsc/subjects/gs4", icon: Users, description: "Ethics, Integrity, Aptitude" },
    { text: "Current Affairs", path: "/upsc/subjects/current-affairs", icon: Newspaper, description: "Monthly & Daily Updates", highlight: true },
    { text: "Essay", path: "/upsc/subjects/essay", icon: PenTool, description: "Essay Writing Practice" },
    { text: "CSAT", path: "/upsc/subjects/csat", icon: Calculator, description: "Aptitude & Reasoning" },
  ];

  // Optional subjects with nested coaching institutes
  const optionalSubjects = [
    {
      name: "PSIR",
      icon: Globe,
      coachings: [
        "Subhra Ranjan IAS",
        "Plutus IAS",
        "Sarswati IAS",
        "Tathastu IAS",
      ],
      path: "/subjects/psir",
    },
    {
      name: "Sociology",
      icon: Users,
      coachings: [
        "Praveen Kishore - NICE IAS",
        "Vikash Ranjan - TRIUMPH IAS",
        "Sarrthi IAS Pranay Aggarwal",
      ],
      path: "/subjects/sociology",
    },
    {
      name: "Anthropology",
      icon: Microscope,
      coachings: [],
      path: "/subjects/anthropology",
    },
    {
      name: "Public Administration",
      icon: Layers,
      coachings: [],
      path: "/subjects/public-administration",
    },
    {
      name: "Philosophy",
      icon: BookOpen,
      coachings: [],
      path: "/subjects/philosophy",
    },
    {
      name: "Mathematics",
      icon: Calculator,
      coachings: [],
      path: "/subjects/mathematics",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1
            className="text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-purple-800"
            style={{ color: mainColor }}
          >
            UPSC Subjects
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Complete syllabus coverage for Prelims, Mains, and Optional subjects.
            Choose your path to success.
          </p>
        </div>

        {/* Main Subjects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {mainSubjects.map((subject, idx) => {
            const Icon = subject.icon;
            return (
              <Link
                key={idx}
                to={subject.path}
                className={`group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 
                  overflow-hidden border ${
                    subject.highlight
                      ? "border-purple-400 ring-2 ring-purple-200"
                      : "border-gray-100 hover:border-purple-300"
                  } transform hover:-translate-y-1`}
              >
                <div className="p-6">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-4 bg-purple-100 group-hover:bg-purple-200 transition"
                    style={{ backgroundColor: `${mainColor}15` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: mainColor }} />
                  </div>
                  <h2
                    className="text-xl font-bold mb-2 group-hover:text-purple-600 transition"
                    style={{ color: mainColor }}
                  >
                    {subject.text}
                  </h2>
                  <p className="text-gray-500 text-sm">{subject.description}</p>
                  <div className="mt-4 text-purple-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition">
                    Explore →
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Optional Subjects Section */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-purple-100">
          <button
            onClick={() => setOpenOptional(!openOptional)}
            className="w-full flex justify-between items-center p-6 bg-purple-50 hover:bg-purple-100 transition"
          >
            <div className="flex items-center gap-3">
              <Layers className="w-6 h-6" style={{ color: mainColor }} />
              <h2 className="text-2xl font-bold" style={{ color: mainColor }}>
                Optional Subjects
              </h2>
            </div>
            {openOptional ? (
              <ChevronDown className="w-5 h-5 text-purple-600" />
            ) : (
              <ChevronRight className="w-5 h-5 text-purple-600" />
            )}
          </button>

          {openOptional && (
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {optionalSubjects.map((opt, idx) => {
                const Icon = opt.icon;
                return (
                  <div
                    key={idx}
                    className="bg-gray-50 rounded-xl p-5 border border-gray-200 hover:border-purple-300 transition"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <Icon className="w-5 h-5" style={{ color: mainColor }} />
                      <Link
                        to={opt.path}
                        className="text-lg font-semibold hover:underline"
                        style={{ color: mainColor }}
                      >
                        {opt.name}
                      </Link>
                    </div>
                    {opt.coachings.length > 0 && (
                      <div className="mt-2 pl-6">
                        <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                          Recommended Coachings
                        </p>
                        <ul className="space-y-1">
                          {opt.coachings.map((coach, i) => (
                            <li key={i}>
                              <Link
                                to={`/coachings/${coach
                                  .toLowerCase()
                                  .replace(/ /g, "-")}`}
                                className="text-sm text-gray-700 hover:text-purple-600 transition"
                              >
                                {coach}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Call to Action */}
        {/* <div className="mt-16 text-center">
          <Link
            to="/mentors"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all hover:scale-105 shadow-md"
            style={{ backgroundColor: mainColor, color: "white" }}
          >
            Meet Our Mentors
            <Users className="w-4 h-4" />
          </Link>
        </div> */}
      </div>
    </div>
  );
};

export default Subjects;