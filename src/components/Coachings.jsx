import React from "react";
import { Link } from "react-router-dom";

const coachingCategories = [
  { text: "Vajiram and Ravi", path: "/coachings/vajiram-and-ravi" },
  { text: "Dristi", path: "/coachings/dristi" },
  { text: "Next IAS", path: "/coachings/next-ias" },
  { text: "Vision IAS", path: "/coachings/vision-ias" },
  { text: "SRIRAM IAS", path: "/coachings/sriram-ias" },
  { text: "Unacademy online + offline", path: "/coachings/unacademy" },
  { text: "PW Only IAS", path: "/coachings/pw-only-ias" },
  { text: "Saarthi IAS", path: "/coachings/saarthi-ias" },
  { text: "Shankar IAS", path: "/coachings/shankar-ias" },
  { text: "Forum IAS", path: "/coachings/forum-ias" },
  { text: "Lukman IAS", path: "/coachings/lukman-ias" },
  { text: "Vajirao and Reddy IAS Institute", path: "/coachings/vajirao-reddy" },
  { text: "Subhra Ranjan IAS", path: "/coachings/subhra-ranjan" },
];

const Coachings = () => {
  const mainColor = "#9929EA";

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1
          className="text-3xl md:text-4xl font-bold text-center mb-2"
          style={{ color: mainColor }}
        >
          Our Coachings
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Explore top-rated IAS coaching institutes across India.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coachingCategories.map((coaching, idx) => (
            <Link
              key={idx}
              to={coaching.path}
              className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300
                         overflow-hidden border border-purple-100 hover:border-purple-300
                         transform hover:-translate-y-1"
            >
              <div className="p-5">
                <h2
                  className="text-xl font-semibold group-hover:text-purple-600 transition-colors"
                  style={{ color: mainColor }}
                >
                  {coaching.text}
                </h2>
                <div className="mt-2 flex justify-between items-center">
                  <span className="text-sm text-purple-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    View details →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Coachings;