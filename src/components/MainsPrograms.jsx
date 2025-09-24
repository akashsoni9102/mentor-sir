import React from "react";
import EnrollButton from "./EnrollButton"; // Adjust the path if needed

const MainsPrograms = () => {
  const mainColor = "#9929EA"; // Primary color
  const hoverColor = "#B454FF"; // Slightly lighter for hover

  const programs = [
    {
      title: "Mains Training Program 1",
      description:
        "A comprehensive program designed to strengthen your preparation with expert mentorship and structured study plans.",
    },
    {
      title: "Mains Training Program 2",
      description:
        "Advanced mentorship program focusing on answer writing, time management, and personalized guidance.",
    },
  ];

  return (
    <section className="bg-white min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      {/* Heading */}
      <h2
        className="text-3xl sm:text-4xl md:text-5xl font-bold text-center"
        style={{ color: mainColor }}
      >
        Mains Training Programs
      </h2>

      {/* Program Cards */}
      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 max-w-6xl mx-auto mt-10">
        {programs.map((program, idx) => (
          <div
            key={idx}
            className="bg-white shadow-lg rounded-2xl p-6 sm:p-8 text-center transition transform hover:scale-105"
          >
            <h3
              className="text-2xl font-semibold mb-4"
              style={{ color: mainColor }}
            >
              {program.title}
            </h3>
            <p className="text-gray-600 mb-6">{program.description}</p>

            {/* Enroll button */}
            <EnrollButton title={program.title} amount={1000000} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default MainsPrograms;
