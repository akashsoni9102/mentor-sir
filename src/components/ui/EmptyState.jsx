import React from "react";

/**
 * EmptyState component — Phase 5 reusable component.
 * Replaces 8+ hand-crafted dashed empty state boxes across the app.
 *
 * @param {React.ComponentType} icon   — Lucide icon component
 * @param {string} title
 * @param {string} description
 * @param {React.ReactNode} action     — optional CTA button/link
 * @param {'sm'|'md'|'lg'} size
 */
export function EmptyState({ icon: Icon, title, description, action, size = "md", className = "" }) {
  const sizeMap = {
    sm: { wrapper: "py-8", icon: "w-10 h-10", iconWrapper: "w-16 h-16", title: "text-sm font-semibold", desc: "text-xs" },
    md: { wrapper: "py-12", icon: "w-12 h-12", iconWrapper: "w-20 h-20", title: "text-base font-semibold", desc: "text-sm" },
    lg: { wrapper: "py-16", icon: "w-16 h-16", iconWrapper: "w-24 h-24", title: "text-lg font-bold", desc: "text-sm" },
  };
  const s = sizeMap[size] || sizeMap.md;

  return (
    <div className={["flex flex-col items-center justify-center text-center", s.wrapper, className].join(" ")}>
      {Icon && (
        <div className={["rounded-2xl bg-purple-50 dark:bg-purple-950/30 flex items-center justify-center mb-4 mx-auto", s.iconWrapper].join(" ")}>
          <Icon className={[s.icon, "text-purple-400 dark:text-purple-500"].join(" ")} strokeWidth={1.5} />
        </div>
      )}
      {title && (
        <p className={["text-slate-800 dark:text-slate-200 mb-1", s.title].join(" ")}>{title}</p>
      )}
      {description && (
        <p className={["text-slate-500 dark:text-slate-400 max-w-xs mx-auto", s.desc].join(" ")}>{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export default EmptyState;
