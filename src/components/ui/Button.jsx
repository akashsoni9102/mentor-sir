import React from "react";
import { Loader2 } from "lucide-react";

/**
 * Unified Button component — Phase 5 reusable component.
 *
 * @param {'primary'|'secondary'|'ghost'|'danger'|'subtle'} variant
 * @param {'sm'|'md'|'lg'} size
 * @param {boolean} loading   — disables button and shows spinner
 * @param {boolean} disabled
 * @param {React.ReactNode} icon  — optional leading icon
 * @param {string} className      — additional classes
 */
const variantClasses = {
  primary:
    "bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white shadow-md shadow-purple-600/25 border-transparent",
  secondary:
    "bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700",
  ghost:
    "bg-transparent hover:bg-purple-50 dark:hover:bg-purple-900/20 text-purple-600 dark:text-purple-400 border-transparent",
  danger:
    "bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white shadow-md shadow-rose-500/20 border-transparent",
  subtle:
    "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border-transparent",
};

const sizeClasses = {
  sm: "h-8 px-3 text-xs gap-1.5 rounded-lg",
  md: "h-10 px-4 text-sm gap-2 rounded-xl",
  lg: "h-12 px-6 text-base gap-2.5 rounded-2xl",
};

export const Button = React.forwardRef(function Button(
  {
    variant = "primary",
    size = "md",
    loading = false,
    disabled = false,
    icon: Icon,
    className = "",
    children,
    type = "button",
    ...props
  },
  ref
) {
  const isDisabled = disabled || loading;

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      className={[
        "inline-flex items-center justify-center font-semibold border transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
        variantClasses[variant] || variantClasses.primary,
        sizeClasses[size] || sizeClasses.md,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <Loader2 className="animate-spin shrink-0" style={{ width: size === "sm" ? 12 : size === "lg" ? 18 : 15, height: size === "sm" ? 12 : size === "lg" ? 18 : 15 }} />
      ) : Icon ? (
        <Icon className="shrink-0" style={{ width: size === "sm" ? 13 : size === "lg" ? 18 : 15, height: size === "sm" ? 13 : size === "lg" ? 18 : 15 }} />
      ) : null}
      {children}
    </button>
  );
});

export default Button;
