import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Sparkles, RefreshCw, Copy, Check, Bookmark, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { toLocalISODate } from '../utils/dateUtils';
export const UPSC_QUOTES = [
  {
    id: 'quote-1',
    quote: 'Arise, awake, and stop not till the goal is reached.',
    author: 'Swami Vivekananda',
    roleOrContext: 'Youth Icon & Philosopher',
    tag: 'Mental Resilience',
    reflectionNote:
      'When burnout strikes in mock tests, remember that perseverance transforms regular preparation into rank-securing mastery.'
  },
  {
    id: 'quote-2',
    quote: 'Cultivation of mind should be the ultimate aim of human existence.',
    author: 'Dr. B.R. Ambedkar',
    roleOrContext: 'Father of Indian Constitution',
    tag: 'Constitutional Spirit',
    reflectionNote:
      'Critical for GS2 and Essay. The UPSC journey is not merely memorization, but cultivating judicial and ethical reasoning.'
  },
  {
    id: 'quote-3',
    quote: 'Dream is not that which you see while sleeping, it is something that does not let you sleep.',
    author: 'Dr. A.P.J. Abdul Kalam',
    roleOrContext: '11th President of India & Scientist',
    tag: 'LBSNAA Spirit',
    reflectionNote:
      'Wake up with purpose for today’s syllabus goals. Every revision hour brings you closer to Mussoorie.'
  },
  {
    id: 'quote-4',
    quote:
      'Manpower without unity is not a strength unless it is harmonized and united properly, then it becomes a spiritual power.',
    author: 'Sardar Vallabhbhai Patel',
    roleOrContext: 'Patron Saint of India’s Civil Servants',
    tag: 'LBSNAA Spirit',
    reflectionNote:
      'Patel envisioned the Civil Services as the Steel Frame of India. Anchor your daily study in public service commitment.'
  },
  {
    id: 'quote-5',
    quote: 'You have a right to perform your prescribed duty, but you are not entitled to the fruits of action.',
    author: 'Bhagavad Gita (Chapter 2, Verse 47)',
    roleOrContext: 'Core Philosophical Text (Nishkama Karma)',
    tag: 'Ethics & GS4',
    reflectionNote:
      'Crucial for GS4 Ethics. Detach yourself from fear of Prelims results; pour 100% devotion into today’s daily schedule.'
  },
  {
    id: 'quote-6',
    quote: 'You cannot cross the sea merely by standing and staring at the water.',
    author: 'Rabindranath Tagore',
    roleOrContext: 'Nobel Laureate & Polymath',
    tag: 'Discipline',
    reflectionNote:
      'Planning without execution is illusion. Close the planner tabs and begin your first 25-minute Pomodoro block now.'
  },
  {
    id: 'quote-7',
    quote: 'Discipline is choosing between what you want now and what you want most.',
    author: 'Abraham Lincoln',
    roleOrContext: 'Statesman & Leader',
    tag: 'Discipline',
    reflectionNote:
      'Resist cheap digital dopamine today. The IAS cadre badge requires saying no to temporary distractions.'
  },
  {
    id: 'quote-8',
    quote:
      'One individual may die for an idea, but that idea will, after his death, incarnate itself in a thousand lives.',
    author: 'Netaji Subhash Chandra Bose',
    roleOrContext: 'ICS Rank 4 & Freedom Fighter',
    tag: 'Essay Insight',
    reflectionNote:
      'A powerful opening hook for Essays on leadership, national sacrifice, and public institutional integrity.'
  },
  {
    id: 'quote-9',
    quote: 'In the middle of difficulty lies opportunity.',
    author: 'Albert Einstein',
    roleOrContext: 'Theoretical Physicist',
    tag: 'Mental Resilience',
    reflectionNote:
      'A low mock score is not a verdict—it is an exact diagnostic map of topics requiring focused revision.'
  },
  {
    id: 'quote-10',
    quote: 'The future depends on what you do today.',
    author: 'Mahatma Gandhi',
    roleOrContext: 'Father of the Nation',
    tag: 'Discipline',
    reflectionNote:
      'Today’s newspaper analysis and answer writing session is creating your rank in next year’s gazette.'
  },
  {
    id: 'quote-11',
    quote: 'Sheelam Param Bhushanam (Character is the highest virtue).',
    author: 'LBSNAA Academy Motto',
    roleOrContext: 'National Academy of Administration, Mussoorie',
    tag: 'Ethics & GS4',
    reflectionNote:
      'UPSC does not just evaluate knowledge; it seeks candidates with unbreakable ethical backbone and empathy.'
  },
  {
    id: 'quote-12',
    quote: 'At dawn, when you have trouble getting out of bed, tell yourself: I have to go to work as a human being.',
    author: 'Marcus Aurelius',
    roleOrContext: 'Stoic Philosopher & Roman Emperor',
    tag: 'Discipline',
    reflectionNote:
      'Discipline is waking up when the alarm rings, regardless of the weather or fatigue. Duty before mood.'
  }
];
export const DailyQuoteWidget = ({ className = '' }) => {
  const { selectedDate, addNotification } = useApp();
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [shuffleOffset, setShuffleOffset] = useState(0);
  // Derive daily quote deterministically from the current date so it updates every day
  const dailyQuote = useMemo(() => {
    // Generate numeric seed from date string YYYY-MM-DD
    const dateStr = selectedDate || toLocalISODate();
    let hash = 0;
    for (let i = 0; i < dateStr.length; i++) {
      hash = (hash << 5) - hash + dateStr.charCodeAt(i);
      hash |= 0;
    }
    const baseIndex = Math.abs(hash) % UPSC_QUOTES.length;
    const finalIndex = (baseIndex + shuffleOffset) % UPSC_QUOTES.length;
    return UPSC_QUOTES[finalIndex];
  }, [selectedDate, shuffleOffset]);
  const handleCopyQuote = () => {
    const textToCopy = `"${dailyQuote.quote}" — ${dailyQuote.author} (${dailyQuote.roleOrContext})`;
    navigator.clipboard?.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const handleBookmark = () => {
    setBookmarked(!bookmarked);
    if (!bookmarked) {
      addNotification({
        title: 'Quote Saved to Study Notes',
        message: `Saved "${dailyQuote.author}" quote for your GS4 & Essay repository.`,
        type: 'system',
        timestamp: 'Just now',
        read: false
      });
    }
  };
  const handleNextQuote = () => {
    setShuffleOffset(prev => prev + 1);
  };
  // Formatted date string
  const displayDate = useMemo(() => {
    try {
      const d = selectedDate ? new Date(selectedDate) : new Date();
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', weekday: 'short' });
    } catch {
      return 'Today';
    }
  }, [selectedDate]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`relative overflow-hidden glass-panel rounded-3xl p-5 sm:p-6 border border-purple-200/90 dark:border-purple-500/20 bg-gradient-to-r from-amber-50/60 via-purple-50/50 to-indigo-50/60 dark:from-purple-950/30 dark:via-slate-900/40 dark:to-indigo-950/30 shadow-md ${className}`}
    >
      {/* Decorative background watermark quote glyph */}
      <div className="absolute -top-3 -right-2 text-purple-200/35 dark:text-purple-500/10 pointer-events-none select-none">
        <Quote className="w-24 h-24 sm:w-28 sm:h-28 rotate-12" />
      </div>

      <div className="relative z-10">
        {/* Top bar: Badge, Date & Controls */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-500/30 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500 fill-amber-500" />
              <span>Daily Aspirant Wisdom</span>
            </span>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{displayDate}</span>
            <span className="hidden sm:inline-block text-[10px] font-semibold px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-300/60 dark:border-amber-500/30">
              {dailyQuote.tag}
            </span>
          </div>

          {/* Quick Actions: Shuffle / Copy / Bookmark */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={handleNextQuote}
              className="p-1.5 sm:px-2 sm:py-1 rounded-xl text-slate-600 dark:text-slate-400 hover:text-purple-700 dark:hover:text-purple-300 hover:bg-white/80 dark:hover:bg-slate-800/60 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 text-xs font-medium transition-all flex items-center gap-1"
              title="View another inspiring UPSC quote"
              aria-label="Next Quote"
            >
              <RefreshCw className="w-3.5 h-3.5 transition-transform hover:rotate-180" />
              <span className="hidden md:inline text-[11px]">Next Quote</span>
            </button>

            <button
              onClick={handleCopyQuote}
              className="p-1.5 rounded-xl text-slate-600 dark:text-slate-400 hover:text-purple-700 dark:hover:text-purple-300 hover:bg-white/80 dark:hover:bg-slate-800/60 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all"
              title="Copy quote for Essay/GS4 notes"
              aria-label="Copy quote"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              onClick={handleBookmark}
              className={`p-1.5 rounded-xl border transition-all ${
                bookmarked
                  ? 'bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-500/40'
                  : 'text-slate-600 dark:text-slate-400 hover:text-purple-700 dark:hover:text-purple-300 hover:bg-white/80 dark:hover:bg-slate-800/60 border-transparent hover:border-slate-200 dark:hover:border-slate-700'
              }`}
              title="Bookmark in study notebook"
              aria-label="Bookmark quote"
            >
              <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Animated Quote Body */}
        <AnimatePresence mode="wait">
          <motion.div
            key={dailyQuote.id + shuffleOffset}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            transition={{ duration: 0.24 }}
            className="space-y-2"
          >
            <blockquote className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug tracking-normal">
              "{dailyQuote.quote}"
            </blockquote>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-t border-slate-200/60 dark:border-purple-500/15">
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-bold text-purple-700 dark:text-purple-300">
                  — {dailyQuote.author}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  · {dailyQuote.roleOrContext}
                </span>
              </div>

              <div className="text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1.5 font-medium italic">
                <BookOpen className="w-3 h-3 text-purple-600 dark:text-purple-400 shrink-0" />
                <span className="line-clamp-1">{dailyQuote.reflectionNote}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
