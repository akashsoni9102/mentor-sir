// import React, {
//   useCallback,
//   useEffect,
//   useLayoutEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import { createPortal } from "react-dom";
// import { Check, ChevronDown, Search, X } from "lucide-react";

// /**
//  * Searchable, grouped, multi-select dropdown for mentorship categories.
//  *
//  * props
//  *   flat         flattened category list from useMentorCategories()
//  *   value        selected keys
//  *   onChange     (keys) => void
//  *   allowGroups  true for filters (a group such as "UPSC Optional Subjects" can be selected); false for mentors
//  *   placeholder  button text
//  *
//  * Desktop (sm and up): the list opens ABOVE the button. It is rendered in a portal with fixed positioning, so
//  * parent cards (glass-panel blur, overflow, stacking contexts) can never clip it or paint over it. Its height
//  * is capped to the room above the button and it scrolls inside. Only if there is almost no room above (the
//  * button sits at the very top of the screen) does it fall back to opening below.
//  * Phones: the list opens as a bottom sheet.
//  */
// const GAP = 8; // space between button and list
// const EDGE = 12; // minimum distance from the screen edge
// const MAX_LIST = 360; // tallest the list may be on desktop
// const MIN_ABOVE = 180; // below this much room above, fall back to opening below

// const useIsDesktop = () => {
//   const query = "(min-width: 640px)";
//   const [matches, setMatches] = useState(() =>
//     typeof window !== "undefined" ? window.matchMedia(query).matches : true,
//   );
//   useEffect(() => {
//     const mq = window.matchMedia(query);
//     const on = () => setMatches(mq.matches);
//     on();
//     mq.addEventListener("change", on);
//     return () => mq.removeEventListener("change", on);
//   }, []);
//   return matches;
// };

// export const CategoryPicker = ({
//   flat,
//   value,
//   onChange,
//   allowGroups = false,
//   placeholder = "Select categories",
//   label = "Categories",
// }) => {
//   const [open, setOpen] = useState(false);
//   const [query, setQuery] = useState("");
//   const [pos, setPos] = useState(null); // { left, width, bottom | top, maxHeight, placement }
//   const rootRef = useRef(null);
//   const buttonRef = useRef(null);
//   const panelRef = useRef(null);
//   const inputRef = useRef(null);
//   const isDesktop = useIsDesktop();
//   const selected = useMemo(() => new Set(value), [value]);

//   const close = useCallback(() => {
//     setOpen(false);
//     setQuery("");
//   }, []);

//   // Where to draw the list: above the button, using the real space available.
//   const place = useCallback(() => {
//     const el = buttonRef.current;
//     if (!el) return;
//     const r = el.getBoundingClientRect();
//     const spaceAbove = r.top - GAP - EDGE;
//     const spaceBelow = window.innerHeight - r.bottom - GAP - EDGE;
//     const openAbove = spaceAbove >= MIN_ABOVE || spaceAbove >= spaceBelow;
//     setPos(
//       openAbove
//         ? {
//             placement: "above",
//             left: r.left,
//             width: r.width,
//             bottom: window.innerHeight - r.top + GAP,
//             maxHeight: Math.min(MAX_LIST, spaceAbove),
//           }
//         : {
//             placement: "below",
//             left: r.left,
//             width: r.width,
//             top: r.bottom + GAP,
//             maxHeight: Math.min(MAX_LIST, spaceBelow),
//           },
//     );
//   }, []);

//   useLayoutEffect(() => {
//     if (open && isDesktop) place();
//   }, [open, isDesktop, place]);

//   useEffect(() => {
//     if (!open) return undefined;
//     const onDown = (e) => {
//       const inRoot = rootRef.current && rootRef.current.contains(e.target);
//       const inPanel = panelRef.current && panelRef.current.contains(e.target);
//       if (!inRoot && !inPanel) close();
//     };
//     const onKey = (e) => {
//       if (e.key === "Escape") {
//         close();
//         buttonRef.current?.focus();
//       }
//     };
//     const onMove = () => isDesktop && place();
//     document.addEventListener("mousedown", onDown);
//     document.addEventListener("touchstart", onDown);
//     document.addEventListener("keydown", onKey);
//     window.addEventListener("resize", onMove);
//     window.addEventListener("scroll", onMove, true); // capture: also fires for scrolling parents
//     const t = setTimeout(
//       () => inputRef.current?.focus({ preventScroll: true }),
//       30,
//     );
//     return () => {
//       document.removeEventListener("mousedown", onDown);
//       document.removeEventListener("touchstart", onDown);
//       document.removeEventListener("keydown", onKey);
//       window.removeEventListener("resize", onMove);
//       window.removeEventListener("scroll", onMove, true);
//       clearTimeout(t);
//     };
//   }, [open, isDesktop, place, close]);

//   const q = query.trim().toLowerCase();
//   const rows = useMemo(() => {
//     const pickable = flat.filter((n) => allowGroups || !n.isGroup);
//     if (!q) return flat; // group headers stay visible when not searching
//     return pickable.filter(
//       (n) =>
//         n.label.toLowerCase().includes(q) ||
//         n.groupLabel.toLowerCase().includes(q),
//     );
//   }, [flat, q, allowGroups]);

//   const toggle = (key) =>
//     onChange(
//       selected.has(key) ? value.filter((k) => k !== key) : [...value, key],
//     );
//   const labelFor = (key) => flat.find((n) => n.key === key)?.label || key;

//   // Keep the dark-mode class in scope: mount inside the element that carries `.dark` (usually <html>), else <body>.
//   const host =
//     open && rootRef.current
//       ? rootRef.current.closest(".dark") || document.body
//       : null;

//   const panelStyle =
//     isDesktop && pos
//       ? {
//           position: "fixed",
//           left: pos.left,
//           width: pos.width,
//           maxHeight: pos.maxHeight,
//           ...(pos.placement === "above"
//             ? { bottom: pos.bottom }
//             : { top: pos.top }),
//         }
//       : undefined;

//   const panel = (
//     <>
//       <div
//         className="fixed inset-0 z-[60] bg-slate-950/50 sm:hidden"
//         aria-hidden="true"
//         onClick={close}
//       />
//       <div
//         ref={panelRef}
//         style={panelStyle}
//         className={`z-[61] flex flex-col border border-slate-200 dark:border-purple-500/25 bg-white dark:bg-[#0E1630] shadow-2xl fixed inset-x-0 bottom-0 max-h-[78vh] rounded-t-3xl sm:inset-x-auto sm:bottom-auto sm:max-h-none sm:rounded-2xl ${
//           isDesktop && !pos ? "invisible" : ""
//         }`}
//       >
//         <div className="p-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 shrink-0">
//           <Search className="w-4 h-4 text-slate-400 shrink-0" />
//           <input
//             ref={inputRef}
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             placeholder="Search categories…"
//             aria-label="Search categories"
//             className="flex-1 min-w-0 bg-transparent text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
//           />
//           {query && (
//             <button
//               type="button"
//               onClick={() => setQuery("")}
//               aria-label="Clear search"
//               className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
//             >
//               <X className="w-4 h-4" />
//             </button>
//           )}
//           <button
//             type="button"
//             onClick={close}
//             className="sm:hidden text-xs font-bold text-purple-700 dark:text-purple-300 px-2 py-1"
//           >
//             Done
//           </button>
//         </div>

//         <ul
//           role="listbox"
//           aria-multiselectable="true"
//           aria-label={label}
//           className="overflow-y-auto overscroll-contain p-1.5 flex-1 min-h-0"
//         >
//           {rows.length === 0 && (
//             <li className="p-4 text-center text-xs text-slate-500">
//               No categories match “{query}”.
//             </li>
//           )}
//           {rows.map((n) => {
//             const isSel = selected.has(n.key);
//             const selectable = allowGroups || !n.isGroup;
//             if (n.isGroup && !allowGroups && !q) {
//               return (
//                 <li
//                   key={n.key}
//                   role="presentation"
//                   className="sticky top-0 z-10 bg-white/95 dark:bg-[#0E1630]/95 backdrop-blur px-2.5 pt-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300"
//                 >
//                   {n.label}
//                 </li>
//               );
//             }
//             return (
//               <li key={n.key} role="option" aria-selected={isSel}>
//                 <button
//                   type="button"
//                   disabled={!selectable}
//                   onClick={() => toggle(n.key)}
//                   style={{
//                     paddingLeft: `${10 + (allowGroups ? n.depth : Math.max(0, n.depth - 1)) * 14}px`,
//                   }}
//                   className={`w-full flex items-center gap-2 pr-2.5 py-2.5 sm:py-2 rounded-lg text-left text-xs transition-colors ${
//                     isSel
//                       ? "bg-purple-50 dark:bg-purple-950/40 text-purple-800 dark:text-purple-200 font-semibold"
//                       : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60"
//                   } ${n.isGroup ? "font-bold" : ""}`}
//                 >
//                   <span
//                     className={`w-4 h-4 shrink-0 rounded border flex items-center justify-center ${isSel ? "bg-purple-600 border-purple-600 text-white" : "border-slate-300 dark:border-slate-600"}`}
//                   >
//                     {isSel && <Check className="w-3 h-3" />}
//                   </span>
//                   <span className="flex-1 min-w-0">
//                     {n.label}
//                     {q && (
//                       <span className="block text-[10px] text-slate-400 font-normal truncate">
//                         {n.groupLabel}
//                       </span>
//                     )}
//                   </span>
//                 </button>
//               </li>
//             );
//           })}
//         </ul>

//         {value.length > 0 && (
//           <div className="p-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
//             <span className="text-[11px] text-slate-500 dark:text-slate-400">
//               {value.length} selected
//             </span>
//             <button
//               type="button"
//               onClick={() => onChange([])}
//               className="text-[11px] font-bold text-rose-600 dark:text-rose-400"
//             >
//               Clear all
//             </button>
//           </div>
//         )}
//       </div>
//     </>
//   );

//   return (
//     <div ref={rootRef} className="relative">
//       <button
//         ref={buttonRef}
//         type="button"
//         aria-haspopup="listbox"
//         aria-expanded={open}
//         aria-label={label}
//         onClick={() => (open ? close() : setOpen(true))}
//         className="w-full flex items-center justify-between gap-2 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-purple-400 rounded-xl px-3 py-2.5 text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-purple-500 transition-colors"
//       >
//         <span className="truncate">
//           {value.length ? `${value.length} selected` : placeholder}
//         </span>
//         {/* the list opens upward, so the closed arrow points up */}
//         <ChevronDown
//           className={`w-4 h-4 shrink-0 text-slate-400 transition-transform ${open ? "" : "rotate-180"}`}
//         />
//       </button>

//       {host && createPortal(panel, host)}

//       {value.length > 0 && (
//         <div
//           className="flex flex-wrap gap-1.5 mt-2.5"
//           aria-label="Selected categories"
//         >
//           {value.map((k) => (
//             <span
//               key={k}
//               className="inline-flex items-center gap-1 max-w-full pl-2.5 pr-1 py-1 rounded-full bg-purple-100 dark:bg-purple-500/20 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-500/30 text-[11px] font-semibold"
//             >
//               <span className="truncate">{labelFor(k)}</span>
//               <button
//                 type="button"
//                 onClick={() => toggle(k)}
//                 aria-label={`Remove ${labelFor(k)}`}
//                 className="p-0.5 rounded-full hover:bg-purple-200 dark:hover:bg-purple-500/30"
//               >
//                 <X className="w-3 h-3" />
//               </button>
//             </span>
//           ))}
//           <button
//             type="button"
//             onClick={() => onChange([])}
//             className="px-2 py-1 text-[11px] font-bold text-rose-600 dark:text-rose-400"
//           >
//             Clear all
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

import React, {
  useCallback,
  useEffect,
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
 *
 * Desktop (>= 640px wide): the list opens ABOVE the button (below only if there is no room above). It is
 * rendered in a portal on <body> with fixed positioning, so parent cards can never clip it or paint over it.
 * Phones / narrow screens: the list opens as a bottom sheet.
 *
 * Compatibility notes (why it opens everywhere):
 *  - No matchMedia / addEventListener-on-MediaQueryList: layout mode is decided from window.innerWidth.
 *  - Always portaled to <body> (portaling into <html> breaks on iOS Safari); dark mode is kept by wrapping the
 *    panel in a `.dark` div when the picker lives inside a `.dark` ancestor.
 *  - If positioning ever fails, it falls back to a safe fixed position instead of staying invisible.
 *  - Missing/odd data (no flat list, no value, missing label/depth) can never throw.
 *  - The tap that opens the panel can never be mistaken for an outside tap that closes it.
 */
const GAP = 8; // space between button and list
const EDGE = 12; // minimum distance from the screen edge
const MAX_LIST = 360; // tallest the list may be on desktop
const MIN_ABOVE = 180; // below this much room above, fall back to opening below
const DESKTOP_MIN = 640; // same as Tailwind `sm`
const IGNORE_MS = 250; // ignore "outside" events this soon after opening

const isBrowser =
  typeof window !== "undefined" && typeof document !== "undefined";
const viewportW = () =>
  isBrowser
    ? window.innerWidth || document.documentElement.clientWidth || 360
    : 1024;
const viewportH = () =>
  isBrowser
    ? window.innerHeight || document.documentElement.clientHeight || 640
    : 768;

const useViewport = () => {
  const [vp, setVp] = useState(() => ({ w: viewportW(), h: viewportH() }));
  useEffect(() => {
    if (!isBrowser) return undefined;
    const on = () => setVp({ w: viewportW(), h: viewportH() });
    on();
    window.addEventListener("resize", on);
    window.addEventListener("orientationchange", on);
    return () => {
      window.removeEventListener("resize", on);
      window.removeEventListener("orientationchange", on);
    };
  }, []);
  return vp;
};

const EMPTY = [];

export const CategoryPicker = ({
  flat: flatProp,
  value: valueProp,
  onChange,
  allowGroups = false,
  placeholder = "Select categories",
  label = "Categories",
}) => {
  const flat = Array.isArray(flatProp) ? flatProp : EMPTY;
  const value = Array.isArray(valueProp) ? valueProp : EMPTY;

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [pos, setPos] = useState(null); // { left, width, bottom | top, maxHeight, placement }
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const openedAt = useRef(0);
  const vp = useViewport();
  const isDesktop = vp.w >= DESKTOP_MIN;
  const selected = useMemo(() => new Set(value), [value]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
  }, []);

  const openPanel = () => {
    openedAt.current = Date.now();
    setOpen(true);
  };

  // Where to draw the list on desktop: above the button, using the real space available.
  const place = useCallback(() => {
    const W = viewportW();
    const H = viewportH();
    const el = buttonRef.current;
    if (!el || !el.getBoundingClientRect) {
      // safe fallback so the panel is never left invisible
      setPos({
        placement: "below",
        left: EDGE,
        width: Math.min(360, W - EDGE * 2),
        top: 80,
        maxHeight: Math.max(200, H - 120),
      });
      return;
    }
    const r = el.getBoundingClientRect();
    const width = Math.max(220, Math.min(r.width, W - EDGE * 2));
    const left = Math.min(
      Math.max(r.left, EDGE),
      Math.max(EDGE, W - EDGE - width),
    );
    const spaceAbove = r.top - GAP - EDGE;
    const spaceBelow = H - r.bottom - GAP - EDGE;
    const openAbove = spaceAbove >= MIN_ABOVE || spaceAbove >= spaceBelow;
    setPos(
      openAbove
        ? {
            placement: "above",
            left,
            width,
            bottom: H - r.top + GAP,
            maxHeight: Math.max(120, Math.min(MAX_LIST, spaceAbove)),
          }
        : {
            placement: "below",
            left,
            width,
            top: r.bottom + GAP,
            maxHeight: Math.max(120, Math.min(MAX_LIST, spaceBelow)),
          },
    );
  }, []);

  useLayoutEffect(() => {
    if (open && isDesktop) place();
  }, [open, isDesktop, place, vp.w, vp.h]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (Date.now() - openedAt.current < IGNORE_MS) return; // the opening tap itself
      const t = e.target;
      const inRoot = rootRef.current && rootRef.current.contains(t);
      const inPanel = panelRef.current && panelRef.current.contains(t);
      if (!inRoot && !inPanel) close();
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        close();
        buttonRef.current?.focus?.();
      }
    };
    const onMove = () => isDesktop && place();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onMove, true); // capture: also fires for scrolling parents
    // focus search only on desktop; on phones it would pop the keyboard over the sheet
    const t = isDesktop
      ? setTimeout(() => {
          try {
            inputRef.current?.focus({ preventScroll: true });
          } catch (_) {
            inputRef.current?.focus?.();
          }
        }, 30)
      : null;
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onMove, true);
      if (t) clearTimeout(t);
    };
  }, [open, isDesktop, place, close]);

  const q = query.trim().toLowerCase();
  const rows = useMemo(() => {
    if (!q) return flat; // group headers stay visible when not searching
    return flat
      .filter((n) => allowGroups || !n.isGroup)
      .filter(
        (n) =>
          String(n.label || "")
            .toLowerCase()
            .includes(q) ||
          String(n.groupLabel || "")
            .toLowerCase()
            .includes(q),
      );
  }, [flat, q, allowGroups]);

  const toggle = (key) => {
    if (typeof onChange !== "function") return;
    onChange(
      selected.has(key) ? value.filter((k) => k !== key) : [...value, key],
    );
  };
  const clearAll = () => typeof onChange === "function" && onChange([]);
  const labelFor = (key) => flat.find((n) => n.key === key)?.label || key;

  // Portal to <body> (works on every browser); keep dark mode by wrapping in `.dark` when needed.
  const isDark =
    open &&
    !!(
      rootRef.current &&
      rootRef.current.closest &&
      rootRef.current.closest(".dark")
    );
  const host = open && isBrowser ? document.body : null;

  const sheetMax = Math.round(vp.h * 0.78);
  const panelStyle = isDesktop
    ? pos
      ? {
          position: "fixed",
          left: pos.left,
          width: pos.width,
          maxHeight: pos.maxHeight,
          ...(pos.placement === "above"
            ? { bottom: pos.bottom }
            : { top: pos.top }),
        }
      : { position: "fixed", visibility: "hidden", left: EDGE, top: 80 } // one frame, before layout effect runs
    : { maxHeight: sheetMax };

  const panel = (
    <>
      <div
        className="fixed inset-0 z-[9998] bg-slate-950/50 sm:hidden"
        aria-hidden="true"
        onClick={close}
      />
      <div
        ref={panelRef}
        style={panelStyle}
        className="z-[9999] flex flex-col border border-slate-200 dark:border-purple-500/25 bg-white dark:bg-[#0E1630] shadow-2xl fixed inset-x-0 bottom-0 rounded-t-3xl pb-[env(safe-area-inset-bottom)] sm:pb-0 sm:inset-x-auto sm:bottom-auto sm:rounded-2xl"
      >
        <div className="p-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 shrink-0">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search categories…"
            aria-label="Search categories"
            // 16px on phones stops iOS Safari from zooming the page when the field is focused
            style={{ fontSize: isDesktop ? undefined : 16 }}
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
          style={{ WebkitOverflowScrolling: "touch" }}
          className="overflow-y-auto overscroll-contain p-1.5 flex-1 min-h-0"
        >
          {rows.length === 0 && (
            <li className="p-4 text-center text-xs text-slate-500">
              {flat.length === 0
                ? "No categories available."
                : `No categories match “${query}”.`}
            </li>
          )}
          {rows.map((n) => {
            const isSel = selected.has(n.key);
            const selectable = allowGroups || !n.isGroup;
            const depth = Number.isFinite(n.depth) ? n.depth : 0;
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
                    paddingLeft: `${10 + (allowGroups ? depth : Math.max(0, depth - 1)) * 14}px`,
                    touchAction: "manipulation",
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
                    {q && n.groupLabel && (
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
              onClick={clearAll}
              className="text-[11px] font-bold text-rose-600 dark:text-rose-400"
            >
              Clear all
            </button>
          </div>
        )}
      </div>
    </>
  );

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => (open ? close() : openPanel())}
        style={{
          touchAction: "manipulation",
          WebkitTapHighlightColor: "transparent",
        }}
        className="w-full flex items-center justify-between gap-2 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-purple-400 rounded-xl px-3 py-2.5 text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-purple-500 transition-colors"
      >
        <span className="truncate">
          {value.length ? `${value.length} selected` : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 text-slate-400 transition-transform ${open ? "" : "rotate-180"}`}
        />
      </button>

      {host &&
        createPortal(<div className={isDark ? "dark" : ""}>{panel}</div>, host)}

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
            onClick={clearAll}
            className="px-2 py-1 text-[11px] font-bold text-rose-600 dark:text-rose-400"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
};
