"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { useDarkMode } from "@/hooks/use-dark-mode";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { toast } from "sonner";
import {
  LayoutDashboard,
  Users,
  Settings,
  Building2,
  BarChart3,
  Save,
  Bell,
  Shield,
  Globe,
  Mail,
  Lock,
  Palette,
  FileText,
} from "lucide-react";

function SettingsPage() {
  const router = useRouter();
  const params = useParams();
  const role = params?.role as string;
  const isDarkMode = useDarkMode();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState("general");

  // Helper classes for dark mode
  const cardClass = isDarkMode
    ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
    : "";
  const cardTitleClass = isDarkMode ? "text-[#f5f5f5]" : "";
  const cardDescClass = isDarkMode ? "text-[#e5e5e5]" : "";
  const labelClass = isDarkMode ? "text-[#f5f5f5]" : "";
  const inputClass = isDarkMode
    ? "bg-[#262626] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373] focus:border-[#404040]"
    : "";
  const selectContentClass = isDarkMode
    ? "bg-[#171717] border-[#262626]"
    : "bg-white border shadow-lg";
  const selectTriggerClass = isDarkMode
    ? "bg-[#262626] border-[#262626] text-[#e5e5e5]"
    : "";
  const textareaClass = isDarkMode
    ? "bg-[#262626] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373] focus:border-[#404040]"
    : "";
  const mutedTextClass = isDarkMode
    ? "text-[#737373]"
    : "text-muted-foreground";

  // Get current user email for client
  const getCurrentUserEmail = () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("userEmail") || "";
    }
    return "";
  };

  // General Settings - Different for client vs superadmin vs tester vs developer
  const [generalSettings, setGeneralSettings] = useState<any>(
    role === "client"
      ? {
          // Client-specific settings
          companyName: "Acme Corporation",
          contactEmail: getCurrentUserEmail(),
          contactPhone: "",
          address: "",
          timezone: "UTC",
        }
      : role === "tester" || role === "developer"
      ? {
          // Tester/Developer-specific settings
          contactEmail: getCurrentUserEmail(),
          contactPhone: "",
          timezone: "UTC",
        }
      : {
          // Superadmin settings (unchanged)
          appName: "EnProbe",
          appDescription: "Vulnerability Management System",
          supportEmail: "support@enprobe.com",
          contactPhone: "+1 234-567-8900",
          defaultLanguage: "en",
          timezone: "UTC",
        }
  );

  // Change Password
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    vulnerabilityAlerts: true,
    projectUpdates: true,
    userActivity: false,
    weeklyReports: true,
  });

  // Appearance Settings
  const [appearanceSettings, setAppearanceSettings] = useState({
    theme: "light",
    language: "en",
    dateFormat: "MM/DD/YYYY",
    timeFormat: "12h",
  });

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    const userRole = localStorage.getItem("userRole");

    if (
      auth !== "true" ||
      !userRole ||
      (userRole !== "superadmin" &&
        userRole !== "client" &&
        userRole !== "tester" &&
        userRole !== "developer")
    ) {
      router.push("/login");
    } else if (userRole !== role) {
      router.push(`/dashboard/${userRole}`);
    } else {
      setIsAuthenticated(true);
    }
  }, [router, role]);

  // Load settings after component mounts
  useEffect(() => {
    if (isAuthenticated) {
      loadSettings();
    }
  }, [isAuthenticated]);

  // Listen for system theme changes when "system" theme is selected
  useEffect(() => {
    if (appearanceSettings.theme === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      
      const handleSystemThemeChange = (e: MediaQueryListEvent) => {
        localStorage.setItem("darkMode", e.matches.toString());
        window.dispatchEvent(new Event("darkModeChange"));
      };
      
      // Set initial value
      localStorage.setItem("darkMode", mediaQuery.matches.toString());
      window.dispatchEvent(new Event("darkModeChange"));
      
      // Listen for changes
      mediaQuery.addEventListener("change", handleSystemThemeChange);
      
      return () => {
        mediaQuery.removeEventListener("change", handleSystemThemeChange);
      };
    }
  }, [appearanceSettings.theme]);

  const loadSettings = () => {
    const savedGeneral = localStorage.getItem(
      role === "client"
        ? "clientGeneralSettings"
        : role === "tester"
        ? "testerGeneralSettings"
        : role === "developer"
        ? "developerGeneralSettings"
        : "generalSettings"
    );
    const savedNotifications = localStorage.getItem("notificationSettings");
    const savedAppearance = localStorage.getItem("appearanceSettings");

    if (savedGeneral) {
      setGeneralSettings(JSON.parse(savedGeneral));
    } else if (role === "client") {
      // Initialize client settings with email from localStorage
      setGeneralSettings({
        companyName: "Acme Corporation",
        contactEmail: getCurrentUserEmail(),
        contactPhone: "",
        address: "",
        timezone: "UTC",
      });
    }
    if (savedNotifications)
      setNotificationSettings(JSON.parse(savedNotifications));
    if (savedAppearance) {
      const savedAppearanceSettings = JSON.parse(savedAppearance);
      // Preserve theme if it exists, otherwise default to "light"
      const theme = savedAppearanceSettings.theme || "light";
      setAppearanceSettings({
        theme: theme,
        language: savedAppearanceSettings.language || "en",
        dateFormat: savedAppearanceSettings.dateFormat || "MM/DD/YYYY",
        timeFormat: savedAppearanceSettings.timeFormat || "12h",
      });
      
      // Sync theme to darkMode localStorage key
      if (theme === "dark") {
        localStorage.setItem("darkMode", "true");
      } else if (theme === "light") {
        localStorage.setItem("darkMode", "false");
      } else if (theme === "system") {
        // Check system preference
        const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        localStorage.setItem("darkMode", systemPrefersDark.toString());
      }
      
      // Dispatch event to update all components
      window.dispatchEvent(new Event("darkModeChange"));
    }
  };

  const getMenuItems = () => {
    const baseItems = [
      {
        icon: LayoutDashboard,
        label: "Dashboard",
        href: `/dashboard/${role}`,
      },
    ];

    // Developer role has restricted access - only Dashboard, Projects, and Settings
    if (role === "developer") {
      baseItems.push({
        icon: FileText,
        label: "Projects",
        href: `/dashboard/${role}/projects`,
      });
      baseItems.push({
        icon: Settings,
        label: "Settings",
        href: `/dashboard/${role}/settings`,
      });
      return baseItems;
    }

    // Add Users menu item only if not tester
    if (role !== "tester") {
      baseItems.push({
        icon: Users,
        label: "Users",
        href: `/dashboard/${role}/users`,
      });
    }

    if (role === "client") {
      baseItems.push({
        icon: FileText,
        label: "Projects",
        href: `/dashboard/${role}/projects`,
      });
    } else if (role === "tester") {
      baseItems.push({
        icon: FileText,
        label: "Projects",
        href: `/dashboard/${role}/projects`,
      });
    } else {
      baseItems.push({
        icon: Building2,
        label: "Organisation",
        href: `/dashboard/${role}/organisation`,
      });
    }

    // Add Analytics menu item only if not tester
    if (role !== "tester") {
      baseItems.push({
        icon: BarChart3,
        label: "Analytics",
        href: `/dashboard/${role}/analytics`,
      });
    }

    baseItems.push({
      icon: Settings,
      label: "Settings",
      href: `/dashboard/${role}/settings`,
    });

    return baseItems;
  };

  const menuItems = getMenuItems();

  const handleSaveGeneral = () => {
    const settingsKey =
      role === "client"
        ? "clientGeneralSettings"
        : role === "tester"
        ? "testerGeneralSettings"
        : role === "developer"
        ? "developerGeneralSettings"
        : "generalSettings";
    localStorage.setItem(settingsKey, JSON.stringify(generalSettings));
    toast.success("General settings saved successfully!");
  };

  const handleChangePassword = () => {
    // Validate form
    if (
      !passwordForm.currentPassword ||
      !passwordForm.newPassword ||
      !passwordForm.confirmPassword
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("New password and confirm password do not match");
      return;
    }

    if (passwordForm.newPassword.length < 8) {
      toast.error("New password must be at least 8 characters long");
      return;
    }

    // In a real application, you would verify the current password and update it
    // For now, we'll just show a success message
    toast.success("Password changed successfully!");

    // Reset form
    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const handleSaveNotifications = () => {
    localStorage.setItem(
      "notificationSettings",
      JSON.stringify(notificationSettings)
    );
    toast.success("Notification settings saved successfully!");
  };

  const handleSaveAppearance = () => {
    localStorage.setItem(
      "appearanceSettings",
      JSON.stringify(appearanceSettings)
    );
    
    // Sync theme to darkMode localStorage key for immediate application
    if (appearanceSettings.theme === "dark") {
      localStorage.setItem("darkMode", "true");
    } else if (appearanceSettings.theme === "light") {
      localStorage.setItem("darkMode", "false");
    } else if (appearanceSettings.theme === "system") {
      // Check system preference
      const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      localStorage.setItem("darkMode", systemPrefersDark.toString());
    }
    
    // Dispatch event to update all components immediately
    window.dispatchEvent(new Event("darkModeChange"));
    
    toast.success("Appearance settings saved successfully!");
  };

  if (!isAuthenticated) {
    return (
      <DashboardLayout menuItems={menuItems}>
        <div className="flex items-center justify-center h-[calc(100vh-150px)]">
          <div className="flex flex-col items-center gap-4">
            <div
              className={`w-8 h-8 border-4 border-t-transparent rounded-full animate-spin ${
                isDarkMode ? "border-[#f5f5f5]" : "border-black"
              }`}
            />
            <p
              className={
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }
            >
              Loading...
            </p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout menuItems={menuItems}>
      {/* Breadcrumb */}
      <Breadcrumb className="mb-4">
        <BreadcrumbList className={isDarkMode ? "text-[#e5e5e5]" : ""}>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link
                href={`/dashboard/${role}`}
                className={
                  isDarkMode ? "text-[#e5e5e5] hover:text-[#f5f5f5]" : ""
                }
              >
                Dashboard
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className={isDarkMode ? "text-[#f5f5f5]" : ""}>
              Settings
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2
            className={`text-xl sm:text-2xl font-bold mb-2 ${
              isDarkMode ? "text-[#f5f5f5]" : ""
            }`}
          >
            Settings
          </h2>
          <p
            className={`text-sm sm:text-base ${isDarkMode ? "text-[#e5e5e5]" : "text-muted-foreground"}`}
          >
            Manage your application settings and preferences
          </p>
        </div>

        {/* Settings Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList
            className={`grid w-full grid-cols-2 sm:grid-cols-4 bg-neutral-200 ${
              isDarkMode ? "bg-[#171717]" : ""
            }`}
          >
              <TabsTrigger
                value="general"
                className={`flex items-center justify-center text-xs sm:text-sm ${
                  isDarkMode
                    ? "data-[state=active]:bg-[#262626] data-[state=active]:text-[#f5f5f5] text-[#e5e5e5]"
                    : ""
                }`}
              >
                <Globe className="h-3 w-3 sm:h-4 sm:w-4 sm:mr-2 shrink-0" />
                <span className="hidden sm:inline truncate">
                  {role === "client" ? "Organisational" : role === "tester" || role === "developer" ? "Profile" : "General"}
                </span>
              </TabsTrigger>
            <TabsTrigger
              value="security"
              className={`flex items-center justify-center text-xs sm:text-sm ${
                isDarkMode
                  ? "data-[state=active]:bg-[#262626] data-[state=active]:text-[#f5f5f5] text-[#e5e5e5]"
                  : ""
              }`}
            >
              <Shield className="h-3 w-3 sm:h-4 sm:w-4 sm:mr-2 shrink-0" />
              <span className="hidden sm:inline">Security</span>
            </TabsTrigger>
            <TabsTrigger
              value="notifications"
              className={`flex items-center justify-center text-xs sm:text-sm ${
                isDarkMode
                  ? "data-[state=active]:bg-[#262626] data-[state=active]:text-[#f5f5f5] text-[#e5e5e5]"
                  : ""
              }`}
            >
              <Bell className="h-3 w-3 sm:h-4 sm:w-4 sm:mr-2 shrink-0" />
              <span className="hidden sm:inline">Notifications</span>
            </TabsTrigger>
            <TabsTrigger
              value="appearance"
              className={`flex items-center justify-center text-xs sm:text-sm ${
                isDarkMode
                  ? "data-[state=active]:bg-[#262626] data-[state=active]:text-[#f5f5f5] text-[#e5e5e5]"
                  : ""
              }`}
            >
              <Palette className="h-3 w-3 sm:h-4 sm:w-4 sm:mr-2 shrink-0" />
              <span className="hidden sm:inline">Appearance</span>
            </TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general" className="mt-4 sm:mt-6 space-y-6">
            {role === "client" ? (
              // Client Organisational Settings
              <Card className={`border-2 ${cardClass}`}>
                <CardHeader>
                  <CardTitle className={cardTitleClass}>
                    Organisational Settings
                  </CardTitle>
                  <CardDescription className={cardDescClass}>
                    Manage your company information and preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="companyName" className={labelClass}>
                      Company Name
                    </Label>
                    <Input
                      id="companyName"
                      value={generalSettings.companyName}
                      disabled
                      placeholder="Company name (cannot be changed)"
                      className={inputClass}
                    />
                    <p className={`text-sm ${mutedTextClass}`}>
                      Company name is set by your administrator and cannot be
                      modified
                    </p>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="contactEmail" className={labelClass}>
                      Contact Email
                    </Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      value={generalSettings.contactEmail}
                      onChange={(e) =>
                        setGeneralSettings({
                          ...generalSettings,
                          contactEmail: e.target.value,
                        })
                      }
                      placeholder="Enter your contact email"
                      className={inputClass}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="contactPhone" className={labelClass}>
                      Contact Phone
                    </Label>
                    <Input
                      id="contactPhone"
                      type="tel"
                      value={generalSettings.contactPhone}
                      onChange={(e) =>
                        setGeneralSettings({
                          ...generalSettings,
                          contactPhone: e.target.value,
                        })
                      }
                      placeholder="Enter your contact phone"
                      className={inputClass}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="address" className={labelClass}>
                      Address
                    </Label>
                    <Textarea
                      id="address"
                      value={generalSettings.address}
                      onChange={(e) =>
                        setGeneralSettings({
                          ...generalSettings,
                          address: e.target.value,
                        })
                      }
                      rows={3}
                      placeholder="Enter your company address"
                      className={textareaClass}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="timezone" className={labelClass}>
                      Timezone
                    </Label>
                    <Select
                      value={generalSettings.timezone}
                      onValueChange={(value) =>
                        setGeneralSettings({
                          ...generalSettings,
                          timezone: value,
                        })
                      }
                    >
                      <SelectTrigger
                        id="timezone"
                        className={selectTriggerClass}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className={selectContentClass}>
                        <SelectItem value="UTC">UTC</SelectItem>
                        <SelectItem value="America/New_York">
                          EST (UTC-5)
                        </SelectItem>
                        <SelectItem value="America/Los_Angeles">
                          PST (UTC-8)
                        </SelectItem>
                        <SelectItem value="Europe/London">
                          GMT (UTC+0)
                        </SelectItem>
                        <SelectItem value="Asia/Dubai">GST (UTC+4)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Separator />
                  <Button variant="dark" onClick={handleSaveGeneral} className="w-full sm:w-auto">
                    <Save className="mr-2 h-4 w-4" />
                    <span className="hidden sm:inline">Save Organisational Settings</span>
                    <span className="sm:hidden">Save</span>
                  </Button>
                </CardContent>
              </Card>
            ) : role === "tester" || role === "developer" ? (
              // Tester/Developer Settings
              <Card className={`border-2 ${cardClass}`}>
                <CardHeader>
                  <CardTitle className={cardTitleClass}>
                    Profile Settings
                  </CardTitle>
                  <CardDescription className={cardDescClass}>
                    Manage your profile information and preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="contactEmail" className={labelClass}>
                      Contact Email
                    </Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      value={generalSettings.contactEmail}
                      onChange={(e) =>
                        setGeneralSettings({
                          ...generalSettings,
                          contactEmail: e.target.value,
                        })
                      }
                      placeholder="Enter your contact email"
                      className={inputClass}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="contactPhone" className={labelClass}>
                      Contact Phone
                    </Label>
                    <Input
                      id="contactPhone"
                      type="tel"
                      value={generalSettings.contactPhone}
                      onChange={(e) =>
                        setGeneralSettings({
                          ...generalSettings,
                          contactPhone: e.target.value,
                        })
                      }
                      placeholder="Enter your contact phone"
                      className={inputClass}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="timezone" className={labelClass}>
                      Timezone
                    </Label>
                    <Select
                      value={generalSettings.timezone}
                      onValueChange={(value) =>
                        setGeneralSettings({
                          ...generalSettings,
                          timezone: value,
                        })
                      }
                    >
                      <SelectTrigger
                        id="timezone"
                        className={selectTriggerClass}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className={selectContentClass}>
                        <SelectItem value="UTC">UTC</SelectItem>
                        <SelectItem value="America/New_York">
                          EST (UTC-5)
                        </SelectItem>
                        <SelectItem value="America/Los_Angeles">
                          PST (UTC-8)
                        </SelectItem>
                        <SelectItem value="Europe/London">
                          GMT (UTC+0)
                        </SelectItem>
                        <SelectItem value="Asia/Dubai">GST (UTC+4)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Separator />
                  <Button variant="dark" onClick={handleSaveGeneral} className="w-full sm:w-auto">
                    <Save className="mr-2 h-4 w-4" />
                    <span className="hidden sm:inline">Save Profile Settings</span>
                    <span className="sm:hidden">Save</span>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              // Superadmin General Settings (unchanged)
              <Card className={`border-2 ${cardClass}`}>
                <CardHeader>
                  <CardTitle className={cardTitleClass}>
                    General Settings
                  </CardTitle>
                  <CardDescription className={cardDescClass}>
                    Configure general application settings
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="appName" className={labelClass}>
                      Application Name
                    </Label>
                    <Input
                      id="appName"
                      value={generalSettings.appName}
                      onChange={(e) =>
                        setGeneralSettings({
                          ...generalSettings,
                          appName: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="appDescription" className={labelClass}>
                      Application Description
                    </Label>
                    <Textarea
                      id="appDescription"
                      value={generalSettings.appDescription}
                      onChange={(e) =>
                        setGeneralSettings({
                          ...generalSettings,
                          appDescription: e.target.value,
                        })
                      }
                      rows={3}
                      className={textareaClass}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="supportEmail" className={labelClass}>
                      Support Email
                    </Label>
                    <Input
                      id="supportEmail"
                      type="email"
                      value={generalSettings.supportEmail}
                      onChange={(e) =>
                        setGeneralSettings({
                          ...generalSettings,
                          supportEmail: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="contactPhone" className={labelClass}>
                      Contact Phone
                    </Label>
                    <Input
                      id="contactPhone"
                      type="tel"
                      value={generalSettings.contactPhone}
                      onChange={(e) =>
                        setGeneralSettings({
                          ...generalSettings,
                          contactPhone: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="defaultLanguage" className={labelClass}>
                      Default Language
                    </Label>
                    <Select
                      value={generalSettings.defaultLanguage}
                      onValueChange={(value) =>
                        setGeneralSettings({
                          ...generalSettings,
                          defaultLanguage: value,
                        })
                      }
                    >
                      <SelectTrigger
                        id="defaultLanguage"
                        className={selectTriggerClass}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className={selectContentClass}>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Spanish</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                        <SelectItem value="de">German</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="timezone" className={labelClass}>
                      Timezone
                    </Label>
                    <Select
                      value={generalSettings.timezone}
                      onValueChange={(value) =>
                        setGeneralSettings({
                          ...generalSettings,
                          timezone: value,
                        })
                      }
                    >
                      <SelectTrigger
                        id="timezone"
                        className={selectTriggerClass}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className={selectContentClass}>
                        <SelectItem value="UTC">UTC</SelectItem>
                        <SelectItem value="America/New_York">
                          EST (UTC-5)
                        </SelectItem>
                        <SelectItem value="America/Los_Angeles">
                          PST (UTC-8)
                        </SelectItem>
                        <SelectItem value="Europe/London">
                          GMT (UTC+0)
                        </SelectItem>
                        <SelectItem value="Asia/Dubai">GST (UTC+4)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Separator />
                  <Button variant="dark" onClick={handleSaveGeneral} className="w-full sm:w-auto">
                    <Save className="mr-2 h-4 w-4" />
                    <span className="hidden sm:inline">Save General Settings</span>
                    <span className="sm:hidden">Save</span>
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security" className="mt-4 sm:mt-6 space-y-6">
            <Card className={`border-2 ${cardClass}`}>
              <CardHeader>
                <CardTitle className={cardTitleClass}>
                  Change Password
                </CardTitle>
                <CardDescription className={cardDescClass}>
                  Update your account password
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="currentPassword" className={labelClass}>
                    Current Password *
                  </Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    placeholder="Enter your current password"
                    value={passwordForm.currentPassword}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        currentPassword: e.target.value,
                      })
                    }
                    required
                    className={inputClass}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="newPassword" className={labelClass}>
                    New Password *
                  </Label>
                  <Input
                    id="newPassword"
                    type="password"
                    placeholder="Enter your new password"
                    value={passwordForm.newPassword}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        newPassword: e.target.value,
                      })
                    }
                    required
                    className={inputClass}
                  />
                  <p className={`text-sm ${mutedTextClass}`}>
                    Password must be at least 8 characters long
                  </p>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="confirmPassword" className={labelClass}>
                    Confirm New Password *
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your new password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        confirmPassword: e.target.value,
                      })
                    }
                    required
                    className={inputClass}
                  />
                </div>
                <Separator />
                <Button variant="dark" onClick={handleChangePassword} className="w-full sm:w-auto">
                  <Lock className="mr-2 h-4 w-4" />
                  Change Password
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notification Settings */}
          <TabsContent value="notifications" className="mt-4 sm:mt-6 space-y-6">
            <Card className={`border-2 ${cardClass}`}>
              <CardHeader>
                <CardTitle className={cardTitleClass}>
                  Notification Settings
                </CardTitle>
                <CardDescription className={cardDescClass}>
                  Configure how you receive notifications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                  <div className="space-y-0.5 flex-1 min-w-0">
                    <Label className={labelClass}>Email Notifications</Label>
                    <p className={`text-sm ${mutedTextClass}`}>
                      Enable email notifications
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.emailNotifications}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        emailNotifications: checked,
                      })
                    }
                    className="shrink-0"
                  />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                  <div className="space-y-0.5 flex-1 min-w-0">
                    <Label className={labelClass}>Vulnerability Alerts</Label>
                    <p className={`text-sm ${mutedTextClass}`}>
                      Receive alerts for new vulnerabilities
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.vulnerabilityAlerts}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        vulnerabilityAlerts: checked,
                      })
                    }
                    className="shrink-0"
                  />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                  <div className="space-y-0.5 flex-1 min-w-0">
                    <Label className={labelClass}>Project Updates</Label>
                    <p className={`text-sm ${mutedTextClass}`}>
                      Receive updates about project changes
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.projectUpdates}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        projectUpdates: checked,
                      })
                    }
                    className="shrink-0"
                  />
                </div>
                {role !== "client" && (
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                    <div className="space-y-0.5 flex-1 min-w-0">
                      <Label className={labelClass}>User Activity</Label>
                      <p className={`text-sm ${mutedTextClass}`}>
                        Receive notifications for user activities
                      </p>
                    </div>
                    <Switch
                      checked={notificationSettings.userActivity}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({
                          ...notificationSettings,
                          userActivity: checked,
                        })
                      }
                      className="shrink-0"
                    />
                  </div>
                )}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                  <div className="space-y-0.5 flex-1 min-w-0">
                    <Label className={labelClass}>Weekly Reports</Label>
                    <p className={`text-sm ${mutedTextClass}`}>
                      Receive weekly summary reports
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.weeklyReports}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        weeklyReports: checked,
                      })
                    }
                    className="shrink-0"
                  />
                </div>
                <Separator />
                <Button variant="dark" onClick={handleSaveNotifications} className="w-full sm:w-auto">
                  <Save className="mr-2 h-4 w-4" />
                  <span className="hidden sm:inline">Save Notification Settings</span>
                  <span className="sm:hidden">Save</span>
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Appearance Settings */}
          <TabsContent value="appearance" className="mt-4 sm:mt-6 space-y-6">
            <Card className={`border-2 ${cardClass}`}>
              <CardHeader>
                <CardTitle className={cardTitleClass}>
                  Appearance Settings
                </CardTitle>
                <CardDescription className={cardDescClass}>
                  Customize the appearance and display preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="theme" className={labelClass}>
                    Theme
                  </Label>
                  <Select
                    value={appearanceSettings.theme}
                    onValueChange={(value) => {
                      setAppearanceSettings({
                        ...appearanceSettings,
                        theme: value,
                      });
                      
                      // Apply theme immediately when changed
                      if (value === "dark") {
                        localStorage.setItem("darkMode", "true");
                      } else if (value === "light") {
                        localStorage.setItem("darkMode", "false");
                      } else if (value === "system") {
                        // Check system preference
                        const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                        localStorage.setItem("darkMode", systemPrefersDark.toString());
                      }
                      
                      // Dispatch event to update all components immediately
                      window.dispatchEvent(new Event("darkModeChange"));
                    }}
                  >
                    <SelectTrigger id="theme" className={selectTriggerClass}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className={selectContentClass}>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="language" className={labelClass}>
                    Language
                  </Label>
                  <Select
                    value={appearanceSettings.language}
                    onValueChange={(value) =>
                      setAppearanceSettings({
                        ...appearanceSettings,
                        language: value,
                      })
                    }
                  >
                    <SelectTrigger id="language" className={selectTriggerClass}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className={selectContentClass}>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="de">German</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="dateFormat" className={labelClass}>
                    Date Format
                  </Label>
                  <Select
                    value={appearanceSettings.dateFormat}
                    onValueChange={(value) =>
                      setAppearanceSettings({
                        ...appearanceSettings,
                        dateFormat: value,
                      })
                    }
                  >
                    <SelectTrigger
                      id="dateFormat"
                      className={selectTriggerClass}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className={selectContentClass}>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="timeFormat" className={labelClass}>
                    Time Format
                  </Label>
                  <Select
                    value={appearanceSettings.timeFormat}
                    onValueChange={(value) =>
                      setAppearanceSettings({
                        ...appearanceSettings,
                        timeFormat: value,
                      })
                    }
                  >
                    <SelectTrigger
                      id="timeFormat"
                      className={selectTriggerClass}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className={selectContentClass}>
                      <SelectItem value="12h">12-hour (AM/PM)</SelectItem>
                      <SelectItem value="24h">24-hour</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Separator />
                <Button variant="dark" onClick={handleSaveAppearance} className="w-full sm:w-auto">
                  <Save className="mr-2 h-4 w-4" />
                  <span className="hidden sm:inline">Save Appearance Settings</span>
                  <span className="sm:hidden">Save</span>
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}

export default SettingsPage;
