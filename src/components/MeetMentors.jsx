import React, {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  Sparkles,
  Star,
  Calendar,
  Eye,
  ArrowRight,
  Users,
  Loader2,
  BadgeCheck,
  Briefcase,
  GraduationCap,
  Languages,
  ChevronRight,
  ChevronDown,
  Landmark,
  Globe,
  BarChart3,
  Leaf,
  Scale,
  Newspaper,
  Pencil,
  Calculator,
  BookOpen,
} from "lucide-react";
import api from "../services/api/client";

const PAGE_SIZE = 9;
const VISIBLE_TAGS = 3;

/* -------------------------------------------------------------------------- */
/*  Data helpers (no hardcoded mentor data: everything comes from the API)     */
/* -------------------------------------------------------------------------- */

const rupees = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

const text = (v) => (typeof v === "string" ? v.trim() : "");

/** Accepts "Polity" or { label | name | title } and returns a clean label. */
const toLabel = (v) =>
  typeof v === "string" ? v.trim() : text(v?.label ?? v?.name ?? v?.title);

/** Unique, non-empty labels from an array of strings/objects (or a comma string). */
const toLabels = (value) => {
  const arr = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(",")
      : [];
  const seen = new Set();
  return arr.map(toLabel).filter((l) => {
    const k = l.toLowerCase();
    if (!l || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
};

const firstNonEmpty = (...lists) => lists.find((l) => l.length > 0) || [];

const compactCount = (n) =>
  n >= 1000 ? `${Math.floor(n / 100) / 10}k+` : `${n}+`;

const minutesLabel = (m) => `${m} min${m === 1 ? "" : "s"}`;

const normalizeMentor = (m) => {
  const first = text(m.firstName ?? m.user?.firstName);
  const last = text(m.lastName ?? m.surname ?? m.user?.lastName);
  let name = text(m.name);
  // if the API's `name` lacks the surname, add it so both names always show
  if (last && !name.toLowerCase().includes(last.toLowerCase())) {
    name = [name || first, last].filter(Boolean).join(" ");
  }
  if (!name) name = first || "Mentor";

  // accept both naming styles used across the app
  const ratingRaw = Number(m.rating ?? m.averageRating);
  const reviewsCount = Number(m.reviewCount ?? m.totalReviews ?? 0);
  const hasRating =
    Number.isFinite(ratingRaw) && ratingRaw > 0 && reviewsCount > 0;

  const years = Number(m.experienceYears ?? m.yearsOfExperience ?? 0);
  const students = Number(m.studentsHandled || 0);

  const designation = text(m.designation);
  const qualification = text(m.qualification);
  const organization = text(m.organization);
  const headline = [designation || qualification, organization]
    .filter(Boolean)
    .join(" · ");
  const bio = text(m.bio);

  // price: only show what the API actually gives us
  const options = Array.isArray(m.durations)
    ? m.durations
        .map((d) => ({
          price: Number(d?.price),
          minutes: Number(d?.durationMinutes ?? d?.minutes ?? d?.duration),
        }))
        .filter((d) => d.price > 0)
    : [];
  const cheapest = options.length
    ? options.reduce((a, b) => (b.price < a.price ? b : a))
    : null;
  const fromPrice = cheapest
    ? cheapest.price
    : Number(m.startingPrice) > 0
      ? Number(m.startingPrice)
      : null;
  const fromMinutes =
    cheapest && Number.isFinite(cheapest.minutes) && cheapest.minutes > 0
      ? cheapest.minutes
      : null;

  // expertise: the mentor's own selected categories (same sources as the profile pages)
  const categories = firstNonEmpty(
    toLabels(m.categories),
    toLabels(m.subjects),
    toLabels(m.expertise),
    toLabels(m.specializations),
  );

  const languages = toLabels(m.languages);

  // credential: a verified credential first, otherwise the qualification
  // (only when it is not already used as the headline)
  const firstCredential = Array.isArray(m.credentials)
    ? m.credentials.find((c) => text(c?.title))
    : null;
  const credential = firstCredential
    ? {
        title: text(firstCredential.title),
        caption: text(firstCredential.institution) || "Verified credential",
        extra: Math.max(
          0,
          m.credentials.filter((c) => text(c?.title)).length - 1,
        ),
      }
    : qualification && designation
      ? { title: qualification, caption: "Qualification", extra: 0 }
      : null;

  const lines = [
    headline,
    bio.length > 110 ? `${bio.slice(0, 107)}...` : bio,
    students > 0 ? `${students}+ students mentored` : "",
  ].filter(Boolean);

  return {
    id: m.userId || m.id || name,
    userId: m.userId ?? null,
    name,
    photo: m.photo || m.profilePhotoUrl || null,
    verified: m.verified !== false,
    headline,
    bio,
    lines: lines.length ? lines : ["Mentor profile approved by admin"],
    experience: years > 0 ? `${years}+ Years Experience` : "Verified Mentor",
    years: years > 0 ? years : 0,
    hasRating,
    rating: hasRating ? Number(ratingRaw.toFixed(1)) : null,
    reviewsCount,
    students,
    fromPrice,
    fromMinutes,
    priceOptionCount: options.length,
    categories,
    languages,
    credential,
    initials:
      name
        .split(" ")
        .slice(0, 2)
        .map((p) => p[0] || "")
        .join("")
        .toUpperCase() || "M",
    raw: m,
  };
};

/* -------------------------------------------------------------------------- */
/*  Card building blocks                                                       */
/* -------------------------------------------------------------------------- */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2";

/** Decorative icon per expertise (matched on the label, generic fallback). */
const TAG_ICONS = [
  [/polity|governance|constitution|\blaw\b/i, Landmark],
  [/history|culture|\bart\b/i, Globe],
  [/geograph/i, Globe],
  [/econom|financ|budget/i, BarChart3],
  [/environment|ecolog|biodiversity/i, Leaf],
  [/ethic/i, Scale],
  [/current|news|affairs/i, Newspaper],
  [/essay|writing/i, Pencil],
  [/csat|aptitude|quant|math/i, Calculator],
];
const iconForTag = (label) =>
  (TAG_ICONS.find(([re]) => re.test(label)) || [null, BookOpen])[1];

const MentorPhoto = ({ mentor }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className="shrink-0 rounded-[1.6rem] bg-gradient-to-br from-violet-200 via-violet-100 to-indigo-200 p-1.5 shadow-lg shadow-violet-300/40 ring-1 ring-white/70">
      <div className="h-24 w-24 overflow-hidden rounded-[1.2rem] bg-violet-50 sm:h-36 sm:w-36 xl:h-28 xl:w-28">
        {mentor.photo && !failed ? (
          <img
            src={mentor.photo}
            alt={mentor.name}
            width={144}
            height={144}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:scale-105"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-500 to-indigo-600 text-3xl font-bold text-white"
          >
            {mentor.initials}
          </div>
        )}
      </div>
    </div>
  );
};

/** Top row of the identity column: students (left) and rating (top-right corner). */
const TopMeta = ({ mentor }) => (
  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
    {mentor.students > 0 && (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-1 text-xs ring-1 ring-violet-100">
        <Users className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
        <span className="font-bold text-[#14123a]">
          {compactCount(mentor.students)}
        </span>
        <span className="text-slate-500">Students</span>
      </span>
    )}

    {mentor.hasRating ? (
      <span
        className="ml-auto inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs ring-1 ring-amber-200/70"
        aria-label={`Rated ${mentor.rating} out of 5 from ${mentor.reviewsCount} ${mentor.reviewsCount === 1 ? "review" : "reviews"}`}
      >
        <Star
          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
          aria-hidden="true"
        />
        <span className="text-sm font-bold text-[#14123a]">
          {mentor.rating}
        </span>
        <span className="text-slate-500">
          ({mentor.reviewsCount}
          <span className="hidden sm:inline">
            {" "}
            {mentor.reviewsCount === 1 ? "review" : "reviews"}
          </span>
          )
        </span>
      </span>
    ) : (
      <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-500 ring-1 ring-slate-200">
        <Star className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
        No ratings yet
      </span>
    )}
  </div>
);

const ExpertiseTags = ({ categories }) => {
  const [expanded, setExpanded] = useState(false);
  if (!categories.length) return null;

  const shown = expanded ? categories : categories.slice(0, VISIBLE_TAGS);
  const hidden = categories.length - VISIBLE_TAGS;

  return (
    <ul
      className="flex flex-wrap gap-1.5 sm:gap-2"
      aria-label="Areas of expertise"
    >
      {shown.map((label) => {
        const Icon = iconForTag(label);
        return (
          <li
            key={label}
            title={label}
            className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1.5 text-[13px] font-semibold text-slate-800 sm:gap-2 sm:px-3.5 sm:py-2 sm:text-sm ring-1 ring-violet-100 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-violet-100 hover:shadow-sm motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <Icon
              className="h-4 w-4 shrink-0 text-violet-600"
              aria-hidden="true"
            />
            <span className="truncate">{label}</span>
          </li>
        );
      })}
      {hidden > 0 && (
        <li>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className={`inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-indigo-700 sm:px-3.5 sm:py-2 sm:text-sm ring-1 ring-violet-200 transition-all duration-200 hover:bg-violet-50 hover:ring-violet-300 ${focusRing}`}
          >
            {expanded ? "Show less" : `+${hidden} more`}
            <ChevronRight
              className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${expanded ? "rotate-90" : ""}`}
              aria-hidden="true"
            />
          </button>
        </li>
      )}
    </ul>
  );
};

/** 2-line description (3 on small screens' narrow cards) with a smooth "Read more". */
const Bio = ({ id, bio }) => {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  const [fullHeight, setFullHeight] = useState(0);

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const lineHeight = parseFloat(getComputedStyle(el).lineHeight) || 24;
    setFullHeight(el.scrollHeight);
    setOverflowing(el.scrollHeight > lineHeight * 3 + 1);
  }, []);

  useLayoutEffect(() => {
    measure();
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [bio, measure]);

  if (!bio) return null;

  const collapsed = !open && overflowing;

  return (
    <div>
      <div className="relative">
        <p
          ref={ref}
          id={`bio-${id}`}
          style={{
            fontSize: 15,
            lineHeight: 1.6,
            maxHeight: open && fullHeight ? `${fullHeight}px` : "4.8em",
          }}
          className="overflow-hidden whitespace-pre-line break-words text-slate-600 transition-[max-height] duration-300 ease-in-out motion-reduce:transition-none"
        >
          {bio}
        </p>
        {collapsed && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-white to-transparent"
          />
        )}
      </div>
      {overflowing && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={`bio-${id}`}
          className={`mt-1.5 inline-flex items-center gap-1 rounded text-sm font-semibold text-indigo-700 hover:text-indigo-900 ${focusRing}`}
        >
          {open ? "Show less" : "Read more"}
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );
};

const InfoBlock = ({ icon: Icon, value, caption }) => (
  <div className="flex min-w-0 flex-col items-center gap-2 px-2 text-center sm:flex-row sm:gap-3 sm:px-4 sm:text-left lg:flex-col lg:gap-2 lg:px-2 lg:text-center">
    <span
      aria-hidden="true"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-indigo-100 text-violet-700 shadow-sm shadow-violet-300/40 ring-1 ring-white transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none"
    >
      <Icon className="h-5 w-5" strokeWidth={1.9} />
    </span>
    <div className="w-full min-w-0 sm:w-auto sm:flex-1 lg:w-full lg:flex-none">
      <p
        title={value}
        className="line-clamp-2 break-words text-[13px] font-bold leading-snug text-[#14123a] sm:text-[15px] lg:text-[13px]"
      >
        {value}
      </p>
      {caption && (
        <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">{caption}</p>
      )}
    </div>
  </div>
);

const Experience = ({ mentor }) => {
  const blocks = [];

  if (mentor.years > 0) {
    blocks.push({
      key: "years",
      icon: Briefcase,
      value: `${mentor.years}+ Years`,
      caption: "of Experience",
    });
  }
  if (mentor.credential) {
    blocks.push({
      key: "credential",
      icon: GraduationCap,
      value: mentor.credential.title,
      caption:
        mentor.credential.extra > 0
          ? `${mentor.credential.caption} · +${mentor.credential.extra} more`
          : mentor.credential.caption,
    });
  }
  if (mentor.languages.length) {
    blocks.push({
      key: "languages",
      icon: Languages,
      value:
        mentor.languages.length === 2
          ? mentor.languages.join(" & ")
          : mentor.languages.join(", "),
      caption: "Languages",
    });
  }

  if (!blocks.length) return null;

  const cols =
    blocks.length === 3
      ? "grid-cols-3"
      : blocks.length === 2
        ? "grid-cols-2"
        : "grid-cols-1";

  // always a single horizontal row, separated by soft vertical dividers
  return (
    <div
      className={`grid ${cols} divide-x divide-violet-200/60 rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50/70 via-white to-indigo-50/70 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]`}
    >
      {blocks.map(({ key, ...block }) => (
        <InfoBlock key={key} {...block} />
      ))}
    </div>
  );
};

const Pricing = ({ mentor }) => {
  const { fromPrice, fromMinutes, priceOptionCount } = mentor;
  if (fromPrice == null) return null;
  const showFrom = priceOptionCount !== 1;

  return (
    <div className="min-w-0">
      {showFrom && (
        <p className="text-xs font-medium text-slate-500">Starting at</p>
      )}
      <p className="flex flex-wrap items-baseline gap-x-1.5">
        <span className="bg-gradient-to-r from-[#14123a] to-indigo-800 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent">
          {rupees(fromPrice)}
        </span>
        {fromMinutes && (
          <span className="text-base font-medium text-slate-500">
            / {minutesLabel(fromMinutes)}
          </span>
        )}
      </p>
    </div>
  );
};

const MentorCard = memo(({ mentor, onBook, onViewProfile, index = 0 }) => {
  const [booking, setBooking] = useState(false);
  const alive = useRef(true);
  useEffect(
    () => () => {
      alive.current = false;
    },
    [],
  );

  const handleBook = async () => {
    if (booking || !onBook) return;
    const result = onBook(mentor);
    // show the loading state only when the parent's handler is async
    if (result && typeof result.then === "function") {
      setBooking(true);
      try {
        await result;
      } finally {
        if (alive.current) setBooking(false);
      }
    }
  };

  const safeId = String(mentor.id).replace(/\s+/g, "-");
  const titleId = `mentor-${safeId}-name`;

  return (
    <article
      aria-labelledby={titleId}
      style={{ animationDelay: `${(index % 6) * 70}ms` }}
      className="mm-card-in group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white p-4 shadow-[0_1px_3px_rgba(76,29,149,0.06),0_12px_32px_-16px_rgba(76,29,149,0.18)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_2px_6px_rgba(76,29,149,0.08),0_24px_48px_-18px_rgba(76,29,149,0.28)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-5"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br from-violet-200/60 to-indigo-200/30 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
      />
      <div className="relative flex flex-1 flex-col gap-4 px-1 pt-1 sm:px-2">
        {/* Top: photo + identity */}
        <div className="flex items-start gap-3.5 sm:gap-5">
          <MentorPhoto mentor={mentor} />
          <div className="min-w-0 flex-1 space-y-2.5">
            <TopMeta mentor={mentor} />
            <div className="flex items-start gap-2">
              <h3
                id={titleId}
                title={mentor.name}
                className="min-w-0 break-words text-xl font-extrabold leading-tight tracking-tight text-[#14123a] sm:text-3xl xl:text-2xl"
              >
                {mentor.name}
              </h3>
              {mentor.verified && (
                <span
                  role="img"
                  aria-label="Verified mentor"
                  title="Verified mentor"
                  className="mt-0.5 shrink-0"
                >
                  <BadgeCheck
                    className="h-6 w-6 fill-blue-500 text-white sm:h-7 sm:w-7 xl:h-6 xl:w-6"
                    aria-hidden="true"
                  />
                </span>
              )}
            </div>
            {mentor.headline && (
              <p
                title={mentor.headline}
                className="line-clamp-2 break-words text-sm font-medium leading-snug text-slate-600 sm:text-lg xl:text-base"
              >
                {mentor.headline}
              </p>
            )}
            <ExpertiseTags categories={mentor.categories} />
          </div>
        </div>

        <Bio id={safeId} bio={mentor.bio} />

        {/* Middle: experience, credentials, languages */}
        <div className="mt-auto">
          <Experience mentor={mentor} />
        </div>
      </div>

      {/* Bottom: pricing + actions */}
      <div className="relative mt-4 flex flex-col gap-4 border-t border-slate-200/80 px-1 pt-4 sm:flex-row sm:items-center sm:justify-between sm:px-2 lg:flex-col lg:items-stretch lg:justify-start">
        {mentor.fromPrice != null && (
          <div className="relative">
            <Pricing mentor={mentor} />
          </div>
        )}

        <div
          className={`relative flex w-full flex-row gap-2.5 lg:w-full ${mentor.fromPrice == null ? "" : "sm:w-auto sm:shrink-0"}`}
        >
          <button
            type="button"
            onClick={handleBook}
            disabled={!onBook || booking}
            aria-busy={booking}
            className={`group/cta relative inline-flex min-h-[50px] min-w-0 flex-[1.35_1_0%] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-900 to-[#14123a] px-3 text-[15px] font-bold tracking-wide text-white sm:px-5 sm:text-base shadow-lg shadow-slate-900/25 transition-all duration-200 hover:from-indigo-800 hover:to-indigo-950 hover:shadow-xl hover:shadow-slate-900/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none motion-reduce:transition-none ${focusRing}`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover/cta:translate-x-full motion-reduce:hidden"
            />
            <span className="relative z-10 inline-flex items-center gap-1.5 text-center leading-tight sm:gap-2">
              {booking ? (
                <Loader2
                  className="h-4 w-4 animate-spin sm:h-5 sm:w-5"
                  aria-hidden="true"
                />
              ) : (
                <Calendar
                  className="hidden h-4 w-4 min-[380px]:block sm:h-5 sm:w-5"
                  aria-hidden="true"
                />
              )}
              Book a Session
              {!booking && (
                <ArrowRight
                  className="hidden h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1 motion-reduce:transition-none sm:block"
                  aria-hidden="true"
                />
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onViewProfile?.(mentor)}
            disabled={!onViewProfile}
            className={`inline-flex min-h-[50px] min-w-0 flex-1 items-center justify-center gap-1.5 rounded-2xl border-2 border-indigo-800 bg-white px-3 text-center text-[15px] font-bold leading-tight tracking-wide text-indigo-900 sm:gap-2 sm:px-5 sm:text-base transition-all duration-200 hover:bg-slate-50 hover:shadow-md hover:shadow-slate-300/50 active:scale-[0.98] disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-300 disabled:hover:bg-white motion-reduce:transition-none ${focusRing}`}
          >
            <Eye
              className="hidden h-4 w-4 min-[380px]:block sm:h-5 sm:w-5"
              aria-hidden="true"
            />
            View Profile
          </button>
        </div>
      </div>
    </article>
  );
});
MentorCard.displayName = "MentorCard";

/* -------------------------------------------------------------------------- */
/*  Section                                                                    */
/* -------------------------------------------------------------------------- */

/**
 * Props
 *   onBook(mentor)         existing booking handler (unchanged)
 *   onViewProfile(mentor)  opens the mentor's public profile (same mentor object as onBook)
 */
const MeetMentors = ({ onBook, onViewProfile }) => {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        const res = await api.get("/mentors/public", {
          signal: controller.signal,
        });
        const items = Array.isArray(res?.data?.data) ? res.data.data : [];
        setMentors(items.map(normalizeMentor));
        setVisibleCount(PAGE_SIZE);
        setError("");
      } catch (err) {
        if (controller.signal.aborted) return;
        console.error("Failed to load approved mentors:", err);
        setMentors([]);
        setError(
          "New mentor profiles will appear here once they are approved by the admin team.",
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();

    return () => controller.abort();
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50 py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <style>{`
        @keyframes mm-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        .mm-card-in { animation: mm-rise 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        @media (prefers-reduced-motion: reduce) { .mm-card-in { animation: none; } }
      `}</style>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 animate-pulse delay-300">
          <Sparkles className="w-8 h-8 text-purple-300 opacity-30" />
        </div>
        <div className="absolute bottom-20 left-16 animate-pulse delay-700">
          <Sparkles className="w-9 h-9 text-indigo-300 opacity-40" />
        </div>
        <div className="absolute top-10 left-10 w-80 h-80 bg-gradient-to-br from-purple-200 to-indigo-200 rounded-full opacity-10 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-indigo-100 to-purple-100 rounded-full opacity-20 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-md px-6 py-3 rounded-full border border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <Star className="w-5 h-5 text-purple-600 fill-current" />
            <span className="text-base font-semibold text-purple-700">
              Expert Mentorship
            </span>
            <Star className="w-5 h-5 text-purple-600 fill-current" />
          </div>
        </div>

        <h2 className="text-center text-4xl sm:text-5xl md:text-6xl font-extrabold mb-12 md:mb-16 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent leading-tight tracking-tight">
          Meet Our Mentors
        </h2>

        {loading && (
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-purple-100 bg-white/80 p-6 text-purple-700 shadow-sm">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="font-medium">Loading approved mentors...</span>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-center text-slate-600 shadow-sm">
            {error}
          </div>
        )}

        {!loading && !error && mentors.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-center text-slate-600 shadow-sm">
            No approved mentors are available right now. Please check back soon.
          </div>
        )}

        {!loading && mentors.length > 0 && (
          <div className="mx-auto grid max-w-2xl grid-cols-1 items-stretch gap-6 lg:max-w-none lg:grid-cols-2 lg:gap-8 xl:grid-cols-3">
            {mentors.slice(0, visibleCount).map((mentor, i) => (
              <MentorCard
                key={mentor.id}
                index={i}
                mentor={mentor}
                onBook={onBook}
                onViewProfile={onViewProfile}
              />
            ))}
          </div>
        )}

        {!loading && visibleCount < mentors.length && (
          <div className="flex justify-center mt-10">
            <button
              type="button"
              onClick={() => setVisibleCount((p) => p + PAGE_SIZE)}
              className="px-8 py-3 rounded-full font-semibold text-sm bg-white border border-purple-200 text-purple-700 shadow-md hover:shadow-xl hover:bg-purple-50 transition-all duration-300 hover:scale-[1.02] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2"
            >
              Load More Mentors
            </button>
          </div>
        )}

        <div className="text-center mt-20">
          <div className="inline-block bg-white/60 backdrop-blur-sm rounded-2xl px-8 py-6 shadow-lg border border-purple-100">
            <p className="text-gray-700 text-lg sm:text-xl md:text-2xl font-medium leading-relaxed max-w-2xl">
              Learn from{" "}
              <span className="font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                EXPERIENCED
              </span>{" "}
              mentors who will guide you to success
            </p>
            <div className="flex justify-center gap-3 mt-4">
              <div className="w-2 h-2 rounded-full bg-purple-400" />
              <div className="w-2 h-2 rounded-full bg-indigo-400" />
              <div className="w-2 h-2 rounded-full bg-purple-400" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetMentors;
