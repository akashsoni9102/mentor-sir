import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Clock,
  RotateCcw,
  CircleDashed,
  ChevronDown,
  ChevronUp,
  Target,
  BarChart3,
  Compass,
  LayoutGrid,
  Filter,
  ArrowUpDown,
  Award,
  Zap,
  TrendingUp,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { triggerTaskCompletedConfetti, triggerMilestoneCelebrationConfetti } from '../utils/confetti';
const CATEGORY_DEFINITIONS = [
  {
    id: 'prelims_gs',
    name: 'Prelims GS Paper I',
    shortLabel: 'Prelims GS I',
    paper: 'Paper I (200 Marks)',
    color: '#8257F5', // Purple / Violet
    glowColor: 'rgba(130, 87, 245, 0.4)',
    accentBg: 'from-purple-500/20 to-indigo-500/10',
    icon: '🏛️',
    description: 'Indian Polity, Modern History, Geography, Environment, Ecology & General Science.'
  },
  {
    id: 'csat',
    name: 'CSAT Paper II',
    shortLabel: 'CSAT Paper II',
    paper: 'Qualifying (33% Min)',
    color: '#0284C7', // Sky Blue
    glowColor: 'rgba(2, 132, 199, 0.4)',
    accentBg: 'from-sky-500/20 to-cyan-500/10',
    icon: '🧮',
    description: 'Reading Comprehension, Logical Reasoning, Analytical Ability & Quantitative Aptitude.'
  },
  {
    id: 'mains_gs1',
    name: 'Mains GS Paper I',
    shortLabel: 'Mains GS 1',
    paper: 'Paper II (250 Marks)',
    color: '#E11D48', // Rose / Red
    glowColor: 'rgba(225, 29, 72, 0.4)',
    accentBg: 'from-rose-500/20 to-pink-500/10',
    icon: '🏺',
    description: 'Indian Heritage & Culture, History of the World & Society, Physical Geography.'
  },
  {
    id: 'mains_gs2',
    name: 'Mains GS Paper II',
    shortLabel: 'Mains GS 2',
    paper: 'Paper III (250 Marks)',
    color: '#2563EB', // Blue
    glowColor: 'rgba(37, 99, 235, 0.4)',
    accentBg: 'from-blue-500/20 to-indigo-500/10',
    icon: '⚖️',
    description: 'Governance, Constitution, Polity, Social Justice & International Relations.'
  },
  {
    id: 'mains_gs3',
    name: 'Mains GS Paper III',
    shortLabel: 'Mains GS 3',
    paper: 'Paper IV (250 Marks)',
    color: '#059669', // Emerald
    glowColor: 'rgba(5, 150, 105, 0.4)',
    accentBg: 'from-emerald-500/20 to-teal-500/10',
    icon: '🌱',
    description: 'Technology, Economic Development, Biodiversity, Environment, Security & Disaster Mgmt.'
  },
  {
    id: 'mains_gs4',
    name: 'Mains GS Paper IV',
    shortLabel: 'GS 4 (Ethics)',
    paper: 'Paper V (250 Marks)',
    color: '#D97706', // Amber
    glowColor: 'rgba(217, 119, 6, 0.4)',
    accentBg: 'from-amber-500/20 to-orange-500/10',
    icon: '💡',
    description: 'Ethics, Integrity & Aptitude, Human Values, Emotional Intelligence & Case Studies.'
  },
  {
    id: 'optional_subject',
    name: 'Optional Subject',
    shortLabel: 'Optional (Paper 1 & 2)',
    paper: 'Paper VI & VII (500 Marks)',
    color: '#9333EA', // Violet / Purple
    glowColor: 'rgba(147, 51, 234, 0.4)',
    accentBg: 'from-purple-600/20 to-violet-500/10',
    icon: '📚',
    description: 'Subject of Specialization (PSIR, Geography, Sociology, Public Admin, etc.).'
  },
  {
    id: 'current_affairs',
    name: 'Current Affairs & Editorials',
    shortLabel: 'Current Affairs',
    paper: 'Cross-Paper Integration',
    color: '#0D9488', // Teal
    glowColor: 'rgba(13, 148, 136, 0.4)',
    accentBg: 'from-teal-500/20 to-emerald-500/10',
    icon: '📰',
    description: 'The Hindu & Express Editorials, PIB Digest, Government Schemes & Supreme Court Verdicts.'
  },
  {
    id: 'essay',
    name: 'Essay Paper',
    shortLabel: 'UPSC Essay',
    paper: 'Paper I (250 Marks)',
    color: '#4F46E5', // Indigo
    glowColor: 'rgba(79, 70, 229, 0.4)',
    accentBg: 'from-indigo-500/20 to-violet-500/10',
    icon: '✍️',
    description: 'Philosophical Quotations, Socio-Economic Frameworks & Abstract Thematic Synthesis.'
  }
];
const TARGET_BENCHMARK = 75; // Standard 75% target benchmark for UPSC CSE preparation readiness
export const SyllabusProgressTracker = ({ onCategorySelect, selectedCategoryFromParent }) => {
  const { syllabus, updateTopicStatus } = useApp();
  const [viewMode, setViewMode] = useState('cards');
  const [stageFilter, setStageFilter] = useState('all');
  const [sortOption, setSortOption] = useState('exam');
  const [expandedCategoryId, setExpandedCategoryId] = useState(null);
  const [hoveredCategoryId, setHoveredCategoryId] = useState(null);
  // Compute category statistics dynamically from syllabus
  const categoryStats = useMemo(() => {
    return CATEGORY_DEFINITIONS.map(cat => {
      const catTopics = syllabus.filter(t => t.category === cat.id);
      const totalCount = catTopics.length;
      const completedCount = catTopics.filter(t => t.status === 'completed').length;
      const inProgressCount = catTopics.filter(t => t.status === 'in_progress').length;
      const needsRevisionCount = catTopics.filter(t => t.status === 'needs_revision').length;
      const notStartedCount = catTopics.filter(t => t.status === 'not_started').length;
      const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
      const totalSubtopics = catTopics.reduce((acc, t) => acc + (t.subtopics?.length || 0), 0);
      const criticalCount = catTopics.filter(t => t.importanceWeight === 'critical').length;
      return {
        ...cat,
        topics: catTopics,
        totalCount,
        completedCount,
        inProgressCount,
        needsRevisionCount,
        notStartedCount,
        percentage,
        totalSubtopics,
        criticalCount,
        isOnTrack: percentage >= 60,
        benchmarkDelta: percentage - TARGET_BENCHMARK
      };
    });
  }, [syllabus]);
  // Overall stats
  const totalTopicsOverall = syllabus.length;
  const completedTopicsOverall = syllabus.filter(s => s.status === 'completed').length;
  const inProgressTopicsOverall = syllabus.filter(s => s.status === 'in_progress').length;
  const needsRevisionTopicsOverall = syllabus.filter(s => s.status === 'needs_revision').length;
  const overallPercentage =
    totalTopicsOverall > 0 ? Math.round((completedTopicsOverall / totalTopicsOverall) * 100) : 0;
  const categoriesOnTrack = categoryStats.filter(c => c.totalCount > 0 && c.isOnTrack).length;
  const activeCategoriesCount = categoryStats.filter(c => c.totalCount > 0).length;
  // Filter and Sort categoryStats
  const filteredCategories = useMemo(() => {
    let result = [...categoryStats];
    // Stage filter
    if (stageFilter === 'prelims') {
      result = result.filter(c => c.id === 'prelims_gs' || c.id === 'csat');
    } else if (stageFilter === 'mains') {
      result = result.filter(c => ['mains_gs1', 'mains_gs2', 'mains_gs3', 'mains_gs4'].includes(c.id));
    } else if (stageFilter === 'optional_essay') {
      result = result.filter(c => c.id === 'optional_subject' || c.id === 'essay');
    } else if (stageFilter === 'needs_attention') {
      result = result.filter(c => c.totalCount > 0 && (c.percentage < 60 || c.needsRevisionCount > 0));
    }
    // Sort
    if (sortOption === 'completion_desc') {
      result.sort((a, b) => b.percentage - a.percentage);
    } else if (sortOption === 'completion_asc') {
      result.sort((a, b) => a.percentage - b.percentage);
    } else if (sortOption === 'topics_desc') {
      result.sort((a, b) => b.totalCount - a.totalCount);
    }
    return result;
  }, [categoryStats, stageFilter, sortOption]);
  // Handle cycle or toggle topic status
  const handleToggleTopicStatus = (e, topic) => {
    e.stopPropagation();
    let nextStatus;
    if (topic.status === 'not_started') nextStatus = 'in_progress';
    else if (topic.status === 'in_progress') {
      nextStatus = 'completed';
      triggerTaskCompletedConfetti(e);
      // Check if this makes the category 100%
      const catTopics = syllabus.filter(t => t.category === topic.category);
      const remainingUncompleted = catTopics.filter(t => t.id !== topic.id && t.status !== 'completed');
      if (remainingUncompleted.length === 0) {
        triggerMilestoneCelebrationConfetti();
      }
    } else if (topic.status === 'completed') nextStatus = 'needs_revision';
    else nextStatus = 'not_started';
    updateTopicStatus(topic.id, nextStatus);
  };
  const handleCategoryCardClick = catId => {
    if (expandedCategoryId === catId) {
      setExpandedCategoryId(null);
    } else {
      setExpandedCategoryId(catId);
    }
    if (onCategorySelect) {
      onCategorySelect(catId);
    }
  };
  return (
    <div className="space-y-6">
      {/* Main Glassmorphic Visual Progress Hub */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="glass-panel rounded-2xl sm:rounded-3xl p-3.5 xs:p-4 sm:p-6 md:p-8 border border-purple-200/80 dark:border-purple-500/20 bg-gradient-to-br from-white/85 via-white/70 to-purple-50/50 dark:from-[#0d1226]/90 dark:via-[#111836]/80 dark:to-[#170e30]/75 shadow-xl relative overflow-hidden backdrop-blur-xl"
      >
        {/* Ambient atmospheric glows */}
        <div className="absolute -top-24 -right-24 w-64 h-64 sm:w-96 sm:h-96 bg-purple-500/10 dark:bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 sm:w-80 sm:h-80 bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6 pb-5 sm:pb-6 border-b border-slate-200/80 dark:border-purple-500/15">
          {/* Header Title & Subtitle */}
          <div className="space-y-1.5 sm:space-y-2 max-w-xl">
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 shrink-0" />
                <span>UPSC CSE Syllabus Category Matrix</span>
              </span>
              <span className="text-slate-300 dark:text-slate-700 hidden xs:inline">·</span>
              <span className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                <Target className="w-3 h-3 text-emerald-500 shrink-0" />
                <span>75% Target Cutoff Benchmark</span>
              </span>
            </div>

            <h2 className="text-xl xs:text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Syllabus Coverage & Subject Mapping
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Track multi-dimensional progress across Prelims GS I, CSAT, Mains GS 1-4, Ethics, and Optional. Monitor
              completion velocity and prevent retention decay before the exam.
            </p>
          </div>

          {/* Master Circular Gauge & Macro Metrics */}
          <div className="flex flex-col xs:flex-row sm:flex-row items-center justify-center sm:justify-start gap-4 sm:gap-6 bg-white/70 dark:bg-slate-900/60 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl border border-purple-200/70 dark:border-purple-500/20 shadow-sm shrink-0 w-full lg:w-auto">
            {/* Master Animated Radial Arc */}
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 flex items-center justify-center shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="master_gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#A855F7" />
                    <stop offset="50%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                  <filter id="master_glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="0" stdDeviation="2.5" floodColor="#8B5CF6" floodOpacity="0.45" />
                  </filter>
                </defs>
                {/* Track */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-slate-200 dark:text-purple-900/40"
                />
                {/* Animated fill */}
                <motion.circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="url(#master_gradient)"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 40}
                  initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - overallPercentage / 100) }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  strokeLinecap="round"
                  filter="url(#master_glow)"
                />
              </svg>
              {/* Inner Percentage */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <motion.span
                  key={overallPercentage}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight"
                >
                  {overallPercentage}%
                </motion.span>
                <span className="text-[9px] sm:text-[10px] font-bold text-purple-700 dark:text-purple-300 uppercase tracking-wider">
                  Total
                </span>
              </div>
            </div>

            {/* Micro Breakdown Metrics */}
            <div className="space-y-1 sm:space-y-1.5 w-full xs:w-auto min-w-0 sm:min-w-[130px] flex-1 sm:flex-initial">
              <div className="flex items-center justify-between text-[11px] sm:text-xs">
                <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Completed</span>
                </span>
                <span className="font-bold text-slate-900 dark:text-white ml-2">
                  {completedTopicsOverall} <span className="text-slate-400 font-normal">/ {totalTopicsOverall}</span>
                </span>
              </div>

              <div className="flex items-center justify-between text-[11px] sm:text-xs">
                <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span>In Progress</span>
                </span>
                <span className="font-bold text-slate-900 dark:text-white ml-2">{inProgressTopicsOverall}</span>
              </div>

              <div className="flex items-center justify-between text-[11px] sm:text-xs">
                <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>Needs Rev</span>
                </span>
                <span className="font-bold text-amber-600 dark:text-amber-400 ml-2">{needsRevisionTopicsOverall}</span>
              </div>

              <div className="pt-1 sm:pt-1.5 border-t border-slate-200/80 dark:border-purple-500/15 flex items-center justify-between text-[10px] sm:text-[11px]">
                <span className="text-slate-500 dark:text-slate-400">On-Track</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400 ml-2">
                  {categoriesOnTrack}/{activeCategoriesCount} Papers
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Controls Bar: View Modes, Stage Filters & Sorting */}
        <div className="relative z-10 pt-4 sm:pt-5 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
          {/* Segmented View Mode Switcher */}
          <div className="flex items-center gap-1 p-1 bg-slate-100/90 dark:bg-slate-900/70 rounded-xl border border-slate-200/90 dark:border-purple-500/20 w-full sm:w-auto justify-between sm:justify-start overflow-x-auto no-scrollbar">
            <button
              onClick={() => setViewMode('cards')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                viewMode === 'cards'
                  ? 'bg-purple-600 text-white shadow-sm shadow-purple-600/30'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Category </span>
              <span>Cards</span>
            </button>

            <button
              onClick={() => setViewMode('orbit')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                viewMode === 'orbit'
                  ? 'bg-purple-600 text-white shadow-sm shadow-purple-600/30'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Concentric </span>
              <span>Orbits</span>
            </button>

            <button
              onClick={() => setViewMode('bars')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                viewMode === 'bars'
                  ? 'bg-purple-600 text-white shadow-sm shadow-purple-600/30'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Benchmark </span>
              <span>Bars</span>
            </button>
          </div>

          {/* Filters & Sorting */}
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-between sm:justify-start gap-2 w-full md:w-auto">
            {/* Stage Filter */}
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full pb-0.5 sm:pb-0 shrink min-w-0 flex-nowrap scroll-smooth">
              <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-slate-400 mr-1 flex items-center gap-1 shrink-0">
                <Filter className="w-3 h-3" />
                <span className="hidden xs:inline">Filter:</span>
              </span>
              {[
                { id: 'all', label: 'All' },
                { id: 'prelims', label: 'Prelims' },
                { id: 'mains', label: 'Mains GS' },
                { id: 'optional_essay', label: 'Optional & Essay' },
                { id: 'needs_attention', label: 'Attention Needed' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setStageFilter(tab.id)}
                  className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 ${
                    stageFilter === tab.id
                      ? 'bg-purple-100 dark:bg-purple-500/25 text-purple-700 dark:text-purple-300 font-bold border border-purple-300 dark:border-purple-500/30'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-50 dark:bg-slate-900/40'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-900/50 px-2 sm:px-2.5 py-1 rounded-lg border border-slate-200/80 dark:border-slate-800 text-[11px] sm:text-xs shrink-0 ml-auto md:ml-0">
              <ArrowUpDown className="w-3 h-3 text-slate-400 shrink-0" />
              <select
                value={sortOption}
                onChange={e => setSortOption(e.target.value)}
                className="bg-transparent text-slate-700 dark:text-slate-300 text-[11px] sm:text-xs font-medium focus:outline-none cursor-pointer max-w-[130px] xs:max-w-none truncate"
                aria-label="Sort syllabus categories"
              >
                <option value="exam">Order: UPSC Sequence</option>
                <option value="completion_desc">Completion: High to Low</option>
                <option value="completion_asc">Completion: Low to High</option>
                <option value="topics_desc">Topic Count: Most to Least</option>
              </select>
            </div>
          </div>
        </div>
      </motion.div>

      {/* VIEW 1: INTERACTIVE CARDS MATRIX */}
      {viewMode === 'cards' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat, idx) => {
              const isExpanded = expandedCategoryId === cat.id;
              const isSelected = selectedCategoryFromParent === cat.id;
              return (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, delay: idx * 0.03 }}
                  className={`glass-panel rounded-2xl p-4 sm:p-5 border transition-all duration-200 flex flex-col justify-between relative group ${
                    isSelected
                      ? 'border-purple-500 shadow-lg shadow-purple-500/15 ring-2 ring-purple-500/30'
                      : 'border-slate-200/90 dark:border-purple-500/15 hover:border-purple-400 dark:hover:border-purple-500/40 hover:shadow-md'
                  }`}
                  style={{
                    boxShadow: isExpanded ? `0 10px 30px -10px ${cat.glowColor}` : undefined
                  }}
                >
                  {/* Card Top Row: Icon, Paper Title, and Mini Radial Meter */}
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800/80 flex items-center justify-center text-lg shadow-inner shrink-0">
                          {cat.icon}
                        </span>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                              {cat.name}
                            </h3>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">{cat.paper}</p>
                        </div>
                      </div>

                      {/* Circular Gauge Ring */}
                      <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                          <circle
                            cx="18"
                            cy="18"
                            r="15"
                            stroke="currentColor"
                            strokeWidth="3.2"
                            fill="transparent"
                            className="text-slate-200 dark:text-slate-800"
                          />
                          <motion.circle
                            cx="18"
                            cy="18"
                            r="15"
                            stroke={cat.color}
                            strokeWidth="3.2"
                            fill="transparent"
                            strokeDasharray={2 * Math.PI * 15}
                            initial={{ strokeDashoffset: 2 * Math.PI * 15 }}
                            animate={{ strokeDashoffset: 2 * Math.PI * 15 * (1 - cat.percentage / 100) }}
                            transition={{ duration: 0.9, ease: 'easeOut' }}
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute text-[11px] font-black text-slate-900 dark:text-white">
                          {cat.percentage}%
                        </span>
                      </div>
                    </div>

                    {/* Brief description */}
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-3 leading-relaxed">
                      {cat.description}
                    </p>

                    {/* Multi-Segmented Progress Bar */}
                    <div className="space-y-1.5 mb-3">
                      <div className="w-full h-2 bg-slate-100 dark:bg-slate-800/80 rounded-full overflow-hidden flex">
                        {cat.totalCount > 0 ? (
                          <>
                            <motion.div
                              className="h-full bg-emerald-500"
                              initial={{ width: 0 }}
                              animate={{ width: `${(cat.completedCount / cat.totalCount) * 100}%` }}
                              transition={{ duration: 0.6 }}
                              title={`${cat.completedCount} Completed`}
                            />
                            <motion.div
                              className="h-full bg-sky-500"
                              initial={{ width: 0 }}
                              animate={{ width: `${(cat.inProgressCount / cat.totalCount) * 100}%` }}
                              transition={{ duration: 0.6 }}
                              title={`${cat.inProgressCount} In Progress`}
                            />
                            <motion.div
                              className="h-full bg-amber-500"
                              initial={{ width: 0 }}
                              animate={{ width: `${(cat.needsRevisionCount / cat.totalCount) * 100}%` }}
                              transition={{ duration: 0.6 }}
                              title={`${cat.needsRevisionCount} Needs Revision`}
                            />
                          </>
                        ) : (
                          <div className="w-full h-full bg-slate-200 dark:bg-slate-800" />
                        )}
                      </div>

                      {/* Micro Legend */}
                      <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                        <span className="text-emerald-600 dark:text-emerald-400">{cat.completedCount} Done</span>
                        <span>·</span>
                        <span className="text-sky-600 dark:text-sky-400">{cat.inProgressCount} Active</span>
                        <span>·</span>
                        <span className="text-amber-600 dark:text-amber-400">{cat.needsRevisionCount} Revise</span>
                        <span>·</span>
                        <span className="text-slate-400">{cat.notStartedCount} Unstarted</span>
                      </div>
                    </div>

                    {/* Meta stats tags */}
                    <div className="flex items-center justify-between text-[11px] pt-2 border-t border-slate-100 dark:border-purple-500/10 text-slate-500 dark:text-slate-400">
                      <span>
                        {cat.totalCount} core topics ({cat.totalSubtopics} micro-themes)
                      </span>
                      {cat.criticalCount > 0 && (
                        <span className="text-rose-600 dark:text-rose-400 font-semibold flex items-center gap-1">
                          <Zap className="w-3 h-3" />
                          {cat.criticalCount} High Yield
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Expand / Collapse Topics Drawer Button */}
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-purple-500/10 flex items-center justify-between">
                    <button
                      onClick={() => handleCategoryCardClick(cat.id)}
                      className="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 flex items-center gap-1 transition-colors"
                      aria-expanded={isExpanded}
                    >
                      <span>{isExpanded ? 'Hide Topic Details' : `Inspect Topics (${cat.totalCount})`}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        cat.percentage >= TARGET_BENCHMARK
                          ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                          : cat.percentage >= 50
                            ? 'bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300'
                            : 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {cat.percentage >= TARGET_BENCHMARK ? '🎯 Benchmark Met' : `${cat.percentage}% of 75% Target`}
                    </span>
                  </div>

                  {/* Expandable Topic Details Accordion */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden mt-3 pt-3 border-t border-slate-200/80 dark:border-purple-500/20 space-y-2.5"
                      >
                        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                          <span>Topic Syllabus Coverage</span>
                          <span className="text-[10px] text-slate-400">Click icon to cycle status</span>
                        </div>

                        {cat.topics.length === 0 ? (
                          <p className="text-xs text-slate-400 py-2 text-center italic">
                            No custom topics added in this paper yet.
                          </p>
                        ) : (
                          <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1 no-scrollbar">
                            {cat.topics.map(topic => (
                              <div
                                key={topic.id}
                                className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-purple-500/10 flex items-center justify-between gap-2 hover:bg-slate-100 dark:hover:bg-slate-900/80 transition-colors"
                              >
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                                      {topic.title}
                                    </span>
                                    {topic.importanceWeight === 'critical' && (
                                      <span className="text-[9px] text-rose-600 dark:text-rose-400 font-bold shrink-0">
                                        ★ Critical
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                                    <span>{topic.subject}</span>
                                    <span>·</span>
                                    <span>{topic.subtopics?.length || 0} subtopics</span>
                                    {topic.revisionCount > 0 && (
                                      <>
                                        <span>·</span>
                                        <span className="text-purple-600 dark:text-purple-400">
                                          {topic.revisionCount}x rev
                                        </span>
                                      </>
                                    )}
                                  </div>
                                </div>

                                {/* Status Cycle Button */}
                                <button
                                  onClick={e => handleToggleTopicStatus(e, topic)}
                                  className={`px-2 py-1 rounded-lg text-[10px] font-bold shrink-0 flex items-center gap-1 transition-all ${
                                    topic.status === 'completed'
                                      ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200'
                                      : topic.status === 'in_progress'
                                        ? 'bg-sky-100 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300 hover:bg-sky-200'
                                        : topic.status === 'needs_revision'
                                          ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 hover:bg-amber-200'
                                          : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-300'
                                  }`}
                                  title="Click to cycle status: Not Started → Active → Completed → Needs Revision"
                                >
                                  {topic.status === 'completed' && (
                                    <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                                  )}
                                  {topic.status === 'in_progress' && (
                                    <Clock className="w-3 h-3 text-sky-600 dark:text-sky-400" />
                                  )}
                                  {topic.status === 'needs_revision' && (
                                    <RotateCcw className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                                  )}
                                  {topic.status === 'not_started' && (
                                    <CircleDashed className="w-3 h-3 text-slate-400" />
                                  )}
                                  <span className="capitalize">{topic.status.replace('_', ' ')}</span>
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* VIEW 2: INTERACTIVE CONCENTRIC ORBIT / RING RADAR */}
      {viewMode === 'orbit' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border border-purple-200/80 dark:border-purple-500/20 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center"
        >
          {/* Radial Concentric SVG System */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center relative min-h-[260px] xs:min-h-[300px] sm:min-h-[360px] w-full">
            <svg
              viewBox="0 0 400 400"
              className="w-full max-w-[280px] xs:max-w-[340px] sm:max-w-[420px] transform -rotate-90"
            >
              <defs>
                <filter id="orbit_glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#8B5CF6" floodOpacity="0.4" />
                </filter>
              </defs>

              {/* Concentric Category Rings (Outer to Inner) */}
              {filteredCategories.map((cat, i) => {
                // Fit every category: outer ring 180, innermost stays clear of the r=42 core.
                const ringStep = filteredCategories.length > 1 ? Math.min(20, (180 - 62) / (filteredCategories.length - 1)) : 0;
                const ringRadius = 180 - i * ringStep;
                const circumference = 2 * Math.PI * ringRadius;
                const isHovered = hoveredCategoryId === cat.id;
                return (
                  <g key={cat.id} className="cursor-pointer" onClick={() => handleCategoryCardClick(cat.id)}>
                    {/* Background Track Ring */}
                    <circle
                      cx="200"
                      cy="200"
                      r={ringRadius}
                      stroke="currentColor"
                      strokeWidth={isHovered ? '11' : '8'}
                      fill="transparent"
                      className="text-slate-200/70 dark:text-slate-800/60 transition-all duration-200"
                    />

                    {/* Animated Progress Ring */}
                    <motion.circle
                      cx="200"
                      cy="200"
                      r={ringRadius}
                      stroke={cat.color}
                      strokeWidth={isHovered ? '11' : '8'}
                      fill="transparent"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      animate={{ strokeDashoffset: circumference * (1 - cat.percentage / 100) }}
                      transition={{ duration: 1.2, delay: i * 0.08, ease: 'easeOut' }}
                      strokeLinecap="round"
                      filter={isHovered ? 'url(#orbit_glow)' : undefined}
                      onMouseEnter={() => setHoveredCategoryId(cat.id)}
                      onMouseLeave={() => setHoveredCategoryId(null)}
                    />
                  </g>
                );
              })}

              {/* Central Core Circle */}
              <circle
                cx="200"
                cy="200"
                r="42"
                fill="currentColor"
                className="text-purple-600 dark:text-purple-900/60"
              />
            </svg>

            {/* Inner Core Percentage & Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="text-3xl font-black text-white drop-shadow-md">
                {hoveredCategoryId
                  ? `${categoryStats.find(c => c.id === hoveredCategoryId)?.percentage || 0}%`
                  : `${overallPercentage}%`}
              </span>
              <span className="text-[10px] font-bold text-purple-200 uppercase tracking-widest mt-0.5">
                {hoveredCategoryId ? categoryStats.find(c => c.id === hoveredCategoryId)?.shortLabel : 'Total Covered'}
              </span>
            </div>
          </div>

          {/* Orbit Interactive Legend & Deep Inspection */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-purple-500/15">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                Category Concentric Radar
              </h3>
              <span className="text-xs text-slate-500">Hover ring to preview</span>
            </div>

            <div className="space-y-2">
              {filteredCategories.map(cat => {
                const isHovered = hoveredCategoryId === cat.id;
                return (
                  <div
                    key={cat.id}
                    onMouseEnter={() => setHoveredCategoryId(cat.id)}
                    onMouseLeave={() => setHoveredCategoryId(null)}
                    onClick={() => handleCategoryCardClick(cat.id)}
                    className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isHovered
                        ? 'bg-purple-50 dark:bg-purple-900/30 border-purple-400 dark:border-purple-500/40 shadow-sm'
                        : 'bg-slate-50/70 dark:bg-slate-900/40 border-slate-200/80 dark:border-purple-500/10 hover:bg-slate-100 dark:hover:bg-slate-900/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0 shadow-xs"
                        style={{ backgroundColor: cat.color }}
                      />
                      <div className="truncate">
                        <div className="text-xs font-bold text-slate-900 dark:text-white truncate">{cat.name}</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">
                          {cat.completedCount}/{cat.totalCount} topics · {cat.paper}
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-xs font-black text-slate-900 dark:text-white">{cat.percentage}%</span>
                      <div
                        className={`text-[9px] font-semibold ${cat.percentage >= TARGET_BENCHMARK ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}
                      >
                        {cat.percentage >= TARGET_BENCHMARK
                          ? 'Target Met'
                          : `${TARGET_BENCHMARK - cat.percentage}% to 75%`}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-2 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-purple-600 shrink-0" />
              Rings illustrate the relative syllabus mass of each paper. 75% is the recognized safety margin for UPSC
              Prelims & Mains readiness.
            </p>
          </div>
        </motion.div>
      )}

      {/* VIEW 3: COMPARATIVE BENCHMARK BARS */}
      {viewMode === 'bars' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border border-purple-200/80 dark:border-purple-500/20 space-y-4 sm:space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 sm:pb-4 border-b border-slate-200 dark:border-purple-500/15">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>UPSC Benchmark Differential Matrix</span>
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Target benchmark line is set to 75% coverage. Categories falling behind require immediate priority
                revision slots.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-semibold">
              <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                <span>≥ 75% Achieved</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
                <span>&lt; 75% Focus</span>
              </div>
            </div>
          </div>

          {/* Bar Charts List */}
          <div className="space-y-3.5 sm:space-y-4">
            {filteredCategories.map(cat => {
              const delta = cat.percentage - TARGET_BENCHMARK;
              const isAhead = delta >= 0;
              return (
                <div key={cat.id} className="space-y-1 sm:space-y-1.5">
                  <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-1 xs:gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-base shrink-0">{cat.icon}</span>
                      <span className="font-bold text-slate-900 dark:text-white truncate">{cat.name}</span>
                      <span className="text-slate-400 text-[10px] sm:text-[11px] shrink-0 hidden sm:inline">
                        ({cat.paper})
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 ml-6 xs:ml-0">
                      <span className="text-slate-500 dark:text-slate-400 text-[10px] sm:text-[11px]">
                        {cat.completedCount}/{cat.totalCount} Topics
                      </span>
                      <span className="font-black text-slate-900 dark:text-white font-tabular min-w-[32px] sm:min-w-[36px] text-right text-xs">
                        {cat.percentage}%
                      </span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          isAhead
                            ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                            : 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {isAhead ? `+${delta}% Ahead` : `${delta}% Behind`}
                      </span>
                    </div>
                  </div>

                  {/* Visual Bar with 75% target threshold line */}
                  <div className="relative w-full h-3.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    {/* Animated Fill */}
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        backgroundColor: cat.color,
                        boxShadow: `0 0 10px ${cat.glowColor}`
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${cat.percentage}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />

                    {/* 75% Benchmark Target Marker Line */}
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-rose-500/80 z-10"
                      style={{ left: '75%' }}
                      title="75% Target Cutoff Benchmark"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Benchmark Explanation Footer */}
          <div className="p-3.5 rounded-xl bg-purple-50/70 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-500/20 flex items-center justify-between text-xs text-purple-900 dark:text-purple-200">
            <span className="flex items-center gap-2">
              <Award className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
              <span>
                <strong>Strategy Rule</strong>: To secure 110+ in Prelims and 440+ across Mains GS, aim for at least 75%
                syllabus completion with 2 spaced revisions per topic.
              </span>
            </span>
          </div>
        </motion.div>
      )}
    </div>
  );
};
