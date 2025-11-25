"use client";

import { useState, ReactNode } from "react";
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

  return (
    <div className="min-h-screen bg-background">
      <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex pt-[73px]">
        <Sidebar menuItems={menuItems} sidebarOpen={sidebarOpen} />
        <main className="flex-1 p-4 lg:p-6 lg:ml-64">
          {children}
        </main>
      </div>
    </div>
  );
}

