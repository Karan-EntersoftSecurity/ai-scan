"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface HamburgerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isOpen: boolean;
  isDarkMode?: boolean;
}

const Hamburger = React.forwardRef<HTMLButtonElement, HamburgerProps>(
  ({ className, isOpen, isDarkMode = false, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "group relative h-10 w-10 rounded-lg transition-all duration-200 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.97]",
          isDarkMode
            ? "bg-gradient-to-b from-[#252525] to-[#1a1a1a] border border-[#333333] hover:border-[#444444]  focus-visible:ring-[#525252] focus-visible:ring-offset-[#171717]"
            : "bg-gradient-to-b from-white to-neutral-50 border border-neutral-200 hover:border-neutral-300  focus-visible:ring-neutral-400 focus-visible:ring-offset-white",
          className
        )}
        {...props}
      >
        <div className="relative flex flex-col justify-center items-center w-[16px] h-[12px]">
          {/* Top line */}
          <span
            className={cn(
              "absolute h-[2px] rounded-full transition-all duration-300 ease-[cubic-bezier(0.68,-0.6,0.32,1.6)] origin-center",
              isDarkMode
                ? "bg-[#9ca3af] group-hover:bg-white"
                : "bg-neutral-500 group-hover:bg-neutral-800",
              isOpen
                ? "w-[16px] top-1/2 -translate-y-1/2 rotate-45"
                : "w-[16px] top-0"
            )}
          />
          {/* Middle line */}
          <span
            className={cn(
              "absolute h-[2px] top-1/2 -translate-y-1/2 rounded-full transition-all duration-200 origin-center",
              isDarkMode
                ? "bg-[#9ca3af] group-hover:bg-white"
                : "bg-neutral-500 group-hover:bg-neutral-800",
              isOpen
                ? "w-0 opacity-0 scale-x-0"
                : "w-[12px] opacity-100 scale-x-100"
            )}
          />
          {/* Bottom line */}
          <span
            className={cn(
              "absolute h-[2px] rounded-full transition-all duration-300 ease-[cubic-bezier(0.68,-0.6,0.32,1.6)] origin-center",
              isDarkMode
                ? "bg-[#9ca3af] group-hover:bg-white"
                : "bg-neutral-500 group-hover:bg-neutral-800",
              isOpen
                ? "w-[16px] top-1/2 -translate-y-1/2 -rotate-45"
                : "w-[8px] bottom-0"
            )}
          />
        </div>
      </button>
    );
  }
);

Hamburger.displayName = "Hamburger";

export { Hamburger };
