import React from "react";

/**
 * Unified Card component with subcomponents — Phase 5 reusable component.
 * Uses the glassmorphism design language of the existing app.
 *
 * @param {'default'|'glass'|'flat'|'bordered'} variant
 */
const variantClasses = {
  default:
    "bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm",
  glass:
    "bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl border border-white/50 dark:border-purple-500/20 shadow-lg",
  flat:
    "bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/60",
  bordered:
    "bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700",
};

export function Card({ variant = "default", className = "", children, ...props }) {
  return (
    <div
      className={[
        "rounded-2xl overflow-hidden",
        variantClasses[variant] || variantClasses.default,
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className = "", children, ...props }) {
  return (
    <div className={["px-5 pt-5 pb-3", className].join(" ")} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ className = "", children, ...props }) {
  return (
    <h3
      className={["text-base font-bold text-slate-900 dark:text-white leading-snug", className].join(" ")}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({ className = "", children, ...props }) {
  return (
    <p
      className={["text-sm text-slate-500 dark:text-slate-400 mt-0.5", className].join(" ")}
      {...props}
    >
      {children}
    </p>
  );
}

export function CardContent({ className = "", children, ...props }) {
  return (
    <div className={["px-5 pb-5", className].join(" ")} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className = "", children, ...props }) {
  return (
    <div
      className={[
        "px-5 py-3 bg-slate-50/80 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
