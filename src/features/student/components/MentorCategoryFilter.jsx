import React from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { CategoryPicker } from './CategoryPicker';
import { useMentorCategories } from '../hooks/useMentorCategories';

const chip = on =>
  `px-3 py-1.5 rounded-full text-[11px] font-bold border transition-colors ${
    on
      ? 'bg-purple-600 border-purple-500 text-white shadow-sm shadow-purple-600/30'
      : 'bg-white/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-purple-300 dark:hover:border-purple-500/50'
  }`;

/**
 * Category filter for the mentor list. Options come from the central category tree (GET /mentors/categories),
 * nothing is hardcoded here. `value` is an array of keys; an empty array means "All Categories".
 */
export const MentorCategoryFilter = ({ value, onChange, total, loading }) => {
  const { tree, flat, loading: treeLoading, error } = useMentorCategories();
  const [showMore, setShowMore] = React.useState(false);
  const groups = tree; // top-level groups double as the quick filters

  const toggleGroup = key => onChange(value.includes(key) ? value.filter(k => k !== key) : [...value, key]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter mentors by category">
        <button type="button" onClick={() => onChange([])} className={chip(value.length === 0)} aria-pressed={value.length === 0}>
          All Categories
        </button>
        {treeLoading && <span className="text-[11px] text-slate-500">Loading…</span>}
        {groups.map(g => (
          <button key={g.key} type="button" onClick={() => toggleGroup(g.key)} className={chip(value.includes(g.key))} aria-pressed={value.includes(g.key)}>
            {g.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setShowMore(s => !s)}
          aria-expanded={showMore}
          className="px-3 py-1.5 rounded-full text-[11px] font-bold border border-dashed border-purple-300 dark:border-purple-500/40 text-purple-700 dark:text-purple-300 flex items-center gap-1.5"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" /> More filters
        </button>
      </div>

      {error && <p className="text-[11px] text-rose-600 dark:text-rose-400">{error}</p>}

      {showMore && (
        <CategoryPicker flat={flat} value={value} onChange={onChange} allowGroups placeholder="Pick specific subjects or topics" label="Specific categories" />
      )}

      {value.length > 0 && (
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] text-slate-600 dark:text-slate-400" aria-live="polite">
            {loading ? 'Searching…' : `${total} mentor${total === 1 ? '' : 's'} found`}
          </p>
          <button type="button" onClick={() => onChange([])} className="text-[11px] font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1">
            <X className="w-3 h-3" /> Reset filters
          </button>
        </div>
      )}
    </div>
  );
};
