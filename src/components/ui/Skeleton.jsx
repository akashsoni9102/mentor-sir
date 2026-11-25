import React from "react";

/**
 * Skeleton / loading shimmer primitives — Phase 5 reusable component.
 * Replaces blank loading states across all async views.
 */

/** Base shimmer primitive */
export function Skeleton({ className = "", ...props }) {
  return (
    <div
      className={["animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800", className].join(" ")}
      {...props}
    />
  );
}

/** Single-line text placeholder */
export function SkeletonText({ lines = 1, className = "" }) {
  return (
    <div className={["space-y-2", className].join(" ")}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className="h-3.5"
          style={{ width: i === lines - 1 && lines > 1 ? "65%" : "100%" }}
        />
      ))}
    </div>
  );
}

/** Circular avatar placeholder */
export function SkeletonAvatar({ size = "md" }) {
  const dim = { sm: "w-8 h-8", md: "w-10 h-10", lg: "w-14 h-14" };
  return <Skeleton className={["rounded-full shrink-0", dim[size] || dim.md].join(" ")} />;
}

/** Full card placeholder */
export function SkeletonCard({ className = "" }) {
  return (
    <div className={["rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4", className].join(" ")}>
      <div className="flex items-center gap-3">
        <SkeletonAvatar />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3.5 w-2/3" />
          <Skeleton className="h-3 w-1/3" />
        </div>
      </div>
      <SkeletonText lines={3} />
    </div>
  );
}

export default Skeleton;
