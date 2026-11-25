// import React, {
//   useCallback,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import { Search } from "lucide-react";
// import MentorCard, { MentorCardSkeleton } from "./MentorCard";
// import useMentors from "./useMentors";
// import { strings } from "./strings";

// const PAGE_SIZE = 9;
// const SKELETON_COUNT = 6;
// const EAGER_IMAGE_COUNT = 3; // first row loads eagerly for LCP

// const INITIAL_FILTERS = {
//   query: "",
//   subject: "",
//   language: "",
//   sort: "recommended",
// };

// const SORTERS = {
//   recommended: null, // keep API order
//   rating: (a, b) =>
//     Number(b.hasRating) - Number(a.hasRating) ||
//     (b.rating ?? 0) - (a.rating ?? 0) ||
//     b.reviewsCount - a.reviewsCount,
//   priceLow: (a, b) =>
//     (a.fromPrice ?? Number.POSITIVE_INFINITY) -
//     (b.fromPrice ?? Number.POSITIVE_INFINITY),
//   experience: (a, b) => b.years - a.years,
// };

// const uniqueSorted = (lists) =>
//   [...new Set(lists.flat())].sort((a, b) => a.localeCompare(b));

// const fieldClass =
//   "w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600";

// const Field = ({ id, label, children }) => (
//   <div>
//     <label
//       htmlFor={id}
//       className="mb-1 block text-sm font-medium text-slate-700"
//     >
//       {label}
//     </label>
//     {children}
//   </div>
// );

// /**
//  * Props
//  *   onBook(mentor)         booking handler; receives the API mentor object (plus the legacy
//  *                          id/userId/name/photo/lines/experience fields), may be async
//  *   onViewProfile(mentor)  opens the public profile (same object as onBook)
//  *   getProfileHref(mentor) optional; returns a URL so names/buttons become real links
//  *                          (middle-click, open in new tab, shareable)
//  */
// const MeetMentors = ({ onBook, onViewProfile, getProfileHref }) => {
//   const { status, mentors, reload } = useMentors();
//   const [filters, setFilters] = useState(INITIAL_FILTERS);
//   const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
//   const gridRef = useRef(null);
//   const pendingFocusIndex = useRef(null);

//   // Keep handler identities stable so MentorCard's memo actually works,
//   // even if the parent passes new function instances on every render.
//   const onBookRef = useRef(onBook);
//   const onViewProfileRef = useRef(onViewProfile);
//   onBookRef.current = onBook;
//   onViewProfileRef.current = onViewProfile;
//   const stableBook = useCallback((raw) => onBookRef.current?.(raw), []);
//   const stableView = useCallback((raw) => onViewProfileRef.current?.(raw), []);
//   const hasViewHandler = Boolean(onViewProfile);

//   const updateFilters = (patch) => {
//     setFilters((f) => ({ ...f, ...patch }));
//     setVisibleCount(PAGE_SIZE);
//   };
//   const clearFilters = () => {
//     setFilters(INITIAL_FILTERS);
//     setVisibleCount(PAGE_SIZE);
//   };

//   const subjects = useMemo(
//     () => uniqueSorted(mentors.map((m) => m.categories)),
//     [mentors],
//   );
//   const languages = useMemo(
//     () => uniqueSorted(mentors.map((m) => m.languages)),
//     [mentors],
//   );

//   const results = useMemo(() => {
//     const q = filters.query.trim().toLowerCase();
//     const list = mentors.filter(
//       (m) =>
//         (!q || m.searchText.includes(q)) &&
//         (!filters.subject || m.categories.includes(filters.subject)) &&
//         (!filters.language || m.languages.includes(filters.language)),
//     );
//     const sorter = SORTERS[filters.sort];
//     return sorter ? [...list].sort(sorter) : list;
//   }, [mentors, filters]);

//   const loadMore = () => {
//     pendingFocusIndex.current = visibleCount;
//     setVisibleCount((c) => c + PAGE_SIZE);
//   };

//   // After "Load more", move focus to the first new card so keyboard and
//   // screen-reader users don't lose their place when the button disappears.
//   useEffect(() => {
//     if (pendingFocusIndex.current == null) return;
//     gridRef.current
//       ?.querySelector(`[data-mentor-index="${pendingFocusIndex.current}"]`)
//       ?.focus();
//     pendingFocusIndex.current = null;
//   }, [visibleCount]);

//   const visible = results.slice(0, visibleCount);

//   return (
//     <section
//       aria-labelledby="meet-mentors-title"
//       className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-violet-50 px-4 py-16 sm:px-6 sm:py-20 md:px-8 lg:px-12 lg:py-24 xl:px-16"
//     >
//       <style>{`
//         @keyframes mm-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
//         .mm-card-in { animation: mm-rise 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
//         @media (prefers-reduced-motion: reduce) { .mm-card-in { animation: none; } }
//       `}</style>
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 overflow-hidden"
//       >
//         <div className="absolute left-10 top-10 h-80 w-80 rounded-full bg-violet-200 opacity-10 blur-3xl" />
//         <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-violet-100 opacity-20 blur-3xl" />
//       </div>

//       <div className="relative z-10 mx-auto max-w-7xl">
//         <header className="mb-10 text-center md:mb-12">
//           <p className="mb-3 inline-flex rounded-full border border-violet-200 bg-white px-4 py-1.5 text-sm font-semibold text-violet-700">
//             {strings.badge}
//           </p>
//           <h2
//             id="meet-mentors-title"
//             className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl"
//           >
//             {strings.title}
//           </h2>
//           <p className="mx-auto mt-3 max-w-xl text-lg text-slate-600">
//             {strings.tagline}
//           </p>
//         </header>

//         {status === "loading" && (
//           <div role="status" aria-busy="true">
//             <span className="sr-only">{strings.loading}</span>
//             <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 xl:max-w-none xl:grid-cols-2 xl:gap-8">
//               {Array.from({ length: SKELETON_COUNT }, (_, i) => (
//                 <MentorCardSkeleton key={i} />
//               ))}
//             </div>
//           </div>
//         )}

//         {status === "error" && (
//           <div
//             role="alert"
//             className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-white px-5 py-5 text-center shadow-sm"
//           >
//             <p className="text-slate-700">{strings.loadError}</p>
//             <button
//               type="button"
//               onClick={reload}
//               className="mt-3 inline-flex min-h-[44px] items-center rounded-xl bg-violet-700 px-5 text-sm font-semibold text-white hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
//             >
//               {strings.retry}
//             </button>
//           </div>
//         )}

//         {status === "success" && mentors.length === 0 && (
//           <p className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white px-5 py-4 text-center text-slate-600 shadow-sm">
//             {strings.empty}
//           </p>
//         )}

//         {status === "success" && mentors.length > 0 && (
//           <>
//             <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
//               <Field id="mm-search" label={strings.search}>
//                 <div className="relative">
//                   <Search
//                     className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
//                     aria-hidden="true"
//                   />
//                   <input
//                     id="mm-search"
//                     type="search"
//                     value={filters.query}
//                     onChange={(e) => updateFilters({ query: e.target.value })}
//                     placeholder={strings.searchPlaceholder}
//                     className={`${fieldClass} pl-9`}
//                   />
//                 </div>
//               </Field>

//               {subjects.length > 0 && (
//                 <Field id="mm-subject" label={strings.subject}>
//                   <select
//                     id="mm-subject"
//                     value={filters.subject}
//                     onChange={(e) => updateFilters({ subject: e.target.value })}
//                     className={fieldClass}
//                   >
//                     <option value="">{strings.allSubjects}</option>
//                     {subjects.map((s) => (
//                       <option key={s} value={s}>
//                         {s}
//                       </option>
//                     ))}
//                   </select>
//                 </Field>
//               )}

//               {languages.length > 0 && (
//                 <Field id="mm-language" label={strings.language}>
//                   <select
//                     id="mm-language"
//                     value={filters.language}
//                     onChange={(e) =>
//                       updateFilters({ language: e.target.value })
//                     }
//                     className={fieldClass}
//                   >
//                     <option value="">{strings.allLanguages}</option>
//                     {languages.map((l) => (
//                       <option key={l} value={l}>
//                         {l}
//                       </option>
//                     ))}
//                   </select>
//                 </Field>
//               )}

//               <Field id="mm-sort" label={strings.sort}>
//                 <select
//                   id="mm-sort"
//                   value={filters.sort}
//                   onChange={(e) => updateFilters({ sort: e.target.value })}
//                   className={fieldClass}
//                 >
//                   {Object.entries(strings.sortOptions).map(([value, label]) => (
//                     <option key={value} value={value}>
//                       {label}
//                     </option>
//                   ))}
//                 </select>
//               </Field>
//             </div>

//             <p
//               role="status"
//               aria-live="polite"
//               className="mb-4 text-sm text-slate-600"
//             >
//               {strings.showing(visible.length, results.length)}
//             </p>

//             {results.length === 0 ? (
//               <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white px-5 py-5 text-center shadow-sm">
//                 <p className="text-slate-700">{strings.noMatches}</p>
//                 <button
//                   type="button"
//                   onClick={clearFilters}
//                   className="mt-3 inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
//                 >
//                   {strings.clearFilters}
//                 </button>
//               </div>
//             ) : (
//               <ul
//                 ref={gridRef}
//                 className="mx-auto grid max-w-3xl grid-cols-1 gap-6 xl:max-w-none xl:grid-cols-2 xl:gap-8"
//               >
//                 {visible.map((mentor, i) => (
//                   <li key={mentor.id} className="flex">
//                     <MentorCard
//                       mentor={mentor}
//                       index={i}
//                       priority={i < EAGER_IMAGE_COUNT}
//                       href={getProfileHref?.(mentor.payload)}
//                       canBook={Boolean(onBook)}
//                       onBook={stableBook}
//                       onViewProfile={hasViewHandler ? stableView : undefined}
//                     />
//                   </li>
//                 ))}
//               </ul>
//             )}

//             {visibleCount < results.length && (
//               <div className="mt-10 flex justify-center">
//                 <button
//                   type="button"
//                   onClick={loadMore}
//                   className="inline-flex min-h-[44px] items-center rounded-xl border border-violet-200 bg-white px-8 text-sm font-semibold text-violet-800 shadow-sm hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
//                 >
//                   {strings.loadMore}
//                 </button>
//               </div>
//             )}
//           </>
//         )}
//       </div>
//     </section>
//   );
// };

// export default MeetMentors;

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Search } from "lucide-react";
import MentorCard, { MentorCardSkeleton } from "./MentorCard";
import useMentors from "./useMentors";
import { strings } from "./strings";

const PAGE_SIZE = 9;
const SKELETON_COUNT = 6;
const EAGER_IMAGE_COUNT = 3; // first row loads eagerly for LCP

const INITIAL_FILTERS = {
  query: "",
  subject: "",
  language: "",
  sort: "recommended",
};

const SORTERS = {
  recommended: null, // keep API order
  rating: (a, b) =>
    Number(b.hasRating) - Number(a.hasRating) ||
    (b.rating ?? 0) - (a.rating ?? 0) ||
    b.reviewsCount - a.reviewsCount,
  priceLow: (a, b) =>
    (a.fromPrice ?? Number.POSITIVE_INFINITY) -
    (b.fromPrice ?? Number.POSITIVE_INFINITY),
  experience: (a, b) => b.years - a.years,
};

const uniqueSorted = (lists) =>
  [...new Set(lists.flat())].sort((a, b) => a.localeCompare(b));

const fieldClass =
  "w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600";

// Width of each filter field; the row is centered with flex-wrap + justify-center
const fieldWidth = "w-full sm:w-56 lg:w-60";

// Three cards per row from lg up (2 on md, 1 on mobile)
const gridClass = "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3";

const Field = ({ id, label, className = "", children }) => (
  <div className={className}>
    <label
      htmlFor={id}
      className="mb-1 block text-sm font-medium text-slate-700"
    >
      {label}
    </label>
    {children}
  </div>
);

/**
 * Props
 *   onBook(mentor)         booking handler; receives the API mentor object (plus the legacy
 *                          id/userId/name/photo/lines/experience fields), may be async
 *   onViewProfile(mentor)  opens the public profile (same object as onBook)
 *   getProfileHref(mentor) optional; returns a URL so names/buttons become real links
 *                          (middle-click, open in new tab, shareable)
 */
const MeetMentors = ({ onBook, onViewProfile, getProfileHref }) => {
  const { status, mentors, reload } = useMentors();
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const gridRef = useRef(null);
  const pendingFocusIndex = useRef(null);

  // Keep handler identities stable so MentorCard's memo actually works,
  // even if the parent passes new function instances on every render.
  const onBookRef = useRef(onBook);
  const onViewProfileRef = useRef(onViewProfile);
  onBookRef.current = onBook;
  onViewProfileRef.current = onViewProfile;
  const stableBook = useCallback((raw) => onBookRef.current?.(raw), []);
  const stableView = useCallback((raw) => onViewProfileRef.current?.(raw), []);
  const hasViewHandler = Boolean(onViewProfile);

  const updateFilters = (patch) => {
    setFilters((f) => ({ ...f, ...patch }));
    setVisibleCount(PAGE_SIZE);
  };
  const clearFilters = () => {
    setFilters(INITIAL_FILTERS);
    setVisibleCount(PAGE_SIZE);
  };

  const subjects = useMemo(
    () => uniqueSorted(mentors.map((m) => m.categories)),
    [mentors],
  );
  const languages = useMemo(
    () => uniqueSorted(mentors.map((m) => m.languages)),
    [mentors],
  );

  const results = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const list = mentors.filter(
      (m) =>
        (!q || m.searchText.includes(q)) &&
        (!filters.subject || m.categories.includes(filters.subject)) &&
        (!filters.language || m.languages.includes(filters.language)),
    );
    const sorter = SORTERS[filters.sort];
    return sorter ? [...list].sort(sorter) : list;
  }, [mentors, filters]);

  const loadMore = () => {
    pendingFocusIndex.current = visibleCount;
    setVisibleCount((c) => c + PAGE_SIZE);
  };

  // After "Load more", move focus to the first new card so keyboard and
  // screen-reader users don't lose their place when the button disappears.
  useEffect(() => {
    if (pendingFocusIndex.current == null) return;
    gridRef.current
      ?.querySelector(`[data-mentor-index="${pendingFocusIndex.current}"]`)
      ?.focus();
    pendingFocusIndex.current = null;
  }, [visibleCount]);

  const visible = results.slice(0, visibleCount);

  return (
    <section
      aria-labelledby="meet-mentors-title"
      className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-violet-50 px-4 py-16 sm:px-6 sm:py-20 md:px-8 lg:px-12 lg:py-24 xl:px-16"
    >
      <style>{`
        @keyframes mm-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        .mm-card-in { animation: mm-rise 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        @media (prefers-reduced-motion: reduce) { .mm-card-in { animation: none; } }
      `}</style>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-10 top-10 h-80 w-80 rounded-full bg-violet-200 opacity-10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-violet-100 opacity-20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <header className="mb-10 text-center md:mb-12">
          <p className="mb-3 inline-flex rounded-full border border-violet-200 bg-white px-4 py-1.5 text-sm font-semibold text-violet-700">
            {strings.badge}
          </p>
          <h2
            id="meet-mentors-title"
            className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl"
          >
            {strings.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-slate-600">
            {strings.tagline}
          </p>
        </header>

        {status === "loading" && (
          <div role="status" aria-busy="true">
            <span className="sr-only">{strings.loading}</span>
            <div className={gridClass}>
              {Array.from({ length: SKELETON_COUNT }, (_, i) => (
                <MentorCardSkeleton key={i} />
              ))}
            </div>
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-white px-5 py-5 text-center shadow-sm"
          >
            <p className="text-slate-700">{strings.loadError}</p>
            <button
              type="button"
              onClick={reload}
              className="mt-3 inline-flex min-h-[44px] items-center rounded-xl bg-violet-700 px-5 text-sm font-semibold text-white hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
            >
              {strings.retry}
            </button>
          </div>
        )}

        {status === "success" && mentors.length === 0 && (
          <p className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white px-5 py-4 text-center text-slate-600 shadow-sm">
            {strings.empty}
          </p>
        )}

        {status === "success" && mentors.length > 0 && (
          <>
            <div className="mb-6 flex flex-wrap justify-center gap-3">
              <Field
                id="mm-search"
                label={strings.search}
                className={fieldWidth}
              >
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                    aria-hidden="true"
                  />
                  <input
                    id="mm-search"
                    type="search"
                    value={filters.query}
                    onChange={(e) => updateFilters({ query: e.target.value })}
                    placeholder={strings.searchPlaceholder}
                    className={`${fieldClass} pl-9`}
                  />
                </div>
              </Field>

              {subjects.length > 0 && (
                <Field
                  id="mm-subject"
                  label={strings.subject}
                  className={fieldWidth}
                >
                  <select
                    id="mm-subject"
                    value={filters.subject}
                    onChange={(e) => updateFilters({ subject: e.target.value })}
                    className={fieldClass}
                  >
                    <option value="">{strings.allSubjects}</option>
                    {subjects.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </Field>
              )}

              {languages.length > 0 && (
                <Field
                  id="mm-language"
                  label={strings.language}
                  className={fieldWidth}
                >
                  <select
                    id="mm-language"
                    value={filters.language}
                    onChange={(e) =>
                      updateFilters({ language: e.target.value })
                    }
                    className={fieldClass}
                  >
                    <option value="">{strings.allLanguages}</option>
                    {languages.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </Field>
              )}

              <Field id="mm-sort" label={strings.sort} className={fieldWidth}>
                <select
                  id="mm-sort"
                  value={filters.sort}
                  onChange={(e) => updateFilters({ sort: e.target.value })}
                  className={fieldClass}
                >
                  {Object.entries(strings.sortOptions).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <p
              role="status"
              aria-live="polite"
              className="mb-4 text-center text-sm text-slate-600"
            >
              {strings.showing(visible.length, results.length)}
            </p>

            {results.length === 0 ? (
              <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white px-5 py-5 text-center shadow-sm">
                <p className="text-slate-700">{strings.noMatches}</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-3 inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
                >
                  {strings.clearFilters}
                </button>
              </div>
            ) : (
              <ul ref={gridRef} className={gridClass}>
                {visible.map((mentor, i) => (
                  <li key={mentor.id} className="flex">
                    <MentorCard
                      mentor={mentor}
                      index={i}
                      priority={i < EAGER_IMAGE_COUNT}
                      href={getProfileHref?.(mentor.payload)}
                      canBook={Boolean(onBook)}
                      onBook={stableBook}
                      onViewProfile={hasViewHandler ? stableView : undefined}
                    />
                  </li>
                ))}
              </ul>
            )}

            {visibleCount < results.length && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={loadMore}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-violet-200 bg-white px-8 text-sm font-semibold text-violet-800 shadow-sm hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
                >
                  {strings.loadMore}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default MeetMentors;
