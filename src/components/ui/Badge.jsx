import React from "react";

/**
 * Badge / Tag component — Phase 5 reusable component.
 * Standardized status pills replacing ad-hoc text-[9px] micro-badges.
 *
 * @param {'success'|'warning'|'danger'|'info'|'neutral'|'purple'} variant
 * @param {'sm'|'md'} size
 */
const variantClasses = {
  success:  "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 ring-emerald-600/20",
  warning:  "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 ring-amber-600/20",
  danger:   "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 ring-rose-600/20",
  info:     "bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300 ring-sky-600/20",
  purple:   "bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300 ring-purple-600/20",
  neutral:  "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 ring-slate-600/20",
};

const sizeClasses = {
  sm: "text-[10px] px-1.5 py-0.5 rounded font-semibold",
  md: "text-xs px-2.5 py-1 rounded-lg font-semibold",
};

export function Badge({ variant = "neutral", size = "sm", className = "", children, ...props }) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1 ring-1 ring-inset whitespace-nowrap",
        variantClasses[variant] || variantClasses.neutral,
        sizeClasses[size] || sizeClasses.sm,
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </span>
  );
}

export default Badge;
