import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, BadgeCheck, Briefcase, Clock, GraduationCap, Globe2, Star, Video, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { mentorProfileApi, apiErrorMessage } from '../../../services/api/mentorProfile';
import { sessionsApi } from '../../../services/api/bookings';
import { avatarOf, rupees } from '../components/SessionParts';
import { toMentorCard } from '../hooks/useFilteredMentors';
import { getProfileTarget, setBookingTarget } from '../utils/mentorNav';

const BILLING = { ONE_TIME: 'One-time', PER_SESSION: 'Per session', WEEKLY: 'Weekly', MONTHLY: 'Monthly', QUARTERLY: 'Quarterly' };
const monthYear = d => (d ? new Date(d).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) : '');
const money = (n, currency) => (!currency || currency === 'INR' ? rupees(n) : `${currency} ${Number(n).toLocaleString()}`);
const fullName = p => [p.firstName, p.lastName].filter(Boolean).join(' ') || 'Mentor';

const Section = ({ title, children, className = '' }) => (
  <section className={`glass-panel rounded-3xl p-5 sm:p-7 border border-slate-200/90 dark:border-purple-500/15 ${className}`}>
    <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-3">{title}</h2>
    {children}
  </section>
);

export const ProfileSkeleton = () => (
  <div className="space-y-5 animate-pulse" aria-label="Loading mentor profile">
    <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row gap-5">
      <div className="w-24 h-24 rounded-3xl bg-slate-200 dark:bg-slate-800 shrink-0" />
      <div className="flex-1 space-y-3">
        <div className="h-5 w-48 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-3 w-64 max-w-full rounded bg-slate-200 dark:bg-slate-800" />
        <div className="flex gap-2">{[1, 2, 3].map(i => <div key={i} className="h-6 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />)}</div>
      </div>
    </div>
    <div className="glass-panel rounded-3xl p-6 h-40" />
    <div className="grid sm:grid-cols-2 gap-4">{[1, 2].map(i => <div key={i} className="glass-panel rounded-3xl h-44" />)}</div>
  </div>
);

/**
 * The profile itself. Used by the student page and by the mentor's "Preview as student".
 *   profile   the response of GET /mentors/:userId/public
 *   options   response of the existing booking options endpoint (null while loading / in preview)
 *   onBook    () => void; omitted in preview, which renders the buttons disabled
 */
export const PublicProfileBody = ({ profile, options, onBook, preview = false }) => {
  const [showAll, setShowAll] = useState(false);
  const name = fullName(profile);
  const headline = profile.designation || profile.qualification || '';
  const cats = useMemo(() => profile.categories || [], [profile.categories]);
  const shown = showAll ? cats : cats.slice(0, 6);
  const grouped = useMemo(() => {
    const m = new Map();
    cats.forEach(c => m.set(c.groupLabel, [...(m.get(c.groupLabel) || []), c]));
    return [...m.entries()];
  }, [cats]);

  const bookable = preview ? false : Boolean(options?.bookable);
  const bookLabel = preview ? 'Book now' : options == null ? 'Checking…' : bookable ? 'Book now' : 'Not accepting bookings yet';

  return (
    <div className="space-y-5">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-panel rounded-3xl p-5 sm:p-8 border border-slate-200/90 dark:border-purple-500/20 bg-gradient-to-r from-purple-100/80 via-indigo-50/70 to-purple-50/60 dark:from-[#111A3A]/90 dark:via-[#192452]/70 dark:to-[#251754]/80"
      >
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 text-center sm:text-left">
          <img src={avatarOf(name, profile.profilePhotoUrl)} alt={name} className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover ring-4 ring-purple-500/25 shadow-lg shrink-0" />
          <div className="min-w-0 flex-1 space-y-2.5">
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">{name}</h1>
                {profile.verified && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300">
                    <BadgeCheck className="w-3.5 h-3.5" /> Verified mentor
                  </span>
                )}
              </div>
              {(headline || profile.organization) && (
                <p className="text-xs sm:text-sm text-purple-700 dark:text-purple-300 font-semibold mt-0.5">
                  {[headline, profile.organization].filter(Boolean).join(' · ')}
                </p>
              )}
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-x-4 gap-y-1 flex-wrap text-[11px] text-slate-600 dark:text-slate-400 font-medium">
              <span className="flex items-center gap-1 text-amber-500 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-500" /> {profile.rating || 'New'}
                {profile.reviewCount > 0 && <span className="text-slate-500 font-medium">({profile.reviewCount})</span>}
              </span>
              {profile.experienceYears > 0 && (
                <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" /> {profile.experienceYears} yrs experience</span>
              )}
              {profile.languages?.length > 0 && (
                <span className="flex items-center gap-1"><Globe2 className="w-3.5 h-3.5" /> {profile.languages.join(', ')}</span>
              )}
            </div>

            {cats.length > 0 && (
              <div className="flex flex-wrap justify-center sm:justify-start gap-1.5">
                {shown.map(c => (
                  <span key={c.key} className="px-2.5 py-1 rounded-full bg-purple-100 dark:bg-purple-500/20 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-500/30 text-[11px] font-semibold">
                    {c.label}
                  </span>
                ))}
                {cats.length > 6 && (
                  <button type="button" onClick={() => setShowAll(s => !s)} className="px-2.5 py-1 text-[11px] font-bold text-purple-700 dark:text-purple-300">
                    {showAll ? 'Show less' : `+${cats.length - 6} more`}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <Section title="About the mentor">
        {profile.bio ? (
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">{profile.bio}</p>
        ) : (
          <p className="text-xs text-slate-500">This mentor has not added an introduction yet.</p>
        )}
        {profile.qualification && profile.designation && (
          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-400"><GraduationCap className="w-3.5 h-3.5" /> {profile.qualification}</p>
        )}
      </Section>

      {grouped.length > 0 && (
        <Section title="Areas of expertise">
          <div className="space-y-4">
            {grouped.map(([group, items]) => (
              <div key={group}>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">{group}</p>
                <div className="flex flex-wrap gap-1.5">
                  {items.map(c => (
                    <span key={c.key} className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-[11px] font-semibold">{c.label}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {profile.experiences?.length > 0 && (
        <Section title="Experience">
          <ol className="space-y-4">
            {profile.experiences.map((e, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-1 w-2 h-2 rounded-full bg-purple-500 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{[e.jobTitle, e.company].filter(Boolean).join(' · ')}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {monthYear(e.startDate)}{e.startDate ? ' – ' : ''}{e.isCurrent ? 'Present' : monthYear(e.endDate)}{e.employmentType ? ` · ${e.employmentType}` : ''}
                  </p>
                  {e.description && <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 whitespace-pre-line">{e.description}</p>}
                </div>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {profile.credentials?.length > 0 && (
        <Section title="Verified credentials">
          <ul className="space-y-2">
            {profile.credentials.map((c, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span><b className="text-slate-900 dark:text-white">{c.title}</b>{c.institution ? ` · ${c.institution}` : ''}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* 1-on-1 sessions: the existing paid-session options (durations + prices) */}
      {!preview && options?.durations?.length > 0 && (
        <Section title="Book a 1-on-1 session">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {options.durations.map(d => (
              <div key={d.durationMinutes} className="p-3 rounded-2xl bg-purple-50/80 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-500/20 text-center">
                <p className="text-xs font-bold text-slate-900 dark:text-white flex items-center justify-center gap-1"><Clock className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" /> {d.durationMinutes} min</p>
                <p className="text-sm font-black text-purple-700 dark:text-purple-300 mt-0.5">{rupees(d.price)}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section title="Mentorship offerings">
        {profile.offerings?.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profile.offerings.map(o => (
              <article key={o.id} className="flex flex-col p-4 sm:p-5 rounded-2xl bg-white/80 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-500/40 transition-colors">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{o.title}</h3>
                  <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300">{BILLING[o.billingType] || o.billingType}</span>
                </div>
                {(o.subject || o.program) && <p className="text-[11px] text-purple-700 dark:text-purple-300 font-semibold mt-0.5">{[o.program, o.subject, o.topic].filter(Boolean).join(' › ')}</p>}
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-4 whitespace-pre-line">{o.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {o.durationMinutes && <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"><Clock className="w-3 h-3" /> {o.durationMinutes} min</span>}
                  {o.sessionsPerPeriod && <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">{o.sessionsPerPeriod} sessions</span>}
                  {o.includes?.chat && <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Chat support</span>}
                  {o.includes?.taskTracking && <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Task tracking</span>}
                </div>
                <div className="flex items-center justify-between gap-3 mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800">
                  <p className="text-base font-black text-slate-900 dark:text-white">{money(o.price, o.currency)}</p>
                  <button
                    type="button"
                    disabled={!bookable}
                    onClick={onBook}
                    className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold shadow-md shadow-purple-600/30 flex items-center gap-1.5 min-h-[40px]"
                  >
                    <Video className="w-3.5 h-3.5" /> {bookLabel}
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500">No offerings are published yet.</p>
        )}
        {!preview && (
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-4">
            Booking opens the secure session checkout with this mentor selected; you pick a length, date and time there.
          </p>
        )}
      </Section>

      {!preview && (
        <div className="sm:hidden sticky bottom-2 z-10">
          <button
            type="button"
            disabled={!bookable}
            onClick={onBook}
            className="w-full py-3.5 rounded-2xl bg-purple-600 disabled:opacity-60 text-white text-sm font-bold shadow-xl shadow-purple-600/40 flex items-center justify-center gap-2"
          >
            <Video className="w-4 h-4" /> {bookLabel}
          </button>
        </div>
      )}
    </div>
  );
};

/** Student tab `mentor_profile`: loads the target mentor (set from the mentor list) and shows the public profile. */
export const MentorPublicProfileView = () => {
  const { setActiveTab } = useApp();
  const target = useMemo(() => getProfileTarget(), []);
  const [profile, setProfile] = useState(null);
  const [options, setOptions] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(Boolean(target.userId));

  useEffect(() => {
    if (!target.userId) return undefined;
    const c = new AbortController();
    setLoading(true);
    mentorProfileApi
      .getPublicProfile(target.userId, { signal: c.signal })
      .then(p => !c.signal.aborted && setProfile(p))
      .catch(err => {
        if (c.signal.aborted || err?.code === 'ERR_CANCELED') return;
        setError(err?.response?.status === 404 ? 'This mentor is not available.' : apiErrorMessage(err, 'Could not load this profile.'));
      })
      .finally(() => !c.signal.aborted && setLoading(false));
    // Whether the mentor can take bookings (Google connected + a price) is decided by the existing booking API.
    sessionsApi.getOptions(target.userId).then(o => !c.signal.aborted && setOptions(o || { bookable: false, durations: [] })).catch(() => !c.signal.aborted && setOptions({ bookable: false, durations: [] }));
    return () => c.abort();
  }, [target.userId]);

  const book = () => {
    setBookingTarget(
      toMentorCard({
        id: profile.id,
        firstName: profile.firstName,
        lastName: profile.lastName,
        profilePhotoUrl: profile.profilePhotoUrl,
        headline: profile.designation || profile.qualification,
        designation: profile.organization || '',
        bio: profile.bio,
        languages: profile.languages,
        experienceYears: profile.experienceYears,
        rating: profile.rating,
        reviewCount: profile.reviewCount,
        subjects: (profile.categories || []).map(c => c.label) }),
    );
    setActiveTab('mentorship');
  };

  return (
    <div className="space-y-5 pb-20 md:pb-8 max-w-5xl">
      <button type="button" onClick={() => setActiveTab('mentorship')} className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 dark:text-purple-300 hover:text-purple-900 dark:hover:text-white">
        <ArrowLeft className="w-4 h-4" /> Back to mentors
      </button>

      {!target.userId && <div className="glass-panel rounded-3xl p-8 text-center text-xs text-slate-500">Pick a mentor from the Mentorship page to see their profile.</div>}
      {loading && <ProfileSkeleton />}
      {error && !loading && <div className="glass-panel rounded-3xl p-8 text-center text-xs text-rose-600 dark:text-rose-400">{error}</div>}
      {profile && !loading && <PublicProfileBody profile={profile} options={options} onBook={book} />}
    </div>
  );
};
