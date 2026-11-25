// /**
//  * All user-facing copy lives here so it can be swapped for a real i18n
//  * library (react-i18next, FormatJS, ...) without touching the components.
//  */

// const plural = (n, one, many) => (n === 1 ? one : many);

// export const compactCount = (n) =>
//   n >= 1000 ? `${Math.floor(n / 100) / 10}k+` : `${n}+`;

// export const strings = {
//   badge: "Expert mentorship",
//   title: "Meet our mentors",
//   tagline: "Learn from experienced mentors who will guide you to success.",

//   // states
//   loading: "Loading mentors…",
//   loadError: "We couldn't load mentors. Check your connection and try again.",
//   retry: "Try again",
//   empty: "No approved mentors are available right now. Please check back soon.",
//   noMatches: "No mentors match these filters.",
//   clearFilters: "Clear filters",

//   // filters
//   search: "Search",
//   searchPlaceholder: "Name or subject",
//   subject: "Subject",
//   language: "Language",
//   sort: "Sort by",
//   allSubjects: "All subjects",
//   allLanguages: "All languages",
//   sortOptions: {
//     recommended: "Recommended",
//     rating: "Highest rated",
//     priceLow: "Price: low to high",
//     experience: "Most experienced",
//   },
//   showing: (shown, total) =>
//     `Showing ${shown} of ${total} ${plural(total, "mentor", "mentors")}`,
//   loadMore: "Load more mentors",

//   // card
//   book: "Book a Session",
//   viewProfile: "View Profile",
//   bookAria: (name) => `Book a session with ${name}`,
//   viewAria: (name) => `View ${name}'s profile`,
//   bookingInProgress: "Starting booking",
//   bookError: "We couldn't start the booking. Please try again.",
//   verified: "Verified mentor",
//   recommended: "Recommended by MentorSir",
//   available: "Available",
//   studentsMentored: "Students Mentored",
//   flexibleSlots: "Flexible Slots",
//   favoriteAria: (name) => `Save ${name} to favourites`,
//   unfavoriteAria: (name) => `Remove ${name} from favourites`,
//   newMentor: "New",
//   ratingLabel: (rating, count) =>
//     `Rated ${rating} out of 5 from ${count} ${plural(count, "review", "reviews")}`,
//   reviews: (count) => `(${count})`,
//   students: (n) => `${compactCount(n)} ${plural(n, "student", "students")} mentored`,
//   studentsShort: (n) => `${plural(n, "Student", "Students")}`,
//   reviewsWord: (count) => plural(count, "review", "reviews"),
//   years: (n) => `${n}+ ${plural(n, "year", "years")} of experience`,
//   yearsValue: (n) => `${n}+ ${plural(n, "Year", "Years")}`,
//   yearsCaption: "of Mentorship",
//   languagesCaption: "Languages",
//   readMore: "Read more",
//   showLess: "Show less",
//   expertise: "Areas of expertise",
//   moreTags: (hidden) => `${hidden} more`,
//   moreTagsChip: (hidden) => `+${hidden} more`,
//   credentialFallback: "Verified credential",
//   qualification: "Qualification",
//   moreCredentials: (n) => `+${n} more`,
//   languages: "Speaks",
//   nextSlot: "Next available",
//   startingAt: "Starting at",
//   sessions: "Sessions & pricing",
//   moreSessions: (n) => `+${n} more ${plural(n, "option", "options")}`,
//   free: "Free",
//   priceAtBooking: "Price shown when you book",
//   minutes: (m) => `${m} ${plural(m, "min", "mins")}`,
//   fallbackName: "Mentor",
// };

/**
 * All user-facing copy lives here so it can be swapped for a real i18n
 * library (react-i18next, FormatJS, ...) without touching the components.
 */

const plural = (n, one, many) => (n === 1 ? one : many);

export const compactCount = (n) =>
  n >= 1000 ? `${Math.floor(n / 100) / 10}k+` : `${n}+`;

export const strings = {
  badge: "Expert mentorship",
  title: "Meet your mentors",
  tagline: "Learn from experienced mentors who will guide you to success.",

  // states
  loading: "Loading mentors…",
  loadError: "We couldn't load mentors. Check your connection and try again.",
  retry: "Try again",
  empty: "No approved mentors are available right now. Please check back soon.",
  noMatches: "No mentors match these filters.",
  clearFilters: "Clear filters",

  // filters
  search: "Search",
  searchPlaceholder: "Name or subject",
  subject: "Subject",
  language: "Language",
  sort: "Sort by",
  allSubjects: "All subjects",
  allLanguages: "All languages",
  sortOptions: {
    recommended: "Recommended",
    rating: "Highest rated",
    priceLow: "Price: low to high",
    experience: "Most experienced",
  },
  showing: (shown, total) =>
    `Showing ${shown} of ${total} ${plural(total, "mentor", "mentors")}`,
  loadMore: "Load more mentors",

  // card
  book: "Book a Session",
  viewProfile: "View Profile",
  bookAria: (name) => `Book a session with ${name}`,
  viewAria: (name) => `View ${name}'s profile`,
  bookingInProgress: "Starting booking",
  bookError: "We couldn't start the booking. Please try again.",
  verified: "Verified mentor",
  recommended: "Recommended by MentorSir",
  available: "Available",
  studentsMentored: "Students Mentored",
  flexibleSlots: "Flexible Slots",
  favoriteAria: (name) => `Save ${name} to favourites`,
  unfavoriteAria: (name) => `Remove ${name} from favourites`,
  newMentor: "New",
  ratingLabel: (rating, count) =>
    `Rated ${rating} out of 5 from ${count} ${plural(count, "review", "reviews")}`,
  reviews: (count) => `(${count})`,
  students: (n) => `${compactCount(n)} ${plural(n, "student", "students")} mentored`,
  studentsShort: (n) => `${plural(n, "Student", "Students")}`,
  reviewsWord: (count) => plural(count, "review", "reviews"),
  years: (n) => `${n}+ ${plural(n, "year", "years")} of experience`,
  yearsValue: (n) => `${n}+ ${plural(n, "Year", "Years")}`,
  yearsCaption: "of Mentorship",
  languagesCaption: "Languages",
  readMore: "Read more",
  showLess: "Show less",
  expertise: "Areas of expertise",
  expertiseIn: "Expertise in",
  moreTags: (hidden) => `${hidden} more`,
  moreTagsChip: (hidden) => `+${hidden} more`,
  credentialFallback: "Verified credential",
  qualification: "Qualification",
  moreCredentials: (n) => `+${n} more`,
  languages: "Speaks",
  nextSlot: "Next available",
  startingAt: "Starting at",
  sessions: "Sessions & pricing",
  moreSessions: (n) => `+${n} more ${plural(n, "option", "options")}`,
  free: "Free",
  fromLabel: "From",
  fromPrice: (price, minutes) => `From ${price}/${minutes} min`,
  pricingUnavailable: "Pricing not available",
  minutes: (m) => `${m} ${plural(m, "min", "mins")}`,
  fallbackName: "Mentor",
};