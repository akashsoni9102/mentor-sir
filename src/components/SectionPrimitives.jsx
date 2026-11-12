import React from "react";
import { Loader2 } from "lucide-react";

/* Shared design primitives for the MentorSir marketing pages.
   Components only (no non-component exports) so Vite fast-refresh stays happy. */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white";

// Tailwind v4 no longer gives <button> a pointer cursor, so it is set here.
const buttonBase = `inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg text-center font-semibold leading-tight transition-all duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 ${focusRing}`;

const buttonVariants = {
  primary:
    "bg-indigo-600 text-white shadow-sm shadow-indigo-600/25 hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-600/25 motion-safe:hover:-translate-y-0.5",
  onDark:
    "bg-white text-indigo-700 shadow-sm hover:bg-indigo-50 motion-safe:hover:-translate-y-0.5",
  secondary:
    "border border-indigo-200 bg-white text-indigo-700 hover:border-indigo-300 hover:bg-indigo-50",
  ghost: "text-indigo-700 hover:bg-indigo-50",
};

// min-h (not h) so a long label can wrap on a 320px screen instead of overflowing.
const buttonSizes = {
  md: "min-h-11 px-5 py-2 text-sm",
  lg: "min-h-12 px-6 py-2.5 text-[15px]",
};

export function Button({
  as: Comp = "button",
  variant = "primary",
  size = "lg",
  loading = false,
  className = "",
  children,
  ...props
}) {
  const isNativeButton = Comp === "button";
  const stateProps = loading
    ? isNativeButton
      ? { disabled: true, "aria-busy": true }
      : { "aria-disabled": true, "aria-busy": true }
    : {};

  return (
    <Comp
      className={`${buttonBase} ${buttonVariants[variant]} ${buttonSizes[size]} ${className}`}
      {...props}
      {...stateProps}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </Comp>
  );
}

export function Eyebrow({ children, tone = "brand" }) {
  const tones = {
    brand: "bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-100",
    neutral: "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "center",
}) {
  const wrap =
    align === "center"
      ? "mx-auto items-center text-center"
      : "items-start text-left";
  return (
    <div className={`flex max-w-2xl flex-col ${wrap}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className="mt-4 text-balance font-serif text-[1.75rem] font-semibold leading-tight tracking-tight text-slate-900 min-[400px]:text-3xl sm:text-4xl lg:text-[2.75rem]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-pretty text-base leading-7 text-slate-600 sm:mt-4 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

export function Card({
  as: Comp = "div",
  interactive = false,
  className = "",
  children,
  ...props
}) {
  const hover = interactive
    ? "transition-all duration-300 ease-out motion-safe:hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10"
    : "";
  return (
    <Comp
      className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${hover} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
}

export function CardSkeleton({ withImage = false }) {
  return (
    <Card className="overflow-hidden" aria-hidden="true">
      {withImage && (
        <div className="aspect-[4/3] w-full animate-pulse bg-slate-100" />
      )}
      <div className="space-y-2.5 p-5">
        <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-slate-100" />
        <div className="h-3 w-5/6 animate-pulse rounded bg-slate-100" />
      </div>
    </Card>
  );
}
