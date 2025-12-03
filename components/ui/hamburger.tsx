"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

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
          "h-9 w-9 rounded-md flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          isDarkMode
            ? "text-[#a3a3a3] hover:text-[#f5f5f5] hover:bg-[#262626] focus-visible:ring-[#525252] focus-visible:ring-offset-[#171717]"
            : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 focus-visible:ring-neutral-400 focus-visible:ring-offset-white",
          className
        )}
        {...props}
      >
        {isOpen ? (
          <X className="h-5 w-5" strokeWidth={2} />
        ) : (
          <Menu className="h-5 w-5" strokeWidth={2} />
        )}
      </button>
    );
  }
);

Hamburger.displayName = "Hamburger";

export { Hamburger };
