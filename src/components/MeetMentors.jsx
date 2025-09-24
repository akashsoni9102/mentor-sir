import React from "react";
import img1 from '../assets/img1.jpg';
import img2 from '../assets/img2.jpg';

const mentors = [
  { name: "Mentor 1", photo: img1 },
  { name: "Mentor 2", photo: img2 },
  { name: "Mentor 3", photo: img1 },
  { name: "Mentor 4", photo: img2 },
];

const MeetMentors = () => {
  const mainColor = "#9929EA";
  const cardBg = "#F7F0FF"; // light variant of main color
  const hoverColor = "#B454FF";

  return (
    <section className="min-h-screen py-16 px-4 sm:px-8 lg:px-16 bg-white">
      {/* Heading */}
      <h3
        className="text-center text-2xl sm:text-3xl md:text-4xl font-bold mb-12"
        style={{ color: mainColor }}
      >
        Meet Your Mentors
      </h3>

      {/* Mentors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {mentors.map((mentor, idx) => (
          <div
            key={idx}
            className="rounded-2xl shadow-md p-6 sm:p-8 text-center transition transform hover:scale-105 hover:shadow-xl cursor-pointer"
            style={{ backgroundColor: cardBg }}
          >
            <img
              src={mentor.photo}
              alt={mentor.name}
              className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mx-auto rounded-full mb-4 object-cover border-2 border-transparent transition-all hover:border-purple-400"
            />
            <h4
              className="font-semibold text-base sm:text-lg md:text-xl"
              style={{ color: mainColor }}
            >
              {mentor.name}
            </h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MeetMentors;
