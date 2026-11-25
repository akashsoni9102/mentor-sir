// import React, { memo, useState } from "react";
// import { BadgeCheck, Clock, Languages, Star, Users } from "lucide-react";
// import { strings } from "./strings";
// import { formatPrice } from "./normalizeMentor";

// const MAX_TAGS = 4;
// const MAX_SESSIONS = 3;
// const BIO_PREVIEW_CHARS = 140;

// const focusRing =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2";

// function Avatar({ photo, _name, initials, priority }) {
//   const [failed, setFailed] = useState(false);

//   if (!photo || failed) {
//     return (
//       <div
//         aria-hidden="true"
//         className="flex h-full w-full items-center justify-center bg-violet-100 text-2xl font-semibold text-violet-700"
//       >
//         {initials}
//       </div>
//     );
//   }

//   return (
//     <img
//       src={photo}
//       alt=""
//       loading={priority ? "eager" : "lazy"}
//       decoding="async"
//       onError={() => setFailed(true)}
//       className="h-full w-full object-cover object-top"
//     />
//   );
// }

// function Stat({ icon: Icon, children }) {
//   return (
//     <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
//       <Icon className="h-4 w-4 text-violet-600" aria-hidden="true" />
//       {children}
//     </span>
//   );
// }

// function MentorCard({
//   mentor,
//   index = 0,
//   priority = false,
//   href,
//   canBook = false,
//   onBook,
//   onViewProfile,
// }) {
//   const [expanded, setExpanded] = useState(false);
//   const [booking, setBooking] = useState(false);
//   const [bookFailed, setBookFailed] = useState(false);

//   const {
//     name,
//     photo,
//     initials,
//     verified,
//     recommended,
//     headline,
//     bio,
//     years,
//     students,
//     hasRating,
//     rating,
//     reviewsCount,
//     currency,
//     fromPrice,
//     sessions,
//     categories,
//     languages,
//     credential,
//     nextSlot,
//     payload,
//   } = mentor;

//   const longBio = bio.length > BIO_PREVIEW_CHARS;
//   const shownBio =
//     longBio && !expanded ? `${bio.slice(0, BIO_PREVIEW_CHARS - 3)}...` : bio;
//   const shownTags = categories.slice(0, MAX_TAGS);
//   const hiddenTags = categories.length - shownTags.length;
//   const shownSessions = sessions.slice(0, MAX_SESSIONS);
//   const hiddenSessions = sessions.length - shownSessions.length;

//   const handleBook = async () => {
//     if (booking || !onBook) return;
//     setBooking(true);
//     setBookFailed(false);
//     try {
//       await onBook(payload);
//     } catch {
//       setBookFailed(true);
//     } finally {
//       setBooking(false);
//     }
//   };

//   // Plain clicks go through onViewProfile (SPA navigation); modified clicks
//   // (ctrl/cmd/middle) fall through to the real link.
//   const handleProfileClick = (e) => {
//     if (!onViewProfile) return;
//     if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
//       return;
//     }
//     e.preventDefault();
//     onViewProfile(payload);
//   };

//   const nameNode = href ? (
//     <a
//       href={href}
//       onClick={handleProfileClick}
//       className={`rounded hover:text-violet-700 ${focusRing}`}
//     >
//       {name}
//     </a>
//   ) : (
//     name
//   );

//   return (
//     <article
//       data-mentor-index={index}
//       tabIndex={-1}
//       className="mm-card-in flex w-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-lg focus:outline-none sm:p-6"
//       style={{ animationDelay: `${Math.min(index % 9, 8) * 40}ms` }}
//     >
//       <div className="flex items-start gap-4">
//         <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-violet-50 sm:h-24 sm:w-24">
//           <Avatar
//             photo={photo}
//             name={name}
//             initials={initials}
//             priority={priority}
//           />
//         </div>

//         <div className="min-w-0 flex-1">
//           <div className="flex flex-wrap items-center gap-2">
//             {recommended && (
//               <span className="inline-flex items-center gap-1 rounded-full border border-violet-100 bg-violet-50 px-2.5 py-1 text-[11px] font-bold leading-tight text-violet-700">
//                 <BadgeCheck className="h-3 w-3" aria-hidden="true" />
//                 {strings.recommended}
//               </span>
//             )}
//             {verified && (
//               <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold leading-tight text-emerald-700">
//                 {strings.verified}
//               </span>
//             )}
//           </div>

//           <h3 className="mt-1.5 break-words text-lg font-semibold leading-snug text-slate-900">
//             {nameNode}
//           </h3>
//           {headline && (
//             <p className="mt-0.5 break-words text-sm text-slate-600">
//               {headline}
//             </p>
//           )}

//           <div className="mt-2 flex items-center gap-1.5 text-sm">
//             {hasRating ? (
//               <span
//                 className="inline-flex items-center gap-1 font-semibold text-slate-800"
//                 aria-label={strings.ratingLabel(rating, reviewsCount)}
//               >
//                 <Star
//                   className="h-4 w-4 fill-amber-400 text-amber-400"
//                   aria-hidden="true"
//                 />
//                 <span aria-hidden="true">
//                   {rating}{" "}
//                   <span className="font-normal text-slate-500">
//                     {strings.reviews(reviewsCount)}
//                   </span>
//                 </span>
//               </span>
//             ) : (
//               <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
//                 {strings.newMentor}
//               </span>
//             )}
//           </div>
//         </div>
//       </div>

//       {bio && (
//         <p className="mt-4 text-sm leading-6 text-slate-600">
//           {shownBio}
//           {longBio && (
//             <>
//               {" "}
//               <button
//                 type="button"
//                 onClick={() => setExpanded((v) => !v)}
//                 aria-expanded={expanded}
//                 className={`rounded font-semibold text-violet-700 hover:underline ${focusRing}`}
//               >
//                 {expanded ? strings.showLess : strings.readMore}
//               </button>
//             </>
//           )}
//         </p>
//       )}

//       {(years > 0 || students > 0 || languages.length > 0) && (
//         <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
//           {years > 0 && (
//             <Stat icon={Clock}>
//               {strings.yearsValue(years)} {strings.yearsCaption}
//             </Stat>
//           )}
//           {students > 0 && (
//             <Stat icon={Users}>{strings.students(students)}</Stat>
//           )}
//           {languages.length > 0 && (
//             <Stat icon={Languages}>
//               <span className="sr-only">{strings.languages}: </span>
//               {languages.join(", ")}
//             </Stat>
//           )}
//         </div>
//       )}

//       {shownTags.length > 0 && (
//         <ul
//           aria-label={strings.expertise}
//           className="mt-4 flex flex-wrap gap-2"
//         >
//           {shownTags.map((tag) => (
//             <li
//               key={tag}
//               className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
//             >
//               {tag}
//             </li>
//           ))}
//           {hiddenTags > 0 && (
//             <li className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
//               {strings.moreTagsChip(hiddenTags)}
//             </li>
//           )}
//         </ul>
//       )}

//       {credential && (
//         <p className="mt-4 text-sm text-slate-600">
//           <span className="font-semibold text-slate-800">
//             {credential.title}
//           </span>
//           <span className="text-slate-500"> · {credential.caption}</span>
//           {credential.extra > 0 && (
//             <span className="text-slate-500">
//               {" "}
//               {strings.moreCredentials(credential.extra)}
//             </span>
//           )}
//         </p>
//       )}

//       <div className="mt-auto pt-5">
//         <div className="border-t border-slate-100 pt-4">
//           {sessions.length > 0 ? (
//             <>
//               <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
//                 {strings.sessions}
//               </h4>
//               <ul className="mt-2 space-y-2">
//                 {shownSessions.map((session, i) => (
//                   <li
//                     key={`${session.minutes}-${session.price}-${i}`}
//                     className="flex items-start justify-between gap-3 rounded-xl bg-slate-50 px-3 py-2"
//                   >
//                     <div className="min-w-0">
//                       <p className="break-words text-sm font-medium text-slate-800">
//                         {session.label ||
//                           (session.minutes
//                             ? strings.minutes(session.minutes)
//                             : strings.book)}
//                       </p>
//                       {session.label && session.minutes && (
//                         <p className="text-xs text-slate-500">
//                           {strings.minutes(session.minutes)}
//                         </p>
//                       )}
//                       {session.description && (
//                         <p className="mt-0.5 break-words text-xs leading-5 text-slate-500">
//                           {session.description}
//                         </p>
//                       )}
//                     </div>
//                     <p className="shrink-0 text-sm font-bold text-slate-900">
//                       {formatPrice(session.price, currency)}
//                     </p>
//                   </li>
//                 ))}
//               </ul>
//               {hiddenSessions > 0 && (
//                 <p className="mt-2 text-xs font-medium text-violet-700">
//                   {strings.moreSessions(hiddenSessions)}
//                 </p>
//               )}
//             </>
//           ) : (
//             <p className="text-sm text-slate-500">
//               {fromPrice !== null
//                 ? `${strings.startingAt} ${formatPrice(fromPrice, currency)}`
//                 : strings.priceAtBooking}
//             </p>
//           )}

//           {nextSlot && (
//             <p className="mt-3 text-xs text-slate-500">
//               {strings.nextSlot}:{" "}
//               <span className="font-medium text-slate-700">{nextSlot}</span>
//             </p>
//           )}
//         </div>

//         {canBook && (
//           <button
//             type="button"
//             onClick={handleBook}
//             disabled={booking}
//             aria-label={strings.bookAria(name)}
//             aria-busy={booking}
//             className={`mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-violet-700 px-5 text-sm font-semibold text-white hover:bg-violet-800 disabled:opacity-60 ${focusRing}`}
//           >
//             {booking ? strings.bookingInProgress + "…" : strings.book}
//           </button>
//         )}

//         {bookFailed && (
//           <p role="alert" className="mt-2 text-sm text-red-600">
//             {strings.bookError}
//           </p>
//         )}
//       </div>
//     </article>
//   );
// }

// export function MentorCardSkeleton() {
//   return (
//     <div
//       aria-hidden="true"
//       className="flex w-full animate-pulse flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
//     >
//       <div className="flex items-start gap-4">
//         <div className="h-20 w-20 shrink-0 rounded-xl bg-slate-100 sm:h-24 sm:w-24" />
//         <div className="flex-1 space-y-2.5 pt-1">
//           <div className="h-4 w-2/3 rounded bg-slate-100" />
//           <div className="h-3 w-1/2 rounded bg-slate-100" />
//           <div className="h-3 w-1/3 rounded bg-slate-100" />
//         </div>
//       </div>
//       <div className="mt-5 space-y-2">
//         <div className="h-3 w-full rounded bg-slate-100" />
//         <div className="h-3 w-5/6 rounded bg-slate-100" />
//       </div>
//       <div className="mt-5 flex gap-2">
//         <div className="h-6 w-16 rounded-full bg-slate-100" />
//         <div className="h-6 w-20 rounded-full bg-slate-100" />
//         <div className="h-6 w-14 rounded-full bg-slate-100" />
//       </div>
//       <div className="mt-6 h-11 w-full rounded-xl bg-slate-100" />
//     </div>
//   );
// }

// export default memo(MentorCard);

import React, { memo, useState } from "react";
import {
  BadgeCheck,
  ChevronRight,
  Clock,
  Languages,
  Star,
  Users,
} from "lucide-react";
import { strings } from "./strings";
import { formatPrice } from "./normalizeMentor";

const MAX_TAGS = 3;
const BIO_PREVIEW_CHARS = 140;

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2";

function Avatar({ photo, _name, initials, priority }) {
  const [failed, setFailed] = useState(false);

  if (!photo || failed) {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full items-center justify-center bg-violet-100 text-2xl font-semibold text-violet-700"
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={photo}
      alt=""
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top"
    />
  );
}

function Stat({ icon: Icon, children }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
      <Icon className="h-4 w-4 text-violet-600" aria-hidden="true" />
      {children}
    </span>
  );
}

function MentorCard({
  mentor,
  index = 0,
  priority = false,
  href,
  canBook = false,
  onBook,
  onViewProfile,
}) {
  const [expanded, setExpanded] = useState(false);
  const [tagsOpen, setTagsOpen] = useState(false);
  const [booking, setBooking] = useState(false);
  const [bookFailed, setBookFailed] = useState(false);

  const {
    name,
    photo,
    initials,
    verified,
    recommended,
    headline,
    bio,
    years,
    students,
    hasRating,
    rating,
    reviewsCount,
    currency,
    fromPrice,
    fromMinutes,
    categories,
    languages,
    credential,
    nextSlot,
    payload,
  } = mentor;

  const longBio = bio.length > BIO_PREVIEW_CHARS;
  const shownBio =
    longBio && !expanded ? `${bio.slice(0, BIO_PREVIEW_CHARS - 3)}...` : bio;
  const shownTags = tagsOpen ? categories : categories.slice(0, MAX_TAGS);
  const hiddenTags = categories.length - MAX_TAGS;
  const hasPrice = fromPrice !== null && fromMinutes !== null;

  const handleBook = async () => {
    if (booking || !onBook) return;
    setBooking(true);
    setBookFailed(false);
    try {
      await onBook(payload);
    } catch {
      setBookFailed(true);
    } finally {
      setBooking(false);
    }
  };

  // Plain clicks go through onViewProfile (SPA navigation); modified clicks
  // (ctrl/cmd/middle) fall through to the real link.
  const handleProfileClick = (e) => {
    if (!onViewProfile) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onViewProfile(payload);
  };

  const nameNode = href ? (
    <a
      href={href}
      onClick={handleProfileClick}
      className={`rounded hover:text-violet-700 ${focusRing}`}
    >
      {name}
    </a>
  ) : (
    name
  );

  return (
    <article
      data-mentor-index={index}
      tabIndex={-1}
      className="mm-card-in flex w-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-lg focus:outline-none sm:p-6"
      style={{ animationDelay: `${Math.min(index % 9, 8) * 40}ms` }}
    >
      <div className="flex items-start gap-4">
        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-violet-50 sm:h-24 sm:w-24">
          <Avatar
            photo={photo}
            name={name}
            initials={initials}
            priority={priority}
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {recommended && (
              <span className="inline-flex items-center gap-1 rounded-full border border-violet-100 bg-violet-50 px-2.5 py-1 text-[11px] font-bold leading-tight text-violet-700">
                <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                {strings.recommended}
              </span>
            )}
            {verified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold leading-tight text-emerald-700">
                {strings.verified}
              </span>
            )}
          </div>

          <h3 className="mt-1.5 break-words text-lg font-semibold leading-snug text-slate-900">
            {nameNode}
          </h3>
          {headline && (
            <p className="mt-0.5 break-words text-sm text-slate-600">
              {headline}
            </p>
          )}

          <div className="mt-2 flex items-center gap-1.5 text-sm">
            {hasRating ? (
              <span
                className="inline-flex items-center gap-1 font-semibold text-slate-800"
                aria-label={strings.ratingLabel(rating, reviewsCount)}
              >
                <Star
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
                <span aria-hidden="true">
                  {rating}{" "}
                  <span className="font-normal text-slate-500">
                    {strings.reviews(reviewsCount)}
                  </span>
                </span>
              </span>
            ) : (
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                {strings.newMentor}
              </span>
            )}
          </div>
        </div>
      </div>

      {bio && (
        <p className="mt-4 text-sm leading-6 text-slate-600">
          {shownBio}
          {longBio && (
            <>
              {" "}
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                className={`rounded font-semibold text-violet-700 hover:underline ${focusRing}`}
              >
                {expanded ? strings.showLess : strings.readMore}
              </button>
            </>
          )}
        </p>
      )}

      {(years > 0 || students > 0 || languages.length > 0) && (
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {years > 0 && (
            <Stat icon={Clock}>
              {strings.yearsValue(years)} {strings.yearsCaption}
            </Stat>
          )}
          {students > 0 && (
            <Stat icon={Users}>{strings.students(students)}</Stat>
          )}
          {languages.length > 0 && (
            <Stat icon={Languages}>
              <span className="sr-only">{strings.languages}: </span>
              {languages.join(", ")}
            </Stat>
          )}
        </div>
      )}

      {categories.length > 0 && (
        <div className="mt-5">
          <p
            id={`mentor-expertise-${mentor.id}`}
            className="mb-2 text-[11px] font-bold uppercase tracking-wider text-black"
          >
            Expertise In:
          </p>

          {categories.length > 0 ? (
            <ul
              aria-labelledby={`mentor-expertise-${mentor.id}`}
              className="flex flex-wrap gap-2"
            >
              {shownTags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-violet-50 px-3.5 py-1.5 text-sm font-medium text-violet-900 ring-1 ring-violet-100 transition-colors hover:bg-violet-100"
                >
                  {tag}
                </li>
              ))}

              {hiddenTags > 0 && (
                <li>
                  <button
                    type="button"
                    onClick={() => setTagsOpen((v) => !v)}
                    aria-expanded={tagsOpen}
                    className={`inline-flex items-center gap-1 rounded-full bg-violet-600 px-3.5 py-1.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-violet-700 ${focusRing}`}
                  >
                    {tagsOpen
                      ? strings.showLess
                      : strings.moreTagsChip(hiddenTags)}

                    <ChevronRight
                      className={`h-4 w-4 transition-transform duration-200 ${
                        tagsOpen ? "-rotate-90" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              )}
            </ul>
          ) : (
            <p className="inline-flex rounded-full bg-slate-50 px-3.5 py-1.5 text-sm italic text-slate-400 ring-1 ring-slate-100">
              {strings.notSpecified}
            </p>
          )}
        </div>
      )}

      {credential && (
        <p className="mt-4 text-sm text-slate-600">
          <span className="font-semibold text-slate-800">
            {credential.title}
          </span>
          <span className="text-slate-500"> · {credential.caption}</span>
          {credential.extra > 0 && (
            <span className="text-slate-500">
              {" "}
              {strings.moreCredentials(credential.extra)}
            </span>
          )}
        </p>
      )}

      <div className="mt-auto pt-5">
        <div className="border-t border-slate-100 pt-4">
          {hasPrice ? (
            <div
              data-testid="mentor-price"
              aria-label={strings.fromPrice(
                formatPrice(fromPrice, currency),
                fromMinutes,
              )}
              className="flex items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-violet-50 to-indigo-50 px-4 py-3 ring-1 ring-violet-100"
            >
              <div className="flex items-baseline gap-1.5" aria-hidden="true">
                <span className="text-xs font-semibold uppercase tracking-wider text-violet-600">
                  {strings.fromLabel}
                </span>
                <span className="text-2xl font-extrabold leading-none tracking-tight text-violet-800">
                  {formatPrice(fromPrice, currency)}
                </span>
                <span className="text-sm font-medium text-slate-500">
                  /{fromMinutes} min
                </span>
              </div>
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-violet-600 shadow-sm ring-1 ring-violet-100"
              >
                <Clock className="h-4 w-4" />
              </span>
            </div>
          ) : (
            <div
              data-testid="mentor-price"
              className="flex items-center rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-500"
            >
              {strings.pricingUnavailable}
            </div>
          )}

          {nextSlot && (
            <p className="mt-3 text-xs text-slate-500">
              {strings.nextSlot}:{" "}
              <span className="font-medium text-slate-700">{nextSlot}</span>
            </p>
          )}
        </div>

        {canBook && (
          <button
            type="button"
            onClick={handleBook}
            disabled={booking}
            aria-label={strings.bookAria(name)}
            aria-busy={booking}
            className={`mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-violet-700 px-5 text-sm font-semibold text-white hover:bg-violet-800 disabled:opacity-60 ${focusRing}`}
          >
            {booking ? strings.bookingInProgress + "…" : strings.book}
          </button>
        )}

        {bookFailed && (
          <p role="alert" className="mt-2 text-sm text-red-600">
            {strings.bookError}
          </p>
        )}
      </div>
    </article>
  );
}

export function MentorCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex w-full animate-pulse flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-start gap-4">
        <div className="h-20 w-20 shrink-0 rounded-xl bg-slate-100 sm:h-24 sm:w-24" />
        <div className="flex-1 space-y-2.5 pt-1">
          <div className="h-4 w-2/3 rounded bg-slate-100" />
          <div className="h-3 w-1/2 rounded bg-slate-100" />
          <div className="h-3 w-1/3 rounded bg-slate-100" />
        </div>
      </div>
      <div className="mt-5 space-y-2">
        <div className="h-3 w-full rounded bg-slate-100" />
        <div className="h-3 w-5/6 rounded bg-slate-100" />
      </div>
      <div className="mt-5 flex gap-2">
        <div className="h-6 w-16 rounded-full bg-slate-100" />
        <div className="h-6 w-20 rounded-full bg-slate-100" />
        <div className="h-6 w-14 rounded-full bg-slate-100" />
      </div>
      <div className="mt-6 h-11 w-full rounded-xl bg-slate-100" />
    </div>
  );
}

export default memo(MentorCard);
