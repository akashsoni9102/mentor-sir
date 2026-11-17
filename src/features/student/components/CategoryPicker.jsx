import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';

/**
 * Searchable, grouped, multi-select dropdown for mentorship categories.
 *
 * props
 *   flat         flattened category list from useMentorCategories()
 *   value        selected keys
 *   onChange     (keys) => void
 *   allowGroups  true for filters (a group such as "UPSC Optional Subjects" can be selected); false for mentors
 *   placeholder  button text
 *
 * On phones the list opens as a bottom sheet (easy to reach, no clipping); from `sm` up it is a normal dropdown.
 */
export const CategoryPicker = ({ flat, value, onChange, allowGroups = false, placeholder = 'Select categories', label = 'Categories' }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const rootRef = useRef(null);
  const inputRef = useRef(null);
  const selected = useMemo(() => new Set(value), [value]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = e => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = e => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    document.addEventListener('keydown', onKey);
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
      document.removeEventListener('keydown', onKey);
      clearTimeout(t);
    };
  }, [open]);

  const q = query.trim().toLowerCase();
  const rows = useMemo(() => {
    const pickable = flat.filter(n => allowGroups || !n.isGroup);
    if (!q) return flat; // group headers stay visible when not searching
    return pickable.filter(n => n.label.toLowerCase().includes(q) || n.groupLabel.toLowerCase().includes(q));
  }, [flat, q, allowGroups]);

  const toggle = key => onChange(selected.has(key) ? value.filter(k => k !== key) : [...value, key]);
  const labelFor = key => flat.find(n => n.key === key)?.label || key;

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between gap-2 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-purple-400 rounded-xl px-3 py-2.5 text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-purple-500 transition-colors"
      >
        <span className="truncate">{value.length ? `${value.length} selected` : placeholder}</span>
        <ChevronDown className={`w-4 h-4 shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-[60] bg-slate-950/50 sm:hidden" aria-hidden="true" />
          <div className="fixed inset-x-0 bottom-0 z-[61] max-h-[78vh] flex flex-col rounded-t-3xl border border-slate-200 dark:border-purple-500/25 bg-white dark:bg-[#0E1630] shadow-2xl sm:absolute sm:inset-x-auto sm:bottom-auto sm:left-0 sm:right-0 sm:top-full sm:mt-2 sm:max-h-80 sm:rounded-2xl">
            <div className="p-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search categories…"
                aria-label="Search categories"
                className="flex-1 min-w-0 bg-transparent text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="text-slate-400 hover:text-slate-700 dark:hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              )}
              <button type="button" onClick={() => setOpen(false)} className="sm:hidden text-xs font-bold text-purple-700 dark:text-purple-300 px-2 py-1">
                Done
              </button>
            </div>

            <ul role="listbox" aria-multiselectable="true" aria-label={label} className="overflow-y-auto overscroll-contain p-1.5 flex-1">
              {rows.length === 0 && <li className="p-4 text-center text-xs text-slate-500">No categories match “{query}”.</li>}
              {rows.map(n => {
                const isSel = selected.has(n.key);
                const selectable = allowGroups || !n.isGroup;
                if (n.isGroup && !allowGroups && !q) {
                  return (
                    <li key={n.key} role="presentation" className="sticky top-0 z-10 bg-white/95 dark:bg-[#0E1630]/95 backdrop-blur px-2.5 pt-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                      {n.label}
                    </li>
                  );
                }
                return (
                  <li key={n.key} role="option" aria-selected={isSel}>
                    <button
                      type="button"
                      disabled={!selectable}
                      onClick={() => toggle(n.key)}
                      style={{ paddingLeft: `${10 + (allowGroups ? n.depth : Math.max(0, n.depth - 1)) * 14}px` }}
                      className={`w-full flex items-center gap-2 pr-2.5 py-2.5 sm:py-2 rounded-lg text-left text-xs transition-colors ${
                        isSel
                          ? 'bg-purple-50 dark:bg-purple-950/40 text-purple-800 dark:text-purple-200 font-semibold'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      } ${n.isGroup ? 'font-bold' : ''}`}
                    >
                      <span className={`w-4 h-4 shrink-0 rounded border flex items-center justify-center ${isSel ? 'bg-purple-600 border-purple-600 text-white' : 'border-slate-300 dark:border-slate-600'}`}>
                        {isSel && <Check className="w-3 h-3" />}
                      </span>
                      <span className="flex-1 min-w-0">
                        {n.label}
                        {q && <span className="block text-[10px] text-slate-400 font-normal truncate">{n.groupLabel}</span>}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {value.length > 0 && (
              <div className="p-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 dark:text-slate-400">{value.length} selected</span>
                <button type="button" onClick={() => onChange([])} className="text-[11px] font-bold text-rose-600 dark:text-rose-400">
                  Clear all
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {value.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2.5" aria-label="Selected categories">
          {value.map(k => (
            <span key={k} className="inline-flex items-center gap-1 max-w-full pl-2.5 pr-1 py-1 rounded-full bg-purple-100 dark:bg-purple-500/20 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-500/30 text-[11px] font-semibold">
              <span className="truncate">{labelFor(k)}</span>
              <button type="button" onClick={() => toggle(k)} aria-label={`Remove ${labelFor(k)}`} className="p-0.5 rounded-full hover:bg-purple-200 dark:hover:bg-purple-500/30">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          <button type="button" onClick={() => onChange([])} className="px-2 py-1 text-[11px] font-bold text-rose-600 dark:text-rose-400">
            Clear all
          </button>
        </div>
      )}
    </div>
  );
};
