"use client";

import { useState, ReactNode, useEffect } from "react";
import { Header } from "./header";
import { Sidebar } from "./sidebar";
import { LucideIcon } from "lucide-react";

interface MenuItem {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  href?: string;
  onClick?: () => void;
}

interface DashboardLayoutProps {
  children: ReactNode;
  menuItems: MenuItem[];
}

export function DashboardLayout({ children, menuItems }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load sidebar collapsed state and dark mode preference from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Load dark mode
      const savedTheme = localStorage.getItem("darkMode");
      if (savedTheme === "true") {
        setIsDarkMode(true);
      }

      // Only load sidebar collapsed state on mobile (desktop should always be expanded)
      if (window.innerWidth < 1024) {
        const savedCollapsed = localStorage.getItem("sidebarCollapsed");
        if (savedCollapsed === "true") {
          setSidebarCollapsed(true);
        }
      } else {
        // Desktop: always expanded
        setSidebarCollapsed(false);
      }

      // Listen for storage changes and custom events
      const handleStorageChange = (e: StorageEvent) => {
        if (e.key === "darkMode") {
          setIsDarkMode(e.newValue === "true");
        }
        if (e.key === "sidebarCollapsed" && window.innerWidth < 1024) {
          // Only allow collapse on mobile
          setSidebarCollapsed(e.newValue === "true");
        }
      };

      const handleDarkModeChange = () => {
        const savedTheme = localStorage.getItem("darkMode");
        setIsDarkMode(savedTheme === "true");
      };

      window.addEventListener("storage", handleStorageChange);
      window.addEventListener("darkModeChange", handleDarkModeChange);

      return () => {
        window.removeEventListener("storage", handleStorageChange);
        window.removeEventListener("darkModeChange", handleDarkModeChange);
      };
    }
  }, []);

  // Save sidebar collapsed state to localStorage (only for mobile)
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      localStorage.setItem("sidebarCollapsed", sidebarCollapsed.toString());
    }
  }, [sidebarCollapsed]);

  // On desktop, sidebar should be open by default and always expanded
  // On mobile, sidebar should be closed by default
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        // Desktop: open sidebar by default and always expanded (no collapse)
        setSidebarOpen(true);
        setSidebarCollapsed(false);
      } else {
        // Mobile: close sidebar by default
        setSidebarOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent sidebar collapse on desktop - always keep it expanded
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth >= 1024) {
      setSidebarCollapsed(false);
    }
  }, [sidebarCollapsed]);

  return (
    <div
      className={`min-h-screen transition-colors overflow-x-hidden ${
        isDarkMode ? "bg-[#0a0a0a]" : "bg-background"
      }`}
    >
      <Header 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen}
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
      />
      <div className="flex pt-[73px] overflow-x-hidden">
        <Sidebar 
          menuItems={menuItems} 
          sidebarOpen={sidebarOpen}
          sidebarCollapsed={sidebarCollapsed}
        />
        <main 
          className={`flex-1 p-4 lg:p-6 transition-all duration-300 max-w-full overflow-x-hidden ${
            sidebarOpen 
              ? "lg:ml-64" 
              : "lg:ml-0"
          }`}
        >
          <div className="w-full max-w-full overflow-x-hidden">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

