import React, { useState, useEffect } from "react";
import { Sparkles, Star, ChevronLeft, ChevronRight, Loader2, User } from "lucide-react";
import api from "../services/api/client";

// Backend contract (matches the admin portal's testimonials CRUD):
// GET /testimonials?page=1&limit=50
// -> { success: true, data: [ { id, name, photoUrl } ] }
const normalizeTestimonial = (item) => ({
  id: item.id,
  name: item.authorName || "",
  photoUrl: item.authorImg || "",
});

const TestimonialsPage = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    let isMounted = true;

    const loadTestimonials = async () => {
      try {
        const response = await api.get("/cms/public/testimonials", { params: { page: 1, limit: 50 } });
        const items = Array.isArray(response?.data?.data) ? response.data.data : [];

        if (isMounted) {
          setTestimonials(items.map(normalizeTestimonial));
          setError("");
        }
      } catch (loadError) {
        console.error("Failed to load testimonials from backend:", loadError);
        if (isMounted) {
          setTestimonials([]);
          setError("Testimonials are being updated. Please check back in a moment.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadTestimonials();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) setCardsPerView(1);
      else setCardsPerView(3);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalSlides = Math.max(1, Math.ceil(testimonials.length / cardsPerView));

  useEffect(() => {
    if (testimonials.length === 0) return undefined;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
    }, 30000);
    return () => clearInterval(interval);
  }, [totalSlides, testimonials.length]);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % totalSlides);
  const prevSlide = () =>
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50
                 py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28
                 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16"
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-16 right-20 animate-pulse delay-300">
          <Sparkles className="w-8 h-8 text-purple-300 opacity-40" />
        </div>
        <div className="absolute bottom-20 left-16 animate-pulse delay-700">
          <Sparkles className="w-8 h-8 text-indigo-300 opacity-50" />
        </div>
        <div
          className="absolute top-10 left-10 w-64 h-64 
                     bg-gradient-to-br from-purple-200 to-indigo-200 
                     rounded-full opacity-10 blur-2xl animate-pulse"
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto fade-in">
        {/* Section Badge */}
        <div className="flex justify-center mb-6">
          <div
            className="inline-flex items-center gap-2 
                       bg-gradient-to-r from-purple-100 to-indigo-100 
                       px-6 py-3
                       rounded-full border border-purple-200 
                       shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
          >
            <Star className="w-5 h-5 text-purple-600 fill-current" />
            <span className="text-base font-semibold text-purple-700">
              Success Stories
            </span>
            <Star className="w-5 h-5 text-purple-600 fill-current" />
          </div>
        </div>

        {/* Heading */}
        <h2
          className="text-center 
                     text-4xl sm:text-5xl md:text-6xl 
                     font-bold 
                     mb-16
                     bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 
                     bg-clip-text text-transparent
                     leading-tight tracking-tight"
        >
          Our Testimonials
        </h2>

        {/* Slider */}
        {loading ? (
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-purple-100 bg-white/80 p-6 text-purple-700 shadow-sm max-w-md mx-auto">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="font-medium">Loading testimonials...</span>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-red-700 shadow-sm max-w-md mx-auto">
            {error}
          </div>
        ) : testimonials.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-center text-slate-600 shadow-sm max-w-md mx-auto">
            No testimonials to show yet.
          </div>
        ) : (
        <div className="relative max-w-7xl mx-auto">
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20
                       w-12 h-12 bg-white hover:bg-purple-50
                       rounded-full shadow-xl hover:shadow-2xl
                       flex items-center justify-center
                       transition-all duration-300 hover:scale-125 hover:-translate-y-1
                       border-2 border-purple-200 hover:border-purple-400
                       active:scale-95"
          >
            <ChevronLeft className="w-6 h-6 text-purple-600" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20
                       w-12 h-12 bg-white hover:bg-purple-50
                       rounded-full shadow-xl hover:shadow-2xl
                       flex items-center justify-center
                       transition-all duration-300 hover:scale-125 hover:-translate-y-1
                       border-2 border-purple-200 hover:border-purple-400
                       active:scale-95"
          >
            <ChevronRight className="w-6 h-6 text-purple-600" />
          </button>

          <div className="overflow-hidden mx-8 sm:mx-16 lg:mx-20">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0 px-2">
                  <div
                    className={`grid gap-6 lg:gap-8 ${
                      cardsPerView === 1
                        ? "grid-cols-1"
                        : "grid-cols-1 lg:grid-cols-3"
                    } place-items-center`}
                  >
                    {testimonials
                      .slice(
                        slideIndex * cardsPerView,
                        (slideIndex + 1) * cardsPerView
                      )
                      .map((testimonial) => (
                        <div
                          key={testimonial.id}
                          className="group relative overflow-hidden
                                     bg-white hover:bg-gradient-to-br hover:from-white hover:to-purple-50
                                     rounded-2xl lg:rounded-3xl
                                     shadow-lg hover:shadow-2xl
                                     p-4 sm:p-6
                                     text-center
                                     transition-all duration-500 hover:scale-105 hover:-translate-y-2
                                     backdrop-blur-sm cursor-pointer
                                     aspect-square flex flex-col justify-center
                                     w-full max-w-sm mx-auto lg:max-w-none
                                     min-h-[380px] sm:min-h-[420px] lg:min-h-[460px]"
                        >
                          <div className="flex flex-col items-center justify-center h-full">
                            <div className="relative mb-6">
                              {testimonial.photoUrl ? (
                                <img
                                  src={testimonial.photoUrl}
                                  alt={testimonial.name || "Student testimonial"}
                                  className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80
                                             object-contain rounded-2xl
                                             shadow-md hover:shadow-xl transition-transform duration-500 
                                             group-hover:scale-110"
                                />
                              ) : (
                                <div
                                  className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80
                                             flex items-center justify-center rounded-2xl
                                             bg-gradient-to-br from-purple-100 to-indigo-100
                                             shadow-md"
                                >
                                  <User className="w-20 h-20 text-purple-400" />
                                </div>
                              )}
                            </div>

                            {testimonial.name && (
                              <h4 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-800 italic">
                                {testimonial.name}
                              </h4>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center mt-8 gap-3">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-purple-600 scale-125 shadow-lg"
                    : "bg-purple-200 hover:bg-purple-400 hover:scale-110"
                }`}
              />
            ))}
          </div>
        </div>
        )}

        <div className="text-center mt-16">
          <p
            className="text-gray-600 
                       text-lg sm:text-xl md:text-2xl
                       font-medium leading-relaxed
                       max-w-2xl mx-auto"
          >
            Enroll now to experience the{" "}
            <span className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              POWER OF RIGHT MENTORSHIP
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsPage;

// import React, { useState, useEffect } from "react";
// import { Star, ChevronLeft, ChevronRight, Loader2, User } from "lucide-react";
// import api from "../services/api/client";

// /* =========================================================================
//    Shared with HeroSection.jsx — keep these in sync (or better, move them
//    into a single components/ui module both files import from).
//    ========================================================================= */
// const cardSurface =
//   "rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]";
// const cardHover =
//   "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_24px_48px_-28px_rgba(79,70,229,0.35)]";
// const focusRing =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white";

// function Eyebrow({ children }) {
//   return (
//     <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-indigo-700 ring-1 ring-inset ring-indigo-100">
//       {children}
//     </span>
//   );
// }

// function IconButton({ children, ...props }) {
//   return (
//     <button
//       className={`flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-indigo-600 shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50 active:scale-95 ${focusRing}`}
//       {...props}
//     >
//       {children}
//     </button>
//   );
// }

// // Backend contract (matches the admin portal's testimonials CRUD):
// // GET /cms/public/testimonials?page=1&limit=50
// // -> { success: true, data: [ { id, authorName, authorImg } ] }
// const normalizeTestimonial = (item) => ({
//   id: item.id,
//   name: item.authorName || "",
//   photoUrl: item.authorImg || "",
// });

// const TestimonialsPage = () => {
//   const [testimonials, setTestimonials] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [cardsPerView, setCardsPerView] = useState(3);

//   useEffect(() => {
//     let isMounted = true;

//     const loadTestimonials = async () => {
//       try {
//         const response = await api.get("/cms/public/testimonials", { params: { page: 1, limit: 50 } });
//         const items = Array.isArray(response?.data?.data) ? response.data.data : [];

//         if (isMounted) {
//           setTestimonials(items.map(normalizeTestimonial));
//           setError("");
//         }
//       } catch (loadError) {
//         console.error("Failed to load testimonials from backend:", loadError);
//         if (isMounted) {
//           setTestimonials([]);
//           setError("Testimonials are being updated. Please check back in a moment.");
//         }
//       } finally {
//         if (isMounted) setLoading(false);
//       }
//     };

//     loadTestimonials();

//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 1024) setCardsPerView(1);
//       else setCardsPerView(3);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const totalSlides = Math.max(1, Math.ceil(testimonials.length / cardsPerView));

//   useEffect(() => {
//     if (testimonials.length === 0) return undefined;
//     const interval = setInterval(() => {
//       setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
//     }, 30000);
//     return () => clearInterval(interval);
//   }, [totalSlides, testimonials.length]);

//   const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % totalSlides);
//   const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);

//   return (
//     <section className="relative bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:px-8">
//       <div className="relative mx-auto max-w-7xl">
//         <div className="flex flex-col items-center text-center">
//           <Eyebrow>Success stories</Eyebrow>
//           <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
//             Our Testimonials
//           </h2>
//         </div>

//         {/* Slider */}
//         <div className="mt-12">
//           {loading ? (
//             <div className={`mx-auto flex max-w-md items-center justify-center gap-3 ${cardSurface} p-6 text-indigo-700`}>
//               <Loader2 className="h-5 w-5 animate-spin" />
//               <span className="font-medium">Loading testimonials…</span>
//             </div>
//           ) : error ? (
//             <div className="mx-auto max-w-md rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-center text-rose-700">
//               {error}
//             </div>
//           ) : testimonials.length === 0 ? (
//             <div className={`mx-auto max-w-md ${cardSurface} px-5 py-4 text-center text-slate-500`}>
//               No testimonials to show yet.
//             </div>
//           ) : (
//             <div className="relative">
//               <IconButton onClick={prevSlide} aria-label="Previous testimonials" className="absolute left-0 top-1/2 z-20 -translate-y-1/2 sm:-left-2">
//                 <ChevronLeft className="h-5 w-5" />
//               </IconButton>

//               <IconButton onClick={nextSlide} aria-label="Next testimonials" className="absolute right-0 top-1/2 z-20 -translate-y-1/2 sm:-right-2">
//                 <ChevronRight className="h-5 w-5" />
//               </IconButton>

//               <div className="mx-10 overflow-hidden sm:mx-14 lg:mx-16">
//                 <div
//                   className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
//                   style={{ transform: `translateX(-${currentIndex * 100}%)` }}
//                 >
//                   {Array.from({ length: totalSlides }).map((_, slideIndex) => (
//                     <div key={slideIndex} className="w-full flex-shrink-0 px-2">
//                       <div
//                         className={`grid gap-6 lg:gap-8 ${
//                           cardsPerView === 1 ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-3"
//                         } place-items-center`}
//                       >
//                         {testimonials
//                           .slice(slideIndex * cardsPerView, (slideIndex + 1) * cardsPerView)
//                           .map((testimonial) => (
//                             <div
//                               key={testimonial.id}
//                               className={`group flex w-full max-w-sm flex-col items-center justify-center ${cardSurface} ${cardHover} min-h-[380px] p-6 text-center sm:min-h-[420px] lg:max-w-none lg:min-h-[440px]`}
//                             >
//                               {testimonial.photoUrl ? (
//                                 <img
//                                   src={testimonial.photoUrl}
//                                   alt={testimonial.name || "Student testimonial"}
//                                   className="h-56 w-56 rounded-xl object-cover shadow-sm transition-transform duration-300 group-hover:scale-[1.03] sm:h-64 sm:w-64 lg:h-72 lg:w-72"
//                                 />
//                               ) : (
//                                 <div className="flex h-56 w-56 items-center justify-center rounded-xl bg-indigo-50 sm:h-64 sm:w-64 lg:h-72 lg:w-72">
//                                   <User className="h-16 w-16 text-indigo-300" />
//                                 </div>
//                               )}

//                               {testimonial.name && (
//                                 <h4 className="mt-6 text-xl font-semibold text-slate-800 sm:text-2xl">
//                                   {testimonial.name}
//                                 </h4>
//                               )}
//                             </div>
//                           ))}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               <div className="mt-8 flex justify-center gap-2.5">
//                 {Array.from({ length: totalSlides }).map((_, index) => (
//                   <button
//                     key={index}
//                     onClick={() => setCurrentIndex(index)}
//                     aria-label={`Go to slide ${index + 1}`}
//                     aria-current={index === currentIndex ? "true" : undefined}
//                     className={`h-2.5 rounded-full transition-all duration-300 ${focusRing} ${
//                       index === currentIndex ? "w-6 bg-indigo-600" : "w-2.5 bg-indigo-200 hover:bg-indigo-300"
//                     }`}
//                   />
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>

//         <p className="mx-auto mt-16 max-w-2xl text-center text-lg leading-relaxed text-slate-600 sm:text-xl">
//           Enroll now to experience the{" "}
//           <span className="font-semibold text-indigo-700">power of right mentorship</span>.
//         </p>
//       </div>
//     </section>
//   );
// };

// export default TestimonialsPage;
