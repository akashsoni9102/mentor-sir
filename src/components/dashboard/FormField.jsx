import React from "react";

const baseInput =
  "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-800 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-100";

/**
 * Generic labeled form control.
 *
 * type: "text" | "number" | "date" | "time" | "datetime-local" | "textarea"
 *       | "select" | "checkbox" | "tags"
 * - "tags" renders a single text input and stores/returns a string[],
 *   splitting on commas (used for things like languages, weakAreas...).
 * - "select" expects options: [{ value, label }]
 */
export default function FormField({
  label,
  type = "text",
  value,
  onChange,
  options = [],
  placeholder,
  required = false,
  className = "",
}) {
  if (type === "checkbox") {
    return (
      <label
        className={`flex items-center gap-2 text-sm text-gray-700 ${className}`}
      >
        <input
          type="checkbox"
          checked={!!value}
          onChange={(e) => onChange(e.target.checked)}
          className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-400"
        />
        {label}
      </label>
    );
  }

  if (type === "textarea") {
    return (
      <div className={className}>
        {label && (
          <label className="mb-1 block text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        <textarea
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className={baseInput}
        />
      </div>
    );
  }

  if (type === "select") {
    return (
      <div className={className}>
        {label && (
          <label className="mb-1 block text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        <select
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className={baseInput}
        >
          <option value="">Select…</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  if (type === "tags") {
    return (
      <div className={className}>
        {label && (
          <label className="mb-1 block text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        <input
          type="text"
          value={Array.isArray(value) ? value.join(", ") : (value ?? "")}
          onChange={(e) =>
            onChange(
              e.target.value
                .split(",")
                .map((v) => v.trim())
                .filter(Boolean),
            )
          }
          placeholder={placeholder || "Comma separated"}
          className={baseInput}
        />
      </div>
    );
  }

  return (
    <div className={className}>
      {label && (
        <label className="mb-1 block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500"> *</span>}
        </label>
      )}
      <input
        type={type}
        value={value ?? ""}
        onChange={(e) =>
          onChange(
            type === "number"
              ? e.target.value === ""
                ? ""
                : Number(e.target.value)
              : e.target.value,
          )
        }
        placeholder={placeholder}
        required={required}
        className={baseInput}
      />
    </div>
  );
}
