"use client";

import { useState, useEffect, startTransition } from "react";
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

export function Sidebar({
  menuItems,
  sidebarOpen,
  sidebarCollapsed,
}: SidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const organisationId = searchParams?.get("organisationId");

  const [userName, setUserName] = useState("John Doe");
  const [userRole, setUserRole] = useState("");
  const [userRoleKey, setUserRoleKey] = useState("superadmin"); // Store the role key for routing
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load dark mode preference from localStorage and sync with header
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("darkMode");
      if (savedTheme === "true") {
        startTransition(() => {
          setIsDarkMode(true);
        });
      }

      // Listen for storage changes (when header toggles dark mode)
      const handleStorageChange = (e: StorageEvent) => {
        if (e.key === "darkMode") {
          startTransition(() => {
            setIsDarkMode(e.newValue === "true");
          });
        }
      };

      // Listen for custom event (for same-window updates)
      const handleDarkModeChange = () => {
        const savedTheme = localStorage.getItem("darkMode");
        startTransition(() => {
          setIsDarkMode(savedTheme === "true");
        });
      };

      window.addEventListener("storage", handleStorageChange);
      window.addEventListener("darkModeChange", handleDarkModeChange);

      return () => {
        window.removeEventListener("storage", handleStorageChange);
        window.removeEventListener("darkModeChange", handleDarkModeChange);
      };
    }
  }, []);

  // Get user info from localStorage
  useEffect(() => {
    const loadUserInfo = () => {
      if (typeof window !== "undefined") {
        const storedRole = localStorage.getItem("userRole");
        const storedName = localStorage.getItem("userName");

        startTransition(() => {
          if (storedName) {
            setUserName(storedName);
          } else if (storedRole) {
            // Set default name based on role if userName is not set
            const roleMapping: { [key: string]: string } = {
              superadmin: "Super Admin",
              admin: "Admin",
              client: "Client",
              tester: "Tester",
              developer: "Developer",
            };
            const lowerRole = storedRole.toLowerCase();
            const defaultName = roleMapping[lowerRole] || "User";
            setUserName(defaultName);
            localStorage.setItem("userName", defaultName);
          }

          if (storedRole) {
            setUserRoleKey(storedRole); // Store the role key for routing
            const roleMapping: { [key: string]: string } = {
              superadmin: "Super Admin",
              admin: "Admin",
              client: "Client",
              tester: "Tester",
              developer: "Developer",
            };

            const lowerRole = storedRole.toLowerCase();
            const formattedRole =
              roleMapping[lowerRole] ||
              storedRole
                .replace(/([a-z])([A-Z])/g, "$1 $2")
                .split(/[\s_-]+/)
                .map(
                  (word) =>
                    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
                )
                .join(" ");
            setUserRole(formattedRole);
          }
        });
      }
    };

    // Load user info on mount
    loadUserInfo();

    // Listen for storage changes (when userName is updated)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "userName" && e.newValue) {
        const newUserName = e.newValue;
        startTransition(() => {
          setUserName(newUserName);
        });
      }
      if (e.key === "userRole" && e.newValue) {
        loadUserInfo();
      }
    };

    // Listen for custom event (for same-window updates)
    const handleUserInfoChange = () => {
      loadUserInfo();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("userInfoChange", handleUserInfoChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("userInfoChange", handleUserInfoChange);
    };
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

    // Exact match only
    if (normalizedPathname === normalizedHref) return true;

    // Keep Organisation tab active when organisationId is present (for superadmin)
    if (
      item.label === "Organisation" &&
      item.href?.includes("/organisation") &&
      organisationId &&
      pathname?.includes("/projects")
    ) {
      return true;
    }

    // Keep Projects tab active when on vulnerability or checklist pages
    if (
      item.label === "Projects" &&
      item.href?.includes("/projects") &&
      (pathname?.includes("/projects/vulnerability") ||
        pathname?.includes("/projects/checklist"))
    ) {
      return true;
    }

    return false;
  };

  const isProfilePage = pathname?.includes("/profile");

  // Always show full width sidebar with labels on all screen sizes
  return (
    <aside
      className={`${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      } fixed top-[73px] left-0 bottom-0 z-40 w-64 border-r transition-all duration-300 ease-in-out lg:translate-x-0 flex flex-col ${
        isDarkMode
          ? "bg-[#171717] border-[#262626]"
          : "bg-white border-gray-300"
      }`}
      style={{ height: "calc(100vh - 73px)" }}
    >
      <nav
        className="p-4 space-y-2 flex-1 overflow-y-auto overflow-x-hidden"
      >
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const active = isItemActive(item);

          if (item.href) {
            return (
              <Link
                key={index}
                href={item.href}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  active
                    ? isDarkMode
                      ? "bg-[#262626] text-[#f5f5f5]"
                      : "bg-neutral-200 text-foreground"
                    : isDarkMode
                    ? "text-[#e5e5e5] hover:bg-[#262626]"
                    : "text-foreground hover:bg-neutral-100"
                }`}
              >
                <Icon
                  className={`h-5 w-5 shrink-0 ${
                    active
                      ? isDarkMode
                        ? "text-[#f5f5f5]"
                        : ""
                      : isDarkMode
                      ? "text-[#a3a3a3]"
                      : ""
                  }`}
                />
                  <span className="font-medium">{item.label}</span>
              </Link>
            );
          }

          return (
            <button
              key={index}
              onClick={item.onClick}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                active
                  ? isDarkMode
                    ? "bg-[#262626] text-[#f5f5f5]"
                    : "bg-neutral-200 text-foreground"
                  : isDarkMode
                  ? "text-[#e5e5e5] hover:bg-[#262626]"
                  : "text-foreground hover:bg-neutral-100"
              }`}
            >
              <Icon
                className={`h-5 w-5 shrink-0 ${
                  active
                    ? isDarkMode
                      ? "text-[#f5f5f5]"
                      : ""
                    : isDarkMode
                    ? "text-[#a3a3a3]"
                    : ""
                }`}
              />
                <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Avatar at bottom */}
      <div
        className={`p-4 border-t ${
          isDarkMode ? "border-[#262626]" : "border-gray-300"
        }`}
      >
        <Link
          href={`/dashboard/${userRoleKey}/profile`}
        >
          <div
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer ${
              isProfilePage
                ? isDarkMode
                  ? "bg-[#262626] text-[#f5f5f5]"
                  : "bg-neutral-200 text-foreground"
                : isDarkMode
                ? "text-[#e5e5e5] hover:bg-[#262626]"
                : "text-foreground hover:bg-neutral-100"
            }`}
          >
            <Avatar
              className="h-10 w-10 shrink-0"
            >
              <AvatarFallback
                className={`text-sm ${
                  isDarkMode ? "bg-[#262626] text-[#f5f5f5]" : "bg-neutral-100"
                }`}
              >
                {getInitials(userName)}
              </AvatarFallback>
            </Avatar>
              <div className="flex-1 min-w-0">
                <p
                  className={`font-semibold text-sm truncate ${
                    isDarkMode ? "text-[#f5f5f5]" : ""
                  }`}
                >
                  {userName.toLowerCase().startsWith("mr.") || userName.toLowerCase().startsWith("mr ") 
                    ? userName 
                    : `Mr. ${userName}`}
                </p>
                <p
                  className={`text-xs truncate ${
                    isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                  }`}
                >
                  {userRole}
                </p>
              </div>
          </div>
        </Link>
      </div>
    </aside>
  );
}
