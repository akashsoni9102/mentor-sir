import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Star,
  Download,
  ArrowRight,
  PhoneCall,
  Instagram,
  Youtube,
  Send,
  Volume2,
  VolumeX,
  X,
  Target,
  PenTool,
  ClipboardCheck,
  Brain,
  Users,
  Heart,
  Dumbbell,
  Apple,
  Moon,
  LineChart,
  UsersRound,
  Monitor,
  BookOpen,
  // comparison table icons
  FileText,
  MessageCircle,
  Newspaper,
  ListChecks,
  Bookmark,
  TrendingUp,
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

import MTP_brochure from "../assets/brochure/MTP_brochure.pdf";
import PTP_Brochure from "../assets/brochure/PTPBrochure.pdf";
import studentJourneyImage from "../assets/students-image.png";
import mentorJourneyImage from "../assets/mentorship-image.png";
import MainsPrograms from "./MainsPrograms";

/* =========================================================================
   DESIGN SYSTEM PRIMITIVES
   One shared set of tokens so every section — cards, buttons, badges,
   headings — reads as the same product. Brand hues (indigo/violet) are kept
   from the existing identity; gradients are now reserved for a small number
   of signature moments instead of appearing on every headline.
   ========================================================================= */

const cardSurface =
  "rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]";
const cardHover =
  "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_24px_48px_-28px_rgba(79,70,229,0.35)]";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white";

const buttonBase = `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition-all duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${focusRing}`;

const buttonVariants = {
  primary:
    "bg-indigo-600 text-white shadow-sm shadow-indigo-600/25 hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-600/25 hover:-translate-y-0.5",
  onDark:
    "bg-white text-indigo-700 shadow-sm hover:bg-indigo-50 hover:-translate-y-0.5",
  secondary:
    "border border-indigo-200 bg-white text-indigo-700 hover:border-indigo-300 hover:bg-indigo-50",
  ghost: "text-indigo-700 hover:bg-indigo-50",
};

const buttonSizes = {
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

function Button({
  as: Comp = "button",
  variant = "primary",
  size = "lg",
  className = "",
  children,
  ...props
}) {
  return (
    <Comp
      className={`${buttonBase} ${buttonVariants[variant]} ${buttonSizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
}

function Eyebrow({ children, tone = "brand" }) {
  const tones = {
    brand: "bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-100",
    neutral: "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

function SectionHeading({ eyebrow, title, description, align = "center" }) {
  const wrap =
    align === "center"
      ? "mx-auto items-center text-center"
      : "items-start text-left";
  return (
    <div className={`flex flex-col ${wrap} max-w-2xl`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

function downloadFile(href, filename) {
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ---- AnimatedCounter component ----
const AnimatedCounter = ({ target, label, suffix, icon: Icon, caption, accent }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 1400; // ms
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
    <div
      ref={ref}
      className={`group relative overflow-hidden ${cardSurface} ${cardHover} p-6 text-center sm:p-7`}
      tabIndex="0"
      aria-label={`${count}${suffix} ${label}`}
    >
      <div
        className={`mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${accent} text-white shadow-sm transition-transform duration-300 group-hover:scale-105`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-[2.75rem]">
        {count}
        {suffix}
      </div>
      <div className="mt-1.5 font-semibold text-slate-800">{label}</div>
      <div className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-slate-400">
        {caption}
      </div>
    </div>
  );
};

// ---- Comparison Table (plain JavaScript, no TypeScript) ----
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
    mentorsir: { type: "text", label: "Aim to reduce cost of coaching to ₹0.0" },
  },
];

function CellView({ cell, highlight = false }) {
  if (!cell) return null;

  switch (cell.type) {
    case "yes":
      return (
        <div className="flex justify-center">
          <span className="text-xs font-semibold text-emerald-600 sm:text-sm md:text-base">
            Yes
          </span>
        </div>
      );
    case "no":
      return (
        <div className="flex justify-center">
          <span className="text-xs font-semibold text-rose-500 sm:text-sm md:text-base">
            No
          </span>
        </div>
      );
    case "text":
    default:
      return (
        <div
          className={`text-center text-[11px] font-medium leading-tight sm:text-sm md:text-base ${
            highlight ? "text-indigo-700" : "text-slate-600"
          }`}
        >
          <div>{cell.label}</div>
          {cell.sub && (
            <div className="text-[10px] text-slate-400 sm:text-xs">{cell.sub}</div>
          )}
        </div>
      );
  }
}

function ComparisonSection() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Why MentorSir"
          title="How MentorSir stands apart"
          description="Traditional coaching, traditional mentorship, and MentorSir — side by side."
        />

        <div className="mt-10 sm:mt-12">
          {/* Horizontal scroll wrapper */}
          <div className="-mx-4 overflow-x-auto sm:mx-0">
            <div className="inline-block min-w-full align-middle">
              <div className="relative">
                {/* Highlighted MentorSir column background */}
                <div
                  className="pointer-events-none absolute top-0 bottom-0 rounded-2xl border-2 border-indigo-300 bg-indigo-50/60"
                  style={{
                    left: "calc(40% + (60% / 3) * 2)",
                    width: "calc(60% / 3)",
                  }}
                />

                <table className="relative w-full table-fixed border-separate border-spacing-y-1 sm:border-spacing-y-2">
                  <colgroup>
                    <col className="w-[40%] min-w-[140px] sm:min-w-[180px]" />
                    <col className="w-[20%] min-w-[100px] sm:min-w-[120px]" />
                    <col className="w-[20%] min-w-[100px] sm:min-w-[120px]" />
                    <col className="w-[20%] min-w-[100px] sm:min-w-[120px]" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th className="px-2 py-3 text-left text-xs font-bold text-slate-800 sm:px-3 sm:text-sm md:py-4 md:text-base lg:text-lg">
                        Features
                      </th>
                      <th className="px-2 py-3 text-center text-xs font-bold text-slate-800 sm:px-3 sm:text-sm md:py-4 md:text-base lg:text-lg">
                        <span className="whitespace-nowrap">Traditional</span>
                        <br className="sm:hidden" />
                        <span className="hidden sm:inline"> </span>
                        <span>Coaching</span>
                      </th>
                      <th className="px-2 py-3 text-center text-xs font-bold text-slate-800 sm:px-3 sm:text-sm md:py-4 md:text-base lg:text-lg">
                        <span className="whitespace-nowrap">Traditional</span>
                        <br className="sm:hidden" />
                        <span className="hidden sm:inline"> </span>
                        <span>Mentorship</span>
                      </th>
                      <th className="px-2 py-3 text-center text-xs font-bold text-indigo-700 sm:px-3 sm:text-sm md:py-4 md:text-base lg:text-lg">
                        <span className="whitespace-nowrap">MentorSir</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r, i) => {
                      const Icon = r.icon;
                      return (
                        <tr key={i}>
                          <td className="border-b border-slate-200 py-3 pr-2 sm:pr-3 md:py-4">
                            <div className="flex items-center gap-2 sm:gap-3">
                              <Icon className="h-4 w-4 shrink-0 text-indigo-600 sm:h-5 sm:w-5 md:h-6 md:w-6" />
                              <span className="text-xs font-semibold leading-tight text-slate-800 sm:text-sm md:text-base lg:text-lg">
                                {r.feature}
                              </span>
                            </div>
                          </td>
                          <td className="border-b border-slate-200 px-2 py-3 sm:px-3 md:py-4">
                            <CellView cell={r.traditionalcoaching} />
                          </td>
                          <td className="border-b border-slate-200 px-2 py-3 sm:px-3 md:py-4">
                            <CellView cell={r.traditionalmentorship} />
                          </td>
                          <td className="border-b border-slate-200 px-2 py-3 sm:px-3 md:py-4">
                            <CellView cell={r.mentorsir} highlight={true} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---- Community Section helpers ----
const testimonials = [
  {
    name: "Aarav",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aarav",
    text: "After taking the membership I can really see that it made me better in the topics that I used to be weak in and skip them because I was scared to make mistakes. The answer evaluation is also so quick and effective with the feedback mechanism. My favourite accountability partner ❤️",
  },
  {
    name: "Vidhi",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vidhi",
    text: "Brilliant app for upsc aspirants, I am motivated to maintain streaks 😉 and upgraded my upsc journey. Superkalam is helping me with this. Thank you superkalam for making my journey a bit easier. 😎😅🤗",
  },
  {
    name: "Nainesh",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nainesh",
    text: "Very Useful App you will definitely boost your preparation with timely feedback, daily current affairs and the doubt resolution feature is just amazing!",
  },
  {
    name: "Priya",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    text: "The personalised revision area and the way SuperKalam tracks my weak topics is game changing. I finally feel in control of my preparation.",
  },
  {
    name: "Rohan",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan",
    text: "Mains answer evaluation within minutes — earlier I used to wait days for feedback. The AI feedback is sharp and on point.",
  },
];

const pins = [
  { top: "12%", left: "45%", seed: "p1", star: false },
  { top: "20%", left: "32%", seed: "p2", star: true },
  { top: "24%", left: "55%", seed: "p3", star: false },
  { top: "33%", left: "25%", seed: "p4", star: true },
  { top: "36%", left: "48%", seed: "p5", star: false },
  { top: "40%", left: "65%", seed: "p6", star: false },
  { top: "30%", left: "78%", seed: "p7", star: false },
  { top: "52%", left: "40%", seed: "p8", star: false },
  { top: "56%", left: "58%", seed: "p9", star: true },
  { top: "62%", left: "28%", seed: "p10", star: false },
  { top: "72%", left: "46%", seed: "p11", star: false },
  { top: "85%", left: "42%", seed: "p12", star: false },
  { top: "58%", left: "80%", seed: "p13", star: false },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-amber-400">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </div>
  );
}

function TestimonialCard({ t }) {
  return (
    <div className={`${cardSurface} p-5`}>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={t.avatar} alt={t.name} className="h-8 w-8 rounded-full bg-indigo-50" />
          <span className="font-semibold text-slate-800">{t.name}</span>
        </div>
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-[10px] text-white">
          ▶
        </div>
      </div>
      <p className="text-sm leading-relaxed text-slate-600">{t.text}</p>
      <div className="mt-3">
        <Stars />
      </div>
    </div>
  );
}

const journeySlides = [
  {
    eyebrow: "For students",
    title: "Find the Right Mentor. Build Your Future.",
    description:
      "Connect with experienced mentors, get personalized guidance, and accelerate your preparation with a structured mentorship experience.",
    benefits: ["Personalized guidance", "Clear, focused preparation", "Learn from proven experts"],
    cta: "Find a Mentor",
    image: studentJourneyImage,
    icon: GraduationCap,
    action: "mentors",
  },
  {
    eyebrow: "For mentors",
    title: "Share Your Expertise. Inspire the Next Generation.",
    description:
      "Join our mentor community, help ambitious students achieve their goals, and turn your expertise into meaningful impact.",
    benefits: ["Build your professional presence", "Guide ambitious learners", "Create meaningful impact"],
    cta: "Become a Mentor",
    image: mentorJourneyImage,
    icon: BriefcaseBusiness,
    action: "mentor-register",
  },
];

function JourneySlide({ slide }) {
  const Icon = slide.icon;
  const cta =
    slide.action === "mentors" ? (
      <Button as={Link} to="/mentors" className="group">
        {slide.cta}
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </Button>
    ) : (
      <Button
        as="button"
        type="button"
        onClick={() =>
          window.dispatchEvent(
            new CustomEvent("openMentorRegisterModal", { detail: { role: "mentor", mode: "register" } })
          )
        }
        className="group"
      >
        {slide.cta}
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </Button>
    );

  return (
    <article className="flex min-h-[24rem] w-full shrink-0 flex-col overflow-hidden border border-slate-200 bg-white md:flex-row">
      <div className="flex basis-1/2 flex-col justify-center p-6 sm:p-8 lg:p-12">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-indigo-700 sm:text-sm">
          <Icon className="h-4 w-4" />
          {slide.eyebrow}
        </div>
        <h2 className="mt-4 max-w-xl font-serif text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.5rem]">
          {slide.title}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">{slide.description}</p>
        <ul className="mt-6 grid gap-3 text-sm font-medium text-slate-700 sm:text-base">
          {slide.benefits.map((benefit) => (
            <li key={benefit} className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-indigo-600" />
              {benefit}
            </li>
          ))}
        </ul>
        <div className="mt-7">{cta}</div>
      </div>
      <div className="relative order-last min-h-52 basis-1/2 self-stretch overflow-hidden md:min-h-0">
        <img
          src={slide.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: slide.action === "mentor-register" ? "center 35%" : "center" }}
        />
      </div>
    </article>
  );
}

function JourneySlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % journeySlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      className="w-full border-b border-slate-200 bg-slate-50 px-4 pb-8 pt-8 sm:px-6 sm:pb-10 sm:pt-10 lg:px-10 lg:pb-12"
      aria-label="MentorSir journeys"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
      }}
    >
      <div className="relative mx-auto w-full max-w-[1440px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="mx-auto max-w-[1440px] overflow-hidden">
          <div
            className="flex will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translate3d(-${activeIndex * 100}%,0,0)` }}
          >
            {journeySlides.map((slide) => (
              <JourneySlide key={slide.eyebrow} slide={slide} />
            ))}
          </div>
        </div>
        <div
          className="mx-auto grid max-w-[1440px] grid-cols-2 border-t border-slate-200 bg-white"
          aria-label="Journey slides"
        >
          {journeySlides.map((slide, index) => (
            <button
              key={slide.eyebrow}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${slide.eyebrow.toLowerCase()}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`border-r border-slate-200 px-3 py-3 text-xs font-semibold tracking-wide transition-colors duration-200 last:border-r-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-300 sm:text-sm ${
                activeIndex === index
                  ? "bg-indigo-600 text-white"
                  : "text-slate-500 hover:bg-indigo-50 hover:text-indigo-700"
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

function CoachingReviewsBanner() {
  return (
    <section className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="coaching-reviews-title">
      <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-2">
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-indigo-700 sm:text-sm">
            <MessageCircle className="h-4 w-4" />
            Student reviews
          </div>
          <h2
            id="coaching-reviews-title"
            className="mt-4 max-w-xl font-serif text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.5rem]"
          >
            Real Student Reviews. Better Decisions.
          </h2>
          <p className="mt-4 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
            Read genuine experiences from students and find the coaching that fits your goals.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button as={Link} to="/testimonials" className="group">
              Explore Reviews
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Button>
            <Button as={Link} to="/testimonials" variant="ghost" size="md">
              Write a Review
            </Button>
          </div>
        </div>

        <div className="relative min-h-[24rem] overflow-hidden border-t border-slate-200 bg-indigo-50/60 md:min-h-0 md:border-l md:border-t-0">
          <img
            src={studentJourneyImage}
            alt="Student comparing coaching guidance and reviews"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/15 via-transparent to-transparent" />

          <div className="absolute left-4 top-5 w-44 rounded-xl border border-white/70 bg-white/95 p-3 shadow-lg backdrop-blur-sm sm:left-8 sm:top-8 sm:w-52">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Student review</span>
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

          <div className="absolute bottom-5 right-4 w-48 rounded-xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur-sm sm:bottom-8 sm:right-8 sm:w-56">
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

function ImpactSection() {
  return (
    <section className="relative bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:py-24" aria-labelledby="impact-title">
      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 sm:mb-14"
        >
          <SectionHeading eyebrow="Our impact" title="Numbers that speak" />
        </motion.div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <AnimatedCounter target={50000} label="Users" suffix="+" caption="Growing community" icon={Users} accent="from-indigo-600 to-violet-600" />
          <AnimatedCounter target={25000} label="Sessions Completed" suffix="+" caption="Guidance delivered" icon={CheckCircle2} accent="from-indigo-600 to-blue-600" />
          <AnimatedCounter target={95} label="Success Rate" suffix="%" caption="Progress that matters" icon={TrendingUp} accent="from-blue-600 to-cyan-600" />
          <AnimatedCounter target={500} label="Mentors" suffix="+" caption="Experts helping you" icon={GraduationCap} accent="from-cyan-600 to-teal-600" />
        </div>
      </div>
    </section>
  );
}

/* ---- Shared "program hero" block used by GEM 3.0 and the Integral
   Mentorship Program — previously two near-identical, hand-duplicated
   blocks with drifting styles. Same visual treatment, driven by data. ---- */
function ProgramHero({ eyebrow, kicker, title, subtitle, primaryCta, secondaryCta }) {
  return (
    <div className="relative bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:px-8">
      <div className="relative mx-auto max-w-4xl text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <div className="mt-6">
          {kicker && (
            <span className="mb-1 block text-sm font-semibold uppercase tracking-[0.14em] text-indigo-600 sm:mb-0 sm:mr-3 sm:inline-block">
              {kicker}
            </span>
          )}
          <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-lg font-medium leading-relaxed text-slate-600 sm:text-xl">
          {subtitle}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {primaryCta}
          {secondaryCta}
        </div>
      </div>
    </div>
  );
}

/* ---- Shared feature-grid card used across GEM 3.0, Integral Mentorship,
   and the mentorship-program breakdown. ---- */
function FeatureCard({ icon: Icon, name, points }) {
  return (
    <div className={`group ${cardSurface} ${cardHover} p-6 md:p-8`}>
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-600 shadow-sm transition-transform duration-300 group-hover:scale-105">
        <Icon className="h-7 w-7 text-white" />
      </div>
      <h3 className="text-center text-lg font-semibold text-slate-900 md:text-xl">{name}</h3>
      {points && (
        <ul className="mt-4 flex flex-col gap-2.5 px-1 text-left">
          {points.map((point, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-slate-600 md:text-base">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ---- Main HeroSection ----
const HeroSection = () => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [position, setPosition] = useState({ x: 20, y: 20 });
  const videoRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0, dragging: false });

  // Features data for gem program
  const gemprogram = [
    { name: "GS I, II, III, IV Coverage", icon: BookOpen },
    { name: "Daily Answer Writing and Personalized Evaluation", icon: PenTool },
    { name: "11 Live Zoom Tests and Handwritten Toppers Answers", icon: Monitor },
    { name: "Mastering Introduction, Body, Conclusion and Value addition", icon: ClipboardCheck },
    { name: "Personalized Integral Mentorship & Progress Monitoring", icon: LineChart },
    { name: "Peer Group Learning", icon: UsersRound },
  ];

  // Features data for mentorship program
  const mentorshipprogram = [
    {
      name: "Academic",
      icon: Target,
      points: ["Conceptual Clarity", "Smart Study Plans", "Answer Writing", "Test Series"],
    },
    {
      name: "Meditation",
      icon: Heart,
      points: ["Clarity & Calmness", "Mindfulness", "Emotional Balance", "Inner Strength"],
    },
    {
      name: "Physical",
      icon: Dumbbell,
      points: ["Energy & Fitness", "Stamina Building", "Daily Routine", "Well-being"],
    },
    {
      name: "Mental",
      icon: Brain,
      points: ["Mindset Building", "Focus & Confidence", "Motivation", "Stress Control"],
    },
    {
      name: "Diet",
      icon: Apple,
      points: ["Balanced Nutrition", "Peak Performance", "Health Habits", "Sustainable Energy"],
    },
    {
      name: "Sleep-Pressure Management",
      icon: Moon,
      points: ["Quality Sleep", "Sleep Management", "Resilience & Recovery", "Peak Productivity"],
    },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Dragging logic for floating video
  const handleMouseDown = (e) => {
    posRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
      dragging: true,
    };
  };

  const handleMouseMove = (e) => {
    if (!posRef.current.dragging) return;
    setPosition({
      x: e.clientX - posRef.current.x,
      y: e.clientY - posRef.current.y,
    });
  };

  const handleMouseUp = () => {
    posRef.current.dragging = false;
  };

  useEffect(() => {
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  // Try to unmute after a short delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMuted(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative bg-white text-slate-800">
      <JourneySlider />
      <ImpactSection />
      <CoachingReviewsBanner />
      <MainsPrograms />

      {/* ========== GEM 3.0 PROGRAM SECTION ========== */}
      <ProgramHero
        eyebrow="GEM 3.0"
        title={
          <>
            GEM 3.0 <br className="hidden sm:block" />
            <span className="block sm:inline">Program</span>
          </>
        }
        subtitle="Guided Ecosystem for Mains — Answer Writing Program"
        primaryCta={
          <Button as={Link} to="/mains-programs" className="group" size="lg">
            Enroll Now
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Button>
        }
        secondaryCta={
          <Button
            variant="secondary"
            size="lg"
            onClick={() => downloadFile(PTP_Brochure, "PrelimsTrainingBrochure.pdf")}
          >
            <Download className="h-4 w-4" /> Download Brochure
          </Button>
        }
      />

      {/* ========== FEATURES OF GEM 3.0 ========== */}
      <div className="relative bg-white px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Features of the GEM 3.0 Program" />
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2">
            {gemprogram.map((training, idx) => (
              <FeatureCard key={idx} icon={training.icon} name={training.name} />
            ))}
          </div>
        </div>
      </div>

      {/* ========== INTEGRAL MENTORSHIP PROGRAM SECTION ========== */}
      <ProgramHero
        eyebrow="Integral Mentorship Program"
        kicker="Full year"
        title={
          <>
            Integral Mentorship <span className="whitespace-nowrap">Program</span>
          </>
        }
        subtitle="One program. All dimensions. Boundless growth."
        primaryCta={
          <Button as={Link} to="/mains-programs" className="group" size="lg">
            Enroll Now
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Button>
        }
        secondaryCta={
          <Button
            variant="secondary"
            size="lg"
            onClick={() => downloadFile(MTP_brochure, "MainsTrainingBrochure.pdf")}
          >
            <Download className="h-4 w-4" /> Download Brochure
          </Button>
        }
      />

      {/* ========== FEATURES OF INTEGRAL MENTORSHIP ========== */}
      <div className="relative bg-white px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Features of the Integral Mentorship Program" />
          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {mentorshipprogram.map((training, idx) => (
              <FeatureCard key={idx} icon={training.icon} name={training.name} points={training.points} />
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Button size="lg" onClick={() => downloadFile(MTP_brochure, "TrainingGuide.pdf")}>
              <Download className="h-4 w-4" />
              Download Training Guide
            </Button>
          </div>
        </div>
      </div>

      {/* ========== COMPARISON TABLE ========== */}
      <ComparisonSection />

      {/* ========== COMMUNITY SECTION ========== */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 md:py-24">
        <style>{`
    @keyframes community-scroll-y {
      0% { transform: translateY(0); }
      100% { transform: translateY(-50%); }
    }
    .community-scroll-track {
      animation: community-scroll-y 30s linear infinite;
    }
    .community-scroll-wrapper:hover .community-scroll-track {
      animation-play-state: paused;
    }
    @media (prefers-reduced-motion: reduce) {
      .community-scroll-track { animation: none; }
    }
  `}</style>
        <div className="mx-auto max-w-6xl">
          <SectionHeading title="India's Most Disciplined Community" />

          <div className="mt-12 grid items-start gap-10 md:grid-cols-2">
            {/* India Map */}
            <div className="relative mx-auto aspect-square w-full max-w-lg">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/India_locator_map_blank.svg/1200px-India_locator_map_blank.svg.png"
                alt="Map of India"
                className="h-full w-full object-contain opacity-90"
              />
              {pins.map((p, i) => (
                <div
                  key={i}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ top: p.top, left: p.left }}
                >
                  <div className="relative">
                    <div className="flex items-center gap-1 rounded-full bg-white px-1.5 py-1 shadow-md ring-1 ring-slate-200">
                      <img
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${p.seed}`}
                        alt=""
                        className="h-6 w-6 rounded-full"
                      />
                      {p.star && (
                        <span className="flex items-center gap-0.5 pr-1 text-xs font-bold text-slate-700">
                          5<Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        </span>
                      )}
                    </div>
                    <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-white ring-1 ring-slate-200" />
                  </div>
                </div>
              ))}
            </div>

            {/* Testimonials — infinite vertical loop, pause on hover */}
            <div className="community-scroll-wrapper relative h-[500px] overflow-hidden">
              <div className="community-scroll-track flex flex-col gap-4">
                {[...testimonials, ...testimonials].map((t, i) => (
                  <TestimonialCard key={i} t={t} />
                ))}
              </div>
              <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-slate-50 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-50 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* ========== CONTACT DETAILS ========== */}
      <div className="bg-slate-900 px-4 py-16 text-white sm:px-6 sm:py-20 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-12 font-serif text-3xl font-semibold sm:text-4xl">Get in Touch With Us</h2>
          <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 transition-colors duration-300 hover:bg-white/10">
              <PhoneCall className="mx-auto mb-4 h-10 w-10 text-indigo-300" />
              <h3 className="mb-3 text-xl font-semibold">Call Us</h3>
              <a
                href="tel:+918826629459"
                className="text-2xl font-semibold text-indigo-300 transition-colors duration-200 hover:text-indigo-200"
              >
                +91 8826629459
              </a>
              <p className="mt-2 text-slate-400">Available for queries anytime</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 transition-colors duration-300 hover:bg-white/10">
              <h3 className="mb-6 text-xl font-semibold">Follow Us</h3>
              <div className="flex items-center justify-center gap-6">
                <a
                  href="https://www.instagram.com/mentorsir.official"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 hover:text-pink-300"
                  title="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://t.me/mentorsir"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 hover:text-sky-300"
                  title="Telegram"
                >
                  <Send className="h-5 w-5" />
                </a>
                <a
                  href="https://m.youtube.com/@mentorsir.official"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 hover:text-red-300"
                  title="YouTube"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
              <p className="mt-4 text-slate-400">Stay updated with latest content</p>
            </div>
          </div>
          <div className="rounded-2xl bg-indigo-600 p-8">
            <p className="mb-3 text-lg font-medium">Have any questions? Reach out to our support team!</p>
            <p className="text-sm text-indigo-100">
              We're here to help you prepare for your UPSC exams with the best mentorship and guidance.
            </p>
          </div>
        </div>
      </div>

      {/* ========== FLOATING YOUTUBE REEL PLAYER ========== */}
      {isVisible && (
        <div
          ref={videoRef}
          onMouseDown={handleMouseDown}
          className="fixed z-[1000] overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-black/10"
          style={{
            bottom: position.y,
            right: position.x,
            width: "min(220px, 35vw)",
            aspectRatio: "9 / 16",
            cursor: "grab",
          }}
        >
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/huGvplIo_XQ?autoplay=1&mute=${isMuted ? 1 : 0}&playsinline=1`}
            title="MTP Playlist"
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            style={{
              border: "none",
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          ></iframe>
          <div className="absolute right-2 top-2 flex gap-1.5">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="rounded-md bg-white/90 p-1.5 text-slate-900 shadow-sm transition-colors duration-150 hover:bg-white"
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <button
              onClick={() => setIsVisible(false)}
              className="rounded-md bg-white/90 p-1.5 text-slate-900 shadow-sm transition-colors duration-150 hover:bg-white"
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroSection;

// import React, { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   Star,
//   Download,
//   ArrowRight,
//   Sparkles,
//   PhoneCall,
//   Instagram,
//   Youtube,
//   Send,
//   Volume2,
//   VolumeX,
//   X,
//   Target,
//   PenTool,
//   ClipboardCheck,
//   Brain,
//   Users,
//   Heart,
//   Dumbbell,
//   Apple,
//   Moon,
//   LineChart,
//   Layers,
//   GitBranch,
//   UsersRound,
//   Monitor,
//   BookOpen,
//   // comparison table icons
//   Check,
//   FileText,
//   MessageCircle,
//   Newspaper,
//   ListChecks,
//   Bookmark,
//   TrendingUp,
//   IndianRupee,
//   Atom,
//   CheckCircle2,
//   GraduationCap,
//   BriefcaseBusiness,
//   BadgeCheck,
//   ThumbsUp,
//   Building2,
// } from "lucide-react";
// // eslint-disable-next-line no-unused-vars
// import { motion } from "framer-motion";

// import MTP_brochure from "../assets/brochure/MTP_brochure.pdf";
// import PTP_Brochure from "../assets/brochure/PTPBrochure.pdf";
// import studentJourneyImage from "../assets/students-image.png";
// import mentorJourneyImage from "../assets/mentorship-image.png";
// import MainsPrograms from "./MainsPrograms";

// // ---- AnimatedCounter component ----
// const AnimatedCounter = ({ target, label, suffix, icon: Icon, caption, accent }) => {
//   const [count, setCount] = useState(0);
//   const [isVisible, setIsVisible] = useState(false);
//   const ref = useRef();

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//         }
//       },
//       { threshold: 0.3 }
//     );
//     if (ref.current) observer.observe(ref.current);
//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     if (!isVisible) return;

//     const duration = 2000; // ms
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
//       whileHover={{ y: -5 }}
//       transition={{ duration: 0.25, ease: "easeOut" }}
//       className="group relative overflow-hidden border border-slate-200 bg-white p-6 text-center shadow-[0_12px_35px_-24px_rgba(15,23,42,0.55)] transition-shadow duration-300 hover:border-purple-200 hover:shadow-[0_20px_42px_-24px_rgba(124,58,237,0.45)] focus-within:ring-4 focus-within:ring-purple-100 sm:p-7"
//       tabIndex="0"
//       aria-label={`${count}${suffix} ${label}`}
//     >
//       <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${accent} text-white shadow-md transition-transform duration-300 group-hover:scale-105`}>
//         <Icon className="h-6 w-6" />
//       </div>
//       <div className="mt-5 text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 md:text-5xl">
//         {count}
//         {suffix}
//       </div>
//       <div className="mt-2 font-semibold text-slate-800">{label}</div>
//       <div className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-slate-400">{caption}</div>
//       <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-purple-600 to-indigo-600 transition-transform duration-300 group-hover:scale-x-100" />
//     </motion.div>
//   );
// };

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
//     mentorsir: { type: "text", label: "Aim to reduce cost of coaching by ₹0.0" },
//   },
// ];

// function CellView({ cell, highlight = false }) {
//   if (!cell) return null;

//   switch (cell.type) {
//     case "yes":
//       return (
//         <div className="flex justify-center">
//           <span className="font-semibold text-green-600 text-xs sm:text-sm md:text-base">
//             Yes
//           </span>
//         </div>
//       );
//     case "no":
//       return (
//         <div className="flex justify-center">
//           <span className="font-semibold text-red-500 text-xs sm:text-sm md:text-base">
//             No
//           </span>
//         </div>
//       );
//     case "text":
//     default:
//       return (
//         <div
//           className={`text-center text-[10px] xs:text-xs sm:text-sm md:text-base font-medium leading-tight ${highlight ? "text-purple-700" : "text-gray-700"
//             }`}
//         >
//           <div>{cell.label}</div>
//           {cell.sub && <div className="text-[9px] xs:text-[10px] sm:text-xs text-gray-500">{cell.sub}</div>}
//         </div>
//       );
//   }
// }
// function ComparisonSection() {
//   return (
//     <section className="bg-white py-12 sm:py-16 md:py-20 px-4 sm:px-6">
//       <div className="mx-auto max-w-6xl">
//         <h2 className="text-center font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-slate-900">
//           How MentorSir stands apart
//         </h2>
//         <p className="mt-2 sm:mt-3 text-center font-serif text-base sm:text-lg md:text-xl lg:text-2xl text-red-400 italic">
//           Traditional Coaching vs. Traditional Mentorship vs. MentorSir
//         </p>

//         <div className="mt-8 sm:mt-10 md:mt-12">
//           {/* Horizontal scroll wrapper */}
//           <div className="overflow-x-auto -mx-4 sm:mx-0">
//             <div className="inline-block min-w-full align-middle">
//               <div className="relative">
//                 {/* Highlighted MentorSir column background */}
//                 <div
//                   className="pointer-events-none absolute top-0 bottom-0 rounded-2xl border-2 border-purple-400 bg-purple-50/70"
//                   style={{
//                     left: "calc(40% + (60% / 3) * 2)",
//                     width: "calc(60% / 3)",
//                   }}
//                 />

//                 <table className="relative w-full table-fixed border-separate border-spacing-y-1 sm:border-spacing-y-2">
//                   <colgroup>
//                     <col className="w-[40%] min-w-[140px] sm:min-w-[180px]" />
//                     <col className="w-[20%] min-w-[100px] sm:min-w-[120px]" />
//                     <col className="w-[20%] min-w-[100px] sm:min-w-[120px]" />
//                     <col className="w-[20%] min-w-[100px] sm:min-w-[120px]" />
//                   </colgroup>
//                   <thead>
//                     <tr>
//                       <th className="py-2 sm:py-3 md:py-4 text-left text-xs sm:text-sm md:text-base lg:text-lg font-extrabold text-slate-800 px-2 sm:px-3">
//                         Features
//                       </th>
//                       <th className="py-2 sm:py-3 md:py-4 text-center text-xs sm:text-sm md:text-base lg:text-lg font-extrabold text-slate-800 px-2 sm:px-3">
//                         <span className="whitespace-nowrap">Traditional</span>
//                         <br className="sm:hidden" />
//                         <span className="hidden sm:inline"> </span>
//                         <span>Coaching</span>
//                       </th>
//                       <th className="py-2 sm:py-3 md:py-4 text-center text-xs sm:text-sm md:text-base lg:text-lg font-extrabold text-slate-800 px-2 sm:px-3">
//                         <span className="whitespace-nowrap">Traditional</span>
//                         <br className="sm:hidden" />
//                         <span className="hidden sm:inline"> </span>
//                         <span>Mentorship</span>
//                       </th>
//                       <th className="py-2 sm:py-3 md:py-4 text-center text-xs sm:text-sm md:text-base lg:text-lg font-extrabold text-purple-700 px-2 sm:px-3">
//                         {/* Icon removed — only text remains */}
//                         <span className="whitespace-nowrap">MentorSir</span>
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {rows.map((r, i) => {
//                       const Icon = r.icon;
//                       return (
//                         <tr key={i}>
//                           <td className="border-b border-slate-200 py-2 sm:py-3 md:py-4 pr-2 sm:pr-3">
//                             <div className="flex items-center gap-2 sm:gap-3">
//                               <Icon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-purple-600 shrink-0" />
//                               <span className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-slate-800 leading-tight">
//                                 {r.feature}
//                               </span>
//                             </div>
//                           </td>
//                           <td className="border-b border-slate-200 py-2 sm:py-3 md:py-4 px-2 sm:px-3">
//                             <CellView cell={r.traditionalcoaching} />
//                           </td>
//                           <td className="border-b border-slate-200 py-2 sm:py-3 md:py-4 px-2 sm:px-3">
//                             <CellView cell={r.traditionalmentorship} />
//                           </td>
//                           <td className="border-b border-slate-200 py-2 sm:py-3 md:py-4 px-2 sm:px-3">
//                             <CellView cell={r.mentorsir} highlight={true} />
//                           </td>
//                         </tr>
//                       );
//                     })}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---- Community Section helpers ----
// const testimonials = [
//   {
//     name: "Aarav",
//     avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aarav",
//     text: "After taking the membership I can really see that it made me better in the topics that I used to be weak in and skip them because I was scared to make mistakes. The answer evaluation is also so quick and effective with the feedback mechanism. My favourite accountability partner ❤️",
//   },
//   {
//     name: "Vidhi",
//     avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vidhi",
//     text: "Brilliant app for upsc aspirants, I am motivated to maintain streaks 😉 and upgraded my upsc journey. Superkalam is helping me with this. Thank you superkalam for making my journey a bit easier. 😎😅🤗",
//   },
//   {
//     name: "Nainesh",
//     avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nainesh",
//     text: "Very Useful App you will definitely boost your preparation with timely feedback, daily current affairs and the doubt resolution feature is just amazing!",
//   },
//   {
//     name: "Priya",
//     avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
//     text: "The personalised revision area and the way SuperKalam tracks my weak topics is game changing. I finally feel in control of my preparation.",
//   },
//   {
//     name: "Rohan",
//     avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan",
//     text: "Mains answer evaluation within minutes — earlier I used to wait days for feedback. The AI feedback is sharp and on point.",
//   },
// ];

// const pins = [
//   { top: "12%", left: "45%", seed: "p1", star: false },
//   { top: "20%", left: "32%", seed: "p2", star: true },
//   { top: "24%", left: "55%", seed: "p3", star: false },
//   { top: "33%", left: "25%", seed: "p4", star: true },
//   { top: "36%", left: "48%", seed: "p5", star: false },
//   { top: "40%", left: "65%", seed: "p6", star: false },
//   { top: "30%", left: "78%", seed: "p7", star: false },
//   { top: "52%", left: "40%", seed: "p8", star: false },
//   { top: "56%", left: "58%", seed: "p9", star: true },
//   { top: "62%", left: "28%", seed: "p10", star: false },
//   { top: "72%", left: "46%", seed: "p11", star: false },
//   { top: "85%", left: "42%", seed: "p12", star: false },
//   { top: "58%", left: "80%", seed: "p13", star: false },
// ];

// function Stars() {
//   return (
//     <div className="flex gap-1 text-orange-400">
//       {Array.from({ length: 5 }).map((_, i) => (
//         <Star key={i} className="h-5 w-5 fill-orange-400" />
//       ))}
//     </div>
//   );
// }

// function TestimonialCard({ t }) {
//   return (
//     <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
//       <div className="flex items-center justify-between mb-3">
//         <div className="flex items-center gap-2">
//           <img src={t.avatar} alt={t.name} className="h-8 w-8 rounded-full bg-orange-100" />
//           <span className="font-semibold text-slate-800">{t.name}</span>
//         </div>
//         <div className="flex h-6 w-6 items-center justify-center rounded bg-gradient-to-br from-green-400 to-blue-500 text-white text-[10px]">▶</div>
//       </div>
//       <p className="text-sm text-slate-700 leading-relaxed">{t.text}</p>
//       <div className="mt-3"><Stars /></div>
//     </div>
//   );
// }

// const journeySlides = [
//   {
//     eyebrow: "FOR STUDENTS",
//     title: "Find the Right Mentor. Build Your Future.",
//     description: "Connect with experienced mentors, get personalized guidance, and accelerate your preparation with a structured mentorship experience.",
//     benefits: ["Personalized guidance", "Clear, focused preparation", "Learn from proven experts"],
//     cta: "Find a Mentor",
//     image: studentJourneyImage,
//     accent: "from-purple-700 to-indigo-700",
//     icon: GraduationCap,
//     action: "mentors",
//   },
//   {
//     eyebrow: "FOR MENTORS",
//     title: "Share Your Expertise. Inspire the Next Generation.",
//     description: "Join our mentor community, help ambitious students achieve their goals, and turn your expertise into meaningful impact.",
//     benefits: ["Build your professional presence", "Guide ambitious learners", "Create meaningful impact"],
//     cta: "Become a Mentor",
//     image: mentorJourneyImage,
//     accent: "from-indigo-700 to-slate-800",
//     icon: BriefcaseBusiness,
//     action: "mentor-register",
//   },
// ];

// function JourneySlide({ slide }) {
//   const Icon = slide.icon;
//   const cta = slide.action === "mentors" ? (
//     <Link
//       to="/mentors"
//       className="group inline-flex min-h-12 items-center gap-2 rounded-lg bg-purple-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-purple-950/15 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-purple-800 hover:shadow-xl active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-200 sm:text-base"
//     >
//       {slide.cta}
//       <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
//     </Link>
//   ) : (
//     <button
//       type="button"
//       onClick={() => window.dispatchEvent(new CustomEvent("openMentorRegisterModal", { detail: { role: "mentor", mode: "register" } }))}
//       className="group inline-flex min-h-12 items-center gap-2 rounded-lg bg-purple-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-purple-950/15 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-purple-800 hover:shadow-xl active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-200 sm:text-base"
//     >
//       {slide.cta}
//       <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
//     </button>
//   );

//   return (
//     <article className="flex min-h-[24rem] w-full shrink-0 flex-col overflow-hidden rounded-none border border-slate-200 bg-white md:flex-row">
//       <div className="flex basis-1/2 flex-col justify-center p-5 sm:p-7 lg:p-10">
//         <div className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-purple-700 sm:text-sm">
//           <Icon className="h-5 w-5" />
//           {slide.eyebrow}
//         </div>
//         <h2 className="mt-5 max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[2.75rem]">
//           {slide.title}
//         </h2>
//         <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">{slide.description}</p>
//         <ul className="mt-6 grid gap-3 text-sm font-medium text-slate-700 sm:text-base">
//           {slide.benefits.map((benefit) => (
//             <li key={benefit} className="flex items-center gap-3">
//               <CheckCircle2 className="h-5 w-5 shrink-0 text-purple-700" />
//               {benefit}
//             </li>
//           ))}
//         </ul>
//         <div className="mt-6">{cta}</div>
//       </div>
//       <div className="relative order-last min-h-52 basis-1/2 self-stretch overflow-hidden md:min-h-0">
//         <img
//           src={slide.image}
//           alt=""
//           className="absolute inset-0 h-full w-full object-cover"
//           style={{ objectPosition: slide.action === "mentor-register" ? "center 35%" : "center" }}
//         />
//         <div className={`absolute inset-0 bg-gradient-to-br ${slide.accent} opacity-10`} />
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
//       setActiveIndex((currentIndex) => (currentIndex + 1) % journeySlides.length);
//     }, 3000);
//     return () => clearInterval(timer);
//   }, [isPaused]);

//   return (
//     <section
//       className="w-full border-b border-slate-200 bg-[#faf9ff] px-4 pb-8 pt-0 sm:px-6 sm:pb-10 lg:px-10 lg:pb-12"
//       aria-label="MentorSir journeys"
//       onMouseEnter={() => setIsPaused(true)}
//       onMouseLeave={() => setIsPaused(false)}
//       onFocusCapture={() => setIsPaused(true)}
//       onBlurCapture={(event) => {
//         if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
//       }}
//     >
//       <div className="relative mx-auto w-full max-w-[1440px] overflow-hidden rounded-none border border-purple-200 bg-white shadow-[0_20px_60px_-32px_rgba(76,29,149,0.45)]">
//         <div className="mx-auto max-w-[1440px] overflow-hidden">
//           <div className="flex will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ transform: `translate3d(-${activeIndex * 100}%,0,0)` }}>
//             {journeySlides.map((slide) => <JourneySlide key={slide.eyebrow} slide={slide} />)}
//           </div>
//         </div>
//         <div className="mx-auto grid max-w-[1440px] grid-cols-2 border-t border-slate-200 bg-white" aria-label="Journey slides">
//           {journeySlides.map((slide, index) => (
//             <button key={slide.eyebrow} type="button" onClick={() => setActiveIndex(index)} aria-label={`Show ${slide.eyebrow.toLowerCase()}`} aria-current={activeIndex === index ? "true" : undefined} className={`border-r border-slate-200 px-3 py-3 text-xs font-bold tracking-[0.12em] transition-all duration-300 ease-out last:border-r-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-purple-300 sm:text-sm ${activeIndex === index ? "bg-purple-700 text-white" : "text-slate-500 hover:bg-purple-50 hover:text-purple-700"}`}>
//               {slide.eyebrow}
//             </button>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// function CoachingReviewsBanner() {
//   return (
//     <section className="w-full bg-white px-2 py-8 sm:px-4 sm:py-10 lg:px-6 lg:py-12" aria-labelledby="coaching-reviews-title">
//       <div className="mx-auto grid min-h-[28rem] w-full max-w-[1600px] overflow-hidden rounded-none border-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 shadow-[0_20px_60px_-32px_rgba(76,29,149,0.45)] md:grid-cols-2">
//         <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14 xl:p-16">
//           <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-indigo-700 sm:text-sm">
//             <MessageCircle className="h-4 w-4" />
//             STUDENT REVIEWS
//           </p>
//           <h2 id="coaching-reviews-title" className="mt-4 max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[2.7rem]">
//             Real Student Reviews. Better Decisions.
//           </h2>
//           <p className="mt-4 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
//             Read genuine experiences from students and find the coaching that fits your goals.
//           </p>
//           <div className="mt-7 flex flex-wrap items-center gap-3">
//             <Link
//               to="/testimonials"
//               className="inline-flex min-h-11 items-center gap-2 bg-indigo-700 px-5 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-indigo-800 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200 sm:text-base"
//             >
//               Explore Reviews
//               <ArrowRight className="h-5 w-5" />
//             </Link>
//             <Link
//               to="/testimonials"
//               className="inline-flex min-h-11 items-center gap-2 px-3 py-3 text-sm font-bold text-indigo-700 transition-colors duration-300 hover:text-indigo-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 sm:text-base"
//             >
//               Write a Review
//               <ArrowRight className="h-4 w-4" />
//             </Link>
//           </div>
//         </div>

//         <div className="relative min-h-[24rem] overflow-hidden border-t border-indigo-100 bg-indigo-100/50 md:min-h-0 md:border-l md:border-t-0">
//           <img src={studentJourneyImage} alt="Student comparing coaching guidance and reviews" className="absolute inset-0 h-full w-full object-cover object-center" />
//           <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/20 via-transparent to-indigo-950/10" />

//           <div className="absolute left-4 top-5 w-44 border border-white/80 bg-white/95 p-3 shadow-xl backdrop-blur-sm sm:left-8 sm:top-8 sm:w-52">
//             <div className="flex items-center justify-between">
//               <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Student review</span>
//               <BadgeCheck className="h-4 w-4 text-emerald-600" />
//             </div>
//             <div className="mt-2 flex gap-0.5 text-amber-400">
//               {Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-3.5 w-3.5 fill-current" />)}
//             </div>
//             <p className="mt-2 text-xs font-semibold leading-4 text-slate-700">“A clear plan made my preparation consistent.”</p>
//             <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
//               <span>Verified student</span>
//               <span className="flex items-center gap-1"><ThumbsUp className="h-3 w-3" /> Helpful</span>
//             </div>
//           </div>

//           <div className="absolute bottom-5 right-4 w-48 border border-indigo-100 bg-white/95 p-3 shadow-xl backdrop-blur-sm sm:bottom-8 sm:right-8 sm:w-56">
//             <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
//               <Building2 className="h-4 w-4 text-indigo-700" />
//               Coaching shortlist
//             </div>
//             <div className="mt-3 space-y-2">
//               <div className="flex items-center justify-between text-[11px] font-medium text-slate-600"><span>Mentor-led guidance</span><span className="font-bold text-emerald-600">4.9</span></div>
//               <div className="h-1.5 bg-slate-100"><div className="h-full w-[92%] bg-indigo-600" /></div>
//               <div className="flex items-center justify-between text-[11px] font-medium text-slate-600"><span>Student support</span><span className="font-bold text-emerald-600">4.7</span></div>
//               <div className="h-1.5 bg-slate-100"><div className="h-full w-[86%] bg-purple-600" /></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// function ImpactSection() {
//   return (
//     <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-purple-50/40 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24" aria-labelledby="impact-title">
//       <div className="absolute inset-0 -z-10">
//         <div className="absolute -left-1/4 top-0 h-1/2 w-1/2 rounded-full bg-purple-200/30 blur-3xl" />
//         <div className="absolute -right-1/4 bottom-0 h-1/2 w-1/2 rounded-full bg-indigo-200/30 blur-3xl" />
//       </div>
//       <div className="relative mx-auto max-w-6xl">
//         <div className="mb-10 text-center sm:mb-14">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//             className="inline-block"
//           >
//             <span className="rounded-full bg-purple-100/70 px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-purple-600">
//               Our Impact
//             </span>
//           </motion.div>
//           <motion.h2
//             id="impact-title"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, delay: 0.1 }}
//             className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl"
//           >
//             <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
//               Numbers That Speak
//             </span>
//           </motion.h2>
//           <motion.div
//             initial={{ width: 0 }}
//             whileInView={{ width: "5rem" }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="mx-auto mt-4 h-1 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600"
//           />
//         </div>
//         <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
//           <AnimatedCounter target={50000} label="Users" suffix="+" caption="Growing community" icon={Users} accent="from-purple-600 to-indigo-600" />
//           <AnimatedCounter target={25000} label="Sessions Completed" suffix="+" caption="Guidance delivered" icon={CheckCircle2} accent="from-indigo-600 to-blue-600" />
//           <AnimatedCounter target={95} label="Success Rate" suffix="%" caption="Progress that matters" icon={TrendingUp} accent="from-blue-600 to-cyan-600" />
//           <AnimatedCounter target={500} label="Mentors" suffix="+" caption="Experts helping you" icon={GraduationCap} accent="from-cyan-600 to-teal-600" />
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---- Main HeroSection ----
// const HeroSection = () => {
//   const [isMuted, setIsMuted] = useState(false);
//   const [isVisible, setIsVisible] = useState(true);
//   const [position, setPosition] = useState({ x: 20, y: 20 });
//   const videoRef = useRef(null);
//   const posRef = useRef({ x: 0, y: 0, dragging: false });

//   // Features data for gem program
//   const gemprogram = [
//     {
//       name: "GS I, II, III, IV Coverage",
//       icon: BookOpen,
//       color: "from-purple-500 to-indigo-500",
//     },
//     {
//       name: "Daily Answer Writing and Personalized Evaluation",
//       icon: PenTool,
//       color: "from-indigo-500 to-blue-500",
//     },
//     {
//       name: "11 Live Zoom Tests and Handwritten Toppers Answers",
//       icon: Monitor,
//       color: "from-blue-500 to-cyan-500",
//     },
//     {
//       name: "Mastering Introduction, Body, Conclusion and Value addition",
//       icon: ClipboardCheck,
//       color: "from-cyan-500 to-teal-500",
//     },
//     {
//       name: "Personalized Integral Mentorship & Progress Monitoring",
//       icon: LineChart,
//       color: "from-green-500 to-purple-500",
//     },
//     {
//       name: "Peer Group Learning",
//       icon: UsersRound,
//       color: "from-teal-500 to-green-500",
//     },
//   ];

//   // Features data for mentorship program
//   const mentorshipprogram = [
//     {
//       name: "Academic",
//       icon: Target,
//       color: "from-purple-500 to-indigo-500",
//       points: [
//         "Conceptual Clarity",
//         "Smart Study Plans",
//         "Answer Writing",
//         "Test Series",
//       ],
//     },
//     {
//       name: "Meditation",
//       icon: Heart,
//       color: "from-indigo-500 to-blue-500",
//       points: [
//         "Clarity & Calmness",
//         "Mindfulness",
//         "Emotional Balance",
//         "Inner Strength",
//       ],
//     },
//     {
//       name: "Physical",
//       icon: Dumbbell,
//       color: "from-blue-500 to-cyan-500",
//       points: [
//         "Energy & Fitness",
//         "Stamina Building",
//         "Daily Routine",
//         "Well-being",
//       ],
//     },
//     {
//       name: "Mental",
//       icon: Brain,
//       color: "from-cyan-500 to-teal-500",
//       points: [
//         "Mindset Building",
//         "Focus & Confidence",
//         "Motivation",
//         "Stress Control",
//       ],
//     },
//     {
//       name: "Diet",
//       icon: Apple,
//       color: "from-green-500 to-emerald-500",
//       points: [
//         "Balanced Nutrition",
//         "Peak Performance",
//         "Health Habits",
//         "Sustainable Energy",
//       ],
//     },
//     {
//       name: "Sleep-Pressure Management",
//       icon: Moon,
//       color: "from-slate-500 to-gray-700",
//       points: [
//         "Quality Sleep",
//         "Sleep Management",
//         "Resilience & Recovery",
//         "Peak Productivity",
//       ],
//     },
//   ];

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
//     <section className="relative bg-white text-gray-800">
//       <JourneySlider />
//       <ImpactSection />
//       <CoachingReviewsBanner />
//       <MainsPrograms />

//       {/* ========== GEM 3.0 PROGRAM SECTION ========== */}
//       <div className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50 pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
//         <div className="absolute inset-0 overflow-hidden pointer-events-none">
//           <div className="absolute top-10 left-10 animate-pulse">
//             <Sparkles className="w-8 h-8 text-purple-300 opacity-60" />
//           </div>
//           <div className="absolute top-20 right-16 animate-pulse delay-1000">
//             <Sparkles className="w-6 h-6 text-indigo-300 opacity-40" />
//           </div>
//         </div>
//         <div className="relative z-10 max-w-4xl mx-auto text-center">
//           <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-indigo-100 px-6 py-3 rounded-full border border-purple-200 mb-8 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
//             <Star className="w-5 h-5 text-purple-600 fill-current" />
//             <span className="text-base font-semibold text-purple-700">GEM 3.0</span>
//             <Star className="w-5 h-5 text-purple-600 fill-current" />
//           </div>
//           <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent leading-tight tracking-tight">
//             GEM 3.0 <br className="hidden sm:block" />
//             <span className="block sm:inline">PROGRAM</span>
//           </h1>
//           <p className="text-gray-600 text-lg sm:text-xl md:text-2xl font-medium leading-relaxed max-w-2xl mx-auto mb-12">
//             Guided Ecosystem for Mains - Answer Writing Program
//           </p>
//           <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
//             <Link to="/mains-programs">
//               <button className="relative overflow-hidden px-8 py-4 rounded-full font-bold text-lg bg-white hover:bg-gradient-to-r hover:from-purple-600 hover:to-indigo-600 text-purple-600 hover:text-white border-2 border-purple-500 hover:border-purple-400 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-110 hover:-translate-y-2 active:scale-95">
//                 <span className="flex items-center justify-center gap-3">
//                   Enroll Now
//                   <ArrowRight className="w-5 h-5" />
//                 </span>
//               </button>
//             </Link>
//             <button
//               onClick={() => {
//                 const link = document.createElement("a");
//                 link.href = PTP_Brochure;
//                 link.download = "PrelimsTrainingBrochure.pdf";
//                 document.body.appendChild(link);
//                 link.click();
//                 document.body.removeChild(link);
//               }}
//               className="relative overflow-hidden px-8 py-4 rounded-full font-bold text-lg text-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-110 hover:-translate-y-2 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 border-2 border-purple-500 hover:border-purple-400 active:scale-95"
//             >
//               <span className="flex items-center justify-center gap-3">
//                 <Download className="w-5 h-5" /> Download Brochure
//               </span>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* ========== FEATURES OF GEM 3.0 ========== */}
//       <div className="relative overflow-hidden bg-white pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
//         <div className="relative z-10 max-w-7xl mx-auto">
//           <h2 className="text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-16 px-4 break-words leading-tight bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent">
//             Features of GEM 3.0 Program
//           </h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-5xl mx-auto">
//             {gemprogram.map((training, idx) => {
//               const IconComponent = training.icon;
//               return (
//                 <div
//                   key={idx}
//                   className="group bg-white rounded-3xl shadow-lg p-6 md:p-8 border border-gray-100 hover:border-purple-200 transition-all duration-500 hover:scale-105 hover:-translate-y-2"
//                 >
//                   <div
//                     className={`mx-auto mb-5 w-20 h-20 rounded-full bg-gradient-to-br ${training.color} flex items-center justify-center shadow-lg`}
//                   >
//                     <IconComponent className="w-12 h-12 text-white" />
//                   </div>
//                   <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-gray-700 to-purple-700 bg-clip-text text-transparent text-center">
//                     {training.name}
//                   </h3>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       {/* ========== INTEGRAL MENTORSHIP PROGRAM SECTION ========== */}
//       <div className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50 pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
//         <div className="absolute inset-0 overflow-hidden pointer-events-none">
//           <div className="absolute top-10 left-10 animate-pulse">
//             <Sparkles className="w-8 h-8 text-purple-300 opacity-60" />
//           </div>
//           <div className="absolute top-20 right-16 animate-pulse delay-1000">
//             <Sparkles className="w-6 h-6 text-indigo-300 opacity-40" />
//           </div>
//         </div>
//         <div className="relative z-10 max-w-4xl mx-auto text-center">
//           <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-indigo-100 px-6 py-3 rounded-full border border-purple-200 mb-8 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
//             <Star className="w-5 h-5 text-purple-600 fill-current" />
//             <span className="text-base font-semibold text-purple-700">Integral Mentorship Program</span>
//             <Star className="w-5 h-5 text-purple-600 fill-current" />
//           </div>
//           <div className="mb-8">
//             <span className="block sm:inline-block text-xl sm:text-2xl md:text-3xl font-semibold italic tracking-wide text-purple-600 uppercase mb-1 sm:mb-0 sm:mr-3">
//               full year
//             </span>
//             <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent leading-tight tracking-tight">
//               INTEGRAL MENTORSHIP <span className="whitespace-nowrap">PROGRAM</span>
//             </h1>
//           </div>
//           <p className="text-gray-600 text-lg sm:text-xl md:text-2xl font-medium leading-relaxed max-w-2xl mx-auto mb-12">
//             <span className="inline-flex items-center gap-3">
//               <Star className="w-6 h-6 text-yellow-500 fill-current animate-pulse" />
//               <span className="bg-gradient-to-r from-gray-700 to-gray-600 bg-clip-text text-transparent font-semibold">
//                 One Program | All Dimensions | Bounless Growth
//               </span>
//               <Star className="w-6 h-6 text-yellow-500 fill-current animate-pulse delay-300" />
//             </span>
//           </p>
//           <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
//             <Link to="/mains-programs">
//               <button className="relative overflow-hidden px-8 py-4 rounded-full font-bold text-lg bg-white hover:bg-gradient-to-r hover:from-purple-600 hover:to-indigo-600 text-purple-600 hover:text-white border-2 border-purple-500 hover:border-purple-400 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-110 hover:-translate-y-2 active:scale-95">
//                 <span className="flex items-center justify-center gap-3">
//                   Enroll Now
//                   <ArrowRight className="w-5 h-5" />
//                 </span>
//               </button>
//             </Link>
//             <button
//               onClick={() => {
//                 const link = document.createElement("a");
//                 link.href = MTP_brochure;
//                 link.download = "MainsTrainingBrochure.pdf";
//                 document.body.appendChild(link);
//                 link.click();
//                 document.body.removeChild(link);
//               }}
//               className="relative overflow-hidden px-8 py-4 rounded-full font-bold text-lg text-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-110 hover:-translate-y-2 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 border-2 border-purple-500 hover:border-purple-400 active:scale-95"
//             >
//               <span className="flex items-center justify-center gap-3">
//                 <Download className="w-5 h-5" /> Download Brochure
//               </span>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* ========== FEATURES OF INTEGRAL MENTORSHIP ========== */}
//       <div className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
//         <div className="relative z-10 max-w-7xl mx-auto">
//           <h2 className="text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-16 px-4 break-words leading-tight bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent">
//             Features of Integral Mentorship Program
//           </h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
//             {mentorshipprogram.map((training, idx) => {
//               const IconComponent = training.icon;
//               return (
//                 <div
//                   key={idx}
//                   className="group bg-white rounded-3xl shadow-lg p-6 md:p-8 border border-gray-100 hover:border-purple-200 transition-all duration-500 hover:scale-105 hover:-translate-y-2"
//                 >
//                   <div
//                     className={`mx-auto mb-5 w-20 h-20 rounded-full bg-gradient-to-br ${training.color} flex items-center justify-center shadow-lg`}
//                   >
//                     <IconComponent className="w-12 h-12 text-white" />
//                   </div>
//                   <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-gray-700 to-purple-700 bg-clip-text text-transparent text-center">
//                     {training.name}
//                   </h3>
//                   <ul className="flex flex-col gap-3 text-left px-2">
//                     {training.points.map((point, i) => (
//                       <li key={i} className="flex gap-3">
//                         <span className="text-purple-500 mt-1">➤</span>
//                         <span className="text-gray-700 text-sm md:text-base">
//                           {point}
//                         </span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               );
//             })}
//           </div>
//           <div className="flex justify-center mt-12">
//             <button
//               onClick={() => {
//                 const link = document.createElement("a");
//                 link.href = MTP_brochure;
//                 link.download = "TrainingGuide.pdf";
//                 document.body.appendChild(link);
//                 link.click();
//                 document.body.removeChild(link);
//               }}
//               className="px-8 py-4 rounded-full font-bold text-lg text-white bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 shadow-xl hover:scale-105 transition-all"
//             >
//               <Download className="inline-block mr-2" />
//               Download Training Guide
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* ========== COMPARISON TABLE ========== */}
//       <ComparisonSection />

//       {/* ========== COMMUNITY SECTION (NEW) ========== */}
//       <section className="bg-white py-20 px-4">
//         <style>{`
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
//   `}</style>
//         <div className="mx-auto max-w-6xl">
//           <h2 className="text-center font-serif text-4xl md:text-5xl text-slate-900">
//             India's Most Disciplined Community
//           </h2>

//           <div className="mt-12 grid md:grid-cols-2 gap-10 items-start">
//             {/* India Map */}
//             <div className="relative aspect-square w-full max-w-lg mx-auto">
//               <img
//                 src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/India_locator_map_blank.svg/1200px-India_locator_map_blank.svg.png"
//                 alt="Map of India"
//                 className="w-full h-full object-contain"
//               />
//               {pins.map((p, i) => (
//                 <div
//                   key={i}
//                   className="absolute -translate-x-1/2 -translate-y-1/2"
//                   style={{ top: p.top, left: p.left }}
//                 >
//                   <div className="relative">
//                     <div className="flex items-center gap-1 rounded-full bg-white px-1.5 py-1 shadow-md ring-1 ring-slate-200">
//                       <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${p.seed}`} alt="" className="h-6 w-6 rounded-full" />
//                       {p.star && (
//                         <span className="flex items-center gap-0.5 pr-1 text-xs font-bold text-slate-700">
//                           5<Star className="h-3 w-3 fill-orange-400 text-orange-400" />
//                         </span>
//                       )}
//                     </div>
//                     <div className="absolute left-1/2 -bottom-1 h-2 w-2 -translate-x-1/2 rotate-45 bg-white ring-1 ring-slate-200" />
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Testimonials — infinite vertical loop, pause on hover */}
//             <div className="community-scroll-wrapper relative h-[500px] overflow-hidden">
//               <div className="community-scroll-track flex flex-col gap-4">
//                 {[...testimonials, ...testimonials].map((t, i) => (
//                   <TestimonialCard key={i} t={t} />
//                 ))}
//               </div>
//               <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-white to-transparent" />
//               <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent" />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ========== CONTACT DETAILS ========== */}
//       <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
//         <div className="relative z-10 max-w-4xl mx-auto text-center">
//           <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 text-white">
//             Get in Touch With Us
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
//             <div className="bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
//               <PhoneCall className="w-12 h-12 text-purple-400 mx-auto mb-4" />
//               <h3 className="text-xl font-bold mb-4">Call Us</h3>
//               <a
//                 href="tel:+918826629459"
//                 className="text-2xl font-semibold text-purple-400 hover:text-purple-300 transition-colors duration-300"
//               >
//                 +91 8826629459
//               </a>
//               <p className="text-gray-400 mt-2">Available for queries anytime</p>
//             </div>
//             <div className="bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
//               <h3 className="text-xl font-bold mb-6">Follow Us</h3>
//               <div className="flex justify-center items-center gap-8">
//                 <a
//                   href="https://www.instagram.com/mentorsir.official"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-pink-500 hover:text-pink-400 hover:scale-125 transition-transform duration-300"
//                   title="Instagram"
//                 >
//                   <Instagram className="w-8 h-8" />
//                 </a>
//                 <a
//                   href="https://t.me/mentorsir"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-blue-400 hover:text-blue-300 hover:scale-125 transition-transform duration-300"
//                   title="Telegram"
//                 >
//                   <Send className="w-8 h-8" />
//                 </a>
//                 <a
//                   href="https://m.youtube.com/@mentorsir.official"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-red-500 hover:text-red-400 hover:scale-125 transition-transform duration-300"
//                   title="YouTube"
//                 >
//                   <Youtube className="w-8 h-8" />
//                 </a>
//               </div>
//               <p className="text-gray-400 mt-4">Stay updated with latest content</p>
//             </div>
//           </div>
//           <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-8 shadow-lg">
//             <p className="text-lg font-medium mb-4">
//               Have any questions? Reach out to our support team!
//             </p>
//             <p className="text-gray-100 text-sm">
//               We're here to help you prepare for your UPSC exams with the best mentorship and guidance.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* ========== FLOATING YOUTUBE REEL PLAYER ========== */}
//       {isVisible && (
//         <div
//           ref={videoRef}
//           onMouseDown={handleMouseDown}
//           style={{
//             position: "fixed",
//             bottom: position.y,
//             right: position.x,
//             width: "min(220px, 35vw)",
//             aspectRatio: "9 / 16",
//             backgroundColor: "#000",
//             zIndex: 1000,
//             borderRadius: "12px",
//             overflow: "hidden",
//             boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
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
//           <div
//             style={{
//               position: "absolute",
//               top: "8px",
//               right: "8px",
//               display: "flex",
//               gap: "6px",
//             }}
//           >
//             <button
//               onClick={() => setIsMuted(!isMuted)}
//               style={{
//                 background: "rgba(255,255,255,0.85)",
//                 border: "none",
//                 borderRadius: "6px",
//                 padding: "4px",
//                 cursor: "pointer",
//               }}
//             >
//               {isMuted ? (
//                 <VolumeX size={16} color="#000" />
//               ) : (
//                 <Volume2 size={16} color="#000" />
//               )}
//             </button>
//             <button
//               onClick={() => setIsVisible(false)}
//               style={{
//                 background: "rgba(255,255,255,0.85)",
//                 border: "none",
//                 borderRadius: "6px",
//                 padding: "4px",
//                 cursor: "pointer",
//               }}
//             >
//               <X size={16} color="#000" />
//             </button>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// };

// export default HeroSection;