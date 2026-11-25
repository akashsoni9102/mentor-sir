import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { motion } from "motion/react";
import { useApp } from "../context/AppContext";

/**
 * CircularProgress — thin wrapper around react-circular-progressbar.
 * Keeps the same public API as the hand-rolled SVG version:
 *   percentage, size, strokeWidth, primaryColor, secondaryColor, label, sublabel
 */
export const CircularProgress = ({
  percentage,
  size = 110,
  strokeWidth = 10,
  primaryColor,
  secondaryColor,
  label,
  sublabel,
}) => {
  const { theme } = useApp();
  const clamped = Math.min(100, Math.max(0, percentage));

  const pathColor = primaryColor || (theme === "dark" ? "#8257F5" : "#7C3AED");
  const trailColor =
    secondaryColor ||
    (theme === "dark" ? "rgba(199,184,255,0.12)" : "rgba(124,58,237,0.10)");

  return (
    <div
      className="relative inline-flex flex-col items-center justify-center"
      style={{ width: size, height: size }}
    >
      <CircularProgressbar
        value={clamped}
        strokeWidth={(strokeWidth / size) * 100}
        styles={buildStyles({
          pathColor,
          trailColor,
          strokeLinecap: "round",
          pathTransitionDuration: 1.1,
        })}
      />
      {/* Centre overlay — label + sublabel */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-1 pointer-events-none">
        <motion.span
          key={clamped}
          initial={{ scale: 0.85, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-xl font-black tracking-tight text-slate-900 dark:text-white"
        >
          {label !== undefined ? label : `${clamped}%`}
        </motion.span>
        {sublabel && (
          <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400 max-w-[70px] leading-tight mt-0.5">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
};
