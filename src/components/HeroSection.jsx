// import React, { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   Star,
//   ArrowRight,
//   PhoneCall,
//   Instagram,
//   Youtube,
//   Mail,
//   Send,
//   BookOpen,
//   // comparison table icons
//   FileText,
//   MessageCircle,
//   Newspaper,
//   ListChecks,
//   Bookmark,
//   IndianRupee,
//   CheckCircle2,
//   GraduationCap,
//   BriefcaseBusiness,
//   BadgeCheck,
//   ThumbsUp,
//   Building2,
// } from "lucide-react";
// // eslint-disable-next-line no-unused-vars
// import { motion } from "framer-motion";

// import studentJourneyImage from "../assets/students-image.png";
// import mentorJourneyImage from "../assets/mentorship-image.png";
// import MainsPrograms from "./MainsPrograms";

// import indianMap from "../assets/stuff/indianmap.png";
// import api from "../services/api/client";
// import {
//   Button,
//   Card,
//   CardSkeleton,
//   SectionHeading,
// } from "./SectionPrimitives";

// /* =========================================================================
//    SHARED HELPERS
//    ========================================================================= */

// const prefersReducedMotion = () =>
//   typeof window !== "undefined" &&
//   typeof window.matchMedia === "function" &&
//   window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// /* =========================================================================
//    ADMIN-PORTAL DATA LAYER
//    Every section that shows mentors, programs, or testimonials pulls from
//    here — nothing in this file is hardcoded content.
//    ========================================================================= */

// const ADMIN_API_BASE = "/api";

// function useAdminCollection(path) {
//   const [state, setState] = useState({ data: [], loading: true, error: null });

//   useEffect(() => {
//     let cancelled = false;
//     setState((prev) => ({ ...prev, loading: true, error: null }));

//     fetch(`${ADMIN_API_BASE}${path}`)
//       .then((res) => {
//         if (!res.ok) throw new Error(`Failed to load ${path}`);
//         return res.json();
//       })
//       .then((payload) => {
//         if (cancelled) return;
//         const list = Array.isArray(payload) ? payload : payload?.results || [];
//         setState({ data: list, loading: false, error: null });
//       })
//       .catch((error) => {
//         if (cancelled) return;
//         setState({ data: [], loading: false, error });
//       });

//     return () => {
//       cancelled = true;
//     };
//   }, [path]);

//   return state;
// }

// /* =========================================================================
//    HERO — JOURNEY SLIDER
//    ========================================================================= */

// const journeySlides = [
//   {
//     eyebrow: "For students",
//     title: "Find the Right Mentor. Build Your Future.",
//     description:
//       "Connect with experienced mentors, get personalized guidance, and accelerate your preparation with a structured mentorship experience.",
//     benefits: [
//       "Personalized guidance",
//       "Clear, focused preparation",
//       "Learn from proven experts",
//     ],
//     cta: "Find a Mentor",
//     image: studentJourneyImage,
//     // Subject sits right of centre; keep the person + laptop in frame.
//     imageClass: "object-[60%_40%]",
//     icon: GraduationCap,
//     action: "mentors",
//   },
//   {
//     eyebrow: "For mentors",
//     title: "Share Your Expertise. Inspire the Next Generation.",
//     description:
//       "Join our mentor community, help ambitious students achieve their goals, and turn your expertise into meaningful impact.",
//     benefits: [
//       "Build your professional presence",
//       "Guide ambitious learners",
//       "Create meaningful impact",
//     ],
//     cta: "Become a Mentor",
//     image: mentorJourneyImage,
//     // This artwork has its headline baked in near the top, so anchor to the top
//     // instead of cropping it in half.
//     imageClass: "object-top",
//     icon: BriefcaseBusiness,
//     action: "mentor-register",
//   },
// ];

// function JourneySlide({ slide, active }) {
//   const Icon = slide.icon;
//   const arrow = (
//     <ArrowRight
//       className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
//       aria-hidden="true"
//     />
//   );
//   const cta =
//     slide.action === "mentors" ? (
//       <Button as={Link} to="/mentors" className="group w-full sm:w-auto">
//         {slide.cta}
//         {arrow}
//       </Button>
//     ) : (
//       <Button
//         as="button"
//         type="button"
//         onClick={() =>
//           window.dispatchEvent(
//             new CustomEvent("openMentorRegisterModal", {
//               detail: { role: "mentor", mode: "register" },
//             }),
//           )
//         }
//         className="group w-full sm:w-auto"
//       >
//         {slide.cta}
//         {arrow}
//       </Button>
//     );

//   return (
//     <article
//       className="flex w-full shrink-0 flex-col bg-white md:min-h-[26rem] md:flex-row"
//       aria-hidden={!active}
//       // React 19: removes the off-screen slide's links/buttons from tab order.
//       inert={!active}
//     >
//       <div className="flex flex-col justify-center px-5 py-8 sm:p-8 md:basis-1/2 lg:p-12">
//         <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-indigo-700 sm:text-sm">
//           <Icon className="h-4 w-4" aria-hidden="true" />
//           {slide.eyebrow}
//         </div>
//         <h2 className="mt-3 max-w-xl text-balance font-serif text-[1.75rem] font-semibold leading-[1.15] tracking-tight text-slate-900 min-[400px]:text-3xl sm:mt-4 sm:text-4xl lg:text-[2.5rem]">
//           {slide.title}
//         </h2>
//         <p className="mt-3 max-w-xl text-pretty text-[15px] leading-7 text-slate-600 sm:mt-4 sm:text-lg">
//           {slide.description}
//         </p>
//         <ul className="mt-5 grid gap-2.5 text-sm font-medium text-slate-700 sm:mt-6 sm:gap-3 sm:text-base">
//           {slide.benefits.map((benefit) => (
//             <li key={benefit} className="flex items-start gap-3">
//               <CheckCircle2
//                 className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600"
//                 aria-hidden="true"
//               />
//               {benefit}
//             </li>
//           ))}
//         </ul>
//         <div className="mt-6 sm:mt-7">{cta}</div>
//       </div>

//       {/* Fills whatever height the tallest slide sets, so no empty band under the
//           shorter slide's image on phones. */}
//       <div className="relative min-h-60 w-full flex-1 overflow-hidden bg-slate-100 sm:min-h-72 md:min-h-0 md:flex-none md:basis-1/2">
//         <img
//           src={slide.image}
//           alt=""
//           loading={slide.action === "mentors" ? "eager" : "lazy"}
//           decoding="async"
//           className={`absolute inset-0 h-full w-full object-cover ${slide.imageClass}`}
//         />
//       </div>
//     </article>
//   );
// }

// function JourneySlider() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);

//   useEffect(() => {
//     if (isPaused || prefersReducedMotion()) return undefined;
//     const timer = setInterval(() => {
//       setActiveIndex(
//         (currentIndex) => (currentIndex + 1) % journeySlides.length,
//       );
//     }, 5000);
//     return () => clearInterval(timer);
//   }, [isPaused]);

//   return (
//     <section
//       className="w-full border-b border-slate-200 bg-slate-50 px-3 pb-6 pt-4 sm:px-6 sm:pb-10 sm:pt-10 lg:px-10 lg:pb-12"
//       aria-label="MentorSir journeys"
//       onMouseEnter={() => setIsPaused(true)}
//       onMouseLeave={() => setIsPaused(false)}
//       onFocusCapture={() => setIsPaused(true)}
//       onBlurCapture={(event) => {
//         if (!event.currentTarget.contains(event.relatedTarget))
//           setIsPaused(false);
//       }}
//       onTouchStart={() => setIsPaused(true)}
//     >
//       <div className="mx-auto w-full max-w-[1440px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//         <div className="overflow-hidden">
//           <div
//             className="flex will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
//             style={{ transform: `translate3d(-${activeIndex * 100}%,0,0)` }}
//           >
//             {journeySlides.map((slide, index) => (
//               <JourneySlide
//                 key={slide.eyebrow}
//                 slide={slide}
//                 active={index === activeIndex}
//               />
//             ))}
//           </div>
//         </div>
//         <div
//           className="grid grid-cols-2 border-t border-slate-200 bg-white"
//           role="group"
//           aria-label="Journey slides"
//         >
//           {journeySlides.map((slide, index) => (
//             <button
//               key={slide.eyebrow}
//               type="button"
//               onClick={() => setActiveIndex(index)}
//               aria-label={`Show ${slide.eyebrow.toLowerCase()}`}
//               aria-current={activeIndex === index ? "true" : undefined}
//               className={`min-h-12 cursor-pointer border-r border-slate-200 px-3 py-3 text-xs font-semibold tracking-wide transition-colors duration-200 last:border-r-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400 sm:text-sm ${
//                 activeIndex === index
//                   ? "bg-indigo-600 text-white"
//                   : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"
//               }`}
//             >
//               {slide.eyebrow}
//             </button>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* =========================================================================
//    IMPACT
//    ========================================================================= */

// const AnimatedCounter = ({ target, label, suffix, index = 0 }) => {
//   const [count, setCount] = useState(0);
//   const [isVisible, setIsVisible] = useState(false);
//   const ref = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) setIsVisible(true);
//       },
//       { threshold: 0.3 },
//     );
//     if (ref.current) observer.observe(ref.current);
//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     if (!isVisible) return undefined;
//     if (prefersReducedMotion()) {
//       setCount(target);
//       return undefined;
//     }
//     const duration = 1400;
//     const stepTime = 16;
//     const totalSteps = duration / stepTime;
//     const increment = target / totalSteps;
//     let current = 0;
//     const timer = setInterval(() => {
//       current += increment;
//       if (current >= target) {
//         setCount(target);
//         clearInterval(timer);
//       } else {
//         setCount(Math.floor(current));
//       }
//     }, stepTime);
//     return () => clearInterval(timer);
//   }, [isVisible, target]);

//   return (
//     <motion.div
//       ref={ref}
//       initial={{ opacity: 0, y: 16 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.4, delay: index * 0.1 }}
//       className="flex flex-col items-center text-center"
//       // Announce the final figure once, not every animation frame.
//       role="group"
//       aria-label={`${target.toLocaleString("en-IN")}${suffix} ${label}`}
//     >
//       <div
//         className="text-[1.65rem] font-bold tabular-nums tracking-tight text-slate-900 min-[400px]:text-3xl sm:text-5xl"
//         aria-hidden="true"
//       >
//         {count.toLocaleString("en-IN")}
//         {suffix}
//       </div>
//       <div
//         className="mt-1 text-[11px] font-medium leading-tight text-slate-600 min-[400px]:text-xs sm:mt-1.5 sm:text-sm"
//         aria-hidden="true"
//       >
//         {label}
//       </div>
//     </motion.div>
//   );
// };

// function ImpactSection() {
//   const stats = [
//     { target: 2500, suffix: "+", label: "Students" },
//     { target: 2000, suffix: "+", label: "Sessions Completed" },
//     { target: 500, suffix: "+", label: "Mentors" },
//   ];

//   return (
//     <section
//       className="bg-slate-50 px-4 py-10 sm:px-6 sm:py-16"
//       aria-labelledby="impact-title"
//     >
//       <h2 id="impact-title" className="sr-only">
//         MentorSir impact
//       </h2>
//       {/* Three columns at every width — short labels keep this readable at 320px. */}
//       <div className="mx-auto grid max-w-4xl grid-cols-3 divide-x divide-slate-300">
//         {stats.map((stat, i) => (
//           <div key={stat.label} className="px-1.5 min-[400px]:px-3 sm:px-6">
//             <AnimatedCounter index={i} {...stat} />
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// /* =========================================================================
//    MEET MENTORS
//    Homepage rules (per product spec):
//      - 3 cards per row on desktop, 2 on tablet, 1 on mobile.
//      - 9 mentors max (3 rows of 3).
//      - "Load More Mentors" links to the full /mentors page.
//    ========================================================================= */

// const HOMEPAGE_MENTOR_LIMIT = 9;

// // Maps a record from `/mentors/public` into the shape MentorCard expects.
// function normalizeMentorPreview(mentor) {
//   const name =
//     mentor.name ||
//     [mentor.firstName, mentor.lastName].filter(Boolean).join(" ") ||
//     "Mentor";
//   const title =
//     [mentor.designation, mentor.organization].filter(Boolean).join(" · ") ||
//     mentor.qualification ||
//     "";

//   const expertise =
//     Array.isArray(mentor.expertise) && mentor.expertise.length > 0
//       ? mentor.expertise
//       : Array.isArray(mentor.languages) && mentor.languages.length > 0
//         ? mentor.languages
//         : [mentor.qualification, mentor.organization].filter(Boolean);

//   return {
//     id: mentor.id || mentor._id || name,
//     name,
//     photo: mentor.photo || mentor.profilePhotoUrl || null,
//     title,
//     expertise: expertise.filter(Boolean).slice(0, 3),
//     // Backend-driven only — never hardcoded/derived client-side.
//     isRecommendedByMentorSir: Boolean(mentor.isRecommendedByMentorSir),
//   };
// }

// // Profile photo with an initials fallback so a broken image never shifts layout.
// function MentorAvatar({ photo, name }) {
//   const [imgError, setImgError] = useState(false);
//   const initials = (name || "Mentor")
//     .split(" ")
//     .filter(Boolean)
//     .slice(0, 2)
//     .map((part) => part[0]?.toUpperCase())
//     .join("");

//   if (!photo || imgError) {
//     return (
//       <div className="flex h-full w-full items-center justify-center bg-indigo-100 text-2xl font-semibold text-indigo-600">
//         {initials || <GraduationCap className="h-9 w-9" aria-hidden="true" />}
//       </div>
//     );
//   }

//   return (
//     <img
//       src={photo}
//       alt={name}
//       loading="lazy"
//       decoding="async"
//       onError={() => setImgError(true)}
//       className="h-full w-full object-cover object-top transition-transform duration-300 motion-safe:group-hover:scale-105"
//     />
//   );
// }

// // Normal case on phones so the full label fits; uppercase badge on the photo from sm up.
// const recommendedBadgeClass =
//   "items-center gap-1 rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[11px] font-bold normal-case leading-tight tracking-normal text-indigo-700 sm:text-[10px] sm:uppercase sm:tracking-wide";

// // Phones (<sm): compact row — small photo beside the name, so nine mentors don't
// // become nine full-height photo blocks. sm and up: the vertical photo-on-top card.
// function MentorCard({ mentor }) {
//   const badgeContent = (
//     <>
//       <BadgeCheck
//         className="h-3 w-3 shrink-0 text-indigo-600"
//         aria-hidden="true"
//       />
//       <span>Recommended by MentorSir</span>
//     </>
//   );

//   return (
//     <Card interactive className="group flex h-full flex-col overflow-hidden">
//       <div className="flex items-start gap-4 p-4 pb-0 sm:block sm:p-0">
//         <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-indigo-50 sm:aspect-[4/3] sm:h-auto sm:w-full sm:rounded-none">
//           <MentorAvatar photo={mentor.photo} name={mentor.name} />

//           {mentor.isRecommendedByMentorSir && (
//             <span
//               className={`absolute left-3 top-3 hidden max-w-[calc(100%-1.5rem)] border-white/80 bg-white/95 shadow-sm backdrop-blur-sm sm:inline-flex ${recommendedBadgeClass}`}
//             >
//               {badgeContent}
//             </span>
//           )}
//         </div>

//         <div className="min-w-0 flex-1 sm:px-5 sm:pt-5">
//           <h3 className="break-words text-base font-semibold leading-snug text-slate-900">
//             {mentor.name}
//           </h3>
//           {mentor.title && (
//             <p className="mt-0.5 break-words text-sm text-slate-600">
//               {mentor.title}
//             </p>
//           )}
//           {mentor.isRecommendedByMentorSir && (
//             <span
//               className={`mt-2 inline-flex max-w-full sm:hidden ${recommendedBadgeClass}`}
//             >
//               {badgeContent}
//             </span>
//           )}
//         </div>
//       </div>

//       <div className="flex flex-1 flex-col px-4 pb-4 pt-3 sm:px-5 sm:pb-5 sm:pt-0">
//         {mentor.expertise.length > 0 && (
//           <ul className="space-y-1.5 sm:mt-3">
//             {mentor.expertise.map((point) => (
//               <li
//                 key={point}
//                 className="flex items-start gap-2 text-sm leading-snug text-slate-600"
//               >
//                 <span
//                   className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
//                   aria-hidden="true"
//                 />
//                 <span className="min-w-0 break-words">{point}</span>
//               </li>
//             ))}
//           </ul>
//         )}

//         <div className="mt-auto pt-4 sm:pt-5">
//           <Button
//             as={Link}
//             to={`/mentors/${mentor.id}`}
//             variant="primary"
//             size="md"
//             className="w-full"
//           >
//             Book 1:1
//           </Button>
//         </div>
//       </div>
//     </Card>
//   );
// }

// function MeetMentorsSection() {
//   const [mentors, setMentors] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [hasError, setHasError] = useState(false);

//   // Same admin-approved endpoint the "/mentors" page uses.
//   useEffect(() => {
//     let isMounted = true;

//     api
//       .get("/mentors/public")
//       .then((response) => {
//         if (!isMounted) return;
//         const items = Array.isArray(response?.data?.data)
//           ? response.data.data
//           : [];
//         setMentors(
//           items.slice(0, HOMEPAGE_MENTOR_LIMIT).map(normalizeMentorPreview),
//         );
//       })
//       .catch((error) => {
//         console.error("Failed to load approved mentors:", error);
//         if (isMounted) setHasError(true);
//       })
//       .finally(() => {
//         if (isMounted) setLoading(false);
//       });

//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   return (
//     <section
//       className="bg-white px-4 py-14 sm:px-6 sm:py-20 md:py-24"
//       aria-labelledby="mentors-title"
//     >
//       <div className="mx-auto max-w-6xl">
//         <SectionHeading
//           id="mentors-title"
//           eyebrow="Our mentors"
//           title="Meet the Mentors"
//           description="Learn from mentors who've walked the path and know exactly what it takes to clear it."
//         />

//         <div
//           className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
//           aria-busy={loading}
//         >
//           {loading
//             ? Array.from({ length: HOMEPAGE_MENTOR_LIMIT }).map((_, i) => (
//                 <CardSkeleton key={i} withImage />
//               ))
//             : mentors.map((mentor) => (
//                 <MentorCard key={mentor.id ?? mentor.name} mentor={mentor} />
//               ))}
//         </div>

//         {!loading && hasError && mentors.length === 0 && (
//           <p className="mt-10 text-center text-sm text-slate-600" role="status">
//             We couldn't load mentors right now. Please try again shortly.
//           </p>
//         )}

//         {!loading && !hasError && mentors.length === 0 && (
//           <p className="mt-10 text-center text-sm text-slate-600">
//             Mentor profiles will appear here as soon as they're added.
//           </p>
//         )}

//         {!loading && mentors.length > 0 && (
//           <div className="mt-10 flex justify-center sm:mt-12">
//             <Button
//               as={Link}
//               to="/mentors"
//               variant="secondary"
//               className="w-full sm:w-auto"
//             >
//               Load More Mentors
//               <ArrowRight className="h-4 w-4" aria-hidden="true" />
//             </Button>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

// /* =========================================================================
//    COMPARISON
//    Desktop/tablet (md+): a real table.
//    Mobile: one stacked card per feature — no horizontal scrolling.
//    ========================================================================= */

// const rows = [
//   {
//     icon: FileText,
//     feature: "Focus",
//     traditionalcoaching: { type: "text", label: "Content Delivery" },
//     traditionalmentorship: { type: "text", label: "Strategy & Guidance" },
//     mentorsir: { type: "text", label: "Complete Aspirant Development" },
//   },
//   {
//     icon: BookOpen,
//     feature: "Academics",
//     traditionalcoaching: { type: "text", label: "Generic" },
//     traditionalmentorship: { type: "text", label: "Personalized" },
//     mentorsir: { type: "text", label: "Personalized + Data Backed" },
//   },
//   {
//     icon: MessageCircle,
//     feature: "Mentor Accessibility",
//     traditionalcoaching: { type: "text", label: "Limited" },
//     traditionalmentorship: { type: "text", label: "Moderate" },
//     mentorsir: { type: "text", label: "Continuous Ecosystem" },
//   },
//   {
//     icon: Newspaper,
//     feature: "Accountability",
//     traditionalcoaching: { type: "text", label: "Weak" },
//     traditionalmentorship: { type: "text", label: "Moderate" },
//     mentorsir: { type: "text", label: "Strong" },
//   },
//   {
//     icon: ListChecks,
//     feature: "Physical & Mental Well-being",
//     traditionalcoaching: { type: "text", label: "Not Included" },
//     traditionalmentorship: { type: "text", label: "Not Included" },
//     mentorsir: { type: "text", label: "Core Pillar" },
//   },
//   {
//     icon: Bookmark,
//     feature: "Performance Analytics Basics",
//     traditionalcoaching: { type: "text", label: "Basic" },
//     traditionalmentorship: { type: "text", label: "Minimal" },
//     mentorsir: { type: "text", label: "Data-Driven Tracking" },
//   },
//   {
//     icon: IndianRupee,
//     feature: "Pricing",
//     traditionalcoaching: { type: "text", label: "₹1.5 lakhs - 3.0 lakhs+" },
//     traditionalmentorship: { type: "text", label: "₹75k - 1.0 lakh+" },
//     mentorsir: {
//       type: "text",
//       label: "Aim to reduce cost of coaching to ₹0.0",
//     },
//   },
// ];

// function CellView({ cell, highlight = false }) {
//   if (!cell) return null;

//   switch (cell.type) {
//     case "yes":
//       return (
//         <div className="flex justify-center">
//           <span className="text-xs font-semibold text-emerald-700 sm:text-sm lg:text-base">
//             Yes
//           </span>
//         </div>
//       );
//     case "no":
//       return (
//         <div className="flex justify-center">
//           <span className="text-xs font-semibold text-rose-600 sm:text-sm lg:text-base">
//             No
//           </span>
//         </div>
//       );
//     case "text":
//     default:
//       return (
//         <div
//           className={`hyphens-auto break-words text-center text-[10px] font-medium leading-snug min-[360px]:text-[11px] min-[400px]:text-xs sm:text-sm lg:text-base ${
//             highlight ? "text-indigo-700" : "text-slate-600"
//           }`}
//         >
//           <div>{cell.label}</div>
//           {cell.sub && <div className="text-xs text-slate-500">{cell.sub}</div>}
//         </div>
//       );
//   }
// }

// function ComparisonTable() {
//   return (
//     <div className="relative -mx-4 overflow-hidden rounded-none border-y border-slate-200/80 bg-white shadow-[0_20px_70px_-25px_rgba(15,23,42,0.18)] sm:mx-0 sm:rounded-[28px] sm:border">
//       <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent" />

//       <table
//         lang="en"
//         className="w-full table-fixed border-separate border-spacing-0"
//       >
//         <caption className="sr-only">
//           MentorSir compared with traditional coaching and traditional
//           mentorship
//         </caption>
//         <colgroup>
//           <col className="w-[32%] sm:w-[31%]" />
//           <col className="w-[22.66%] sm:w-[23%]" />
//           <col className="w-[22.66%] sm:w-[23%]" />
//           <col className="w-[22.66%] sm:w-[23%]" />
//         </colgroup>

//         <thead>
//           <tr>
//             <th
//               scope="col"
//               className="border-b border-slate-200 bg-slate-50/70 px-1.5 py-4 text-left min-[360px]:px-2 sm:px-5 sm:py-6 lg:px-7"
//             >
//               <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 sm:text-xs sm:tracking-[0.18em]">
//                 Compare
//               </span>
//             </th>

//             <th
//               scope="col"
//               className="border-b border-slate-200 bg-slate-50/70 px-0.5 py-4 text-center min-[360px]:px-1 sm:px-3 sm:py-6"
//             >
//               <span className="text-[10px] font-semibold leading-tight text-slate-700 min-[360px]:text-[11px] min-[400px]:text-xs sm:text-sm lg:text-base">
//                 Traditional
//               </span>
//               <span className="mt-0.5 block text-[9px] font-medium text-slate-500 min-[360px]:text-[10px] sm:mt-1 sm:text-xs">
//                 Coaching
//               </span>
//             </th>

//             <th
//               scope="col"
//               className="border-b border-slate-200 bg-slate-50/70 px-0.5 py-4 text-center min-[360px]:px-1 sm:px-3 sm:py-6"
//             >
//               <span className="text-[10px] font-semibold leading-tight text-slate-700 min-[360px]:text-[11px] min-[400px]:text-xs sm:text-sm lg:text-base">
//                 Traditional
//               </span>
//               <span className="mt-0.5 block text-[9px] font-medium text-slate-500 min-[360px]:text-[10px] sm:mt-1 sm:text-xs">
//                 Mentorship
//               </span>
//             </th>

//             <th
//               scope="col"
//               className="relative border-b border-indigo-200 bg-gradient-to-b from-indigo-50 to-white px-0.5 py-4 text-center min-[360px]:px-1 sm:px-3 sm:py-5"
//             >
//               <div className="absolute inset-x-2 top-0 h-1 rounded-b-full bg-indigo-500 sm:inset-x-4" />
//               <div className="mx-auto hidden w-fit items-center gap-2 rounded-full border border-indigo-200 bg-white px-3 py-1 shadow-sm sm:flex">
//                 <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
//                 <span className="text-xs font-bold tracking-wide text-indigo-700">
//                   RECOMMENDED
//                 </span>
//               </div>
//               <span className="mt-1 block text-[13px] font-bold text-slate-900 min-[360px]:text-sm sm:mt-2 sm:text-base lg:text-lg">
//                 <span className="sr-only sm:hidden">Recommended: </span>
//                 MentorSir
//               </span>
//             </th>
//           </tr>
//         </thead>

//         <tbody>
//           {rows.map((r, i) => {
//             const Icon = r.icon;
//             const isLast = i === rows.length - 1;

//             return (
//               <tr
//                 key={r.feature}
//                 className="group transition-colors duration-200 hover:bg-slate-50/60"
//               >
//                 <th
//                   scope="row"
//                   className={`px-1.5 py-3 text-left font-normal min-[360px]:px-2 sm:px-5 sm:py-5 lg:px-7 lg:py-6 ${
//                     !isLast ? "border-b border-slate-100" : ""
//                   }`}
//                 >
//                   <div className="flex items-center gap-2 sm:gap-3">
//                     <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 transition-colors duration-300 group-hover:bg-indigo-100 sm:flex">
//                       <Icon
//                         className="h-4 w-4 text-indigo-600 lg:h-5 lg:w-5"
//                         aria-hidden="true"
//                       />
//                     </div>
//                     <span className="hyphens-auto break-words text-[10px] font-semibold leading-snug text-slate-800 min-[360px]:text-[11px] min-[400px]:text-xs sm:text-sm lg:text-base">
//                       {r.feature}
//                     </span>
//                   </div>
//                 </th>

//                 <td
//                   className={`px-0.5 py-3 text-center min-[360px]:px-1 sm:px-3 sm:py-5 lg:py-6 ${
//                     !isLast ? "border-b border-slate-100" : ""
//                   }`}
//                 >
//                   <CellView cell={r.traditionalcoaching} />
//                 </td>

//                 <td
//                   className={`px-0.5 py-3 text-center min-[360px]:px-1 sm:px-3 sm:py-5 lg:py-6 ${
//                     !isLast ? "border-b border-slate-100" : ""
//                   }`}
//                 >
//                   <CellView cell={r.traditionalmentorship} />
//                 </td>

//                 <td
//                   className={`relative bg-gradient-to-b from-indigo-50/50 to-indigo-50/20 px-0.5 py-3 text-center min-[360px]:px-1 sm:px-3 sm:py-5 lg:py-6 ${
//                     !isLast ? "border-b border-indigo-100/70" : ""
//                   }`}
//                 >
//                   <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-indigo-200" />
//                   <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-indigo-200" />
//                   <CellView cell={r.mentorsir} highlight />
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>

//       <div className="border-t border-slate-100 bg-slate-50/50 px-4 py-3 sm:px-5 sm:py-4 lg:px-7">
//         <p className="flex items-center justify-center gap-2 text-center text-xs font-medium text-slate-600 sm:text-sm">
//           <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
//           Built around personalized guidance, accountability, and consistent
//           progress.
//         </p>
//       </div>
//     </div>
//   );
// }

// function ComparisonSection() {
//   return (
//     <section
//       className="relative overflow-hidden bg-slate-50 px-4 py-14 sm:px-6 sm:py-20 md:py-24"
//       aria-labelledby="comparison-title"
//     >
//       <div
//         className="pointer-events-none absolute inset-0 overflow-hidden"
//         aria-hidden="true"
//       >
//         <div className="absolute left-1/2 top-0 h-[420px] w-[720px] max-w-full -translate-x-1/2 rounded-full bg-indigo-100/40 blur-3xl" />
//         <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-violet-100/40 blur-3xl" />
//       </div>

//       <div className="relative mx-auto max-w-6xl">
//         <SectionHeading
//           id="comparison-title"
//           eyebrow="Why MentorSir"
//           title="A better way to prepare"
//           description="See how MentorSir compares with traditional coaching and mentorship."
//         />

//         <div className="mt-10 sm:mt-12 md:mt-14">
//           <ComparisonTable />
//         </div>
//       </div>
//     </section>
//   );
// }

// /* =========================================================================
//    REVIEWS BANNER
//    ========================================================================= */

// function CoachingReviewsBanner() {
//   return (
//     <section
//       className="w-full bg-white px-4 py-14 sm:px-6 sm:py-20"
//       aria-labelledby="coaching-reviews-title"
//     >
//       <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-2">
//         <div className="flex flex-col justify-center px-5 py-8 sm:p-10 lg:p-14">
//           <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-indigo-700 sm:text-sm">
//             <MessageCircle className="h-4 w-4" aria-hidden="true" />
//             Student reviews
//           </div>
//           <h2
//             id="coaching-reviews-title"
//             className="mt-3 max-w-xl text-balance font-serif text-[1.75rem] font-semibold leading-tight tracking-tight text-slate-900 min-[400px]:text-3xl sm:mt-4 sm:text-4xl lg:text-[2.5rem]"
//           >
//             Real Student Reviews. Better Decisions.
//           </h2>
//           <p className="mt-3 max-w-lg text-pretty text-base leading-7 text-slate-600 sm:mt-4 sm:text-lg">
//             Read genuine experiences from students and find the coaching that
//             fits your goals.
//           </p>
//           <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center">
//             <Button
//               as={Link}
//               to="/testimonials"
//               className="group w-full sm:w-auto"
//             >
//               Explore Reviews
//               <ArrowRight
//                 className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
//                 aria-hidden="true"
//               />
//             </Button>
//             <Button
//               as={Link}
//               to="/testimonials"
//               variant="ghost"
//               size="md"
//               className="w-full sm:w-auto"
//             >
//               Write a Review
//             </Button>
//           </div>
//         </div>

//         <div className="relative min-h-[22rem] overflow-hidden border-t border-slate-200 bg-indigo-50/60 md:min-h-0 md:border-l md:border-t-0">
//           <img
//             src={studentJourneyImage}
//             alt="Student comparing coaching guidance and reviews"
//             loading="lazy"
//             decoding="async"
//             className="absolute inset-0 h-full w-full object-cover object-[60%_40%]"
//           />
//           <div className="absolute inset-0 bg-gradient-to-r from-slate-950/15 via-transparent to-transparent" />

//           {/* Decorative overlay cards (illustrative UI, hidden from assistive tech). */}
//           <div
//             className="absolute left-3 top-4 w-44 rounded-xl border border-white/70 bg-white/95 p-3 shadow-lg backdrop-blur-sm sm:left-8 sm:top-8 sm:w-52"
//             aria-hidden="true"
//           >
//             <div className="flex items-center justify-between">
//               <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
//                 Student review
//               </span>
//               <BadgeCheck className="h-4 w-4 text-emerald-600" />
//             </div>
//             <div className="mt-2 flex gap-0.5 text-amber-400">
//               {Array.from({ length: 5 }).map((_, index) => (
//                 <Star key={index} className="h-3.5 w-3.5 fill-current" />
//               ))}
//             </div>
//             <p className="mt-2 text-xs font-semibold leading-4 text-slate-700">
//               “A clear plan made my preparation consistent.”
//             </p>
//             <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
//               <span>Verified student</span>
//               <span className="flex items-center gap-1">
//                 <ThumbsUp className="h-3 w-3" /> Helpful
//               </span>
//             </div>
//           </div>

//           <div
//             className="absolute bottom-4 right-3 w-48 rounded-xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur-sm sm:bottom-8 sm:right-8 sm:w-56"
//             aria-hidden="true"
//           >
//             <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
//               <Building2 className="h-4 w-4 text-indigo-700" />
//               Coaching shortlist
//             </div>
//             <div className="mt-3 space-y-2">
//               <div className="flex items-center justify-between text-[11px] font-medium text-slate-600">
//                 <span>Mentor-led guidance</span>
//                 <span className="font-bold text-emerald-600">4.9</span>
//               </div>
//               <div className="h-1.5 rounded-full bg-slate-100">
//                 <div className="h-full w-[92%] rounded-full bg-indigo-600" />
//               </div>
//               <div className="flex items-center justify-between text-[11px] font-medium text-slate-600">
//                 <span>Student support</span>
//                 <span className="font-bold text-emerald-600">4.7</span>
//               </div>
//               <div className="h-1.5 rounded-full bg-slate-100">
//                 <div className="h-full w-[86%] rounded-full bg-indigo-400" />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* =========================================================================
//    MAP + TESTIMONIALS ("India's Most Disciplined Community")
//    ========================================================================= */

// const mapPinPositions = [
//   { top: "16%", left: "41%" }, // Jammu & Kashmir
//   { top: "25%", left: "38%" }, // Punjab
//   { top: "27%", left: "45%" }, // Delhi / Haryana
//   { top: "38%", left: "51%" }, // Uttar Pradesh
//   { top: "36%", left: "33%" }, // Rajasthan
//   { top: "40%", left: "61%" }, // Bihar / West Bengal
//   { top: "32%", left: "81%" }, // North-East region
//   { top: "50%", left: "29%" }, // Gujarat
//   { top: "48%", left: "46%" }, // Madhya Pradesh
//   { top: "58%", left: "37%" }, // Maharashtra
//   { top: "55%", left: "53%" }, // Odisha / Telangana
//   { top: "70%", left: "44%" }, // Karnataka / Andhra Pradesh
//   { top: "83%", left: "43%" }, // Tamil Nadu / Kerala
// ];

// function Stars() {
//   return (
//     <div className="flex gap-0.5 text-amber-400" aria-hidden="true">
//       {Array.from({ length: 5 }).map((_, i) => (
//         <Star key={i} className="h-4 w-4 fill-current" />
//       ))}
//     </div>
//   );
// }

// function testimonialAvatar(t, fallbackSeed) {
//   return (
//     t.avatar ||
//     `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(t.name || t.id || fallbackSeed)}`
//   );
// }

// function TestimonialCard({ t }) {
//   return (
//     <Card className="p-4 sm:p-5">
//       <div className="mb-3 flex items-center justify-between gap-3">
//         <div className="flex min-w-0 items-center gap-2.5">
//           <img
//             src={testimonialAvatar(t, "student")}
//             alt=""
//             loading="lazy"
//             className="h-9 w-9 shrink-0 rounded-full bg-indigo-50"
//           />
//           <span className="truncate font-semibold text-slate-800">
//             {t.name}
//           </span>
//         </div>
//         <div
//           className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[10px] text-white"
//           aria-hidden="true"
//         >
//           ▶
//         </div>
//       </div>
//       <p className="break-words text-sm leading-relaxed text-slate-600">
//         {t.text}
//       </p>
//       <div className="mt-3">
//         <Stars />
//       </div>
//     </Card>
//   );
// }

// function CommunitySection() {
//   const { data: testimonials, loading } = useAdminCollection("/testimonials");
//   const [mapAspectRatio, setMapAspectRatio] = useState("1 / 1");

//   // Two copies so the track can loop seamlessly; the second is hidden from AT.
//   const loopedTestimonials =
//     testimonials.length > 0 ? [...testimonials, ...testimonials] : [];

//   return (
//     <section
//       className="overflow-hidden bg-slate-50 px-4 py-14 sm:px-6 sm:py-20 md:py-24"
//       aria-labelledby="community-title"
//     >
//       <style>{`
//         @keyframes community-scroll-y {
//           0% { transform: translateY(0); }
//           100% { transform: translateY(-50%); }
//         }
//         .community-scroll-track { animation: community-scroll-y 30s linear infinite; }
//         .community-scroll-wrapper:hover .community-scroll-track,
//         .community-scroll-wrapper:focus-within .community-scroll-track,
//         .community-scroll-wrapper:active .community-scroll-track { animation-play-state: paused; }

//         @keyframes pin-drop-in {
//           0% { opacity: 0; transform: translate(-50%, -50%) scale(0.3) translateY(-20px); }
//           60% { opacity: 1; transform: translate(-50%, -50%) scale(1.15) translateY(0); }
//           100% { opacity: 1; transform: translate(-50%, -50%) scale(1) translateY(0); }
//         }
//         @keyframes pin-float {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-6px); }
//         }
//         @keyframes pin-pulse-ring {
//           0% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.45); }
//           100% { box-shadow: 0 0 0 10px rgba(99, 102, 241, 0); }
//         }
//         .map-pin { animation: pin-drop-in 0.5s ease-out both; }
//         .map-pin-float { animation: pin-float 3s ease-in-out infinite; }
//         .map-pin-badge { animation: pin-pulse-ring 2s ease-out infinite; }

//         @media (prefers-reduced-motion: reduce) {
//           .community-scroll-track,
//           .map-pin, .map-pin-float, .map-pin-badge { animation: none; }
//         }
//       `}</style>

//       <div className="mx-auto max-w-6xl">
//         <SectionHeading
//           id="community-title"
//           title="India's Most Disciplined Community"
//         />

//         <div className="mt-10 grid items-start gap-8 sm:mt-12 md:grid-cols-[1.3fr_1fr] md:gap-10">
//           {/* India map */}
//           <div
//             className="relative mx-auto w-full max-w-md sm:max-w-xl md:max-w-2xl"
//             style={{ aspectRatio: mapAspectRatio }}
//           >
//             <img
//               src={indianMap}
//               alt="Map of India"
//               className="h-full w-full object-contain opacity-90"
//               onLoad={(e) => {
//                 const { naturalWidth, naturalHeight } = e.target;
//                 if (naturalWidth && naturalHeight) {
//                   setMapAspectRatio(`${naturalWidth} / ${naturalHeight}`);
//                 }
//               }}
//             />

//             {mapPinPositions.map((pos, i) => {
//               const t = testimonials[i];
//               const avatarSrc = t
//                 ? testimonialAvatar(t, i)
//                 : `https://api.dicebear.com/7.x/avataaars/svg?seed=india-pin-${i}`;
//               const showBadge = t?.rating >= 5;

//               return (
//                 <div
//                   key={t?.id ?? `pin-${i}`}
//                   className="map-pin absolute -translate-x-1/2 -translate-y-1/2"
//                   style={{
//                     top: pos.top,
//                     left: pos.left,
//                     animationDelay: `${i * 0.08}s`,
//                   }}
//                   aria-hidden="true"
//                 >
//                   <div className="map-pin-float relative">
//                     <div
//                       className={`flex items-center gap-0.5 rounded-full bg-white px-1 py-0.5 shadow-md ring-1 ring-slate-200 ${
//                         showBadge ? "map-pin-badge" : ""
//                       }`}
//                     >
//                       <img
//                         src={avatarSrc}
//                         alt=""
//                         loading="lazy"
//                         className="h-4 w-4 rounded-full sm:h-5 sm:w-5"
//                       />
//                       {showBadge && (
//                         <span className="flex items-center gap-0.5 pr-0.5 text-[10px] font-bold text-slate-700">
//                           5
//                           <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
//                         </span>
//                       )}
//                     </div>
//                     <div className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-white ring-1 ring-slate-200" />
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {/* Testimonials — infinite vertical loop, pauses on hover / focus / touch */}
//           <div className="community-scroll-wrapper relative h-[26rem] overflow-hidden sm:h-[30rem] md:h-[500px]">
//             {loading ? (
//               <div className="space-y-4" aria-busy="true">
//                 {Array.from({ length: 3 }).map((_, i) => (
//                   <CardSkeleton key={i} />
//                 ))}
//               </div>
//             ) : testimonials.length > 0 ? (
//               <>
//                 <div className="community-scroll-track flex flex-col gap-4">
//                   {loopedTestimonials.map((t, i) => (
//                     <div
//                       key={`${t.id ?? i}-${i >= testimonials.length ? "b" : "a"}`}
//                       aria-hidden={i >= testimonials.length ? true : undefined}
//                     >
//                       <TestimonialCard t={t} />
//                     </div>
//                   ))}
//                 </div>
//                 <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-slate-50 to-transparent" />
//                 <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-50 to-transparent" />
//               </>
//             ) : (
//               <p className="pt-4 text-center text-sm text-slate-600">
//                 Student reviews will appear here soon.
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* =========================================================================
//    CONTACT
//    ========================================================================= */

// const socialLinkClass =
//   "flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2";

// function ContactSection() {
//   return (
//     <section
//       className="relative overflow-hidden bg-slate-50 px-4 py-14 sm:px-6 sm:py-20 md:py-24"
//       aria-labelledby="contact-title"
//     >
//       <div
//         className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl"
//         aria-hidden="true"
//       />
//       <div
//         className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-violet-200/30 blur-3xl"
//         aria-hidden="true"
//       />

//       <div className="relative mx-auto max-w-4xl text-center">
//         <SectionHeading
//           id="contact-title"
//           eyebrow="We're Here to Help"
//           title="Get in Touch With Us"
//           description="Have a question or need guidance? Our team is always happy to help you on your preparation journey."
//         />

//         <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2">
//           {/* Call us */}
//           <div className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50 sm:p-8">
//             <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 transition-colors duration-300 group-hover:bg-indigo-100">
//               <PhoneCall
//                 className="h-7 w-7 text-indigo-600"
//                 aria-hidden="true"
//               />
//             </div>

//             <h3 className="mb-2 text-xl font-semibold text-slate-900">
//               Call Us
//             </h3>
//             <p className="mb-4 text-sm text-slate-600">
//               Speak directly with our support team
//             </p>

//             <a
//               href="tel:+918826629459"
//               className="inline-flex min-h-11 items-center rounded-lg px-2 text-xl font-semibold text-indigo-700 transition-colors duration-200 hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:text-2xl"
//             >
//               +91 8826629459
//             </a>

//             <p className="mt-3 text-sm text-slate-500">
//               Available for queries anytime
//             </p>
//           </div>

//           {/* Follow us */}
//           <div className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50 sm:p-8">
//             <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 transition-colors duration-300 group-hover:bg-violet-100">
//               <Instagram
//                 className="h-7 w-7 text-violet-600"
//                 aria-hidden="true"
//               />
//             </div>

//             <h3 className="mb-2 text-xl font-semibold text-slate-900">
//               Follow Us
//             </h3>
//             <p className="mb-5 text-sm text-slate-600">
//               Stay connected with MentorSir
//             </p>

//             <div className="flex items-center justify-center gap-4">
//               <a
//                 href="https://www.instagram.com/mentorsir.official"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className={`${socialLinkClass} hover:border-pink-200 hover:bg-pink-50 hover:text-pink-600`}
//                 title="Instagram"
//                 aria-label="MentorSir on Instagram"
//               >
//                 <Instagram className="h-5 w-5" aria-hidden="true" />
//               </a>

//               <a
//                 href="https://t.me/mentorsir"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className={`${socialLinkClass} hover:border-sky-200 hover:bg-sky-50 hover:text-sky-600`}
//                 title="Telegram"
//                 aria-label="MentorSir on Telegram"
//               >
//                 <Send className="h-5 w-5" aria-hidden="true" />
//               </a>

//               <a
//                 href="https://m.youtube.com/@mentorsir.official"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className={`${socialLinkClass} hover:border-red-200 hover:bg-red-50 hover:text-red-600`}
//                 title="YouTube"
//                 aria-label="MentorSir on YouTube"
//               >
//                 <Youtube className="h-5 w-5" aria-hidden="true" />
//               </a>
//             </div>

//             <p className="mt-4 text-sm text-slate-500">
//               Stay updated with our latest content
//             </p>
//           </div>
//         </div>

//         {/* Support CTA */}
//         <div className="relative isolate mt-6 overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50 p-6 shadow-sm sm:mt-8 sm:p-10">
//           <div
//             className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-indigo-200/30 blur-2xl"
//             aria-hidden="true"
//           />
//           <div
//             className="absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-violet-200/30 blur-2xl"
//             aria-hidden="true"
//           />

//           <div className="relative">
//             <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
//               <Mail className="h-6 w-6 text-indigo-600" aria-hidden="true" />
//             </div>

//             <h3 className="mb-2 text-xl font-semibold text-slate-900">
//               Have any questions?
//             </h3>

//             <p className="mx-auto max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
//               Email us anytime. Our support team is here to help and will get
//               back to you as soon as possible.
//             </p>

//             <Button
//               as="a"
//               href="mailto:support@mentorsir.com"
//               className="mt-6 w-full sm:w-auto"
//             >
//               <Mail className="h-4 w-4" aria-hidden="true" />
//               Email Support
//             </Button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* =========================================================================
//    MAIN HERO SECTION
//    ========================================================================= */

// const HeroSection = () => {
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   return (
//     <section className="relative overflow-x-clip bg-white text-slate-800">
//       <JourneySlider />
//       <ImpactSection />
//       <MeetMentorsSection />
//       <MainsPrograms />
//       <ComparisonSection />
//       <CoachingReviewsBanner />
//       <CommunitySection />
//       <ContactSection />
//     </section>
//   );
// };

// export default HeroSection;

import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Star,
  ArrowRight,
  PhoneCall,
  Instagram,
  Youtube,
  Mail,
  Send,
  BookOpen,
  // comparison table icons
  FileText,
  MessageCircle,
  Newspaper,
  ListChecks,
  Bookmark,
  IndianRupee,
  CheckCircle2,
  GraduationCap,
  BriefcaseBusiness,
  BadgeCheck,
  ThumbsUp,
  Building2,
} from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

import studentJourneyImage from "../assets/students-image.png";
import mentorJourneyImage from "../assets/mentorship-image.png";
import MainsPrograms from "./MainsPrograms";

import indianMap from "../assets/stuff/indianmap.png";
import useMentorActions from "../hooks/useMentorActions";
import MentorCard, { MentorCardSkeleton } from "./MeetMentors/MentorCard";
import useMentors from "./MeetMentors/useMentors";
import {
  Button,
  Card,
  CardSkeleton,
  SectionHeading,
} from "./SectionPrimitives";

/* =========================================================================
   SHARED HELPERS
   ========================================================================= */

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =========================================================================
   ADMIN-PORTAL DATA LAYER
   Every section that shows mentors, programs, or testimonials pulls from
   here — nothing in this file is hardcoded content.
   ========================================================================= */

const ADMIN_API_BASE = "/api";

function useAdminCollection(path) {
  const [state, setState] = useState({ data: [], loading: true, error: null });

  useEffect(() => {
    let cancelled = false;
    setState((prev) => ({ ...prev, loading: true, error: null }));

    fetch(`${ADMIN_API_BASE}${path}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load ${path}`);
        return res.json();
      })
      .then((payload) => {
        if (cancelled) return;
        const list = Array.isArray(payload) ? payload : payload?.results || [];
        setState({ data: list, loading: false, error: null });
      })
      .catch((error) => {
        if (cancelled) return;
        setState({ data: [], loading: false, error });
      });

    return () => {
      cancelled = true;
    };
  }, [path]);

  return state;
}

/* =========================================================================
   HERO — JOURNEY SLIDER
   ========================================================================= */

const journeySlides = [
  {
    eyebrow: "For students",
    title: "Find the Right Mentor. Build Your Future.",
    description:
      "Connect with experienced mentors, get personalized guidance, and accelerate your preparation with a structured mentorship experience.",
    benefits: [
      "Personalized guidance",
      "Clear, focused preparation",
      "Learn from proven experts",
    ],
    cta: "Find a Mentor",
    image: studentJourneyImage,
    // Subject sits right of centre; keep the person + laptop in frame.
    imageClass: "object-[60%_40%]",
    icon: GraduationCap,
    action: "mentors",
  },
  {
    eyebrow: "For mentors",
    title: "Share Your Expertise. Inspire the Next Generation.",
    description:
      "Join our mentor community, help ambitious students achieve their goals, and turn your expertise into meaningful impact.",
    benefits: [
      "Build your professional presence",
      "Guide ambitious learners",
      "Create meaningful impact",
    ],
    cta: "Become a Mentor",
    image: mentorJourneyImage,
    // This artwork has its headline baked in near the top, so anchor to the top
    // instead of cropping it in half.
    imageClass: "object-top",
    icon: BriefcaseBusiness,
    action: "mentor-register",
  },
];

function JourneySlide({ slide, active }) {
  const Icon = slide.icon;
  const arrow = (
    <ArrowRight
      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
      aria-hidden="true"
    />
  );
  const cta =
    slide.action === "mentors" ? (
      <Button as={Link} to="/mentors" className="group w-full sm:w-auto">
        {slide.cta}
        {arrow}
      </Button>
    ) : (
      <Button
        as="button"
        type="button"
        onClick={() =>
          window.dispatchEvent(
            new CustomEvent("openMentorRegisterModal", {
              detail: { role: "mentor", mode: "register" },
            }),
          )
        }
        className="group w-full sm:w-auto"
      >
        {slide.cta}
        {arrow}
      </Button>
    );

  return (
    <article
      className="flex w-full shrink-0 flex-col bg-white md:min-h-[26rem] md:flex-row"
      aria-hidden={!active}
      // React 19: removes the off-screen slide's links/buttons from tab order.
      inert={!active}
    >
      <div className="flex flex-col justify-center px-5 py-8 sm:p-8 md:basis-1/2 lg:p-12">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-indigo-700 sm:text-sm">
          <Icon className="h-4 w-4" aria-hidden="true" />
          {slide.eyebrow}
        </div>
        <h2 className="mt-3 max-w-xl text-balance font-serif text-[1.75rem] font-semibold leading-[1.15] tracking-tight text-slate-900 min-[400px]:text-3xl sm:mt-4 sm:text-4xl lg:text-[2.5rem]">
          {slide.title}
        </h2>
        <p className="mt-3 max-w-xl text-pretty text-[15px] leading-7 text-slate-600 sm:mt-4 sm:text-lg">
          {slide.description}
        </p>
        <ul className="mt-5 grid gap-2.5 text-sm font-medium text-slate-700 sm:mt-6 sm:gap-3 sm:text-base">
          {slide.benefits.map((benefit) => (
            <li key={benefit} className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600"
                aria-hidden="true"
              />
              {benefit}
            </li>
          ))}
        </ul>
        <div className="mt-6 sm:mt-7">{cta}</div>
      </div>

      {/* Fills whatever height the tallest slide sets, so no empty band under the
          shorter slide's image on phones. */}
      <div className="relative min-h-60 w-full flex-1 overflow-hidden bg-slate-100 sm:min-h-72 md:min-h-0 md:flex-none md:basis-1/2">
        <img
          src={slide.image}
          alt=""
          loading={slide.action === "mentors" ? "eager" : "lazy"}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover ${slide.imageClass}`}
        />
      </div>
    </article>
  );
}

function JourneySlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || prefersReducedMotion()) return undefined;
    const timer = setInterval(() => {
      setActiveIndex(
        (currentIndex) => (currentIndex + 1) % journeySlides.length,
      );
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      className="w-full border-b border-slate-200 bg-slate-50 px-3 pb-6 pt-4 sm:px-6 sm:pb-10 sm:pt-10 lg:px-10 lg:pb-12"
      aria-label="MentorSir journeys"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setIsPaused(false);
      }}
      onTouchStart={() => setIsPaused(true)}
    >
      <div className="mx-auto w-full max-w-[1440px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-hidden">
          <div
            className="flex will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{ transform: `translate3d(-${activeIndex * 100}%,0,0)` }}
          >
            {journeySlides.map((slide, index) => (
              <JourneySlide
                key={slide.eyebrow}
                slide={slide}
                active={index === activeIndex}
              />
            ))}
          </div>
        </div>
        <div
          className="grid grid-cols-2 border-t border-slate-200 bg-white"
          role="group"
          aria-label="Journey slides"
        >
          {journeySlides.map((slide, index) => (
            <button
              key={slide.eyebrow}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${slide.eyebrow.toLowerCase()}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`min-h-12 cursor-pointer border-r border-slate-200 px-3 py-3 text-xs font-semibold tracking-wide transition-colors duration-200 last:border-r-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400 sm:text-sm ${
                activeIndex === index
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"
              }`}
            >
              {slide.eyebrow}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   IMPACT
   ========================================================================= */

const AnimatedCounter = ({ target, label, suffix, index = 0 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return undefined;
    if (prefersReducedMotion()) {
      setCount(target);
      return undefined;
    }
    const duration = 1400;
    const stepTime = 16;
    const totalSteps = duration / stepTime;
    const increment = target / totalSteps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [isVisible, target]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="flex flex-col items-center text-center"
      // Announce the final figure once, not every animation frame.
      role="group"
      aria-label={`${target.toLocaleString("en-IN")}${suffix} ${label}`}
    >
      <div
        className="text-[1.65rem] font-bold tabular-nums tracking-tight text-slate-900 min-[400px]:text-3xl sm:text-5xl"
        aria-hidden="true"
      >
        {count.toLocaleString("en-IN")}
        {suffix}
      </div>
      <div
        className="mt-1 text-[11px] font-medium leading-tight text-slate-600 min-[400px]:text-xs sm:mt-1.5 sm:text-sm"
        aria-hidden="true"
      >
        {label}
      </div>
    </motion.div>
  );
};

function ImpactSection() {
  const stats = [
    { target: 2500, suffix: "+", label: "Students" },
    { target: 2000, suffix: "+", label: "Sessions Completed" },
    { target: 500, suffix: "+", label: "Mentors" },
  ];

  return (
    <section
      className="bg-slate-50 px-4 py-10 sm:px-6 sm:py-16"
      aria-labelledby="impact-title"
    >
      <h2 id="impact-title" className="sr-only">
        MentorSir impact
      </h2>
      {/* Three columns at every width — short labels keep this readable at 320px. */}
      <div className="mx-auto grid max-w-4xl grid-cols-3 divide-x divide-slate-300">
        {stats.map((stat, i) => (
          <div key={stat.label} className="px-1.5 min-[400px]:px-3 sm:px-6">
            <AnimatedCounter index={i} {...stat} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   MEET MENTORS
   Reuses the full /mentors page card (MeetMentors/MentorCard) and data hook
   (MeetMentors/useMentors) so the homepage and the listing never drift apart.
   Homepage rules: a short preview grid; "Load More Mentors" links to /mentors.
   ========================================================================= */

// 3 cards per row on desktop, 2 on tablet, 1 on mobile: 3 full rows of 3.
const HOMEPAGE_MENTOR_LIMIT = 9;
const HOMEPAGE_SKELETON_COUNT = 6;
const EAGER_IMAGE_COUNT = 3;

const mentorGridClass =
  "mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-2 lg:grid-cols-3";

function MeetMentorsSection() {
  const { status, mentors, reload } = useMentors();
  const { onBook } = useMentorActions();
  const navigate = useNavigate();

  const preview = mentors.slice(0, HOMEPAGE_MENTOR_LIMIT);

  // Handlers receive the card's payload (API mentor + legacy id/userId/name/...).
  const openProfile = (mentor) => navigate(`/mentors/${mentor.id}`);
  const profileHref = (mentor) => `/mentors/${mentor.id}`;

  return (
    <section
      className="bg-white px-4 py-14 sm:px-6 sm:py-20 md:py-24"
      aria-labelledby="mentors-title"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="mentors-title"
          eyebrow="Our mentors"
          title="Meet the Mentors"
          description="Learn from mentors who've walked the path and know exactly what it takes to clear it."
        />

        {status === "loading" && (
          <div role="status" aria-busy="true">
            <span className="sr-only">Loading mentors…</span>
            <div className={mentorGridClass}>
              {Array.from({ length: HOMEPAGE_SKELETON_COUNT }, (_, i) => (
                <MentorCardSkeleton key={i} />
              ))}
            </div>
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            className="mx-auto mt-10 max-w-xl rounded-2xl border border-red-200 bg-white px-5 py-5 text-center shadow-sm"
          >
            <p className="text-sm text-slate-700">
              We couldn't load mentors. Check your connection and try again.
            </p>
            <Button
              as="button"
              type="button"
              onClick={reload}
              variant="secondary"
              size="md"
              className="mt-3"
            >
              Try again
            </Button>
          </div>
        )}

        {status === "success" && preview.length === 0 && (
          <p className="mt-10 text-center text-sm text-slate-600">
            Mentor profiles will appear here as soon as they're added.
          </p>
        )}

        {status === "success" && preview.length > 0 && (
          <>
            <ul className={mentorGridClass}>
              {preview.map((mentor, i) => (
                <li key={mentor.id} className="flex">
                  <MentorCard
                    mentor={mentor}
                    index={i}
                    priority={i < EAGER_IMAGE_COUNT}
                    href={profileHref(mentor.payload)}
                    canBook={Boolean(onBook)}
                    onBook={onBook}
                    onViewProfile={openProfile}
                  />
                </li>
              ))}
            </ul>

            <div className="mt-10 flex justify-center sm:mt-12">
              <Button
                as={Link}
                to="/mentors"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                Load More Mentors
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/* =========================================================================
   COMPARISON
   Desktop/tablet (md+): a real table.
   Mobile: one stacked card per feature — no horizontal scrolling.
   ========================================================================= */

const rows = [
  {
    icon: FileText,
    feature: "Focus",
    traditionalcoaching: { type: "text", label: "Content Delivery" },
    traditionalmentorship: { type: "text", label: "Strategy & Guidance" },
    mentorsir: { type: "text", label: "Complete Aspirant Development" },
  },
  {
    icon: BookOpen,
    feature: "Academics",
    traditionalcoaching: { type: "text", label: "Generic" },
    traditionalmentorship: { type: "text", label: "Personalized" },
    mentorsir: { type: "text", label: "Personalized + Data Backed" },
  },
  {
    icon: MessageCircle,
    feature: "Mentor Accessibility",
    traditionalcoaching: { type: "text", label: "Limited" },
    traditionalmentorship: { type: "text", label: "Moderate" },
    mentorsir: { type: "text", label: "Continuous Ecosystem" },
  },
  {
    icon: Newspaper,
    feature: "Accountability",
    traditionalcoaching: { type: "text", label: "Weak" },
    traditionalmentorship: { type: "text", label: "Moderate" },
    mentorsir: { type: "text", label: "Strong" },
  },
  {
    icon: ListChecks,
    feature: "Physical & Mental Well-being",
    traditionalcoaching: { type: "text", label: "Not Included" },
    traditionalmentorship: { type: "text", label: "Not Included" },
    mentorsir: { type: "text", label: "Core Pillar" },
  },
  {
    icon: Bookmark,
    feature: "Performance Analytics Basics",
    traditionalcoaching: { type: "text", label: "Basic" },
    traditionalmentorship: { type: "text", label: "Minimal" },
    mentorsir: { type: "text", label: "Data-Driven Tracking" },
  },
  {
    icon: IndianRupee,
    feature: "Pricing",
    traditionalcoaching: { type: "text", label: "₹1.5 lakhs - 3.0 lakhs+" },
    traditionalmentorship: { type: "text", label: "₹75k - 1.0 lakh+" },
    mentorsir: {
      type: "text",
      label: "Aim to reduce cost of coaching to ₹0.0",
    },
  },
];

function CellView({ cell, highlight = false }) {
  if (!cell) return null;

  switch (cell.type) {
    case "yes":
      return (
        <div className="flex justify-center">
          <span className="text-xs font-semibold text-emerald-700 sm:text-sm lg:text-base">
            Yes
          </span>
        </div>
      );
    case "no":
      return (
        <div className="flex justify-center">
          <span className="text-xs font-semibold text-rose-600 sm:text-sm lg:text-base">
            No
          </span>
        </div>
      );
    case "text":
    default:
      return (
        <div
          className={`hyphens-auto break-words text-center text-[10px] font-medium leading-snug min-[360px]:text-[11px] min-[400px]:text-xs sm:text-sm lg:text-base ${
            highlight ? "text-indigo-700" : "text-slate-600"
          }`}
        >
          <div>{cell.label}</div>
          {cell.sub && <div className="text-xs text-slate-500">{cell.sub}</div>}
        </div>
      );
  }
}

function ComparisonTable() {
  return (
    <div className="relative -mx-4 overflow-hidden rounded-none border-y border-slate-200/80 bg-white shadow-[0_20px_70px_-25px_rgba(15,23,42,0.18)] sm:mx-0 sm:rounded-[28px] sm:border">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent" />

      <table
        lang="en"
        className="w-full table-fixed border-separate border-spacing-0"
      >
        <caption className="sr-only">
          MentorSir compared with traditional coaching and traditional
          mentorship
        </caption>
        <colgroup>
          <col className="w-[32%] sm:w-[31%]" />
          <col className="w-[22.66%] sm:w-[23%]" />
          <col className="w-[22.66%] sm:w-[23%]" />
          <col className="w-[22.66%] sm:w-[23%]" />
        </colgroup>

        <thead>
          <tr>
            <th
              scope="col"
              className="border-b border-slate-200 bg-slate-50/70 px-1.5 py-4 text-left min-[360px]:px-2 sm:px-5 sm:py-6 lg:px-7"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 sm:text-xs sm:tracking-[0.18em]">
                Compare
              </span>
            </th>

            <th
              scope="col"
              className="border-b border-slate-200 bg-slate-50/70 px-0.5 py-4 text-center min-[360px]:px-1 sm:px-3 sm:py-6"
            >
              <span className="text-[10px] font-semibold leading-tight text-slate-700 min-[360px]:text-[11px] min-[400px]:text-xs sm:text-sm lg:text-base">
                Traditional
              </span>
              <span className="mt-0.5 block text-[9px] font-medium text-slate-500 min-[360px]:text-[10px] sm:mt-1 sm:text-xs">
                Coaching
              </span>
            </th>

            <th
              scope="col"
              className="border-b border-slate-200 bg-slate-50/70 px-0.5 py-4 text-center min-[360px]:px-1 sm:px-3 sm:py-6"
            >
              <span className="text-[10px] font-semibold leading-tight text-slate-700 min-[360px]:text-[11px] min-[400px]:text-xs sm:text-sm lg:text-base">
                Traditional
              </span>
              <span className="mt-0.5 block text-[9px] font-medium text-slate-500 min-[360px]:text-[10px] sm:mt-1 sm:text-xs">
                Mentorship
              </span>
            </th>

            <th
              scope="col"
              className="relative border-b border-indigo-200 bg-gradient-to-b from-indigo-50 to-white px-0.5 py-4 text-center min-[360px]:px-1 sm:px-3 sm:py-5"
            >
              <div className="absolute inset-x-2 top-0 h-1 rounded-b-full bg-indigo-500 sm:inset-x-4" />
              <div className="mx-auto hidden w-fit items-center gap-2 rounded-full border border-indigo-200 bg-white px-3 py-1 shadow-sm sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                <span className="text-xs font-bold tracking-wide text-indigo-700">
                  RECOMMENDED
                </span>
              </div>
              <span className="mt-1 block text-[13px] font-bold text-slate-900 min-[360px]:text-sm sm:mt-2 sm:text-base lg:text-lg">
                <span className="sr-only sm:hidden">Recommended: </span>
                MentorSir
              </span>
            </th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r, i) => {
            const Icon = r.icon;
            const isLast = i === rows.length - 1;

            return (
              <tr
                key={r.feature}
                className="group transition-colors duration-200 hover:bg-slate-50/60"
              >
                <th
                  scope="row"
                  className={`px-1.5 py-3 text-left font-normal min-[360px]:px-2 sm:px-5 sm:py-5 lg:px-7 lg:py-6 ${
                    !isLast ? "border-b border-slate-100" : ""
                  }`}
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 transition-colors duration-300 group-hover:bg-indigo-100 sm:flex">
                      <Icon
                        className="h-4 w-4 text-indigo-600 lg:h-5 lg:w-5"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="hyphens-auto break-words text-[10px] font-semibold leading-snug text-slate-800 min-[360px]:text-[11px] min-[400px]:text-xs sm:text-sm lg:text-base">
                      {r.feature}
                    </span>
                  </div>
                </th>

                <td
                  className={`px-0.5 py-3 text-center min-[360px]:px-1 sm:px-3 sm:py-5 lg:py-6 ${
                    !isLast ? "border-b border-slate-100" : ""
                  }`}
                >
                  <CellView cell={r.traditionalcoaching} />
                </td>

                <td
                  className={`px-0.5 py-3 text-center min-[360px]:px-1 sm:px-3 sm:py-5 lg:py-6 ${
                    !isLast ? "border-b border-slate-100" : ""
                  }`}
                >
                  <CellView cell={r.traditionalmentorship} />
                </td>

                <td
                  className={`relative bg-gradient-to-b from-indigo-50/50 to-indigo-50/20 px-0.5 py-3 text-center min-[360px]:px-1 sm:px-3 sm:py-5 lg:py-6 ${
                    !isLast ? "border-b border-indigo-100/70" : ""
                  }`}
                >
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-indigo-200" />
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-indigo-200" />
                  <CellView cell={r.mentorsir} highlight />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="border-t border-slate-100 bg-slate-50/50 px-4 py-3 sm:px-5 sm:py-4 lg:px-7">
        <p className="flex items-center justify-center gap-2 text-center text-xs font-medium text-slate-600 sm:text-sm">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
          Built around personalized guidance, accountability, and consistent
          progress.
        </p>
      </div>
    </div>
  );
}

function ComparisonSection() {
  return (
    <section
      className="relative overflow-hidden bg-slate-50 px-4 py-14 sm:px-6 sm:py-20 md:py-24"
      aria-labelledby="comparison-title"
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] max-w-full -translate-x-1/2 rounded-full bg-indigo-100/40 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-violet-100/40 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          id="comparison-title"
          eyebrow="Why MentorSir"
          title="A better way to prepare"
          description="See how MentorSir compares with traditional coaching and mentorship."
        />

        <div className="mt-10 sm:mt-12 md:mt-14">
          <ComparisonTable />
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   REVIEWS BANNER
   ========================================================================= */

function CoachingReviewsBanner() {
  return (
    <section
      className="w-full bg-white px-4 py-14 sm:px-6 sm:py-20"
      aria-labelledby="coaching-reviews-title"
    >
      <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-8 sm:p-10 lg:p-14">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-indigo-700 sm:text-sm">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Student reviews
          </div>
          <h2
            id="coaching-reviews-title"
            className="mt-3 max-w-xl text-balance font-serif text-[1.75rem] font-semibold leading-tight tracking-tight text-slate-900 min-[400px]:text-3xl sm:mt-4 sm:text-4xl lg:text-[2.5rem]"
          >
            Real Student Reviews. Better Decisions.
          </h2>
          <p className="mt-3 max-w-lg text-pretty text-base leading-7 text-slate-600 sm:mt-4 sm:text-lg">
            Read genuine experiences from students and find the coaching that
            fits your goals.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center">
            <Button
              as={Link}
              to="/testimonials"
              className="group w-full sm:w-auto"
            >
              Explore Reviews
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Button>
            <Button
              as={Link}
              to="/testimonials"
              variant="ghost"
              size="md"
              className="w-full sm:w-auto"
            >
              Write a Review
            </Button>
          </div>
        </div>

        <div className="relative min-h-[22rem] overflow-hidden border-t border-slate-200 bg-indigo-50/60 md:min-h-0 md:border-l md:border-t-0">
          <img
            src={studentJourneyImage}
            alt="Student comparing coaching guidance and reviews"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[60%_40%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/15 via-transparent to-transparent" />

          {/* Decorative overlay cards (illustrative UI, hidden from assistive tech). */}
          <div
            className="absolute left-3 top-4 w-44 rounded-xl border border-white/70 bg-white/95 p-3 shadow-lg backdrop-blur-sm sm:left-8 sm:top-8 sm:w-52"
            aria-hidden="true"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Student review
              </span>
              <BadgeCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 flex gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <p className="mt-2 text-xs font-semibold leading-4 text-slate-700">
              “A clear plan made my preparation consistent.”
            </p>
            <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
              <span>Verified student</span>
              <span className="flex items-center gap-1">
                <ThumbsUp className="h-3 w-3" /> Helpful
              </span>
            </div>
          </div>

          <div
            className="absolute bottom-4 right-3 w-48 rounded-xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur-sm sm:bottom-8 sm:right-8 sm:w-56"
            aria-hidden="true"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
              <Building2 className="h-4 w-4 text-indigo-700" />
              Coaching shortlist
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-600">
                <span>Mentor-led guidance</span>
                <span className="font-bold text-emerald-600">4.9</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-100">
                <div className="h-full w-[92%] rounded-full bg-indigo-600" />
              </div>
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-600">
                <span>Student support</span>
                <span className="font-bold text-emerald-600">4.7</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-100">
                <div className="h-full w-[86%] rounded-full bg-indigo-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   MAP + TESTIMONIALS ("India's Most Disciplined Community")
   ========================================================================= */

const mapPinPositions = [
  { top: "16%", left: "41%" }, // Jammu & Kashmir
  { top: "25%", left: "38%" }, // Punjab
  { top: "27%", left: "45%" }, // Delhi / Haryana
  { top: "38%", left: "51%" }, // Uttar Pradesh
  { top: "36%", left: "33%" }, // Rajasthan
  { top: "40%", left: "61%" }, // Bihar / West Bengal
  { top: "32%", left: "81%" }, // North-East region
  { top: "50%", left: "29%" }, // Gujarat
  { top: "48%", left: "46%" }, // Madhya Pradesh
  { top: "58%", left: "37%" }, // Maharashtra
  { top: "55%", left: "53%" }, // Odisha / Telangana
  { top: "70%", left: "44%" }, // Karnataka / Andhra Pradesh
  { top: "83%", left: "43%" }, // Tamil Nadu / Kerala
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-amber-400" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </div>
  );
}

function testimonialAvatar(t, fallbackSeed) {
  return (
    t.avatar ||
    `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(t.name || t.id || fallbackSeed)}`
  );
}

function TestimonialCard({ t }) {
  return (
    <Card className="p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <img
            src={testimonialAvatar(t, "student")}
            alt=""
            loading="lazy"
            className="h-9 w-9 shrink-0 rounded-full bg-indigo-50"
          />
          <span className="truncate font-semibold text-slate-800">
            {t.name}
          </span>
        </div>
        <div
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[10px] text-white"
          aria-hidden="true"
        >
          ▶
        </div>
      </div>
      <p className="break-words text-sm leading-relaxed text-slate-600">
        {t.text}
      </p>
      <div className="mt-3">
        <Stars />
      </div>
    </Card>
  );
}

function CommunitySection() {
  const { data: testimonials, loading } = useAdminCollection("/testimonials");
  const [mapAspectRatio, setMapAspectRatio] = useState("1 / 1");

  // Two copies so the track can loop seamlessly; the second is hidden from AT.
  const loopedTestimonials =
    testimonials.length > 0 ? [...testimonials, ...testimonials] : [];

  return (
    <section
      className="overflow-hidden bg-slate-50 px-4 py-14 sm:px-6 sm:py-20 md:py-24"
      aria-labelledby="community-title"
    >
      <style>{`
        @keyframes community-scroll-y {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        .community-scroll-track { animation: community-scroll-y 30s linear infinite; }
        .community-scroll-wrapper:hover .community-scroll-track,
        .community-scroll-wrapper:focus-within .community-scroll-track,
        .community-scroll-wrapper:active .community-scroll-track { animation-play-state: paused; }

        @keyframes pin-drop-in {
          0% { opacity: 0; transform: translate(-50%, -50%) scale(0.3) translateY(-20px); }
          60% { opacity: 1; transform: translate(-50%, -50%) scale(1.15) translateY(0); }
          100% { opacity: 1; transform: translate(-50%, -50%) scale(1) translateY(0); }
        }
        @keyframes pin-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes pin-pulse-ring {
          0% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.45); }
          100% { box-shadow: 0 0 0 10px rgba(99, 102, 241, 0); }
        }
        .map-pin { animation: pin-drop-in 0.5s ease-out both; }
        .map-pin-float { animation: pin-float 3s ease-in-out infinite; }
        .map-pin-badge { animation: pin-pulse-ring 2s ease-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .community-scroll-track,
          .map-pin, .map-pin-float, .map-pin-badge { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="community-title"
          title="India's Most Disciplined Community"
        />

        <div className="mt-10 grid items-start gap-8 sm:mt-12 md:grid-cols-[1.3fr_1fr] md:gap-10">
          {/* India map */}
          <div
            className="relative mx-auto w-full max-w-md sm:max-w-xl md:max-w-2xl"
            style={{ aspectRatio: mapAspectRatio }}
          >
            <img
              src={indianMap}
              alt="Map of India"
              className="h-full w-full object-contain opacity-90"
              onLoad={(e) => {
                const { naturalWidth, naturalHeight } = e.target;
                if (naturalWidth && naturalHeight) {
                  setMapAspectRatio(`${naturalWidth} / ${naturalHeight}`);
                }
              }}
            />

            {mapPinPositions.map((pos, i) => {
              const t = testimonials[i];
              const avatarSrc = t
                ? testimonialAvatar(t, i)
                : `https://api.dicebear.com/7.x/avataaars/svg?seed=india-pin-${i}`;
              const showBadge = t?.rating >= 5;

              return (
                <div
                  key={t?.id ?? `pin-${i}`}
                  className="map-pin absolute -translate-x-1/2 -translate-y-1/2"
                  style={{
                    top: pos.top,
                    left: pos.left,
                    animationDelay: `${i * 0.08}s`,
                  }}
                  aria-hidden="true"
                >
                  <div className="map-pin-float relative">
                    <div
                      className={`flex items-center gap-0.5 rounded-full bg-white px-1 py-0.5 shadow-md ring-1 ring-slate-200 ${
                        showBadge ? "map-pin-badge" : ""
                      }`}
                    >
                      <img
                        src={avatarSrc}
                        alt=""
                        loading="lazy"
                        className="h-4 w-4 rounded-full sm:h-5 sm:w-5"
                      />
                      {showBadge && (
                        <span className="flex items-center gap-0.5 pr-0.5 text-[10px] font-bold text-slate-700">
                          5
                          <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                        </span>
                      )}
                    </div>
                    <div className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-white ring-1 ring-slate-200" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Testimonials — infinite vertical loop, pauses on hover / focus / touch */}
          <div className="community-scroll-wrapper relative h-[26rem] overflow-hidden sm:h-[30rem] md:h-[500px]">
            {loading ? (
              <div className="space-y-4" aria-busy="true">
                {Array.from({ length: 3 }).map((_, i) => (
                  <CardSkeleton key={i} />
                ))}
              </div>
            ) : testimonials.length > 0 ? (
              <>
                <div className="community-scroll-track flex flex-col gap-4">
                  {loopedTestimonials.map((t, i) => (
                    <div
                      key={`${t.id ?? i}-${i >= testimonials.length ? "b" : "a"}`}
                      aria-hidden={i >= testimonials.length ? true : undefined}
                    >
                      <TestimonialCard t={t} />
                    </div>
                  ))}
                </div>
                <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-slate-50 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-50 to-transparent" />
              </>
            ) : (
              <p className="pt-4 text-center text-sm text-slate-600">
                Student reviews will appear here soon.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   CONTACT
   ========================================================================= */

const socialLinkClass =
  "flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2";

function ContactSection() {
  return (
    <section
      className="relative overflow-hidden bg-slate-50 px-4 py-14 sm:px-6 sm:py-20 md:py-24"
      aria-labelledby="contact-title"
    >
      <div
        className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-violet-200/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <SectionHeading
          id="contact-title"
          eyebrow="We're Here to Help"
          title="Get in Touch With Us"
          description="Have a question or need guidance? Our team is always happy to help you on your preparation journey."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2">
          {/* Call us */}
          <div className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50 sm:p-8">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 transition-colors duration-300 group-hover:bg-indigo-100">
              <PhoneCall
                className="h-7 w-7 text-indigo-600"
                aria-hidden="true"
              />
            </div>

            <h3 className="mb-2 text-xl font-semibold text-slate-900">
              Call Us
            </h3>
            <p className="mb-4 text-sm text-slate-600">
              Speak directly with our support team
            </p>

            <a
              href="tel:+918826629459"
              className="inline-flex min-h-11 items-center rounded-lg px-2 text-xl font-semibold text-indigo-700 transition-colors duration-200 hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:text-2xl"
            >
              +91 8826629459
            </a>

            <p className="mt-3 text-sm text-slate-500">
              Available for queries anytime
            </p>
          </div>

          {/* Follow us */}
          <div className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50 sm:p-8">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 transition-colors duration-300 group-hover:bg-violet-100">
              <Instagram
                className="h-7 w-7 text-violet-600"
                aria-hidden="true"
              />
            </div>

            <h3 className="mb-2 text-xl font-semibold text-slate-900">
              Follow Us
            </h3>
            <p className="mb-5 text-sm text-slate-600">
              Stay connected with MentorSir
            </p>

            <div className="flex items-center justify-center gap-4">
              <a
                href="https://www.instagram.com/mentorsir.official"
                target="_blank"
                rel="noopener noreferrer"
                className={`${socialLinkClass} hover:border-pink-200 hover:bg-pink-50 hover:text-pink-600`}
                title="Instagram"
                aria-label="MentorSir on Instagram"
              >
                <Instagram className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href="https://t.me/mentorsir"
                target="_blank"
                rel="noopener noreferrer"
                className={`${socialLinkClass} hover:border-sky-200 hover:bg-sky-50 hover:text-sky-600`}
                title="Telegram"
                aria-label="MentorSir on Telegram"
              >
                <Send className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href="https://m.youtube.com/@mentorsir.official"
                target="_blank"
                rel="noopener noreferrer"
                className={`${socialLinkClass} hover:border-red-200 hover:bg-red-50 hover:text-red-600`}
                title="YouTube"
                aria-label="MentorSir on YouTube"
              >
                <Youtube className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Stay updated with our latest content
            </p>
          </div>
        </div>

        {/* Support CTA */}
        <div className="relative isolate mt-6 overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50 p-6 shadow-sm sm:mt-8 sm:p-10">
          <div
            className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-indigo-200/30 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-violet-200/30 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
              <Mail className="h-6 w-6 text-indigo-600" aria-hidden="true" />
            </div>

            <h3 className="mb-2 text-xl font-semibold text-slate-900">
              Have any questions?
            </h3>

            <p className="mx-auto max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
              Email us anytime. Our support team is here to help and will get
              back to you as soon as possible.
            </p>

            <Button
              as="a"
              href="mailto:support@mentorsir.com"
              className="mt-6 w-full sm:w-auto"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email Support
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   MAIN HERO SECTION
   ========================================================================= */

const HeroSection = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="relative overflow-x-clip bg-white text-slate-800">
      <JourneySlider />
      <ImpactSection />
      <MeetMentorsSection />
      <MainsPrograms />
      <ComparisonSection />
      <CoachingReviewsBanner />
      <CommunitySection />
      <ContactSection />
    </section>
  );
};

export default HeroSection;

// import React, { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   Star,
//   ArrowRight,
//   PhoneCall,
//   Instagram,
//   Youtube,
//   Mail,
//   Send,
//   BookOpen,
//   // comparison table icons
//   FileText,
//   MessageCircle,
//   Newspaper,
//   ListChecks,
//   Bookmark,
//   IndianRupee,
//   CheckCircle2,
//   GraduationCap,
//   BriefcaseBusiness,
//   BadgeCheck,
//   ThumbsUp,
//   Building2,
// } from "lucide-react";
// // eslint-disable-next-line no-unused-vars
// import { motion } from "framer-motion";

// import studentJourneyImage from "../assets/students-image.png";
// import mentorJourneyImage from "../assets/mentorship-image.png";
// import MainsPrograms from "./MainsPrograms";

// import indianMap from "../assets/stuff/indianmap.png";
// import api from "../services/api/client";
// import {
//   Button,
//   Card,
//   CardSkeleton,
//   SectionHeading,
// } from "./SectionPrimitives";

// /* =========================================================================
//    SHARED HELPERS
//    ========================================================================= */

// const prefersReducedMotion = () =>
//   typeof window !== "undefined" &&
//   typeof window.matchMedia === "function" &&
//   window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// /* =========================================================================
//    ADMIN-PORTAL DATA LAYER
//    Every section that shows mentors, programs, or testimonials pulls from
//    here — nothing in this file is hardcoded content.
//    ========================================================================= */

// const ADMIN_API_BASE = "/api";

// function useAdminCollection(path) {
//   const [state, setState] = useState({ data: [], loading: true, error: null });

//   useEffect(() => {
//     let cancelled = false;
//     setState((prev) => ({ ...prev, loading: true, error: null }));

//     fetch(`${ADMIN_API_BASE}${path}`)
//       .then((res) => {
//         if (!res.ok) throw new Error(`Failed to load ${path}`);
//         return res.json();
//       })
//       .then((payload) => {
//         if (cancelled) return;
//         const list = Array.isArray(payload) ? payload : payload?.results || [];
//         setState({ data: list, loading: false, error: null });
//       })
//       .catch((error) => {
//         if (cancelled) return;
//         setState({ data: [], loading: false, error });
//       });

//     return () => {
//       cancelled = true;
//     };
//   }, [path]);

//   return state;
// }

// /* =========================================================================
//    HERO — JOURNEY SLIDER
//    ========================================================================= */

// const journeySlides = [
//   {
//     eyebrow: "For students",
//     title: "Find the Right Mentor. Build Your Future.",
//     description:
//       "Connect with experienced mentors, get personalized guidance, and accelerate your preparation with a structured mentorship experience.",
//     benefits: [
//       "Personalized guidance",
//       "Clear, focused preparation",
//       "Learn from proven experts",
//     ],
//     cta: "Find a Mentor",
//     image: studentJourneyImage,
//     // Subject sits right of centre; keep the person + laptop in frame.
//     imageClass: "object-[60%_40%]",
//     icon: GraduationCap,
//     action: "mentors",
//   },
//   {
//     eyebrow: "For mentors",
//     title: "Share Your Expertise. Inspire the Next Generation.",
//     description:
//       "Join our mentor community, help ambitious students achieve their goals, and turn your expertise into meaningful impact.",
//     benefits: [
//       "Build your professional presence",
//       "Guide ambitious learners",
//       "Create meaningful impact",
//     ],
//     cta: "Become a Mentor",
//     image: mentorJourneyImage,
//     // This artwork has its headline baked in near the top, so anchor to the top
//     // instead of cropping it in half.
//     imageClass: "object-top",
//     icon: BriefcaseBusiness,
//     action: "mentor-register",
//   },
// ];

// function JourneySlide({ slide, active }) {
//   const Icon = slide.icon;
//   const arrow = (
//     <ArrowRight
//       className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
//       aria-hidden="true"
//     />
//   );
//   const cta =
//     slide.action === "mentors" ? (
//       <Button as={Link} to="/mentors" className="group w-full sm:w-auto">
//         {slide.cta}
//         {arrow}
//       </Button>
//     ) : (
//       <Button
//         as="button"
//         type="button"
//         onClick={() =>
//           window.dispatchEvent(
//             new CustomEvent("openMentorRegisterModal", {
//               detail: { role: "mentor", mode: "register" },
//             }),
//           )
//         }
//         className="group w-full sm:w-auto"
//       >
//         {slide.cta}
//         {arrow}
//       </Button>
//     );

//   return (
//     <article
//       className="flex w-full shrink-0 flex-col bg-white md:min-h-[26rem] md:flex-row"
//       aria-hidden={!active}
//       // React 19: removes the off-screen slide's links/buttons from tab order.
//       inert={!active}
//     >
//       <div className="flex flex-col justify-center px-5 py-8 sm:p-8 md:basis-1/2 lg:p-12">
//         <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-indigo-700 sm:text-sm">
//           <Icon className="h-4 w-4" aria-hidden="true" />
//           {slide.eyebrow}
//         </div>
//         <h2 className="mt-3 max-w-xl text-balance font-serif text-[1.75rem] font-semibold leading-[1.15] tracking-tight text-slate-900 min-[400px]:text-3xl sm:mt-4 sm:text-4xl lg:text-[2.5rem]">
//           {slide.title}
//         </h2>
//         <p className="mt-3 max-w-xl text-pretty text-[15px] leading-7 text-slate-600 sm:mt-4 sm:text-lg">
//           {slide.description}
//         </p>
//         <ul className="mt-5 grid gap-2.5 text-sm font-medium text-slate-700 sm:mt-6 sm:gap-3 sm:text-base">
//           {slide.benefits.map((benefit) => (
//             <li key={benefit} className="flex items-start gap-3">
//               <CheckCircle2
//                 className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600"
//                 aria-hidden="true"
//               />
//               {benefit}
//             </li>
//           ))}
//         </ul>
//         <div className="mt-6 sm:mt-7">{cta}</div>
//       </div>

//       {/* Fills whatever height the tallest slide sets, so no empty band under the
//           shorter slide's image on phones. */}
//       <div className="relative min-h-60 w-full flex-1 overflow-hidden bg-slate-100 sm:min-h-72 md:min-h-0 md:flex-none md:basis-1/2">
//         <img
//           src={slide.image}
//           alt=""
//           loading={slide.action === "mentors" ? "eager" : "lazy"}
//           decoding="async"
//           className={`absolute inset-0 h-full w-full object-cover ${slide.imageClass}`}
//         />
//       </div>
//     </article>
//   );
// }

// function JourneySlider() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);

//   useEffect(() => {
//     if (isPaused || prefersReducedMotion()) return undefined;
//     const timer = setInterval(() => {
//       setActiveIndex(
//         (currentIndex) => (currentIndex + 1) % journeySlides.length,
//       );
//     }, 5000);
//     return () => clearInterval(timer);
//   }, [isPaused]);

//   return (
//     <section
//       className="w-full border-b border-slate-200 bg-slate-50 px-3 pb-6 pt-4 sm:px-6 sm:pb-10 sm:pt-10 lg:px-10 lg:pb-12"
//       aria-label="MentorSir journeys"
//       onMouseEnter={() => setIsPaused(true)}
//       onMouseLeave={() => setIsPaused(false)}
//       onFocusCapture={() => setIsPaused(true)}
//       onBlurCapture={(event) => {
//         if (!event.currentTarget.contains(event.relatedTarget))
//           setIsPaused(false);
//       }}
//       onTouchStart={() => setIsPaused(true)}
//     >
//       <div className="mx-auto w-full max-w-[1440px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//         <div className="overflow-hidden">
//           <div
//             className="flex will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
//             style={{ transform: `translate3d(-${activeIndex * 100}%,0,0)` }}
//           >
//             {journeySlides.map((slide, index) => (
//               <JourneySlide
//                 key={slide.eyebrow}
//                 slide={slide}
//                 active={index === activeIndex}
//               />
//             ))}
//           </div>
//         </div>
//         <div
//           className="grid grid-cols-2 border-t border-slate-200 bg-white"
//           role="group"
//           aria-label="Journey slides"
//         >
//           {journeySlides.map((slide, index) => (
//             <button
//               key={slide.eyebrow}
//               type="button"
//               onClick={() => setActiveIndex(index)}
//               aria-label={`Show ${slide.eyebrow.toLowerCase()}`}
//               aria-current={activeIndex === index ? "true" : undefined}
//               className={`min-h-12 cursor-pointer border-r border-slate-200 px-3 py-3 text-xs font-semibold tracking-wide transition-colors duration-200 last:border-r-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400 sm:text-sm ${
//                 activeIndex === index
//                   ? "bg-indigo-600 text-white"
//                   : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"
//               }`}
//             >
//               {slide.eyebrow}
//             </button>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* =========================================================================
//    IMPACT
//    ========================================================================= */

// const AnimatedCounter = ({ target, label, suffix, index = 0 }) => {
//   const [count, setCount] = useState(0);
//   const [isVisible, setIsVisible] = useState(false);
//   const ref = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) setIsVisible(true);
//       },
//       { threshold: 0.3 },
//     );
//     if (ref.current) observer.observe(ref.current);
//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     if (!isVisible) return undefined;
//     if (prefersReducedMotion()) {
//       setCount(target);
//       return undefined;
//     }
//     const duration = 1400;
//     const stepTime = 16;
//     const totalSteps = duration / stepTime;
//     const increment = target / totalSteps;
//     let current = 0;
//     const timer = setInterval(() => {
//       current += increment;
//       if (current >= target) {
//         setCount(target);
//         clearInterval(timer);
//       } else {
//         setCount(Math.floor(current));
//       }
//     }, stepTime);
//     return () => clearInterval(timer);
//   }, [isVisible, target]);

//   return (
//     <motion.div
//       ref={ref}
//       initial={{ opacity: 0, y: 16 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.4, delay: index * 0.1 }}
//       className="flex flex-col items-center text-center"
//       // Announce the final figure once, not every animation frame.
//       role="group"
//       aria-label={`${target.toLocaleString("en-IN")}${suffix} ${label}`}
//     >
//       <div
//         className="text-[1.65rem] font-bold tabular-nums tracking-tight text-slate-900 min-[400px]:text-3xl sm:text-5xl"
//         aria-hidden="true"
//       >
//         {count.toLocaleString("en-IN")}
//         {suffix}
//       </div>
//       <div
//         className="mt-1 text-[11px] font-medium leading-tight text-slate-600 min-[400px]:text-xs sm:mt-1.5 sm:text-sm"
//         aria-hidden="true"
//       >
//         {label}
//       </div>
//     </motion.div>
//   );
// };

// function ImpactSection() {
//   const stats = [
//     { target: 2500, suffix: "+", label: "Students" },
//     { target: 2000, suffix: "+", label: "Sessions Completed" },
//     { target: 500, suffix: "+", label: "Mentors" },
//   ];

//   return (
//     <section
//       className="bg-slate-50 px-4 py-10 sm:px-6 sm:py-16"
//       aria-labelledby="impact-title"
//     >
//       <h2 id="impact-title" className="sr-only">
//         MentorSir impact
//       </h2>
//       {/* Three columns at every width — short labels keep this readable at 320px. */}
//       <div className="mx-auto grid max-w-4xl grid-cols-3 divide-x divide-slate-300">
//         {stats.map((stat, i) => (
//           <div key={stat.label} className="px-1.5 min-[400px]:px-3 sm:px-6">
//             <AnimatedCounter index={i} {...stat} />
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// /* =========================================================================
//    MEET MENTORS
//    Homepage rules (per product spec):
//      - 3 cards per row on desktop, 2 on tablet, 1 on mobile.
//      - 9 mentors max (3 rows of 3).
//      - "Load More Mentors" links to the full /mentors page.
//    ========================================================================= */

// const HOMEPAGE_MENTOR_LIMIT = 9;

// // Maps a record from `/mentors/public` into the shape MentorCard expects.
// function normalizeMentorPreview(mentor) {
//   const name =
//     mentor.name ||
//     [mentor.firstName, mentor.lastName].filter(Boolean).join(" ") ||
//     "Mentor";
//   const title =
//     [mentor.designation, mentor.organization].filter(Boolean).join(" · ") ||
//     mentor.qualification ||
//     "";

//   const expertise =
//     Array.isArray(mentor.expertise) && mentor.expertise.length > 0
//       ? mentor.expertise
//       : Array.isArray(mentor.languages) && mentor.languages.length > 0
//         ? mentor.languages
//         : [mentor.qualification, mentor.organization].filter(Boolean);

//   return {
//     id: mentor.id || mentor._id || name,
//     name,
//     photo: mentor.photo || mentor.profilePhotoUrl || null,
//     title,
//     expertise: expertise.filter(Boolean).slice(0, 3),
//     // Backend-driven only — never hardcoded/derived client-side.
//     isRecommendedByMentorSir: Boolean(mentor.isRecommendedByMentorSir),
//   };
// }

// // Profile photo with an initials fallback so a broken image never shifts layout.
// function MentorAvatar({ photo, name }) {
//   const [imgError, setImgError] = useState(false);
//   const initials = (name || "Mentor")
//     .split(" ")
//     .filter(Boolean)
//     .slice(0, 2)
//     .map((part) => part[0]?.toUpperCase())
//     .join("");

//   if (!photo || imgError) {
//     return (
//       <div className="flex h-full w-full items-center justify-center bg-indigo-100 text-2xl font-semibold text-indigo-600">
//         {initials || <GraduationCap className="h-9 w-9" aria-hidden="true" />}
//       </div>
//     );
//   }

//   return (
//     <img
//       src={photo}
//       alt={name}
//       loading="lazy"
//       decoding="async"
//       onError={() => setImgError(true)}
//       className="h-full w-full object-cover object-top transition-transform duration-300 motion-safe:group-hover:scale-105"
//     />
//   );
// }

// // Normal case on phones so the full label fits; uppercase badge on the photo from sm up.
// const recommendedBadgeClass =
//   "items-center gap-1 rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[11px] font-bold normal-case leading-tight tracking-normal text-indigo-700 sm:text-[10px] sm:uppercase sm:tracking-wide";

// // Phones (<sm): compact row — small photo beside the name, so nine mentors don't
// // become nine full-height photo blocks. sm and up: the vertical photo-on-top card.
// function MentorCard({ mentor }) {
//   const badgeContent = (
//     <>
//       <BadgeCheck
//         className="h-3 w-3 shrink-0 text-indigo-600"
//         aria-hidden="true"
//       />
//       <span>Recommended by MentorSir</span>
//     </>
//   );

//   return (
//     <Card interactive className="group flex h-full flex-col overflow-hidden">
//       <div className="flex items-start gap-4 p-4 pb-0 sm:block sm:p-0">
//         <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-indigo-50 sm:aspect-[4/3] sm:h-auto sm:w-full sm:rounded-none">
//           <MentorAvatar photo={mentor.photo} name={mentor.name} />

//           {mentor.isRecommendedByMentorSir && (
//             <span
//               className={`absolute left-3 top-3 hidden max-w-[calc(100%-1.5rem)] border-white/80 bg-white/95 shadow-sm backdrop-blur-sm sm:inline-flex ${recommendedBadgeClass}`}
//             >
//               {badgeContent}
//             </span>
//           )}
//         </div>

//         <div className="min-w-0 flex-1 sm:px-5 sm:pt-5">
//           <h3 className="break-words text-base font-semibold leading-snug text-slate-900">
//             {mentor.name}
//           </h3>
//           {mentor.title && (
//             <p className="mt-0.5 break-words text-sm text-slate-600">
//               {mentor.title}
//             </p>
//           )}
//           {mentor.isRecommendedByMentorSir && (
//             <span
//               className={`mt-2 inline-flex max-w-full sm:hidden ${recommendedBadgeClass}`}
//             >
//               {badgeContent}
//             </span>
//           )}
//         </div>
//       </div>

//       <div className="flex flex-1 flex-col px-4 pb-4 pt-3 sm:px-5 sm:pb-5 sm:pt-0">
//         {mentor.expertise.length > 0 && (
//           <ul className="space-y-1.5 sm:mt-3">
//             {mentor.expertise.map((point) => (
//               <li
//                 key={point}
//                 className="flex items-start gap-2 text-sm leading-snug text-slate-600"
//               >
//                 <span
//                   className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
//                   aria-hidden="true"
//                 />
//                 <span className="min-w-0 break-words">{point}</span>
//               </li>
//             ))}
//           </ul>
//         )}

//         <div className="mt-auto pt-4 sm:pt-5">
//           <Button
//             as={Link}
//             to={`/mentors/${mentor.id}`}
//             variant="primary"
//             size="md"
//             className="w-full"
//           >
//             Book 1:1
//           </Button>
//         </div>
//       </div>
//     </Card>
//   );
// }

// function MeetMentorsSection() {
//   const [mentors, setMentors] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [hasError, setHasError] = useState(false);

//   // Same admin-approved endpoint the "/mentors" page uses.
//   useEffect(() => {
//     let isMounted = true;

//     api
//       .get("/mentors/public")
//       .then((response) => {
//         if (!isMounted) return;
//         const items = Array.isArray(response?.data?.data)
//           ? response.data.data
//           : [];
//         setMentors(
//           items.slice(0, HOMEPAGE_MENTOR_LIMIT).map(normalizeMentorPreview),
//         );
//       })
//       .catch((error) => {
//         console.error("Failed to load approved mentors:", error);
//         if (isMounted) setHasError(true);
//       })
//       .finally(() => {
//         if (isMounted) setLoading(false);
//       });

//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   return (
//     <section
//       className="bg-white px-4 py-14 sm:px-6 sm:py-20 md:py-24"
//       aria-labelledby="mentors-title"
//     >
//       <div className="mx-auto max-w-6xl">
//         <SectionHeading
//           id="mentors-title"
//           eyebrow="Our mentors"
//           title="Meet the Mentors"
//           description="Learn from mentors who've walked the path and know exactly what it takes to clear it."
//         />

//         <div
//           className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
//           aria-busy={loading}
//         >
//           {loading
//             ? Array.from({ length: HOMEPAGE_MENTOR_LIMIT }).map((_, i) => (
//                 <CardSkeleton key={i} withImage />
//               ))
//             : mentors.map((mentor) => (
//                 <MentorCard key={mentor.id ?? mentor.name} mentor={mentor} />
//               ))}
//         </div>

//         {!loading && hasError && mentors.length === 0 && (
//           <p className="mt-10 text-center text-sm text-slate-600" role="status">
//             We couldn't load mentors right now. Please try again shortly.
//           </p>
//         )}

//         {!loading && !hasError && mentors.length === 0 && (
//           <p className="mt-10 text-center text-sm text-slate-600">
//             Mentor profiles will appear here as soon as they're added.
//           </p>
//         )}

//         {!loading && mentors.length > 0 && (
//           <div className="mt-10 flex justify-center sm:mt-12">
//             <Button
//               as={Link}
//               to="/mentors"
//               variant="secondary"
//               className="w-full sm:w-auto"
//             >
//               Load More Mentors
//               <ArrowRight className="h-4 w-4" aria-hidden="true" />
//             </Button>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

// /* =========================================================================
//    COMPARISON
//    Desktop/tablet (md+): a real table.
//    Mobile: one stacked card per feature — no horizontal scrolling.
//    ========================================================================= */

// const rows = [
//   {
//     icon: FileText,
//     feature: "Focus",
//     traditionalcoaching: { type: "text", label: "Content Delivery" },
//     traditionalmentorship: { type: "text", label: "Strategy & Guidance" },
//     mentorsir: { type: "text", label: "Complete Aspirant Development" },
//   },
//   {
//     icon: BookOpen,
//     feature: "Academics",
//     traditionalcoaching: { type: "text", label: "Generic" },
//     traditionalmentorship: { type: "text", label: "Personalized" },
//     mentorsir: { type: "text", label: "Personalized + Data Backed" },
//   },
//   {
//     icon: MessageCircle,
//     feature: "Mentor Accessibility",
//     traditionalcoaching: { type: "text", label: "Limited" },
//     traditionalmentorship: { type: "text", label: "Moderate" },
//     mentorsir: { type: "text", label: "Continuous Ecosystem" },
//   },
//   {
//     icon: Newspaper,
//     feature: "Accountability",
//     traditionalcoaching: { type: "text", label: "Weak" },
//     traditionalmentorship: { type: "text", label: "Moderate" },
//     mentorsir: { type: "text", label: "Strong" },
//   },
//   {
//     icon: ListChecks,
//     feature: "Physical & Mental Well-being",
//     traditionalcoaching: { type: "text", label: "Not Included" },
//     traditionalmentorship: { type: "text", label: "Not Included" },
//     mentorsir: { type: "text", label: "Core Pillar" },
//   },
//   {
//     icon: Bookmark,
//     feature: "Performance Analytics Basics",
//     traditionalcoaching: { type: "text", label: "Basic" },
//     traditionalmentorship: { type: "text", label: "Minimal" },
//     mentorsir: { type: "text", label: "Data-Driven Tracking" },
//   },
//   {
//     icon: IndianRupee,
//     feature: "Pricing",
//     traditionalcoaching: { type: "text", label: "₹1.5 lakhs - 3.0 lakhs+" },
//     traditionalmentorship: { type: "text", label: "₹75k - 1.0 lakh+" },
//     mentorsir: {
//       type: "text",
//       label: "Aim to reduce cost of coaching to ₹0.0",
//     },
//   },
// ];

// function CellView({ cell, highlight = false }) {
//   if (!cell) return null;

//   switch (cell.type) {
//     case "yes":
//       return (
//         <div className="flex justify-center">
//           <span className="text-sm font-semibold text-emerald-700 md:text-base">
//             Yes
//           </span>
//         </div>
//       );
//     case "no":
//       return (
//         <div className="flex justify-center">
//           <span className="text-sm font-semibold text-rose-600 md:text-base">
//             No
//           </span>
//         </div>
//       );
//     case "text":
//     default:
//       return (
//         <div
//           className={`text-balance text-center text-sm font-medium leading-snug lg:text-base ${
//             highlight ? "text-indigo-700" : "text-slate-600"
//           }`}
//         >
//           <div>{cell.label}</div>
//           {cell.sub && <div className="text-xs text-slate-500">{cell.sub}</div>}
//         </div>
//       );
//   }
// }

// // Plain-text value of a cell, for the stacked mobile layout.
// function cellText(cell) {
//   if (!cell) return "";
//   if (cell.type === "yes") return "Yes";
//   if (cell.type === "no") return "No";
//   return cell.label;
// }

// function ComparisonCards() {
//   return (
//     <ul className="space-y-4 md:hidden">
//       {rows.map((r) => {
//         const Icon = r.icon;
//         return (
//           <li key={r.feature}>
//             <Card className="overflow-hidden">
//               <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50 px-4 py-3.5">
//                 <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50">
//                   <Icon
//                     className="h-4 w-4 text-indigo-600"
//                     aria-hidden="true"
//                   />
//                 </div>
//                 <h3 className="text-[15px] font-semibold text-slate-900">
//                   {r.feature}
//                 </h3>
//               </div>

//               <dl className="divide-y divide-slate-100">
//                 <div className="flex items-start justify-between gap-4 px-4 py-3">
//                   <dt className="shrink-0 text-xs font-medium text-slate-500">
//                     Traditional Coaching
//                   </dt>
//                   <dd className="min-w-0 text-right text-sm text-slate-600">
//                     {cellText(r.traditionalcoaching)}
//                   </dd>
//                 </div>
//                 <div className="flex items-start justify-between gap-4 px-4 py-3">
//                   <dt className="shrink-0 text-xs font-medium text-slate-500">
//                     Traditional Mentorship
//                   </dt>
//                   <dd className="min-w-0 text-right text-sm text-slate-600">
//                     {cellText(r.traditionalmentorship)}
//                   </dd>
//                 </div>
//                 <div className="flex items-start justify-between gap-4 bg-indigo-50/70 px-4 py-3.5">
//                   <dt className="flex shrink-0 items-center gap-1.5 text-xs font-bold text-indigo-700">
//                     <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
//                     MentorSir
//                   </dt>
//                   <dd className="min-w-0 text-right text-sm font-semibold text-indigo-700">
//                     {cellText(r.mentorsir)}
//                   </dd>
//                 </div>
//               </dl>
//             </Card>
//           </li>
//         );
//       })}
//     </ul>
//   );
// }

// function ComparisonTable() {
//   return (
//     <div className="relative hidden overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_20px_70px_-25px_rgba(15,23,42,0.18)] md:block">
//       <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent" />

//       <table className="w-full table-fixed border-separate border-spacing-0">
//         <caption className="sr-only">
//           MentorSir compared with traditional coaching and traditional
//           mentorship
//         </caption>
//         <colgroup>
//           <col className="w-[31%]" />
//           <col className="w-[23%]" />
//           <col className="w-[23%]" />
//           <col className="w-[23%]" />
//         </colgroup>

//         <thead>
//           <tr>
//             <th
//               scope="col"
//               className="border-b border-slate-200 bg-slate-50/70 px-5 py-6 text-left lg:px-7"
//             >
//               <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
//                 Compare
//               </span>
//             </th>

//             <th
//               scope="col"
//               className="border-b border-slate-200 bg-slate-50/70 px-3 py-6 text-center"
//             >
//               <span className="text-sm font-semibold text-slate-700 lg:text-base">
//                 Traditional
//               </span>
//               <span className="mt-1 block text-xs font-medium text-slate-500">
//                 Coaching
//               </span>
//             </th>

//             <th
//               scope="col"
//               className="border-b border-slate-200 bg-slate-50/70 px-3 py-6 text-center"
//             >
//               <span className="text-sm font-semibold text-slate-700 lg:text-base">
//                 Traditional
//               </span>
//               <span className="mt-1 block text-xs font-medium text-slate-500">
//                 Mentorship
//               </span>
//             </th>

//             <th
//               scope="col"
//               className="relative border-b border-indigo-200 bg-gradient-to-b from-indigo-50 to-white px-3 py-5 text-center"
//             >
//               <div className="absolute inset-x-4 top-0 h-1 rounded-b-full bg-indigo-500" />
//               <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-indigo-200 bg-white px-3 py-1 shadow-sm">
//                 <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
//                 <span className="text-xs font-bold tracking-wide text-indigo-700">
//                   RECOMMENDED
//                 </span>
//               </div>
//               <span className="mt-2 block text-base font-bold text-slate-900 lg:text-lg">
//                 MentorSir
//               </span>
//             </th>
//           </tr>
//         </thead>

//         <tbody>
//           {rows.map((r, i) => {
//             const Icon = r.icon;
//             const isLast = i === rows.length - 1;

//             return (
//               <tr
//                 key={r.feature}
//                 className="group transition-colors duration-200 hover:bg-slate-50/60"
//               >
//                 <th
//                   scope="row"
//                   className={`px-5 py-5 text-left font-normal lg:px-7 lg:py-6 ${
//                     !isLast ? "border-b border-slate-100" : ""
//                   }`}
//                 >
//                   <div className="flex items-center gap-3">
//                     <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 transition-colors duration-300 group-hover:bg-indigo-100">
//                       <Icon
//                         className="h-4 w-4 text-indigo-600 lg:h-5 lg:w-5"
//                         aria-hidden="true"
//                       />
//                     </div>
//                     <span className="text-sm font-semibold text-slate-800 lg:text-base">
//                       {r.feature}
//                     </span>
//                   </div>
//                 </th>

//                 <td
//                   className={`px-3 py-5 text-center lg:py-6 ${
//                     !isLast ? "border-b border-slate-100" : ""
//                   }`}
//                 >
//                   <CellView cell={r.traditionalcoaching} />
//                 </td>

//                 <td
//                   className={`px-3 py-5 text-center lg:py-6 ${
//                     !isLast ? "border-b border-slate-100" : ""
//                   }`}
//                 >
//                   <CellView cell={r.traditionalmentorship} />
//                 </td>

//                 <td
//                   className={`relative bg-gradient-to-b from-indigo-50/50 to-indigo-50/20 px-3 py-5 text-center lg:py-6 ${
//                     !isLast ? "border-b border-indigo-100/70" : ""
//                   }`}
//                 >
//                   <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-indigo-200" />
//                   <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-indigo-200" />
//                   <CellView cell={r.mentorsir} highlight />
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>

//       <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-4 lg:px-7">
//         <p className="flex items-center justify-center gap-2 text-center text-sm font-medium text-slate-600">
//           <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
//           Built around personalized guidance, accountability, and consistent
//           progress.
//         </p>
//       </div>
//     </div>
//   );
// }

// function ComparisonSection() {
//   return (
//     <section
//       className="relative overflow-hidden bg-slate-50 px-4 py-14 sm:px-6 sm:py-20 md:py-24"
//       aria-labelledby="comparison-title"
//     >
//       <div
//         className="pointer-events-none absolute inset-0 overflow-hidden"
//         aria-hidden="true"
//       >
//         <div className="absolute left-1/2 top-0 h-[420px] w-[720px] max-w-full -translate-x-1/2 rounded-full bg-indigo-100/40 blur-3xl" />
//         <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-violet-100/40 blur-3xl" />
//       </div>

//       <div className="relative mx-auto max-w-6xl">
//         <SectionHeading
//           id="comparison-title"
//           eyebrow="Why MentorSir"
//           title="A better way to prepare"
//           description="See how MentorSir compares with traditional coaching and mentorship."
//         />

//         <div className="mt-10 sm:mt-12 md:mt-14">
//           <ComparisonCards />
//           <ComparisonTable />

//           <p className="mt-6 text-center text-sm font-medium text-slate-600 md:hidden">
//             Built around personalized guidance, accountability, and consistent
//             progress.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* =========================================================================
//    REVIEWS BANNER
//    ========================================================================= */

// function CoachingReviewsBanner() {
//   return (
//     <section
//       className="w-full bg-white px-4 py-14 sm:px-6 sm:py-20"
//       aria-labelledby="coaching-reviews-title"
//     >
//       <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-2">
//         <div className="flex flex-col justify-center px-5 py-8 sm:p-10 lg:p-14">
//           <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-indigo-700 sm:text-sm">
//             <MessageCircle className="h-4 w-4" aria-hidden="true" />
//             Student reviews
//           </div>
//           <h2
//             id="coaching-reviews-title"
//             className="mt-3 max-w-xl text-balance font-serif text-[1.75rem] font-semibold leading-tight tracking-tight text-slate-900 min-[400px]:text-3xl sm:mt-4 sm:text-4xl lg:text-[2.5rem]"
//           >
//             Real Student Reviews. Better Decisions.
//           </h2>
//           <p className="mt-3 max-w-lg text-pretty text-base leading-7 text-slate-600 sm:mt-4 sm:text-lg">
//             Read genuine experiences from students and find the coaching that
//             fits your goals.
//           </p>
//           <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center">
//             <Button
//               as={Link}
//               to="/testimonials"
//               className="group w-full sm:w-auto"
//             >
//               Explore Reviews
//               <ArrowRight
//                 className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
//                 aria-hidden="true"
//               />
//             </Button>
//             <Button
//               as={Link}
//               to="/testimonials"
//               variant="ghost"
//               size="md"
//               className="w-full sm:w-auto"
//             >
//               Write a Review
//             </Button>
//           </div>
//         </div>

//         <div className="relative min-h-[22rem] overflow-hidden border-t border-slate-200 bg-indigo-50/60 md:min-h-0 md:border-l md:border-t-0">
//           <img
//             src={studentJourneyImage}
//             alt="Student comparing coaching guidance and reviews"
//             loading="lazy"
//             decoding="async"
//             className="absolute inset-0 h-full w-full object-cover object-[60%_40%]"
//           />
//           <div className="absolute inset-0 bg-gradient-to-r from-slate-950/15 via-transparent to-transparent" />

//           {/* Decorative overlay cards (illustrative UI, hidden from assistive tech). */}
//           <div
//             className="absolute left-3 top-4 w-44 rounded-xl border border-white/70 bg-white/95 p-3 shadow-lg backdrop-blur-sm sm:left-8 sm:top-8 sm:w-52"
//             aria-hidden="true"
//           >
//             <div className="flex items-center justify-between">
//               <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
//                 Student review
//               </span>
//               <BadgeCheck className="h-4 w-4 text-emerald-600" />
//             </div>
//             <div className="mt-2 flex gap-0.5 text-amber-400">
//               {Array.from({ length: 5 }).map((_, index) => (
//                 <Star key={index} className="h-3.5 w-3.5 fill-current" />
//               ))}
//             </div>
//             <p className="mt-2 text-xs font-semibold leading-4 text-slate-700">
//               “A clear plan made my preparation consistent.”
//             </p>
//             <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
//               <span>Verified student</span>
//               <span className="flex items-center gap-1">
//                 <ThumbsUp className="h-3 w-3" /> Helpful
//               </span>
//             </div>
//           </div>

//           <div
//             className="absolute bottom-4 right-3 w-48 rounded-xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur-sm sm:bottom-8 sm:right-8 sm:w-56"
//             aria-hidden="true"
//           >
//             <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
//               <Building2 className="h-4 w-4 text-indigo-700" />
//               Coaching shortlist
//             </div>
//             <div className="mt-3 space-y-2">
//               <div className="flex items-center justify-between text-[11px] font-medium text-slate-600">
//                 <span>Mentor-led guidance</span>
//                 <span className="font-bold text-emerald-600">4.9</span>
//               </div>
//               <div className="h-1.5 rounded-full bg-slate-100">
//                 <div className="h-full w-[92%] rounded-full bg-indigo-600" />
//               </div>
//               <div className="flex items-center justify-between text-[11px] font-medium text-slate-600">
//                 <span>Student support</span>
//                 <span className="font-bold text-emerald-600">4.7</span>
//               </div>
//               <div className="h-1.5 rounded-full bg-slate-100">
//                 <div className="h-full w-[86%] rounded-full bg-indigo-400" />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* =========================================================================
//    MAP + TESTIMONIALS ("India's Most Disciplined Community")
//    ========================================================================= */

// const mapPinPositions = [
//   { top: "16%", left: "41%" }, // Jammu & Kashmir
//   { top: "25%", left: "38%" }, // Punjab
//   { top: "27%", left: "45%" }, // Delhi / Haryana
//   { top: "38%", left: "51%" }, // Uttar Pradesh
//   { top: "36%", left: "33%" }, // Rajasthan
//   { top: "40%", left: "61%" }, // Bihar / West Bengal
//   { top: "32%", left: "81%" }, // North-East region
//   { top: "50%", left: "29%" }, // Gujarat
//   { top: "48%", left: "46%" }, // Madhya Pradesh
//   { top: "58%", left: "37%" }, // Maharashtra
//   { top: "55%", left: "53%" }, // Odisha / Telangana
//   { top: "70%", left: "44%" }, // Karnataka / Andhra Pradesh
//   { top: "83%", left: "43%" }, // Tamil Nadu / Kerala
// ];

// function Stars() {
//   return (
//     <div className="flex gap-0.5 text-amber-400" aria-hidden="true">
//       {Array.from({ length: 5 }).map((_, i) => (
//         <Star key={i} className="h-4 w-4 fill-current" />
//       ))}
//     </div>
//   );
// }

// function testimonialAvatar(t, fallbackSeed) {
//   return (
//     t.avatar ||
//     `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(t.name || t.id || fallbackSeed)}`
//   );
// }

// function TestimonialCard({ t }) {
//   return (
//     <Card className="p-4 sm:p-5">
//       <div className="mb-3 flex items-center justify-between gap-3">
//         <div className="flex min-w-0 items-center gap-2.5">
//           <img
//             src={testimonialAvatar(t, "student")}
//             alt=""
//             loading="lazy"
//             className="h-9 w-9 shrink-0 rounded-full bg-indigo-50"
//           />
//           <span className="truncate font-semibold text-slate-800">
//             {t.name}
//           </span>
//         </div>
//         <div
//           className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[10px] text-white"
//           aria-hidden="true"
//         >
//           ▶
//         </div>
//       </div>
//       <p className="break-words text-sm leading-relaxed text-slate-600">
//         {t.text}
//       </p>
//       <div className="mt-3">
//         <Stars />
//       </div>
//     </Card>
//   );
// }

// function CommunitySection() {
//   const { data: testimonials, loading } = useAdminCollection("/testimonials");
//   const [mapAspectRatio, setMapAspectRatio] = useState("1 / 1");

//   // Two copies so the track can loop seamlessly; the second is hidden from AT.
//   const loopedTestimonials =
//     testimonials.length > 0 ? [...testimonials, ...testimonials] : [];

//   return (
//     <section
//       className="overflow-hidden bg-slate-50 px-4 py-14 sm:px-6 sm:py-20 md:py-24"
//       aria-labelledby="community-title"
//     >
//       <style>{`
//         @keyframes community-scroll-y {
//           0% { transform: translateY(0); }
//           100% { transform: translateY(-50%); }
//         }
//         .community-scroll-track { animation: community-scroll-y 30s linear infinite; }
//         .community-scroll-wrapper:hover .community-scroll-track,
//         .community-scroll-wrapper:focus-within .community-scroll-track,
//         .community-scroll-wrapper:active .community-scroll-track { animation-play-state: paused; }

//         @keyframes pin-drop-in {
//           0% { opacity: 0; transform: translate(-50%, -50%) scale(0.3) translateY(-20px); }
//           60% { opacity: 1; transform: translate(-50%, -50%) scale(1.15) translateY(0); }
//           100% { opacity: 1; transform: translate(-50%, -50%) scale(1) translateY(0); }
//         }
//         @keyframes pin-float {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-6px); }
//         }
//         @keyframes pin-pulse-ring {
//           0% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.45); }
//           100% { box-shadow: 0 0 0 10px rgba(99, 102, 241, 0); }
//         }
//         .map-pin { animation: pin-drop-in 0.5s ease-out both; }
//         .map-pin-float { animation: pin-float 3s ease-in-out infinite; }
//         .map-pin-badge { animation: pin-pulse-ring 2s ease-out infinite; }

//         @media (prefers-reduced-motion: reduce) {
//           .community-scroll-track,
//           .map-pin, .map-pin-float, .map-pin-badge { animation: none; }
//         }
//       `}</style>

//       <div className="mx-auto max-w-6xl">
//         <SectionHeading
//           id="community-title"
//           title="India's Most Disciplined Community"
//         />

//         <div className="mt-10 grid items-start gap-8 sm:mt-12 md:grid-cols-[1.3fr_1fr] md:gap-10">
//           {/* India map */}
//           <div
//             className="relative mx-auto w-full max-w-md sm:max-w-xl md:max-w-2xl"
//             style={{ aspectRatio: mapAspectRatio }}
//           >
//             <img
//               src={indianMap}
//               alt="Map of India"
//               className="h-full w-full object-contain opacity-90"
//               onLoad={(e) => {
//                 const { naturalWidth, naturalHeight } = e.target;
//                 if (naturalWidth && naturalHeight) {
//                   setMapAspectRatio(`${naturalWidth} / ${naturalHeight}`);
//                 }
//               }}
//             />

//             {mapPinPositions.map((pos, i) => {
//               const t = testimonials[i];
//               const avatarSrc = t
//                 ? testimonialAvatar(t, i)
//                 : `https://api.dicebear.com/7.x/avataaars/svg?seed=india-pin-${i}`;
//               const showBadge = t?.rating >= 5;

//               return (
//                 <div
//                   key={t?.id ?? `pin-${i}`}
//                   className="map-pin absolute -translate-x-1/2 -translate-y-1/2"
//                   style={{
//                     top: pos.top,
//                     left: pos.left,
//                     animationDelay: `${i * 0.08}s`,
//                   }}
//                   aria-hidden="true"
//                 >
//                   <div className="map-pin-float relative">
//                     <div
//                       className={`flex items-center gap-0.5 rounded-full bg-white px-1 py-0.5 shadow-md ring-1 ring-slate-200 ${
//                         showBadge ? "map-pin-badge" : ""
//                       }`}
//                     >
//                       <img
//                         src={avatarSrc}
//                         alt=""
//                         loading="lazy"
//                         className="h-4 w-4 rounded-full sm:h-5 sm:w-5"
//                       />
//                       {showBadge && (
//                         <span className="flex items-center gap-0.5 pr-0.5 text-[10px] font-bold text-slate-700">
//                           5
//                           <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
//                         </span>
//                       )}
//                     </div>
//                     <div className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-white ring-1 ring-slate-200" />
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {/* Testimonials — infinite vertical loop, pauses on hover / focus / touch */}
//           <div className="community-scroll-wrapper relative h-[26rem] overflow-hidden sm:h-[30rem] md:h-[500px]">
//             {loading ? (
//               <div className="space-y-4" aria-busy="true">
//                 {Array.from({ length: 3 }).map((_, i) => (
//                   <CardSkeleton key={i} />
//                 ))}
//               </div>
//             ) : testimonials.length > 0 ? (
//               <>
//                 <div className="community-scroll-track flex flex-col gap-4">
//                   {loopedTestimonials.map((t, i) => (
//                     <div
//                       key={`${t.id ?? i}-${i >= testimonials.length ? "b" : "a"}`}
//                       aria-hidden={i >= testimonials.length ? true : undefined}
//                     >
//                       <TestimonialCard t={t} />
//                     </div>
//                   ))}
//                 </div>
//                 <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-slate-50 to-transparent" />
//                 <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-50 to-transparent" />
//               </>
//             ) : (
//               <p className="pt-4 text-center text-sm text-slate-600">
//                 Student reviews will appear here soon.
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* =========================================================================
//    CONTACT
//    ========================================================================= */

// const socialLinkClass =
//   "flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2";

// function ContactSection() {
//   return (
//     <section
//       className="relative overflow-hidden bg-slate-50 px-4 py-14 sm:px-6 sm:py-20 md:py-24"
//       aria-labelledby="contact-title"
//     >
//       <div
//         className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl"
//         aria-hidden="true"
//       />
//       <div
//         className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-violet-200/30 blur-3xl"
//         aria-hidden="true"
//       />

//       <div className="relative mx-auto max-w-4xl text-center">
//         <SectionHeading
//           id="contact-title"
//           eyebrow="We're Here to Help"
//           title="Get in Touch With Us"
//           description="Have a question or need guidance? Our team is always happy to help you on your preparation journey."
//         />

//         <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2">
//           {/* Call us */}
//           <div className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50 sm:p-8">
//             <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 transition-colors duration-300 group-hover:bg-indigo-100">
//               <PhoneCall
//                 className="h-7 w-7 text-indigo-600"
//                 aria-hidden="true"
//               />
//             </div>

//             <h3 className="mb-2 text-xl font-semibold text-slate-900">
//               Call Us
//             </h3>
//             <p className="mb-4 text-sm text-slate-600">
//               Speak directly with our support team
//             </p>

//             <a
//               href="tel:+918826629459"
//               className="inline-flex min-h-11 items-center rounded-lg px-2 text-xl font-semibold text-indigo-700 transition-colors duration-200 hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:text-2xl"
//             >
//               +91 8826629459
//             </a>

//             <p className="mt-3 text-sm text-slate-500">
//               Available for queries anytime
//             </p>
//           </div>

//           {/* Follow us */}
//           <div className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50 sm:p-8">
//             <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 transition-colors duration-300 group-hover:bg-violet-100">
//               <Instagram
//                 className="h-7 w-7 text-violet-600"
//                 aria-hidden="true"
//               />
//             </div>

//             <h3 className="mb-2 text-xl font-semibold text-slate-900">
//               Follow Us
//             </h3>
//             <p className="mb-5 text-sm text-slate-600">
//               Stay connected with MentorSir
//             </p>

//             <div className="flex items-center justify-center gap-4">
//               <a
//                 href="https://www.instagram.com/mentorsir.official"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className={`${socialLinkClass} hover:border-pink-200 hover:bg-pink-50 hover:text-pink-600`}
//                 title="Instagram"
//                 aria-label="MentorSir on Instagram"
//               >
//                 <Instagram className="h-5 w-5" aria-hidden="true" />
//               </a>

//               <a
//                 href="https://t.me/mentorsir"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className={`${socialLinkClass} hover:border-sky-200 hover:bg-sky-50 hover:text-sky-600`}
//                 title="Telegram"
//                 aria-label="MentorSir on Telegram"
//               >
//                 <Send className="h-5 w-5" aria-hidden="true" />
//               </a>

//               <a
//                 href="https://m.youtube.com/@mentorsir.official"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className={`${socialLinkClass} hover:border-red-200 hover:bg-red-50 hover:text-red-600`}
//                 title="YouTube"
//                 aria-label="MentorSir on YouTube"
//               >
//                 <Youtube className="h-5 w-5" aria-hidden="true" />
//               </a>
//             </div>

//             <p className="mt-4 text-sm text-slate-500">
//               Stay updated with our latest content
//             </p>
//           </div>
//         </div>

//         {/* Support CTA */}
//         <div className="relative isolate mt-6 overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50 p-6 shadow-sm sm:mt-8 sm:p-10">
//           <div
//             className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-indigo-200/30 blur-2xl"
//             aria-hidden="true"
//           />
//           <div
//             className="absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-violet-200/30 blur-2xl"
//             aria-hidden="true"
//           />

//           <div className="relative">
//             <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
//               <Mail className="h-6 w-6 text-indigo-600" aria-hidden="true" />
//             </div>

//             <h3 className="mb-2 text-xl font-semibold text-slate-900">
//               Have any questions?
//             </h3>

//             <p className="mx-auto max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
//               Email us anytime. Our support team is here to help and will get
//               back to you as soon as possible.
//             </p>

//             <Button
//               as="a"
//               href="mailto:support@mentorsir.com"
//               className="mt-6 w-full sm:w-auto"
//             >
//               <Mail className="h-4 w-4" aria-hidden="true" />
//               Email Support
//             </Button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* =========================================================================
//    MAIN HERO SECTION
//    ========================================================================= */

// const HeroSection = () => {
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   return (
//     <section className="relative overflow-x-clip bg-white text-slate-800">
//       <JourneySlider />
//       <ImpactSection />
//       <MeetMentorsSection />
//       <MainsPrograms />
//       <ComparisonSection />
//       <CoachingReviewsBanner />
//       <CommunitySection />
//       <ContactSection />
//     </section>
//   );
// };

// export default HeroSection;

// import React, { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   Star,
//   ArrowRight,
//   PhoneCall,
//   Instagram,
//   Youtube,
//   Mail,
//   Send,
//   Volume2,
//   VolumeX,
//   X,
//   Users,
//   BookOpen,
//   // comparison table icons
//   FileText,
//   MessageCircle,
//   Newspaper,
//   ListChecks,
//   Bookmark,
//   TrendingUp,
//   IndianRupee,
//   CheckCircle2,
//   GraduationCap,
//   BriefcaseBusiness,
//   BadgeCheck,
//   ThumbsUp,
//   Building2,
// } from "lucide-react";
// // eslint-disable-next-line no-unused-vars
// import { motion } from "framer-motion";

// import studentJourneyImage from "../assets/students-image.png";
// import mentorJourneyImage from "../assets/mentorship-image.png";
// import MainsPrograms from "./MainsPrograms";

// import indianMap from "../assets/stuff/indianmap.png";
// import api from "../services/api/client";

// /* =========================================================================
//    DESIGN SYSTEM PRIMITIVES
//    One shared set of tokens so every section — cards, buttons, badges,
//    headings — reads as the same product. Brand hues (indigo/violet) are kept
//    from the existing identity; gradients are now reserved for a small number
//    of signature moments instead of appearing on every headline.
//    ========================================================================= */

// const cardSurface =
//   "rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]";
// const cardHover =
//   "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_24px_48px_-28px_rgba(79,70,229,0.35)]";

// const focusRing =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white";

// const buttonBase = `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition-all duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${focusRing}`;

// const buttonVariants = {
//   primary:
//     "bg-indigo-600 text-white shadow-sm shadow-indigo-600/25 hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-600/25 hover:-translate-y-0.5",
//   onDark:
//     "bg-white text-indigo-700 shadow-sm hover:bg-indigo-50 hover:-translate-y-0.5",
//   secondary:
//     "border border-indigo-200 bg-white text-indigo-700 hover:border-indigo-300 hover:bg-indigo-50",
//   ghost: "text-indigo-700 hover:bg-indigo-50",
// };

// const buttonSizes = {
//   md: "h-11 px-5 text-sm",
//   lg: "h-12 px-6 text-[15px]",
// };

// function Button({
//   as: Comp = "button",
//   variant = "primary",
//   size = "lg",
//   className = "",
//   children,
//   ...props
// }) {
//   return (
//     <Comp
//       className={`${buttonBase} ${buttonVariants[variant]} ${buttonSizes[size]} ${className}`}
//       {...props}
//     >
//       {children}
//     </Comp>
//   );
// }

// function Eyebrow({ children, tone = "brand" }) {
//   const tones = {
//     brand: "bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-100",
//     neutral: "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200",
//   };
//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide ${tones[tone]}`}
//     >
//       {children}
//     </span>
//   );
// }

// function SectionHeading({ eyebrow, title, description, align = "center" }) {
//   const wrap =
//     align === "center"
//       ? "mx-auto items-center text-center"
//       : "items-start text-left";
//   return (
//     <div className={`flex flex-col ${wrap} max-w-2xl`}>
//       {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
//       <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]">
//         {title}
//       </h2>
//       {description && (
//         <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
//           {description}
//         </p>
//       )}
//     </div>
//   );
// }

// /* =========================================================================
//    ADMIN-PORTAL DATA LAYER
//    Every section that shows mentors, programs, or testimonials pulls from
//    here — nothing in this file is hardcoded content. Point ADMIN_API_BASE
//    at your real backend (or swap useAdminCollection for whatever data layer
//    / React Query setup you already use elsewhere, e.g. inside MainsPrograms)
//    and every section below updates automatically.
//    ========================================================================= */

// const ADMIN_API_BASE = "/api";

// function useAdminCollection(path) {
//   const [state, setState] = useState({ data: [], loading: true, error: null });

//   useEffect(() => {
//     let cancelled = false;
//     setState((prev) => ({ ...prev, loading: true, error: null }));

//     fetch(`${ADMIN_API_BASE}${path}`)
//       .then((res) => {
//         if (!res.ok) throw new Error(`Failed to load ${path}`);
//         return res.json();
//       })
//       .then((payload) => {
//         if (cancelled) return;
//         const list = Array.isArray(payload) ? payload : payload?.results || [];
//         setState({ data: list, loading: false, error: null });
//       })
//       .catch((error) => {
//         if (cancelled) return;
//         setState({ data: [], loading: false, error });
//       });

//     return () => {
//       cancelled = true;
//     };
//   }, [path]);

//   return state;
// }

// function CardSkeleton({ withImage = false }) {
//   return (
//     <div className={`${cardSurface} overflow-hidden`}>
//       {withImage && (
//         <div className="aspect-[4/3] w-full animate-pulse bg-slate-100" />
//       )}
//       <div className="space-y-2.5 p-5">
//         <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
//         <div className="h-3 w-1/2 animate-pulse rounded bg-slate-100" />
//         <div className="h-3 w-5/6 animate-pulse rounded bg-slate-100" />
//       </div>
//     </div>
//   );
// }

// // ---- AnimatedCounter component ----

// const AnimatedCounter = ({ target, label, suffix, index = 0 }) => {
//   const [count, setCount] = useState(0);
//   const [isVisible, setIsVisible] = useState(false);
//   const ref = useRef();

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) setIsVisible(true);
//       },
//       { threshold: 0.3 },
//     );
//     if (ref.current) observer.observe(ref.current);
//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     if (!isVisible) return;
//     const duration = 1400;
//     const stepTime = 16;
//     const totalSteps = duration / stepTime;
//     const increment = target / totalSteps;
//     let current = 0;
//     const timer = setInterval(() => {
//       current += increment;
//       if (current >= target) {
//         setCount(target);
//         clearInterval(timer);
//       } else {
//         setCount(Math.floor(current));
//       }
//     }, stepTime);
//     return () => clearInterval(timer);
//   }, [isVisible, target]);

//   return (
//     <motion.div
//       ref={ref}
//       initial={{ opacity: 0, y: 16 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.4, delay: index * 0.1 }}
//       className="group flex flex-col items-center text-center"
//       tabIndex="0"
//       aria-label={`${count}${suffix} ${label}`}
//     >
//       <div className="text-4xl font-bold tracking-tight text-black sm:text-5xl">
//         {count}
//         {suffix}
//       </div>
//       <div className="mt-1.5 text-sm font-medium text-slate-700">{label}</div>
//     </motion.div>
//   );
// };
// function ImpactSection() {
//   const stats = [
//     { target: 2500, suffix: "+", label: "Students" },
//     { target: 2000, suffix: "+", label: "Sessions Completed" },
//     { target: 500, suffix: "+", label: "Mentors" },
//   ];

//   return (
//     <section
//       className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20"
//       aria-labelledby="impact-title"
//     >
//       <div className="mx-auto max-w-4xl">
//         <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6 sm:divide-x sm:divide-slate-300">
//           {stats.map((stat, i) => (
//             <div key={stat.label} className="sm:px-6">
//               <AnimatedCounter index={i} {...stat} />
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* =========================================================================
//    MEET MENTORS
//    Pulled entirely from the admin portal — no sample mentors baked in.
//    Shows loading skeletons while fetching, and a plain message if the
//    portal hasn't published any mentors yet.

//    Homepage rules (per product spec):
//      - Exactly 3 cards per row on desktop, 2 on tablet, 1 on mobile.
//      - Exactly 9 mentors max (3 rows of 3) on the homepage.
//      - A "Load More Mentors" button below the grid links out to the full
//        Meet Mentors page (/mentors) instead of loading more cards inline.
//    ========================================================================= */

// const HOMEPAGE_MENTOR_LIMIT = 9;

// // Maps a mentor record from the real mentors API (`/mentors/public`) into
// // the shape MentorCard expects. This is the same admin-approved mentor
// // data shown on the full "/mentors" page — keeping both in sync.
// function normalizeMentorPreview(mentor) {
//   const name =
//     mentor.name ||
//     [mentor.firstName, mentor.lastName].filter(Boolean).join(" ") ||
//     "Mentor";
//   const title =
//     [mentor.designation, mentor.organization].filter(Boolean).join(" · ") ||
//     mentor.qualification ||
//     "";

//   // Prefer a real "expertise" field from the backend; fall back to
//   // languages / qualification+organization only if expertise isn't set.
//   const expertise =
//     Array.isArray(mentor.expertise) && mentor.expertise.length > 0
//       ? mentor.expertise
//       : Array.isArray(mentor.languages) && mentor.languages.length > 0
//         ? mentor.languages
//         : [mentor.qualification, mentor.organization].filter(Boolean);

//   return {
//     id: mentor.id || mentor._id || name,
//     name,
//     photo: mentor.photo || mentor.profilePhotoUrl || null,
//     title,
//     expertise: expertise.filter(Boolean).slice(0, 3),
//     // Backend-driven only — never hardcoded/derived client-side.
//     isRecommendedByMentorSir: Boolean(mentor.isRecommendedByMentorSir),
//   };
// }

// // Profile photo with a graceful initials fallback so a broken/missing
// // image never shifts the card layout.
// function MentorAvatar({ photo, name }) {
//   const [imgError, setImgError] = useState(false);
//   const initials = (name || "Mentor")
//     .split(" ")
//     .filter(Boolean)
//     .slice(0, 2)
//     .map((part) => part[0]?.toUpperCase())
//     .join("");

//   if (!photo || imgError) {
//     return (
//       <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-100 to-violet-100 text-2xl font-semibold text-indigo-500">
//         {initials || <GraduationCap className="h-9 w-9" />}
//       </div>
//     );
//   }

//   return (
//     <img
//       src={photo}
//       alt={name}
//       onError={() => setImgError(true)}
//       className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
//     />
//   );
// }

// function MentorCard({ mentor }) {
//   return (
//     <div
//       className={`group flex h-full flex-col overflow-hidden ${cardSurface} ${cardHover}`}
//     >
//       <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-indigo-50">
//         <MentorAvatar photo={mentor.photo} name={mentor.name} />

//         {mentor.isRecommendedByMentorSir && (
//           <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/80 bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-indigo-700 shadow-sm backdrop-blur-sm">
//             <BadgeCheck className="h-3 w-3 text-indigo-600" />
//             Recommended by MentorSir
//           </span>
//         )}
//       </div>

//       <div className="flex flex-1 flex-col p-5">
//         <h3 className="text-base font-semibold text-slate-900">
//           {mentor.name}
//         </h3>
//         {mentor.title && (
//           <p className="mt-0.5 text-sm text-slate-500">{mentor.title}</p>
//         )}

//         {mentor.expertise.length > 0 && (
//           <ul className="mt-3 space-y-1.5">
//             {mentor.expertise.map((point) => (
//               <li
//                 key={point}
//                 className="flex items-start gap-2 text-sm leading-snug text-slate-600"
//               >
//                 <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
//                 <span>{point}</span>
//               </li>
//             ))}
//           </ul>
//         )}

//         <div className="mt-auto pt-5">
//           <Button
//             as={Link}
//             to={`/mentors/${mentor.id}`}
//             variant="primary"
//             size="md"
//             className="w-full"
//           >
//             Book 1:1
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function MeetMentorsSection() {
//   const [mentors, setMentors] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [hasError, setHasError] = useState(false);

//   // Pulls from the same admin-approved mentors endpoint the "/mentors"
//   // page uses, so a mentor approved by the admin shows up here too.
//   useEffect(() => {
//     let isMounted = true;

//     api
//       .get("/mentors/public")
//       .then((response) => {
//         if (!isMounted) return;
//         const items = Array.isArray(response?.data?.data)
//           ? response.data.data
//           : [];
//         setMentors(
//           items.slice(0, HOMEPAGE_MENTOR_LIMIT).map(normalizeMentorPreview),
//         );
//       })
//       .catch((error) => {
//         console.error("Failed to load approved mentors:", error);
//         if (isMounted) setHasError(true);
//       })
//       .finally(() => {
//         if (isMounted) setLoading(false);
//       });

//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   return (
//     <section
//       className="bg-white px-4 py-16 sm:px-6 sm:py-20 md:py-24"
//       aria-labelledby="mentors-title"
//     >
//       <div className="mx-auto max-w-6xl">
//         <SectionHeading
//           eyebrow="Our mentors"
//           title="Meet the Mentors"
//           description="Learn from mentors who've walked the path and know exactly what it takes to clear it."
//         />

//         <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           {loading
//             ? Array.from({ length: HOMEPAGE_MENTOR_LIMIT }).map((_, i) => (
//                 <CardSkeleton key={i} withImage />
//               ))
//             : mentors.map((mentor) => (
//                 <MentorCard key={mentor.id ?? mentor.name} mentor={mentor} />
//               ))}
//         </div>

//         {!loading && hasError && mentors.length === 0 && (
//           <p className="mt-10 text-center text-sm text-slate-500">
//             We couldn't load mentors right now. Please try again shortly.
//           </p>
//         )}

//         {!loading && !hasError && mentors.length === 0 && (
//           <p className="mt-10 text-center text-sm text-slate-500">
//             Mentor profiles will appear here as soon as they're added.
//           </p>
//         )}

//         {!loading && mentors.length > 0 && (
//           <div className="mt-12 flex justify-center">
//             <Button as={Link} to="/mentors" variant="secondary">
//               Load More Mentors
//               <ArrowRight className="h-4 w-4" />
//             </Button>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

// // ---- Comparison Table (plain JavaScript, no TypeScript) ----
// const rows = [
//   {
//     icon: FileText,
//     feature: "Focus",
//     traditionalcoaching: { type: "text", label: "Content Delivery" },
//     traditionalmentorship: { type: "text", label: "Strategy & Guidance" },
//     mentorsir: { type: "text", label: "Complete Aspirant Development" },
//   },
//   {
//     icon: BookOpen,
//     feature: "Academics",
//     traditionalcoaching: { type: "text", label: "Generic" },
//     traditionalmentorship: { type: "text", label: "Personalized" },
//     mentorsir: { type: "text", label: "Personalized + Data Backed" },
//   },
//   {
//     icon: MessageCircle,
//     feature: "Mentor Accessibility",
//     traditionalcoaching: { type: "text", label: "Limited" },
//     traditionalmentorship: { type: "text", label: "Moderate" },
//     mentorsir: { type: "text", label: "Continuous Ecosystem" },
//   },
//   {
//     icon: Newspaper,
//     feature: "Accountability",
//     traditionalcoaching: { type: "text", label: "Weak" },
//     traditionalmentorship: { type: "text", label: "Moderate" },
//     mentorsir: { type: "text", label: "Strong" },
//   },
//   {
//     icon: ListChecks,
//     feature: "Physical & Mental Well-being",
//     traditionalcoaching: { type: "text", label: "Not Included" },
//     traditionalmentorship: { type: "text", label: "Not Included" },
//     mentorsir: { type: "text", label: "Core Pillar" },
//   },
//   {
//     icon: Bookmark,
//     feature: "Performance Analytics Basics",
//     traditionalcoaching: { type: "text", label: "Basic" },
//     traditionalmentorship: { type: "text", label: "Minimal" },
//     mentorsir: { type: "text", label: "Data-Driven Tracking" },
//   },
//   {
//     icon: IndianRupee,
//     feature: "Pricing",
//     traditionalcoaching: { type: "text", label: "₹1.5 lakhs - 3.0 lakhs+" },
//     traditionalmentorship: { type: "text", label: "₹75k - 1.0 lakh+" },
//     mentorsir: {
//       type: "text",
//       label: "Aim to reduce cost of coaching to ₹0.0",
//     },
//   },
// ];

// function CellView({ cell, highlight = false }) {
//   if (!cell) return null;

//   switch (cell.type) {
//     case "yes":
//       return (
//         <div className="flex justify-center">
//           <span className="text-xs font-semibold text-emerald-600 sm:text-sm md:text-base">
//             Yes
//           </span>
//         </div>
//       );
//     case "no":
//       return (
//         <div className="flex justify-center">
//           <span className="text-xs font-semibold text-rose-500 sm:text-sm md:text-base">
//             No
//           </span>
//         </div>
//       );
//     case "text":
//     default:
//       return (
//         <div
//           className={`text-center text-[11px] font-medium leading-tight sm:text-sm md:text-base ${
//             highlight ? "text-indigo-700" : "text-slate-600"
//           }`}
//         >
//           <div>{cell.label}</div>
//           {cell.sub && (
//             <div className="text-[10px] text-slate-400 sm:text-xs">
//               {cell.sub}
//             </div>
//           )}
//         </div>
//       );
//   }
// }

// function ComparisonSection() {
//   return (
//     <section className="relative overflow-hidden bg-slate-50 px-4 py-20 sm:px-6 sm:py-24 md:py-28">
//       {/* Background atmosphere */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-100/40 blur-3xl" />
//         <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-violet-100/40 blur-3xl" />
//         <div className="absolute -right-32 top-1/3 h-72 w-72 rounded-full bg-blue-100/30 blur-3xl" />
//       </div>

//       <div className="relative mx-auto max-w-6xl">
//         <SectionHeading
//           eyebrow="Why MentorSir"
//           title="A better way to prepare"
//           description="See how MentorSir compares with traditional coaching and mentorship."
//         />

//         <div className="mt-12 sm:mt-14 md:mt-16">
//           {/* Premium comparison card */}
//           <div className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_20px_70px_-25px_rgba(15,23,42,0.18)]">
//             {/* Top subtle shine */}
//             <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent" />

//             {/* Horizontal scroll */}
//             <div className="overflow-x-auto">
//               <div className="min-w-[760px]">
//                 <table className="w-full table-fixed border-separate border-spacing-0">
//                   <colgroup>
//                     <col className="w-[34%]" />
//                     <col className="w-[22%]" />
//                     <col className="w-[22%]" />
//                     <col className="w-[22%]" />
//                   </colgroup>

//                   {/* Header */}
//                   <thead>
//                     <tr>
//                       <th className="border-b border-slate-200 bg-slate-50/70 px-5 py-6 text-left sm:px-7">
//                         <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
//                           Compare
//                         </span>
//                       </th>

//                       <th className="border-b border-slate-200 bg-slate-50/70 px-4 py-6 text-center">
//                         <span className="text-sm font-semibold text-slate-700 sm:text-base">
//                           Traditional
//                         </span>
//                         <span className="mt-1 block text-xs font-medium text-slate-400">
//                           Coaching
//                         </span>
//                       </th>

//                       <th className="border-b border-slate-200 bg-slate-50/70 px-4 py-6 text-center">
//                         <span className="text-sm font-semibold text-slate-700 sm:text-base">
//                           Traditional
//                         </span>
//                         <span className="mt-1 block text-xs font-medium text-slate-400">
//                           Mentorship
//                         </span>
//                       </th>

//                       {/* MentorSir header */}
//                       <th className="relative border-b border-indigo-200 bg-gradient-to-b from-indigo-50 to-white px-4 py-5 text-center">
//                         <div className="absolute inset-x-4 top-0 h-1 rounded-b-full bg-indigo-500" />

//                         <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-indigo-200 bg-white px-3 py-1 shadow-sm">
//                           <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
//                           <span className="text-xs font-bold tracking-wide text-indigo-700">
//                             RECOMMENDED
//                           </span>
//                         </div>

//                         <span className="mt-2 block text-base font-bold text-slate-900 sm:text-lg">
//                           MentorSir
//                         </span>
//                       </th>
//                     </tr>
//                   </thead>

//                   <tbody>
//                     {rows.map((r, i) => {
//                       const Icon = r.icon;
//                       const isLast = i === rows.length - 1;

//                       return (
//                         <tr
//                           key={i}
//                           className="group transition-colors duration-200 hover:bg-slate-50/60"
//                         >
//                           {/* Feature */}
//                           <td
//                             className={`px-5 py-5 sm:px-7 sm:py-6 ${
//                               !isLast ? "border-b border-slate-100" : ""
//                             }`}
//                           >
//                             <div className="flex items-center gap-3">
//                               <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 transition-all duration-300 group-hover:scale-105 group-hover:bg-indigo-100">
//                                 <Icon className="h-4 w-4 text-indigo-600 sm:h-5 sm:w-5" />
//                               </div>

//                               <span className="text-sm font-semibold text-slate-800 sm:text-base">
//                                 {r.feature}
//                               </span>
//                             </div>
//                           </td>

//                           {/* Traditional Coaching */}
//                           <td
//                             className={`px-4 py-5 text-center sm:py-6 ${
//                               !isLast ? "border-b border-slate-100" : ""
//                             }`}
//                           >
//                             <CellView cell={r.traditionalcoaching} />
//                           </td>

//                           {/* Traditional Mentorship */}
//                           <td
//                             className={`px-4 py-5 text-center sm:py-6 ${
//                               !isLast ? "border-b border-slate-100" : ""
//                             }`}
//                           >
//                             <CellView cell={r.traditionalmentorship} />
//                           </td>

//                           {/* MentorSir */}
//                           <td
//                             className={`relative bg-gradient-to-b from-indigo-50/50 to-indigo-50/20 px-4 py-5 text-center sm:py-6 ${
//                               !isLast ? "border-b border-indigo-100/70" : ""
//                             }`}
//                           >
//                             {/* Vertical highlight */}
//                             <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-indigo-200" />
//                             <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-indigo-200" />

//                             <CellView cell={r.mentorsir} highlight={true} />
//                           </td>
//                         </tr>
//                       );
//                     })}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//             {/* Bottom note */}
//             <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-4 sm:px-7">
//               <div className="flex items-center justify-center gap-2 text-center">
//                 <div className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
//                 <p className="text-xs font-medium text-slate-500 sm:text-sm">
//                   Built around personalized guidance, accountability, and
//                   consistent progress.
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Mobile scroll hint */}
//           <p className="mt-4 text-center text-xs font-medium text-slate-400 sm:hidden">
//             ← Swipe to compare →
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }

// //review service
// function CoachingReviewsBanner() {
//   return (
//     <section
//       className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20"
//       aria-labelledby="coaching-reviews-title"
//     >
//       <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-2">
//         <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
//           <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-indigo-700 sm:text-sm">
//             <MessageCircle className="h-4 w-4" />
//             Student reviews
//           </div>
//           <h2
//             id="coaching-reviews-title"
//             className="mt-4 max-w-xl font-serif text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.5rem]"
//           >
//             Real Student Reviews. Better Decisions.
//           </h2>
//           <p className="mt-4 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
//             Read genuine experiences from students and find the coaching that
//             fits your goals.
//           </p>
//           <div className="mt-7 flex flex-wrap items-center gap-3">
//             <Button as={Link} to="/testimonials" className="group">
//               Explore Reviews
//               <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
//             </Button>
//             <Button as={Link} to="/testimonials" variant="ghost" size="md">
//               Write a Review
//             </Button>
//           </div>
//         </div>

//         <div className="relative min-h-[24rem] overflow-hidden border-t border-slate-200 bg-indigo-50/60 md:min-h-0 md:border-l md:border-t-0">
//           <img
//             src={studentJourneyImage}
//             alt="Student comparing coaching guidance and reviews"
//             className="absolute inset-0 h-full w-full object-cover object-center"
//           />
//           <div className="absolute inset-0 bg-gradient-to-r from-slate-950/15 via-transparent to-transparent" />

//           <div className="absolute left-4 top-5 w-44 rounded-xl border border-white/70 bg-white/95 p-3 shadow-lg backdrop-blur-sm sm:left-8 sm:top-8 sm:w-52">
//             <div className="flex items-center justify-between">
//               <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
//                 Student review
//               </span>
//               <BadgeCheck className="h-4 w-4 text-emerald-600" />
//             </div>
//             <div className="mt-2 flex gap-0.5 text-amber-400">
//               {Array.from({ length: 5 }).map((_, index) => (
//                 <Star key={index} className="h-3.5 w-3.5 fill-current" />
//               ))}
//             </div>
//             <p className="mt-2 text-xs font-semibold leading-4 text-slate-700">
//               “A clear plan made my preparation consistent.”
//             </p>
//             <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
//               <span>Verified student</span>
//               <span className="flex items-center gap-1">
//                 <ThumbsUp className="h-3 w-3" /> Helpful
//               </span>
//             </div>
//           </div>

//           <div className="absolute bottom-5 right-4 w-48 rounded-xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur-sm sm:bottom-8 sm:right-8 sm:w-56">
//             <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
//               <Building2 className="h-4 w-4 text-indigo-700" />
//               Coaching shortlist
//             </div>
//             <div className="mt-3 space-y-2">
//               <div className="flex items-center justify-between text-[11px] font-medium text-slate-600">
//                 <span>Mentor-led guidance</span>
//                 <span className="font-bold text-emerald-600">4.9</span>
//               </div>
//               <div className="h-1.5 rounded-full bg-slate-100">
//                 <div className="h-full w-[92%] rounded-full bg-indigo-600" />
//               </div>
//               <div className="flex items-center justify-between text-[11px] font-medium text-slate-600">
//                 <span>Student support</span>
//                 <span className="font-bold text-emerald-600">4.7</span>
//               </div>
//               <div className="h-1.5 rounded-full bg-slate-100">
//                 <div className="h-full w-[86%] rounded-full bg-indigo-400" />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* =========================================================================
//    MAP + TESTIMONIALS ("India's Most Disciplined Community")
//    Testimonials come entirely from the admin portal. The map pins reuse the
//    same fixed layout positions as before (a purely visual arrangement) but
//    now plot real testimonial authors instead of placeholder avatars — once
//    there are fewer testimonials than pin slots, the extra slots simply
//    don't render.
//    ========================================================================= */

// const mapPinPositions = [
//   { top: "16%", left: "41%" }, // Jammu & Kashmir
//   { top: "25%", left: "38%" }, // Punjab
//   { top: "27%", left: "45%" }, // Delhi / Haryana
//   { top: "38%", left: "51%" }, // Uttar Pradesh
//   { top: "36%", left: "33%" }, // Rajasthan
//   { top: "40%", left: "61%" }, // Bihar / West Bengal
//   { top: "32%", left: "81%" }, // North-East region
//   { top: "50%", left: "29%" }, // Gujarat
//   { top: "48%", left: "46%" }, // Madhya Pradesh
//   { top: "58%", left: "37%" }, // Maharashtra
//   { top: "55%", left: "53%" }, // Odisha / Telangana
//   { top: "70%", left: "44%" }, // Karnataka / Andhra Pradesh
//   { top: "83%", left: "43%" }, // Tamil Nadu / Kerala
// ];
// function Stars() {
//   return (
//     <div className="flex gap-0.5 text-amber-400">
//       {Array.from({ length: 5 }).map((_, i) => (
//         <Star key={i} className="h-4 w-4 fill-current" />
//       ))}
//     </div>
//   );
// }

// function testimonialAvatar(t, fallbackSeed) {
//   return (
//     t.avatar ||
//     `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(t.name || t.id || fallbackSeed)}`
//   );
// }

// function TestimonialCard({ t }) {
//   return (
//     <div className={`${cardSurface} p-5`}>
//       <div className="mb-3 flex items-center justify-between">
//         <div className="flex items-center gap-2">
//           <img
//             src={testimonialAvatar(t, "student")}
//             alt={t.name}
//             className="h-8 w-8 rounded-full bg-indigo-50"
//           />
//           <span className="font-semibold text-slate-800">{t.name}</span>
//         </div>
//         <div className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-[10px] text-white">
//           ▶
//         </div>
//       </div>
//       <p className="text-sm leading-relaxed text-slate-600">{t.text}</p>
//       <div className="mt-3">
//         <Stars />
//       </div>
//     </div>
//   );
// }

// function CommunitySection() {
//   const { data: testimonials, loading } = useAdminCollection("/testimonials");
//   const [mapAspectRatio, setMapAspectRatio] = useState("1 / 1");
//   const pins = mapPinPositions
//     .map((pos, i) =>
//       testimonials[i] ? { ...pos, testimonial: testimonials[i] } : null,
//     )
//     .filter(Boolean);

//   const loopedTestimonials =
//     testimonials.length > 0 ? [...testimonials, ...testimonials] : [];

//   return (
//     <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 md:py-24">
//       <style>{`
//     @keyframes community-scroll-y {
//       0% { transform: translateY(0); }
//       100% { transform: translateY(-50%); }
//     }
//     .community-scroll-track {
//       animation: community-scroll-y 30s linear infinite;
//     }
//     .community-scroll-wrapper:hover .community-scroll-track {
//       animation-play-state: paused;
//     }
//     @media (prefers-reduced-motion: reduce) {
//       .community-scroll-track { animation: none; }
//     }
//   `}</style>
//       <div className="mx-auto max-w-6xl">
//         <SectionHeading title="India's Most Disciplined Community" />

//         <div className="mt-12 grid items-start gap-10 md:grid-cols-[1.3fr_1fr]">
//           {/* India Map */}
//           <div
//             className="relative mx-auto w-full max-w-2xl"
//             style={{ aspectRatio: mapAspectRatio }}
//           >
//             <style>{`
//       @keyframes pin-drop-in {
//         0% { opacity: 0; transform: translate(-50%, -50%) scale(0.3) translateY(-20px); }
//         60% { opacity: 1; transform: translate(-50%, -50%) scale(1.15) translateY(0); }
//         100% { opacity: 1; transform: translate(-50%, -50%) scale(1) translateY(0); }
//       }
//       @keyframes pin-float {
//         0%, 100% { transform: translateY(0); }
//         50% { transform: translateY(-6px); }
//       }
//       @keyframes pin-pulse-ring {
//         0% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.45); }
//         100% { box-shadow: 0 0 0 10px rgba(99, 102, 241, 0); }
//       }
//       .map-pin { animation: pin-drop-in 0.5s ease-out both; }
//       .map-pin-float { animation: pin-float 3s ease-in-out infinite; }
//       .map-pin-badge { animation: pin-pulse-ring 2s ease-out infinite; }
//       @media (prefers-reduced-motion: reduce) {
//         .map-pin, .map-pin-float, .map-pin-badge { animation: none; }
//       }
//     `}</style>

//             <img
//               src={indianMap}
//               alt="Map of India"
//               className="h-full w-full object-contain opacity-90"
//               onLoad={(e) => {
//                 const { naturalWidth, naturalHeight } = e.target;
//                 if (naturalWidth && naturalHeight) {
//                   setMapAspectRatio(`${naturalWidth} / ${naturalHeight}`);
//                 }
//               }}
//             />

//             {mapPinPositions.map((pos, i) => {
//               const t = testimonials[i];
//               const avatarSrc = t
//                 ? testimonialAvatar(t, i)
//                 : `https://api.dicebear.com/7.x/avataaars/svg?seed=india-pin-${i}`;
//               const showBadge = t?.rating >= 5;

//               return (
//                 <div
//                   key={t?.id ?? `pin-${i}`}
//                   className="map-pin absolute -translate-x-1/2 -translate-y-1/2"
//                   style={{
//                     top: pos.top,
//                     left: pos.left,
//                     animationDelay: `${i * 0.08}s`,
//                   }}
//                 >
//                   <div className="map-pin-float relative">
//                     <div
//                       className={`flex items-center gap-0.5 rounded-full bg-white px-1 py-0.5 shadow-md ring-1 ring-slate-200 ${
//                         showBadge ? "map-pin-badge" : ""
//                       }`}
//                     >
//                       <img
//                         src={avatarSrc}
//                         alt=""
//                         className="h-4 w-4 rounded-full"
//                       />
//                       {showBadge && (
//                         <span className="flex items-center gap-0.5 pr-0.5 text-[10px] font-bold text-slate-700">
//                           5
//                           <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
//                         </span>
//                       )}
//                     </div>
//                     <div className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-white ring-1 ring-slate-200" />
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//           {/* Testimonials — infinite vertical loop, pause on hover */}
//           <div className="community-scroll-wrapper relative h-[500px] overflow-hidden">
//             {loading ? (
//               <div className="space-y-4">
//                 {Array.from({ length: 3 }).map((_, i) => (
//                   <CardSkeleton key={i} />
//                 ))}
//               </div>
//             ) : testimonials.length > 0 ? (
//               <>
//                 <div className="community-scroll-track flex flex-col gap-4">
//                   {loopedTestimonials.map((t, i) => (
//                     <TestimonialCard key={i} t={t} />
//                   ))}
//                 </div>
//                 <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-slate-50 to-transparent" />
//                 <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-50 to-transparent" />
//               </>
//             ) : (
//               <p className="pt-4 text-center text-sm text-slate-500">
//                 Student reviews will appear here soon.
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---- Get in touch ----
// function ContactSection() {
//   return (
//     <section className="relative overflow-hidden bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 md:py-24">
//       {/* Soft background decorations */}
//       <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />
//       <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-violet-200/30 blur-3xl" />

//       <div className="relative mx-auto max-w-4xl text-center">
//         {/* Heading */}
//         <div className="mb-12">
//           <span className="mb-3 inline-block rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-700">
//             We're Here to Help
//           </span>

//           <h2 className="font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
//             Get in Touch With Us
//           </h2>

//           <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
//             Have a question or need guidance? Our team is always happy to help
//             you on your preparation journey.
//           </p>
//         </div>

//         {/* Contact Cards */}
//         <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2">
//           {/* Call Us */}
//           <div className="group rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50">
//             <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 transition-all duration-300 group-hover:scale-105 group-hover:bg-indigo-100">
//               <PhoneCall className="h-7 w-7 text-indigo-600" />
//             </div>

//             <h3 className="mb-2 text-xl font-semibold text-slate-900">
//               Call Us
//             </h3>

//             <p className="mb-4 text-sm text-slate-500">
//               Speak directly with our support team
//             </p>

//             <a
//               href="tel:+918826629459"
//               className="text-2xl font-semibold text-indigo-600 transition-colors duration-200 hover:text-indigo-700"
//             >
//               +91 8826629459
//             </a>

//             <p className="mt-3 text-sm text-slate-400">
//               Available for queries anytime
//             </p>
//           </div>

//           {/* Follow Us */}
//           <div className="group rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50">
//             <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 transition-all duration-300 group-hover:scale-105 group-hover:bg-violet-100">
//               <Instagram className="h-7 w-7 text-violet-600" />
//             </div>

//             <h3 className="mb-2 text-xl font-semibold text-slate-900">
//               Follow Us
//             </h3>

//             <p className="mb-5 text-sm text-slate-500">
//               Stay connected with MentorSir
//             </p>

//             <div className="flex items-center justify-center gap-4">
//               <a
//                 href="https://www.instagram.com/mentorsir.official"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-all duration-300 hover:-translate-y-1 hover:border-pink-200 hover:bg-pink-50 hover:text-pink-600 hover:shadow-md"
//                 title="Instagram"
//               >
//                 <Instagram className="h-5 w-5" />
//               </a>

//               <a
//                 href="https://t.me/mentorsir"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:bg-sky-50 hover:text-sky-600 hover:shadow-md"
//                 title="Telegram"
//               >
//                 <Send className="h-5 w-5" />
//               </a>

//               <a
//                 href="https://m.youtube.com/@mentorsir.official"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:bg-red-50 hover:text-red-600 hover:shadow-md"
//                 title="YouTube"
//               >
//                 <Youtube className="h-5 w-5" />
//               </a>
//             </div>

//             <p className="mt-4 text-sm text-slate-400">
//               Stay updated with our latest content
//             </p>
//           </div>
//         </div>

//         {/* Support CTA */}
//         <div className="relative overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50 p-8 shadow-sm sm:p-10">
//           {/* Decorative glow */}
//           <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-indigo-200/30 blur-2xl" />
//           <div className="absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-violet-200/30 blur-2xl" />

//           <div className="relative">
//             <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
//               <Mail className="h-6 w-6 text-indigo-600" />
//             </div>

//             <p className="mb-2 text-xl font-semibold text-slate-900">
//               Have any questions?
//             </p>

//             <p className="mx-auto max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
//               Email us anytime. Our support team is here to help and will get
//               back to you as soon as possible.
//             </p>

//             <a
//               href="mailto:support@mentorsir.com"
//               className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-200"
//             >
//               <Mail className="h-4 w-4" />
//               Email Support
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// // herosection
// const journeySlides = [
//   {
//     eyebrow: "For students",
//     title: "Find the Right Mentor. Build Your Future.",
//     description:
//       "Connect with experienced mentors, get personalized guidance, and accelerate your preparation with a structured mentorship experience.",
//     benefits: [
//       "Personalized guidance",
//       "Clear, focused preparation",
//       "Learn from proven experts",
//     ],
//     cta: "Find a Mentor",
//     image: studentJourneyImage,
//     icon: GraduationCap,
//     action: "mentors",
//   },
//   {
//     eyebrow: "For mentors",
//     title: "Share Your Expertise. Inspire the Next Generation.",
//     description:
//       "Join our mentor community, help ambitious students achieve their goals, and turn your expertise into meaningful impact.",
//     benefits: [
//       "Build your professional presence",
//       "Guide ambitious learners",
//       "Create meaningful impact",
//     ],
//     cta: "Become a Mentor",
//     image: mentorJourneyImage,
//     icon: BriefcaseBusiness,
//     action: "mentor-register",
//   },
// ];

// function JourneySlide({ slide }) {
//   const Icon = slide.icon;
//   const cta =
//     slide.action === "mentors" ? (
//       <Button as={Link} to="/mentors" className="group">
//         {slide.cta}
//         <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
//       </Button>
//     ) : (
//       <Button
//         as="button"
//         type="button"
//         onClick={() =>
//           window.dispatchEvent(
//             new CustomEvent("openMentorRegisterModal", {
//               detail: { role: "mentor", mode: "register" },
//             }),
//           )
//         }
//         className="group"
//       >
//         {slide.cta}
//         <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
//       </Button>
//     );

//   return (
//     <article className="flex min-h-[24rem] w-full shrink-0 flex-col overflow-hidden border border-slate-200 bg-white md:flex-row">
//       <div className="flex basis-1/2 flex-col justify-center p-6 sm:p-8 lg:p-12">
//         <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-indigo-700 sm:text-sm">
//           <Icon className="h-4 w-4" />
//           {slide.eyebrow}
//         </div>
//         <h2 className="mt-4 max-w-xl font-serif text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.5rem]">
//           {slide.title}
//         </h2>
//         <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
//           {slide.description}
//         </p>
//         <ul className="mt-6 grid gap-3 text-sm font-medium text-slate-700 sm:text-base">
//           {slide.benefits.map((benefit) => (
//             <li key={benefit} className="flex items-center gap-3">
//               <CheckCircle2 className="h-5 w-5 shrink-0 text-indigo-600" />
//               {benefit}
//             </li>
//           ))}
//         </ul>
//         <div className="mt-7">{cta}</div>
//       </div>
//       <div className="relative order-last min-h-52 basis-1/2 self-stretch overflow-hidden md:min-h-0">
//         <img
//           src={slide.image}
//           alt=""
//           className="absolute inset-0 h-full w-full object-cover"
//           style={{
//             objectPosition:
//               slide.action === "mentor-register" ? "center 35%" : "center",
//           }}
//         />
//       </div>
//     </article>
//   );
// }

// function JourneySlider() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);

//   useEffect(() => {
//     if (isPaused) return undefined;
//     const timer = setInterval(() => {
//       setActiveIndex(
//         (currentIndex) => (currentIndex + 1) % journeySlides.length,
//       );
//     }, 5000);
//     return () => clearInterval(timer);
//   }, [isPaused]);

//   return (
//     <section
//       className="w-full border-b border-slate-200 bg-slate-50 px-4 pb-8 pt-8 sm:px-6 sm:pb-10 sm:pt-10 lg:px-10 lg:pb-12"
//       aria-label="MentorSir journeys"
//       onMouseEnter={() => setIsPaused(true)}
//       onMouseLeave={() => setIsPaused(false)}
//       onFocusCapture={() => setIsPaused(true)}
//       onBlurCapture={(event) => {
//         if (!event.currentTarget.contains(event.relatedTarget))
//           setIsPaused(false);
//       }}
//     >
//       <div className="relative mx-auto w-full max-w-[1440px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
//         <div className="mx-auto max-w-[1440px] overflow-hidden">
//           <div
//             className="flex will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
//             style={{ transform: `translate3d(-${activeIndex * 100}%,0,0)` }}
//           >
//             {journeySlides.map((slide) => (
//               <JourneySlide key={slide.eyebrow} slide={slide} />
//             ))}
//           </div>
//         </div>
//         <div
//           className="mx-auto grid max-w-[1440px] grid-cols-2 border-t border-slate-200 bg-white"
//           aria-label="Journey slides"
//         >
//           {journeySlides.map((slide, index) => (
//             <button
//               key={slide.eyebrow}
//               type="button"
//               onClick={() => setActiveIndex(index)}
//               aria-label={`Show ${slide.eyebrow.toLowerCase()}`}
//               aria-current={activeIndex === index ? "true" : undefined}
//               className={`border-r border-slate-200 px-3 py-3 text-xs font-semibold tracking-wide transition-colors duration-200 last:border-r-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-300 sm:text-sm ${
//                 activeIndex === index
//                   ? "bg-indigo-600 text-white"
//                   : "text-slate-500 hover:bg-indigo-50 hover:text-indigo-700"
//               }`}
//             >
//               {slide.eyebrow}
//             </button>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---- Main HeroSection ----
// const HeroSection = () => {
//   const [isMuted, setIsMuted] = useState(false);
//   // const [isVisible, setIsVisible] = useState(true);
//   const [position, setPosition] = useState({ x: 20, y: 20 });
//   // const videoRef = useRef(null);
//   const posRef = useRef({ x: 0, y: 0, dragging: false });

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   // Dragging logic for floating video
//   const handleMouseDown = (e) => {
//     posRef.current = {
//       x: e.clientX - position.x,
//       y: e.clientY - position.y,
//       dragging: true,
//     };
//   };

//   const handleMouseMove = (e) => {
//     if (!posRef.current.dragging) return;
//     setPosition({
//       x: e.clientX - posRef.current.x,
//       y: e.clientY - posRef.current.y,
//     });
//   };

//   const handleMouseUp = () => {
//     posRef.current.dragging = false;
//   };

//   useEffect(() => {
//     document.addEventListener("mousemove", handleMouseMove);
//     document.addEventListener("mouseup", handleMouseUp);
//     return () => {
//       document.removeEventListener("mousemove", handleMouseMove);
//       document.removeEventListener("mouseup", handleMouseUp);
//     };
//   }, []);

//   // Try to unmute after a short delay
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setIsMuted(false);
//     }, 1000);
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <section className="relative bg-white text-slate-800">
//       {/* ========== MAIN HERO SECTION ========== */}
//       <JourneySlider />
//       {/* ========== OUR IMPACT ========== */}
//       <ImpactSection />
//       {/* ========== MEET MENTORS (admin portal) ========== */}
//       <MeetMentorsSection />
//       {/* ========== OUR PROGRAMS (admin portal) ========== */}
//       <MainsPrograms />
//       {/* ========== COMPARISON TABLE ========== */}
//       <ComparisonSection />
//       {/* ========== REVIEW SERVICE ========== */}
//       <CoachingReviewsBanner />
//       {/* ========== MAP AND TESTIMONIALS (admin portal) ========== */}
//       <CommunitySection />
//       {/* ========== GET IN TOUCH ========== */}
//       <ContactSection />
//       {/* ========== FLOATING YOUTUBE REEL PLAYER ========== */}
//       {/* {isVisible && (
//         <div
//           ref={videoRef}
//           onMouseDown={handleMouseDown}
//           className="fixed z-[1000] overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-black/10"
//           style={{
//             bottom: position.y,
//             right: position.x,
//             width: "min(220px, 35vw)",
//             aspectRatio: "9 / 16",
//             cursor: "grab",
//           }}
//         >
//           <iframe
//             width="100%"
//             height="100%"
//             src={`https://www.youtube.com/embed/huGvplIo_XQ?autoplay=1&mute=${isMuted ? 1 : 0}&playsinline=1`}
//             title="MTP Playlist"
//             allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
//             style={{
//               border: "none",
//               width: "100%",
//               height: "100%",
//               objectFit: "cover",
//             }}
//           ></iframe>
//           <div className="absolute right-2 top-2 flex gap-1.5">
//             <button
//               onClick={() => setIsMuted(!isMuted)}
//               className="rounded-md bg-white/90 p-1.5 text-slate-900 shadow-sm transition-colors duration-150 hover:bg-white"
//               aria-label={isMuted ? "Unmute" : "Mute"}
//             >
//               {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
//             </button>
//             <button
//               onClick={() => setIsVisible(false)}
//               className="rounded-md bg-white/90 p-1.5 text-slate-900 shadow-sm transition-colors duration-150 hover:bg-white"
//               aria-label="Close"
//             >
//               <X size={16} />
//             </button>
//           </div>
//         </div>
//       )} */}
//     </section>
//   );
// };

// export default HeroSection;
