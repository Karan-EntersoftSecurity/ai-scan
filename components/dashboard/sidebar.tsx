"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { LucideIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface MenuItem {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  href?: string;
  onClick?: () => void;
}

interface SidebarProps {
  menuItems: MenuItem[];
  sidebarOpen: boolean;
  sidebarCollapsed?: boolean;
}

export function Sidebar({ menuItems, sidebarOpen, sidebarCollapsed }: SidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const organisationId = searchParams.get("organisationId");
  const [userName, setUserName] = useState("John Doe");
  const [userRole, setUserRole] = useState("");

  // Get user info from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedRole = localStorage.getItem("userRole");
      const storedName = localStorage.getItem("userName");
      
      if (storedName) {
        setUserName(storedName);
      }
      
      if (storedRole) {
        // Format role: "superadmin" -> "Super Admin", "admin" -> "Admin", etc.
        const roleMapping: { [key: string]: string } = {
          superadmin: "Super Admin",
          admin: "Admin",
          client: "Client",
          tester: "Tester",
          developer: "Developer",
        };
        
        const lowerRole = storedRole.toLowerCase();
        const formattedRole = roleMapping[lowerRole] || 
          storedRole
            .replace(/([a-z])([A-Z])/g, "$1 $2") // Add space before capital letters
            .split(/[\s_-]+/) // Split on spaces, underscores, or hyphens
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(" ");
        setUserRole(formattedRole);
      }
    }
  }, []);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const isItemActive = (item: MenuItem) => {
    if (item.active) return true;
    if (!item.href) return false;

    // Normalize paths (remove trailing slashes for comparison)
    const normalizedPathname =
      pathname.endsWith("/") && pathname !== "/"
        ? pathname.slice(0, -1)
        : pathname;
    const normalizedHref =
      item.href.endsWith("/") && item.href !== "/"
        ? item.href.slice(0, -1)
        : item.href;

    // Exact match only - don't match parent routes to child routes
    if (normalizedPathname === normalizedHref) return true;

    // Keep Organisation tab active when organisationId is present in query params
    if (
      item.label === "Organisation" &&
      item.href === "/dashboard/superadmin/organisation" &&
      organisationId &&
      pathname?.includes("/dashboard/superadmin/projects")
    ) {
      return true;
    }

    return false;
  };

  const isProfilePage = pathname?.includes("/profile");

  return (
    <aside
      className={`${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      } fixed top-[73px] left-0 bottom-0 z-40 w-64 border-r border-gray-300 dark:border-border transition-transform duration-300 ease-in-out lg:transition-none lg:translate-x-0 flex flex-col bg-white dark:bg-[#202020]`}
      style={{ height: "calc(100vh - 73px)" }}
    >
      <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = isItemActive(item);

          if (item.href) {
            return (
              <Link
                key={index}
                href={item.href}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-neutral-200 text-foreground "
                    : "text-foreground hover:bg-neutral-100"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          }

          return (
            <button
              key={index}
              onClick={item.onClick}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-neutral-200 text-foreground"
                  : "text-foreground hover:bg-neutral-100"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
      {/* Avatar at bottom */}
      <div className="p-4 border-t border-gray-300 dark:border-border">
        <Link href="/dashboard/superadmin/profile">
          <div
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer ${
              isProfilePage
                ? "bg-neutral-200 text-foreground"
                : "text-foreground hover:bg-neutral-100"
            }`}
          >
            <Avatar className="h-10 w-10">
              <AvatarFallback className="text-sm bg-neutral-100">
                {getInitials(userName)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{userName}</p>
              <p className="text-xs text-muted-foreground truncate">
                {userRole}
              </p>
            </div>
          </div>
        </Link>
      </div>
    </aside>
  );
}
