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

  // On desktop, sidebar should be open by default but can be collapsed
  // On mobile, sidebar should be closed by default
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        // Desktop: open sidebar by default
        setSidebarOpen(true);
      } else {
        // Mobile: close sidebar by default
        setSidebarOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen}
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
      />
      <div className="flex pt-[73px]">
        <Sidebar 
          menuItems={menuItems} 
          sidebarOpen={sidebarOpen}
          sidebarCollapsed={sidebarCollapsed}
        />
        <main 
          className={`flex-1 p-4 lg:p-6 transition-all duration-300 ${
            sidebarCollapsed 
              ? "lg:ml-20" 
              : sidebarOpen 
                ? "lg:ml-64" 
                : "lg:ml-0"
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  );
}

