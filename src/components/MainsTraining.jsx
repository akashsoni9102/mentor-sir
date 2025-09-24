import React from "react";
import randompdf from "../assets/randompdf.pdf";

const trainings = [
  "Mentorship",
  "Answer Writing",
  "Strategy",
  "Teamwork",
  "Enforced Discipline",
  "Revision",
];

const MainsTraining = () => {
  const mainColor = "#9929EA";
  const hoverColor = "#B454FF";

  return (
    <section className="bg-white py-12 sm:py-16 px-4 sm:px-8">
      {/* Heading */}
      <h3
        className="text-center text-2xl sm:text-3xl md:text-4xl font-bold mb-8"
        style={{ color: mainColor }}
      >
        We Train You
      </h3>

      {/* Training Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
        {trainings.map((item, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-md p-3 sm:p-4 text-center font-semibold text-sm sm:text-base transition transform hover:scale-105"
            style={{ color: mainColor }}
          >
            {item}
          </div>
        ))}
      </div>

      {/* Description */}
      <p className="text-center mt-6 text-gray-600 text-sm sm:text-base md:text-lg">
        This is the{" "}
        <span className="font-bold" style={{ color: mainColor }}>
          MASTER
        </span>{" "}
        plan to make you Mains Ready
      </p>

      {/* Download Button */}
      <div className="flex justify-center mt-6">
        <a
          href={randompdf}
          download="MainsTrainingBrochure.pdf"
          className="px-6 py-3 rounded-full font-semibold text-white shadow-lg transition transform hover:scale-105"
          style={{ backgroundColor: mainColor }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = hoverColor)}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = mainColor)}
        >
          Download
        </a>
      </div>
    </section>
  );
};

export default MainsTraining;
