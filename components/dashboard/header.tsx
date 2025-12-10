"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Hamburger } from "@/components/ui/hamburger";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import {
  Bell,
  LogOut,
  CheckCircle2,
  AlertCircle,
  Info,
  AlertTriangle,
  User,
  Settings,
  Sun,
  Moon,
} from "lucide-react";

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  sidebarCollapsed?: boolean;
  setSidebarCollapsed?: (collapsed: boolean) => void;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  createdAt: string;
  link?: string;
}

export function Header({
  sidebarOpen,
  setSidebarOpen,
  sidebarCollapsed,
  setSidebarCollapsed,
}: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isProfilePage = pathname?.includes("/profile");

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);

  const [userName, setUserName] = useState("John Doe");
  const [userRole, setUserRole] = useState("");
  const [userRoleKey, setUserRoleKey] = useState("superadmin"); // Store the role key for routing
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Load dark mode preference from localStorage
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("darkMode");
      if (savedTheme === "true") {
        setIsDarkMode(true);
      }
    }
  }, []);

  useEffect(() => {
    // Save dark mode preference to localStorage and dispatch event for sidebar sync
    if (typeof window !== "undefined") {
      localStorage.setItem("darkMode", isDarkMode.toString());
      // Dispatch custom event for sidebar to sync immediately
      window.dispatchEvent(new Event("darkModeChange"));
    }
  }, [isDarkMode]);

  useEffect(() => {
    // Get user info from localStorage
    const loadUserInfo = () => {
      if (typeof window !== "undefined") {
        const storedRole = localStorage.getItem("userRole");
        const storedName = localStorage.getItem("userName");

        if (storedName) {
          setUserName(storedName);
        } else {
          // Set default name based on role if userName is not set
          if (storedRole) {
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
      }
    };

    // Load user info on mount
    loadUserInfo();

    // Listen for storage changes (when userName is updated)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "userName" && e.newValue) {
        const newUserName = e.newValue;
        setUserName(newUserName);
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

  useEffect(() => {
    // Load notifications from localStorage
    const savedNotifications = localStorage.getItem("notifications");
    if (savedNotifications) {
      setNotifications(JSON.parse(savedNotifications));
    } else {
      const sampleNotifications: Notification[] = [
        {
          id: "1",
          title: "New User Registered",
          message: "John Doe registered",
          type: "info",
          read: false,
          createdAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
          link: "/dashboard/superadmin/users",
        },
        {
          id: "2",
          title: "Project Created",
          message: "New project by Jane Smith",
          type: "success",
          read: false,
          createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
          link: "/dashboard/superadmin/projects",
        },
        {
          id: "3",
          title: "Status Updated",
          message: "SQL Injection marked as Fixed",
          type: "success",
          read: false,
          createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
          link: "/dashboard/superadmin/projects/vulnerability",
        },
        {
          id: "4",
          title: "Critical Alert",
          message: "Critical vulnerability in Project A",
          type: "error",
          read: true,
          createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          link: "/dashboard/superadmin/projects/vulnerability",
        },
      ];
      setNotifications(sampleNotifications);
      localStorage.setItem(
        "notifications",
        JSON.stringify(sampleNotifications)
      );
    }
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAsRead = (id: string) => {
    const updatedNotifications = notifications.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
    setNotifications(updatedNotifications);
    localStorage.setItem("notifications", JSON.stringify(updatedNotifications));
  };

  const handleMarkAllAsRead = () => {
    const updatedNotifications = notifications.map((n) => ({
      ...n,
      read: true,
    }));
    setNotifications(updatedNotifications);
    localStorage.setItem("notifications", JSON.stringify(updatedNotifications));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle2 className="h-3.5 w-3.5 text-green-500 shrink-0" />;
      case "error":
        return <AlertCircle className="h-3.5 w-3.5 text-red-500 shrink-0" />;
      case "warning":
        return (
          <AlertTriangle className="h-3.5 w-3.5 text-yellow-500 shrink-0" />
        );
      default:
        return <Info className="h-3.5 w-3.5 text-blue-500 shrink-0" />;
    }
  };

  const formatTimeAgo = (date: string) => {
    const now = new Date();
    const notificationDate = new Date(date);
    const diffInSeconds = Math.floor(
      (now.getTime() - notificationDate.getTime()) / 1000
    );

    if (diffInSeconds < 60) return "Now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400)
      return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  const openLogoutDialog = () => {
    setLogoutDialogOpen(true);
  };

  const confirmLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    setLogoutDialogOpen(false);
    router.push("/login");
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors ${
          isDarkMode
            ? "bg-[#171717] border-[#262626]"
            : "bg-white border-gray-300"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-4 lg:px-6">
          <div className="flex items-center space-x-4">
            {/* Mobile Menu Toggle */}
            <Hamburger
              isOpen={sidebarOpen}
              isDarkMode={isDarkMode}
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden"
              aria-label="Toggle mobile menu"
            />
            <h1
              className={`text-xl font-bold ${
                isDarkMode ? "text-[#f5f5f5]" : "text-foreground"
              }`}
            >
              EnProbe
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              {/* <Search
                className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 ${
                  isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                }`}
              /> */}
              {/* <Input
                type="text"
                placeholder="Search..."
                className={`pl-10 w-64 ${
                  isDarkMode
                    ? "bg-[#262626] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373] focus:border-[#404040]"
                    : ""
                }`}
              /> */}
            </div>

            {/* Notifications */}
            <Popover open={notificationOpen} onOpenChange={setNotificationOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`relative h-10 w-10 rounded-lg transition-all duration-200 active:scale-[0.97] cursor-pointer ${
                    isDarkMode
                      ? " text-neutral-400 hover:text-white hover:bg-neutral-800"
                      : " text-neutral-800"
                  }`}
                >
                  <Bell className="h-[18px] w-[18px]" />
                  {unreadCount > 0 && (
                    <span
                      className={`absolute -top-0 -right-0 h-[15px] min-w-[15px] px-1 rounded-full flex items-center justify-center text-[10px] font-bold ring-2 ${
                        isDarkMode
                          ? "bg-gradient-to-b from-neutral-200 to-neutral-400 text-black ring-[#171717]"
                          : "bg-gradient-to-b from-neutral-600 to-neutral-800 text-white ring-white"
                      }`}
                    >
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className={`w-72 p-0 ${
                  isDarkMode ? "bg-[#171717] border-[#262626]" : "bg-white"
                }`}
                align="end"
                sideOffset={5}
              >
                <div
                  className={`flex items-center justify-between px-4 py-3 border-b ${
                    isDarkMode ? "border-[#262626]" : ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <h3
                      className={`font-semibold text-sm ${
                        isDarkMode ? "text-[#f5f5f5]" : ""
                      }`}
                    >
                      Notifications
                    </h3>
                    {unreadCount > 0 && (
                      <Badge
                        variant="secondary"
                        className={`h-5 px-1.5 text-xs ${
                          isDarkMode ? "bg-[#262626] text-[#f5f5f5]" : ""
                        }`}
                      >
                        {unreadCount}
                      </Badge>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`h-7 text-xs px-2 ${
                        isDarkMode ? "text-[#e5e5e5] hover:bg-[#262626]" : ""
                      }`}
                      onClick={handleMarkAllAsRead}
                    >
                      Clear
                    </Button>
                  )}
                </div>
                <ScrollArea className="h-[350px]">
                  {notifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 px-4">
                      <Bell
                        className={`h-10 w-10 mb-2 ${
                          isDarkMode
                            ? "text-[#737373]"
                            : "text-muted-foreground/50"
                        }`}
                      />
                      <p
                        className={`text-xs ${
                          isDarkMode
                            ? "text-[#737373]"
                            : "text-muted-foreground"
                        }`}
                      >
                        No notifications
                      </p>
                    </div>
                  ) : (
                    <div className="divide-y">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`px-3 py-2.5 cursor-pointer transition-colors ${
                            isDarkMode
                              ? `hover:bg-[#262626] ${
                                  !notification.read ? "bg-[#262626]/50" : ""
                                }`
                              : `hover:bg-neutral-50 ${
                                  !notification.read ? "bg-blue-50/50" : ""
                                }`
                          }`}
                          onClick={() => {
                            if (notification.link) {
                              router.push(notification.link);
                            }
                            if (!notification.read) {
                              handleMarkAsRead(notification.id);
                            }
                            setNotificationOpen(false);
                          }}
                        >
                          <div className="flex items-start gap-2.5">
                            <div className="mt-0.5 shrink-0">
                              {getNotificationIcon(notification.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-0.5">
                                <p
                                  className={`text-xs font-medium leading-tight ${
                                    isDarkMode ? "text-[#e5e5e5]" : ""
                                  } ${
                                    !notification.read
                                      ? "font-semibold"
                                      : "font-normal"
                                  }`}
                                >
                                  {notification.title}
                                </p>
                                {!notification.read && (
                                  <div className="h-1.5 w-1.5 bg-blue-500 rounded-full shrink-0 mt-1" />
                                )}
                              </div>
                              <p
                                className={`text-xs leading-tight mb-1 line-clamp-2 ${
                                  isDarkMode
                                    ? "text-[#a3a3a3]"
                                    : "text-muted-foreground"
                                }`}
                              >
                                {notification.message}
                              </p>
                              <p
                                className={`text-[10px] ${
                                  isDarkMode
                                    ? "text-[#737373]"
                                    : "text-muted-foreground"
                                }`}
                              >
                                {formatTimeAgo(notification.createdAt)}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </ScrollArea>
              </PopoverContent>
            </Popover>

            {/* Theme Toggle Button */}
            <Button
              variant="ghost"
              size="icon"
              className={`relative cursor-pointer ${
                isDarkMode
                  ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5] "
                  : ""
              }`}
              title={
                isDarkMode ? "Switch to light mode" : "Switch to dark mode"
              }
              onClick={() => setIsDarkMode(!isDarkMode)}
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>

            {/* User Profile */}
            <Popover open={profileOpen} onOpenChange={setProfileOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`relative cursor-pointer ${
                    isDarkMode
                      ? `text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5] ${
                          isProfilePage ? "bg-[#262626]" : ""
                        }`
                      : isProfilePage
                      ? "bg-neutral-100"
                      : ""
                  }`}
                >
                  <Avatar className="h-8 w-8">
                    <AvatarFallback
                      className={`text-xs ${
                        isDarkMode
                          ? "bg-[#262626] text-[#f5f5f5]"
                          : "bg-neutral-100"
                      }`}
                    >
                      {getInitials(userName)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className={`w-64 p-0 ${
                  isDarkMode ? "bg-[#171717] border-[#262626]" : "bg-white"
                }`}
                align="end"
                sideOffset={5}
              >
                <div
                  className={`p-4 border-b ${
                    isDarkMode ? "border-[#262626]" : ""
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback
                        className={`text-sm ${
                          isDarkMode
                            ? "bg-[#262626] text-[#f5f5f5]"
                            : "bg-neutral-100"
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
                          isDarkMode
                            ? "text-[#737373]"
                            : "text-muted-foreground"
                        }`}
                      >
                        {userRole}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-2">
                  <Link
                    href={`/dashboard/${userRoleKey}/profile`}
                    onClick={() => setProfileOpen(false)}
                  >
                    <Button
                      variant="ghost"
                      className={`w-full justify-start  cursor-pointer hover:bg- ${
                        isDarkMode ? "text-[#e5e5e5] hover:bg-[#262626]" : ""
                      }`}
                      size="sm"
                    >
                      <User className="mr-2 h-4 w-4" />
                      View Profile
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start cursor-pointer ${
                      isDarkMode ? "text-[#e5e5e5] hover:bg-[#262626]" : ""
                    }`}
                    size="sm"
                  >
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Button>
                  <div
                    className={`border-t my-1 ${
                      isDarkMode ? "border-[#262626]" : ""
                    }`}
                  />
                  <Button
                    variant="ghost"
                    className={`w-full cursor-pointer justify-start text-destructive hover:text-destructive ${
                      isDarkMode ? "hover:bg-[#262626]" : ""
                    }`}
                    size="sm"
                    onClick={openLogoutDialog}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </header>

      {/* Logout Confirmation Dialog */}
      <AlertDialog open={logoutDialogOpen} onOpenChange={setLogoutDialogOpen}>
        <AlertDialogContent className="sm:max-w-[425px] bg-[#f5f5f5]">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. You will need to login again to
              access your account.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmLogout}
              className="bg-white text-black hover:bg-gray-50 border border-gray-300"
            >
              Logout
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
