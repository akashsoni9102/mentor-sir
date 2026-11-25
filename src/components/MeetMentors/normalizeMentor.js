// import { strings } from "./strings";

// /** A rating is only shown once a mentor has at least this many reviews. */
// export const MIN_REVIEWS_FOR_RATING = 3;

// const text = (v) => (typeof v === "string" ? v.trim() : "");

// /** Accepts "Polity" or { label | name | title } and returns a clean label. */
// const toLabel = (v) =>
//   typeof v === "string" ? v.trim() : text(v?.label ?? v?.name ?? v?.title);

// /** Unique, non-empty labels from an array of strings/objects (or a comma string). */
// const toLabels = (value) => {
//   const arr = Array.isArray(value)
//     ? value
//     : typeof value === "string"
//       ? value.split(",")
//       : [];
//   const seen = new Set();
//   return arr.map(toLabel).filter((label) => {
//     const key = label.toLowerCase();
//     if (!label || seen.has(key)) return false;
//     seen.add(key);
//     return true;
//   });
// };

// const firstNonEmpty = (...lists) => lists.find((l) => l.length > 0) || [];

// const toMoney = (v) => {
//   if (v === null || v === undefined || v === "") return null;
//   const n = Number(v);
//   return Number.isFinite(n) && n >= 0 ? n : null;
// };

// export const formatPrice = (amount, currency = "INR") => {
//   if (amount === 0) return strings.free;
//   try {
//     return new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency,
//       maximumFractionDigits: 0,
//     }).format(amount);
//   } catch {
//     return `${currency} ${amount}`;
//   }
// };

// const formatSlot = (value) => {
//   if (!value) return "";
//   const d = new Date(value);
//   if (Number.isNaN(d.getTime())) return "";
//   try {
//     return new Intl.DateTimeFormat("en-IN", {
//       weekday: "short",
//       day: "numeric",
//       month: "short",
//       hour: "numeric",
//       minute: "2-digit",
//     }).format(d);
//   } catch {
//     return "";
//   }
// };

// /**
//  * Turns an API mentor into the view-model the cards render.
//  * `raw` is the original API object; `payload` is raw plus the legacy fields
//  * (id, userId, name, photo, lines, experience) and is what parent handlers receive.
//  */
// export const normalizeMentor = (m, index = 0) => {
//   const first = text(m.firstName ?? m.user?.firstName);
//   const last = text(m.lastName ?? m.surname ?? m.user?.lastName);
//   let name = text(m.name);
//   // if the API's `name` lacks the surname, add it so both names always show
//   if (last && !name.toLowerCase().includes(last.toLowerCase())) {
//     name = [name || first, last].filter(Boolean).join(" ");
//   }
//   if (!name) name = first || strings.fallbackName;

//   // accept both naming styles used across the app
//   const ratingRaw = Number(m.rating ?? m.averageRating);
//   const reviewsCount = Number(m.reviewCount ?? m.totalReviews ?? 0) || 0;
//   const hasRating =
//     Number.isFinite(ratingRaw) &&
//     ratingRaw > 0 &&
//     reviewsCount >= MIN_REVIEWS_FOR_RATING;

//   const years = Number(m.experienceYears ?? m.yearsOfExperience ?? 0) || 0;
//   const students = Number(m.studentsHandled || 0) || 0;

//   const designation = text(m.designation);
//   const qualification = text(m.qualification);
//   const organization = text(m.organization);
//   const headline = [designation || qualification, organization]
//     .filter(Boolean)
//     .join(" · ");

//   // pricing: only show what the API actually gives us (₹0 counts as free)
//   const options = Array.isArray(m.durations)
//     ? m.durations
//         .map((d) => ({
//           price: toMoney(d?.price),
//           minutes: Number(d?.durationMinutes ?? d?.minutes ?? d?.duration),
//           label: text(d?.title ?? d?.name ?? d?.label),
//           description: text(d?.description ?? d?.details),
//         }))
//         .filter((d) => d.price !== null)
//         .sort((a, b) => a.price - b.price)
//     : [];
//   const cheapest = options[0] || null;
//   const fromPrice = cheapest ? cheapest.price : toMoney(m.startingPrice);
//   const fromMinutes =
//     cheapest && Number.isFinite(cheapest.minutes) && cheapest.minutes > 0
//       ? cheapest.minutes
//       : null;

//   const categories = firstNonEmpty(
//     toLabels(m.categories),
//     toLabels(m.subjects),
//     toLabels(m.expertise),
//     toLabels(m.specializations),
//   );
//   const languages = toLabels(m.languages);

//   // credential: a verified credential first, otherwise the qualification
//   // (only when it is not already used as the headline)
//   const titled = Array.isArray(m.credentials)
//     ? m.credentials.filter((c) => text(c?.title))
//     : [];
//   const credential = titled.length
//     ? {
//         title: text(titled[0].title),
//         caption: text(titled[0].institution) || strings.credentialFallback,
//         extra: titled.length - 1,
//       }
//     : qualification && designation
//       ? { title: qualification, caption: strings.qualification, extra: 0 }
//       : null;

//   const id = String(m.userId ?? m.id ?? `${name}-${index}`);
//   const bio = text(m.bio);

//   // What the parent's onBook / onViewProfile / getProfileHref receive: the
//   // original API object plus the fields the previous card handed over
//   // (id, userId, name, photo, lines, experience), so existing handlers keep working.
//   const lines = [
//     headline,
//     bio.length > 110 ? `${bio.slice(0, 107)}...` : bio,
//     students > 0 ? `${students}+ students mentored` : "",
//   ].filter(Boolean);
//   const payload = {
//     ...m,
//     id: m.userId || m.id || name,
//     userId: m.userId ?? null,
//     name,
//     photo: m.photo || m.profilePhotoUrl || null,
//     lines: lines.length ? lines : ["Mentor profile approved by admin"],
//     experience: years > 0 ? `${years}+ Years Experience` : "Verified Mentor",
//   };

//   return {
//     id,
//     name,
//     photo: m.photo || m.profilePhotoUrl || null,
//     // only trust an explicit flag: every listed mentor is already approved
//     verified: m.verified === true,
//     // backend-driven only, same flag the homepage preview uses
//     recommended: m.isRecommendedByMentorSir === true,
//     headline,
//     bio,
//     years,
//     students,
//     hasRating,
//     rating: hasRating ? Number(ratingRaw.toFixed(1)) : null,
//     reviewsCount,
//     currency: text(m.currency) || "INR",
//     fromPrice,
//     fromMinutes,
//     priceOptionCount: options.length,
//     // every priced session option, cheapest first (for the card's session list)
//     sessions: options.map((o) => ({
//       price: o.price,
//       minutes: Number.isFinite(o.minutes) && o.minutes > 0 ? o.minutes : null,
//       label: o.label,
//       description: o.description,
//     })),
//     durationsSummary:
//       new Set(options.map((o) => o.minutes).filter((n) => n > 0)).size > 1
//         ? [...new Set(options.map((o) => o.minutes).filter((n) => n > 0))]
//             .sort((a, b) => a - b)
//             .join(" / ") + " mins"
//         : "",
//     categories,
//     languages,
//     credential,
//     nextSlot: formatSlot(m.nextAvailableAt ?? m.nextSlot),
//     initials:
//       name
//         .split(" ")
//         .slice(0, 2)
//         .map((p) => p[0] || "")
//         .join("")
//         .toUpperCase() || "M",
//     searchText: [name, headline, ...categories].join(" ").toLowerCase(),
//     raw: m,
//     payload,
//   };
// };

import { strings } from "./strings";

/** A rating is only shown once a mentor has at least this many reviews. */
export const MIN_REVIEWS_FOR_RATING = 3;

const text = (v) => (typeof v === "string" ? v.trim() : "");

/** Turns a stored key like "upsc.polity" or "modern-history" into "Polity" / "Modern History". */
const prettifyKey = (s) => {
  if (!s || /\s/.test(s)) return s; // already a readable label
  if (!/[-_.:/>]/.test(s)) return s;
  if (/^[0-9a-f-]{20,}$/i.test(s) || /^\d+$/.test(s)) return ""; // ids, not labels
  const last = s.split(/[.:/>]/).filter(Boolean).pop() || "";
  return last
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
};

/** Accepts "Polity" or { label | name | title | ... } and returns a clean label. */
const toLabel = (v) =>
  typeof v === "string"
    ? prettifyKey(v.trim())
    : text(
        v?.label ??
          v?.name ??
          v?.title ??
          v?.displayName ??
          v?.text ??
          v?.value,
      ) || prettifyKey(text(v?.key ?? v?.slug));

/** Unique, non-empty labels from an array of strings/objects (or a comma string). */
const toLabels = (value) => {
  const arr = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(",")
      : [];
  const seen = new Set();
  return arr.map(toLabel).filter((label) => {
    const key = label.toLowerCase();
    if (!label || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const firstNonEmpty = (...lists) => lists.find((l) => l.length > 0) || [];

const toMoney = (v) => {
  if (v === null || v === undefined || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

export const formatPrice = (amount, currency = "INR") => {
  if (amount === 0) return strings.free;
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
};

const formatSlot = (value) => {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
    }).format(d);
  } catch {
    return "";
  }
};

/**
 * Turns an API mentor into the view-model the cards render.
 * `raw` is the original API object; `payload` is raw plus the legacy fields
 * (id, userId, name, photo, lines, experience) and is what parent handlers receive.
 */
export const normalizeMentor = (m, index = 0) => {
  const first = text(m.firstName ?? m.user?.firstName);
  const last = text(m.lastName ?? m.surname ?? m.user?.lastName);
  let name = text(m.name);
  // if the API's `name` lacks the surname, add it so both names always show
  if (last && !name.toLowerCase().includes(last.toLowerCase())) {
    name = [name || first, last].filter(Boolean).join(" ");
  }
  if (!name) name = first || strings.fallbackName;

  // accept both naming styles used across the app
  const ratingRaw = Number(m.rating ?? m.averageRating);
  const reviewsCount = Number(m.reviewCount ?? m.totalReviews ?? 0) || 0;
  const hasRating =
    Number.isFinite(ratingRaw) &&
    ratingRaw > 0 &&
    reviewsCount >= MIN_REVIEWS_FOR_RATING;

  const years = Number(m.experienceYears ?? m.yearsOfExperience ?? 0) || 0;
  const students = Number(m.studentsHandled || 0) || 0;

  const designation = text(m.designation);
  const qualification = text(m.qualification);
  const organization = text(m.organization);
  const headline = [designation || qualification, organization]
    .filter(Boolean)
    .join(" · ");

  // pricing: only show what the API actually gives us (₹0 counts as free)
  const options = Array.isArray(m.durations)
    ? m.durations
        .map((d) => ({
          price: toMoney(d?.price),
          minutes: Number(d?.durationMinutes ?? d?.minutes ?? d?.duration),
          currency: text(d?.currency),
          label: text(d?.title ?? d?.name ?? d?.label),
          description: text(d?.description ?? d?.details),
        }))
        // an option is only usable when it has BOTH a real price and a real duration
        .filter(
          (d) =>
            d.price !== null &&
            d.price > 0 &&
            Number.isFinite(d.minutes) &&
            d.minutes > 0,
        )
        // shortest session first; on a tie the lower price wins
        .sort((a, b) => a.minutes - b.minutes || a.price - b.price)
    : [];
  // the card shows the SHORTEST configured session and its own price (null = not available)
  const shortest = options[0] || null;
  const fromPrice = shortest ? shortest.price : null;
  const fromMinutes = shortest ? shortest.minutes : null;

  const categories = firstNonEmpty(
    toLabels(m.categories),
    toLabels(m.categoryLabels),
    toLabels(m.categoryNames),
    toLabels(m.mentorCategories),
    toLabels(m.categoryKeys),
    toLabels(m.areasOfMentorship),
    toLabels(m.areas),
    toLabels(m.areasOfInterest ?? m.areaOfInterest),
    toLabels(m.interests),
    toLabels(m.topics),
    toLabels(m.subjects),
    toLabels(m.expertise),
    toLabels(m.specializations),
    toLabels(m.tags),
  );
  const languages = toLabels(m.languages);

  // credential: a verified credential first, otherwise the qualification
  // (only when it is not already used as the headline)
  const titled = Array.isArray(m.credentials)
    ? m.credentials.filter((c) => text(c?.title))
    : [];
  const credential = titled.length
    ? {
        title: text(titled[0].title),
        caption: text(titled[0].institution) || strings.credentialFallback,
        extra: titled.length - 1,
      }
    : qualification && designation
      ? { title: qualification, caption: strings.qualification, extra: 0 }
      : null;

  const id = String(m.userId ?? m.id ?? `${name}-${index}`);
  const bio = text(m.bio);

  // What the parent's onBook / onViewProfile / getProfileHref receive: the
  // original API object plus the fields the previous card handed over
  // (id, userId, name, photo, lines, experience), so existing handlers keep working.
  const lines = [
    headline,
    bio.length > 110 ? `${bio.slice(0, 107)}...` : bio,
    students > 0 ? `${students}+ students mentored` : "",
  ].filter(Boolean);
  const payload = {
    ...m,
    id: m.userId || m.id || name,
    userId: m.userId ?? null,
    name,
    photo: m.photo || m.profilePhotoUrl || null,
    lines: lines.length ? lines : ["Mentor profile approved by admin"],
    experience: years > 0 ? `${years}+ Years Experience` : "Verified Mentor",
  };

  return {
    id,
    name,
    photo: m.photo || m.profilePhotoUrl || null,
    // only trust an explicit flag: every listed mentor is already approved
    verified: m.verified === true,
    // backend-driven only, same flag the homepage preview uses
    recommended: m.isRecommendedByMentorSir === true,
    headline,
    bio,
    years,
    students,
    hasRating,
    rating: hasRating ? Number(ratingRaw.toFixed(1)) : null,
    reviewsCount,
    currency: shortest?.currency || text(m.currency) || "INR",
    fromPrice,
    fromMinutes,
    priceOptionCount: options.length,
    // every priced session option, cheapest first (for the card's session list)
    sessions: options.map((o) => ({
      price: o.price,
      minutes: Number.isFinite(o.minutes) && o.minutes > 0 ? o.minutes : null,
      label: o.label,
      description: o.description,
    })),
    durationsSummary:
      new Set(options.map((o) => o.minutes).filter((n) => n > 0)).size > 1
        ? [...new Set(options.map((o) => o.minutes).filter((n) => n > 0))]
            .sort((a, b) => a - b)
            .join(" / ") + " mins"
        : "",
    categories,
    languages,
    credential,
    nextSlot: formatSlot(m.nextAvailableAt ?? m.nextSlot),
    initials:
      name
        .split(" ")
        .slice(0, 2)
        .map((p) => p[0] || "")
        .join("")
        .toUpperCase() || "M",
    searchText: [name, headline, ...categories].join(" ").toLowerCase(),
    raw: m,
    payload,
  };
};