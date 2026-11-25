import { AlertCircle } from "lucide-react";
import React from "react";

/**
 * FormField — unified Input, Textarea, Select wrapper — Phase 5 reusable component.
 * C-23/H-04 FIX: Consistent focus rings, label association, error display.
 *
 * Usage:
 *   <FormField label="Email" error={errors.email} required>
 *     <FormField.Input type="email" value={email} onChange={...} />
 *   </FormField>
 *
 *   Or shorthand:
 *   <Input label="Email" type="email" error={errors.email} value={...} onChange={...} />
 */

const inputBaseClasses = [
  "w-full rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-white",
  "bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700",
  "placeholder:text-slate-400 dark:placeholder:text-slate-500",
  "transition-colors duration-150",
  "focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500",
  "disabled:opacity-50 disabled:cursor-not-allowed",
].join(" ");

const errorInputClasses = "border-rose-400 focus:ring-rose-400 focus:border-rose-400";

/** Wrapper with label + error */
export function FormField({ label, error, helperText, required, htmlFor, className = "", children }) {
  return (
    <div className={["space-y-1.5", className].join(" ")}>
      {label && (
        <label
          htmlFor={htmlFor}
          className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          {label}
          {required && <span className="text-rose-500 ml-0.5" aria-hidden="true">*</span>}
        </label>
      )}
      {children}
      {error && (
        <p role="alert" className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400 font-medium">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
      {!error && helperText && (
        <p className="text-xs text-slate-500 dark:text-slate-400">{helperText}</p>
      )}
    </div>
  );
}

/** Input */
export const Input = React.forwardRef(function Input(
  { label, error, helperText, required, id, className = "", ...props },
  ref
) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
  return (
    <FormField label={label} error={error} helperText={helperText} required={required} htmlFor={inputId}>
      <input
        ref={ref}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={[inputBaseClasses, error ? errorInputClasses : "", className].join(" ")}
        {...props}
      />
    </FormField>
  );
});

/** Textarea */
export const Textarea = React.forwardRef(function Textarea(
  { label, error, helperText, required, id, rows = 4, className = "", ...props },
  ref
) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
  return (
    <FormField label={label} error={error} helperText={helperText} required={required} htmlFor={inputId}>
      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        aria-invalid={!!error}
        className={[inputBaseClasses, "resize-none", error ? errorInputClasses : "", className].join(" ")}
        {...props}
      />
    </FormField>
  );
});

/** Select */
export const Select = React.forwardRef(function Select(
  { label, error, helperText, required, id, className = "", children, ...props },
  ref
) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
  return (
    <FormField label={label} error={error} helperText={helperText} required={required} htmlFor={inputId}>
      <select
        ref={ref}
        id={inputId}
        aria-invalid={!!error}
        className={[inputBaseClasses, "cursor-pointer", error ? errorInputClasses : "", className].join(" ")}
        {...props}
      >
        {children}
      </select>
    </FormField>
  );
});

export default FormField;
