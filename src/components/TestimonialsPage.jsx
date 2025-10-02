import React, { useState, useEffect } from "react";
import { Sparkles, Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import img1 from '../assets/img1.jpg';
import img2 from '../assets/img2.jpg';

const testimonials = [
  {
    name: "Arjun Sharma",
    photo: img1,
    feedback:
      "This program changed my preparation strategy and boosted my confidence! The structured approach and personalized mentorship made all the difference.",
    rank: "AIR 45",
    year: "2023"
  },
  {
    name: "Priya Patel",
    photo: img2,
    feedback:
      "Amazing mentorship and personalized guidance for UPSC Mains. The answer writing sessions were incredibly helpful. Highly recommended!",
    rank: "AIR 78",
    year: "2023"
  },
  {
    name: "Rohit Kumar",
    photo: img1,
    feedback:
      "Best decision I ever made for my preparation. The structured approach and disciplined environment helped me achieve my dream.",
    rank: "AIR 156",
    year: "2022"
  },
  {
    name: "Sneha Gupta",
    photo: img2,
    feedback:
      "The disciplined environment and teamwork kept me motivated throughout my journey. The mentors were always available for guidance.",
    rank: "AIR 203",
    year: "2022"
  },
  {
    name: "Vikash Singh",
    photo: img1,
    feedback:
      "The mentorship and structured training made my preparation very efficient and focused. Every session was valuable and result-oriented.",
    rank: "AIR 89",
    year: "2023"
  },
  {
    name: "Anita Rao",
    photo: img2,
    feedback:
      "Great support and guidance throughout. The strategies taught really helped in scoring high marks in Mains and clearing the interview.",
    rank: "AIR 134",
    year: "2022"
  },
];

const TestimonialsPage = () => {
  const mainColor = "#9929EA";
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  
  // Handle responsive cards per view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setCardsPerView(1); // Show 1 card on mobile/tablet
      } else {
        setCardsPerView(3); // Show 3 cards on desktop
      }
    };

    handleResize(); // Set initial value
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalSlides = Math.ceil(testimonials.length / cardsPerView);

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [totalSlides]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalSlides) % totalSlides);
  };

  const getCurrentTestimonials = () => {
    const startIndex = currentIndex * cardsPerView;
    return testimonials.slice(startIndex, startIndex + cardsPerView);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50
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
              Success Stories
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
        Our Testimonials
      </h2>

      {/* Testimonials Slider */}
      <div className="relative max-w-7xl mx-auto">
        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20
                     w-12 h-12 sm:w-14 sm:h-14 bg-white hover:bg-purple-50
                     rounded-full shadow-xl hover:shadow-2xl
                     flex items-center justify-center
                     transition-all duration-300 hover:scale-125 hover:-translate-y-1
                     border-2 border-purple-200 hover:border-purple-400
                     active:scale-95 active:duration-75 hover-smooth"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 transition-transform duration-300 group-hover:scale-110" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20
                     w-12 h-12 sm:w-14 sm:h-14 bg-white hover:bg-purple-50
                     rounded-full shadow-xl hover:shadow-2xl
                     flex items-center justify-center
                     transition-all duration-300 hover:scale-125 hover:-translate-y-1
                     border-2 border-purple-200 hover:border-purple-400
                     active:scale-95 active:duration-75 hover-smooth"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 transition-transform duration-300 group-hover:scale-110" />
        </button>

        {/* Slider Container */}
        <div className="overflow-hidden mx-8 sm:mx-16 lg:mx-20">
          <div 
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {Array.from({ length: totalSlides }).map((_, slideIndex) => (
              <div key={slideIndex} className="w-full flex-shrink-0 px-2">
                <div className={`grid gap-6 lg:gap-8 ${cardsPerView === 1 ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3'} place-items-center`}>
                  {testimonials
                    .slice(slideIndex * cardsPerView, (slideIndex + 1) * cardsPerView)
                    .map((testimonial, idx) => (
                      <div
                        key={`${slideIndex}-${idx}`}
                        className="group relative overflow-hidden
                                  bg-white hover:bg-gradient-to-br hover:from-white hover:to-purple-50
                                  rounded-2xl lg:rounded-3xl
                                  shadow-lg hover:shadow-2xl
                                  p-6 sm:p-8
                                  text-center
                                  transition-all duration-500 hover:scale-105 hover:-translate-y-2
                                  border border-gray-100 hover:border-purple-200
                                  backdrop-blur-sm cursor-pointer
                                  aspect-square flex flex-col justify-between
                                  w-full max-w-sm mx-auto lg:max-w-none
                                  min-h-[320px] sm:min-h-[360px] lg:min-h-[400px]"
                      >
                        {/* Card shine effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                                       -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        
                        {/* Quote icon decoration */}
                        <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                          <Quote className="w-6 h-6 text-purple-400" />
                        </div>

                        {/* Top Section - Profile Image */}
                        <div className="flex-shrink-0">
                          <div className="relative inline-block mb-4">
                            <img
                              src={testimonial.photo}
                              alt={testimonial.name}
                              className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24
                                       mx-auto rounded-full object-cover 
                                       border-2 border-purple-400
                                       shadow-lg group-hover:shadow-xl
                                       transition-all duration-300 group-hover:scale-110
                                       ring-2 ring-purple-100 group-hover:ring-purple-200"
                            />
                            {/* Gradient ring effect */}
                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 to-indigo-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                          </div>
                        </div>

                        {/* Middle Section - Content */}
                        <div className="flex-1 flex flex-col justify-center space-y-4">
                          {/* Feedback */}
                          <p className="text-gray-700 italic leading-relaxed
                                       text-sm sm:text-base
                                       line-clamp-3 sm:line-clamp-4">
                            "{testimonial.feedback}"
                          </p>
                          
                          {/* Name */}
                          <h4 className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent
                                       text-base sm:text-lg lg:text-xl
                                       leading-tight tracking-tight">
                            {testimonial.name}
            </h4>
                        </div>

                        {/* Bottom Section - Rank Badge */}
                        <div className="flex-shrink-0 mt-4">
                          <div className="inline-flex items-center gap-2 
                                         bg-gradient-to-r from-green-100 to-emerald-100 
                                         px-3 py-1.5
                                         rounded-full border border-green-200 
                                         shadow-sm group-hover:shadow-md transition-all duration-300">
                            <Star className="w-4 h-4 text-green-600 fill-current" />
                            <span className="text-sm font-semibold text-green-700">
                              {testimonial.rank} - {testimonial.year}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center mt-8 gap-3">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-purple-600 scale-125 shadow-lg'
                  : 'bg-purple-200 hover:bg-purple-400 hover:scale-110'
              }`}
            />
          ))}
        </div>
      </div>

        {/* Enhanced Description */}
        <div className="text-center mt-16">
          <p className="text-gray-600 
                       text-lg sm:text-xl md:text-2xl
                       font-medium leading-relaxed
                       max-w-2xl mx-auto">
            Join the ranks of{" "}
            <span className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              SUCCESSFUL
            </span>{" "}
            <br className="hidden sm:block" />
            candidates who achieved their dreams with us
          </p>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsPage;
