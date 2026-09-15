import React from "react";

/**
 * Horizontal tab bar used at the top of the Student and Mentor dashboards.
 *
 * tabs: [{ id: string, label: string }]
 * accent: "purple" | "indigo" — matches the two dashboards' color themes.
 */
export default function TabNav({
  tabs,
  activeTab,
  onChange,
  accent = "purple",
}) {
  const accentClasses =
    accent === "indigo"
      ? {
          active: "border-indigo-600 text-indigo-700",
          inactive:
            "border-transparent text-gray-500 hover:text-indigo-600 hover:border-indigo-200",
        }
      : {
          active: "border-purple-600 text-purple-700",
          inactive:
            "border-transparent text-gray-500 hover:text-purple-600 hover:border-purple-200",
        };

  return (
    <div className="border-b border-gray-200 overflow-x-auto">
      <nav className="flex gap-6 min-w-max px-1" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => onChange(tab.id)}
            className={`whitespace-nowrap border-b-2 px-1 py-3 text-sm font-semibold transition-colors ${
              activeTab === tab.id
                ? accentClasses.active
                : accentClasses.inactive
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
