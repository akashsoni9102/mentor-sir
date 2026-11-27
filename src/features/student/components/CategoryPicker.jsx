import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, Search, X } from "lucide-react";

/**
 * Searchable, grouped, multi-select dropdown for mentorship categories.
 *
 * props
 *   flat         flattened category list from useMentorCategories()
 *   value        selected keys
 *   onChange     (keys) => void
 *   allowGroups  true for filters (a group such as "UPSC Optional Subjects" can be selected); false for mentors
 *   placeholder  button text
 *   loading      categories are still being fetched
 *   error        message to show if the fetch failed
 *
 * Desktop (sm and up): the list opens ABOVE the button, rendered in a portal on document.body with fixed
 * positioning so no parent card (overflow, transform, backdrop-filter, stacking context) can clip it.
 * Phones: the list opens as a bottom sheet.
 */
const GAP = 8; // space between button and list
const EDGE = 12; // minimum distance from the screen edge
const MAX_LIST = 360; // tallest the list may be on desktop
const MIN_ABOVE = 180; // below this much room above, fall back to opening below

// Set to false once the picker is confirmed working. While true, the console shows
// MOUNT / UNMOUNT / click / render lines, which reveals a parent that remounts the picker.
const DEBUG = true;
const dbg = (...a) => {
  // eslint-disable-next-line no-console
  if (DEBUG) console.log("[CategoryPicker]", ...a);
};

const useIsDesktop = () => {
  const query = "(min-width: 640px)";
  const supported =
    typeof window !== "undefined" && typeof window.matchMedia === "function";
  const [matches, setMatches] = useState(() =>
    supported ? window.matchMedia(query).matches : true,
  );
  useEffect(() => {
    if (!supported) return undefined;
    const mq = window.matchMedia(query);
    const on = () => setMatches(mq.matches);
    on();
    if (mq.addEventListener) mq.addEventListener("change", on);
    else mq.addListener(on); // older Safari
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", on);
      else mq.removeListener(on);
    };
  }, [supported]);
  return matches;
};

export const CategoryPicker = ({
  flat = [],
  value = [],
  onChange,
  allowGroups = false,
  placeholder = "Select categories",
  label = "Categories",
  loading = false,
  error = "",
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [pos, setPos] = useState(null); // { left, width, bottom | top, maxHeight, placement }
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const inputId = useId();
  const isDesktop = useIsDesktop();
  const selected = useMemo(() => new Set(value), [value]);

  useEffect(() => {
    dbg("MOUNT");
    return () => dbg("UNMOUNT");
  }, []);
  dbg("render, open =", open);

  const close = useCallback(() => {
    dbg("close()");
    setOpen(false);
    setQuery("");
  }, []);

  // Where to draw the list: above the button, using the real space available.
  const place = useCallback(() => {
    const el = buttonRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const spaceAbove = r.top - GAP - EDGE;
    const spaceBelow = window.innerHeight - r.bottom - GAP - EDGE;
    const openAbove = spaceAbove >= MIN_ABOVE || spaceAbove >= spaceBelow;
    setPos(
      openAbove
        ? {
            placement: "above",
            left: r.left,
            width: r.width,
            bottom: window.innerHeight - r.top + GAP,
            maxHeight: Math.max(120, Math.min(MAX_LIST, spaceAbove)),
          }
        : {
            placement: "below",
            left: r.left,
            width: r.width,
            top: r.bottom + GAP,
            maxHeight: Math.max(120, Math.min(MAX_LIST, spaceBelow)),
          },
    );
  }, []);

  useLayoutEffect(() => {
    if (open && isDesktop) place();
  }, [open, isDesktop, place]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      const inRoot = rootRef.current && rootRef.current.contains(e.target);
      const inPanel = panelRef.current && panelRef.current.contains(e.target);
      if (!inRoot && !inPanel) close();
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    };
    const onMove = (e) => {
      if (!isDesktop) return;
      // Scrolling the list itself must not re-measure and re-render on every tick.
      if (e?.target && panelRef.current && panelRef.current.contains(e.target))
        return;
      place();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onMove);
    window.addEventListener("scroll", onMove, true); // capture: also fires for scrolling parents
    const t = setTimeout(
      () => inputRef.current?.focus({ preventScroll: true }),
      30,
    );
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onMove);
      window.removeEventListener("scroll", onMove, true);
      clearTimeout(t);
    };
  }, [open, isDesktop, place, close]);

  const q = query.trim().toLowerCase();
  const rows = useMemo(() => {
    const pickable = flat.filter((n) => allowGroups || !n.isGroup);
    if (!q) return flat; // group headers stay visible when not searching
    return pickable.filter(
      (n) =>
        n.label.toLowerCase().includes(q) ||
        (n.groupLabel || "").toLowerCase().includes(q),
    );
  }, [flat, q, allowGroups]);

  const toggle = (key) =>
    onChange(
      selected.has(key) ? value.filter((k) => k !== key) : [...value, key],
    );
  const labelFor = (key) => flat.find((n) => n.key === key)?.label || key;

  // The panel is portaled to <body>, so re-apply `.dark` on a wrapper if the picker lives in a dark scope.
  const isDark = open && !!rootRef.current?.closest(".dark");

  // The dashboard shell (.ms-dashboard) is `position: fixed; z-index: 10000`, which paints above anything
  // portaled to <body>. Mount the panel INSIDE the shell so it shares its stacking context; fall back to
  // <body> (with a z-index above the shell) if the shell is not found.
  const host = open
    ? rootRef.current?.closest(".ms-dashboard") || document.body
    : null;

  const panelStyle =
    isDesktop && pos
      ? {
          position: "fixed",
          left: pos.left,
          width: pos.width,
          maxHeight: pos.maxHeight,
          ...(pos.placement === "above"
            ? { bottom: pos.bottom }
            : { top: pos.top }),
        }
      : undefined;

  const panel = (
    // pointerEvents: "auto" because this is portaled into <body>; if anything (a modal/confirm library, a
    // stale overlay) leaves `pointer-events: none` on <body>, the panel would inherit it and every click would
    // fall through to the page underneath.
    <div className={isDark ? "dark" : ""} style={{ pointerEvents: "auto" }}>
      <div
        className="fixed inset-0 z-[10002] bg-slate-950/50 sm:hidden"
        aria-hidden="true"
        onClick={close}
      />
      <div
        ref={panelRef}
        style={panelStyle}
        className={`z-[10003] flex flex-col border border-slate-200 dark:border-purple-500/25 bg-white dark:bg-[#0E1630] shadow-2xl fixed inset-x-0 bottom-0 max-h-[78vh] rounded-t-3xl sm:inset-x-auto sm:bottom-auto sm:max-h-none sm:rounded-2xl ${
          isDesktop && !pos ? "invisible" : ""
        }`}
      >
        <div className="p-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 shrink-0">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            id={`${inputId}-search`}
            name="category-search"
            type="text"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search categories…"
            aria-label="Search categories"
            className="flex-1 min-w-0 bg-transparent text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={close}
            className="sm:hidden text-xs font-bold text-purple-700 dark:text-purple-300 px-2 py-1"
          >
            Done
          </button>
        </div>

        <ul
          role="listbox"
          aria-multiselectable="true"
          aria-label={label}
          className="overflow-y-auto overscroll-contain p-1.5 flex-1 min-h-0"
        >
          {flat.length === 0 && (
            <li
              role="presentation"
              className={`p-4 text-center text-xs ${error ? "text-rose-600 dark:text-rose-400" : "text-slate-500"}`}
            >
              {loading
                ? "Loading categories…"
                : error || "No categories available."}
            </li>
          )}
          {flat.length > 0 && rows.length === 0 && (
            <li className="p-4 text-center text-xs text-slate-500">
              No categories match “{query}”.
            </li>
          )}
          {rows.map((n) => {
            const isSel = selected.has(n.key);
            const selectable = allowGroups || !n.isGroup;
            if (n.isGroup && !allowGroups && !q) {
              return (
                <li
                  key={n.key}
                  role="presentation"
                  className="sticky top-0 z-10 bg-white/95 dark:bg-[#0E1630]/95 backdrop-blur px-2.5 pt-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300"
                >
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
                  style={{
                    paddingLeft: `${10 + (allowGroups ? n.depth : Math.max(0, n.depth - 1)) * 14}px`,
                  }}
                  className={`w-full flex items-center gap-2 pr-2.5 py-2.5 sm:py-2 rounded-lg text-left text-xs transition-colors ${
                    isSel
                      ? "bg-purple-50 dark:bg-purple-950/40 text-purple-800 dark:text-purple-200 font-semibold"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  } ${n.isGroup ? "font-bold" : ""}`}
                >
                  <span
                    className={`w-4 h-4 shrink-0 rounded border flex items-center justify-center ${isSel ? "bg-purple-600 border-purple-600 text-white" : "border-slate-300 dark:border-slate-600"}`}
                  >
                    {isSel && <Check className="w-3 h-3" />}
                  </span>
                  <span className="flex-1 min-w-0">
                    {n.label}
                    {q && (
                      <span className="block text-[10px] text-slate-400 font-normal truncate">
                        {n.groupLabel}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {value.length > 0 && (
          <div className="p-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              {value.length} selected
            </span>
            <button
              type="button"
              onClick={() => onChange([])}
              className="text-[11px] font-bold text-rose-600 dark:text-rose-400"
            >
              Clear all
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => {
          dbg("click, open was", open);
          if (open) close();
          else setOpen(true);
        }}
        className="w-full flex items-center justify-between gap-2 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-purple-400 rounded-xl px-3 py-2.5 text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-purple-500 transition-colors"
      >
        <span className="truncate">
          {value.length ? `${value.length} selected` : placeholder}
        </span>
        {/* the list opens upward, so the closed arrow points up */}
        <ChevronDown
          className={`w-4 h-4 shrink-0 text-slate-400 transition-transform ${open ? "" : "rotate-180"}`}
        />
      </button>

      {host && createPortal(panel, host)}

      {value.length > 0 && (
        <div
          className="flex flex-wrap gap-1.5 mt-2.5"
          aria-label="Selected categories"
        >
          {value.map((k) => (
            <span
              key={k}
              className="inline-flex items-center gap-1 max-w-full pl-2.5 pr-1 py-1 rounded-full bg-purple-100 dark:bg-purple-500/20 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-500/30 text-[11px] font-semibold"
            >
              <span className="truncate">{labelFor(k)}</span>
              <button
                type="button"
                onClick={() => toggle(k)}
                aria-label={`Remove ${labelFor(k)}`}
                className="p-0.5 rounded-full hover:bg-purple-200 dark:hover:bg-purple-500/30"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          <button
            type="button"
            onClick={() => onChange([])}
            className="px-2 py-1 text-[11px] font-bold text-rose-600 dark:text-rose-400"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
};
