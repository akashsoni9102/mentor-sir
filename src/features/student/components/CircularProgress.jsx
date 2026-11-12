import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
export const CircularProgress = ({
  percentage,
  size = 110,
  strokeWidth = 10,
  primaryColor,
  secondaryColor,
  label,
  sublabel
}) => {
  const { theme } = useApp();
  const clampedPercentage = Math.min(100, Math.max(0, percentage));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clampedPercentage / 100) * circumference;
  const defaultPrimary = theme === 'dark' ? '#8257F5' : '#7C3AED';
  const activePrimary = primaryColor || defaultPrimary;
  const defaultSecondary = theme === 'dark' ? 'rgba(199, 184, 255, 0.12)' : 'rgba(124, 58, 237, 0.1)';
  const trackColor = secondaryColor || defaultSecondary;
  return (
    <div className="relative inline-flex flex-col items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90 overflow-visible">
        <defs>
          <linearGradient id={`prog_grad_${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={theme === 'dark' ? '#A78BFA' : '#8B5CF6'} />
            <stop offset="100%" stopColor={activePrimary} />
          </linearGradient>
          <filter id={`glow_${size}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="3"
              floodColor={activePrimary}
              floodOpacity={theme === 'dark' ? '0.45' : '0.25'}
            />
          </filter>
        </defs>

        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={trackColor}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeLinecap="round"
        />

        {/* Animated Progress Arc with Motion */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={`url(#prog_grad_${size})`}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          strokeLinecap="round"
          filter={`url(#glow_${size})`}
        />
      </svg>

      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-1">
        <motion.span
          key={clampedPercentage}
          initial={{ scale: 0.85, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-xl font-black tracking-tight text-slate-900 dark:text-white font-tabular"
        >
          {label !== undefined ? label : `${clampedPercentage}%`}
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
