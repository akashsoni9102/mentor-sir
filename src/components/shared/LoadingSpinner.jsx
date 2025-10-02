import React from "react";
import { Loader2 } from "lucide-react";

const LoadingSpinner = ({ 
  size = "default", 
  text = "Loading...", 
  className = "",
  showText = true,
  color = "purple" 
}) => {
  const sizeClasses = {
    small: "w-4 h-4",
    default: "w-6 h-6", 
    large: "w-8 h-8",
    xl: "w-12 h-12"
  };

  const colorClasses = {
    purple: "text-purple-600",
    indigo: "text-indigo-600",
    blue: "text-blue-600",
    white: "text-white"
  };

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <Loader2 
        className={`${sizeClasses[size]} ${colorClasses[color]} animate-spin transition-all duration-300`} 
      />
      {showText && (
        <span className={`font-medium ${colorClasses[color]} animate-pulse`}>
          {text}
        </span>
      )}
    </div>
  );
};

export default LoadingSpinner;
