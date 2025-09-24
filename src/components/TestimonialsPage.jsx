import React from "react";
import img1 from '../assets/img1.jpg';
import img2 from '../assets/img2.jpg';

const testimonials = [
  {
    name: "Student A",
    photo: img1,
    feedback:
      "This program changed my preparation strategy and boosted my confidence!",
  },
  {
    name: "Student B",
    photo: img2,
    feedback:
      "Amazing mentorship and personalized guidance for UPSC Mains. Highly recommended!",
  },
  {
    name: "Student C",
    photo: img1,
    feedback:
      "Best decision I ever made for my preparation. Structured approach helped me a lot!",
  },
  {
    name: "Student D",
    photo: img2,
    feedback:
      "The disciplined environment and teamwork kept me motivated throughout my journey.",
  },
  {
    name: "Student E",
    photo: img1,
    feedback:
      "The mentorship and structured training made my preparation very efficient and focused.",
  },
  {
    name: "Student F",
    photo: img2,
    feedback:
      "Great support and guidance throughout. The strategies taught really helped in scoring high.",
  },
];

const TestimonialsPage = () => {
  const mainColor = "#9929EA";
  const cardBg = "#F7F0FF"; // light variant for cards

  return (
    <section className="bg-white min-h-screen py-12 sm:py-16 px-4 sm:px-6 lg:px-12">
      {/* Heading */}
      <h2
        className="text-center text-2xl sm:text-3xl md:text-4xl font-bold mb-10 sm:mb-12"
        style={{ color: mainColor }}
      >
        Our Testimonials
      </h2>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
        {testimonials.map((t, idx) => (
          <div
            key={idx}
            className="p-4 sm:p-6 rounded-2xl shadow-md hover:shadow-xl transition transform hover:scale-105 cursor-pointer"
            style={{ backgroundColor: cardBg }}
          >
            <img
              src={t.photo}
              alt={t.name}
              className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full border-4 border-transparent hover:border-purple-400 mb-4 object-cover transition-all"
            />
            <p className="text-gray-700 italic text-center mb-4 text-sm sm:text-base md:text-lg">
              "{t.feedback}"
            </p>
            <h4
              className="text-center font-semibold text-sm sm:text-base md:text-lg"
              style={{ color: mainColor }}
            >
              - {t.name}
            </h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsPage;
