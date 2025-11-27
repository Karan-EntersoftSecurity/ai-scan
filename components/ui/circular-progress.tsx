"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface CircularProgressProps {
  value: number; // 0-100
  size?: number;
  strokeWidth?: number;
  className?: string;
  label?: string;
  showValue?: boolean;
  color?: string;
}

export function CircularProgress({
  value,
  size = 25,
  strokeWidth = 3,
  className,
  label,
  showValue = false,
  color = "#000000",
}: CircularProgressProps) {
  const isDarkMode = useDarkMode();
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;
  
  // Determine colors based on dark mode
  const backgroundColor = isDarkMode ? "#404040" : "#7E7E7E";
  const tickColor = isDarkMode ? "#f5f5f5" : "#000000";

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div className="relative inline-flex items-center justify-center group cursor-pointer">
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={backgroundColor}
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-500 ease-in-out"
          />
        </svg>
        {/* Value text or Tick mark */}
        {Math.round(value) === 100 ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <Check 
              className="w-3 h-3" 
              strokeWidth={3}
              style={{ color: tickColor }}
            />
          </div>
        ) : showValue ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-semibold" style={{ color }}>
              {Math.round(value)}%
            </span>
          </div>
        ) : null}
        {/* Hover tooltip */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-xs px-2 py-1 rounded-md border shadow-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 whitespace-nowrap z-50">
          {Math.round(value)}% Complete
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-popover border-r border-b rotate-45"></div>
        </div>
      </div>
      {label && (
        <span className="text-xs text-muted-foreground text-center">
          {label}
        </span>
      )}
    </div>
  );
}
