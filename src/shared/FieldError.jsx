import React from "react";
import { AlertCircle } from "lucide-react";

/**
 * Inline validation helpers.
 *
 *   <input id="email" {...fieldA11y("email", errors.email)} />
 *   <FieldError id="email-error" message={errors.email} />
 *
 * Field-level problems belong next to the field (not in a toast or a modal):
 * the user is already looking there and still has what they typed.
 */

/** Small red message under a field. Renders nothing when there is no message. */
export const FieldError = ({ id, message, className = "" }) =>
  message ? (
    <p
      id={id}
      role="alert"
      className={`mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400 ${className}`}
    >
      {message}
    </p>
  ) : null;

/** aria attributes that link an input to its FieldError (`<name>-error`). */
export const fieldA11y = (name, error) => ({
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${name}-error` : undefined,
});

/** Red ring for an invalid input — append to the input's className. */
export const invalidRing = (error) =>
  error ? "!border-rose-400 focus:!ring-rose-400" : "";

/**
 * Form-level banner for errors that are not about one field
 * (wrong password, server rejected the form, network down...).
 * tone: "error" | "success" | "info"
 */
export const FormAlert = ({ message, tone = "error", children }) => {
  if (!message && !children) return null;
  const palette = {
    error:
      "bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-950/40 dark:border-rose-500/30 dark:text-rose-300",
    success:
      "bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-500/30 dark:text-emerald-300",
    info: "bg-sky-50 border-sky-200 text-sky-700 dark:bg-sky-950/40 dark:border-sky-500/30 dark:text-sky-300",
  }[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-sm ${palette}`}
    >
      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
      <div className="min-w-0 break-words">{message || children}</div>
    </div>
  );
};

/** Live checklist shown under a password field while the user types. */
export const PASSWORD_RULES = [
  { id: "len", label: "10+ characters", test: (v) => v.length >= 10 },
  { id: "low", label: "lowercase letter", test: (v) => /[a-z]/.test(v) },
  { id: "up", label: "uppercase letter", test: (v) => /[A-Z]/.test(v) },
  { id: "num", label: "number", test: (v) => /\d/.test(v) },
  { id: "sym", label: "special character", test: (v) => /[^A-Za-z0-9]/.test(v) },
];

export const PasswordRules = ({ value = "" }) => (
  <ul id="password-rules" className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px]" aria-label="Password requirements">
    {PASSWORD_RULES.map((r) => {
      const ok = r.test(value);
      return (
        <li
          key={r.id}
          className={ok ? "text-emerald-600 dark:text-emerald-400" : "text-gray-500 dark:text-slate-400"}
        >
          <span aria-hidden="true">{ok ? "✓" : "○"}</span> {r.label}
          <span className="sr-only">{ok ? " (met)" : " (not met yet)"}</span>
        </li>
      );
    })}
  </ul>
);
