"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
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
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { useDarkMode } from "@/hooks/use-dark-mode";
import {
  LayoutDashboard,
  Users,
  Settings,
  Building2,
  BarChart3,
  User,
  Mail,
  Phone,
  Calendar,
  Shield,
  Camera,
  Edit,
  Lock,
  Save,
  FileText,
} from "lucide-react";

function ProfilePage() {
  const router = useRouter();
  const params = useParams();
  const role = params?.role as string;
  const isDarkMode = useDarkMode();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
  const [profileData, setProfileData] = useState<any>({
    name: "John Doe",
    email: "superadmin@superadmin.com",
    phone: "+1 234-567-8900",
    role: "Super Admin",
    status: "active" as "active" | "inactive",
    joinedDate: "2024-01-15",
    avatar: "",
    // Client-specific fields
    companyName: "",
    address: "",
  });
  const [formData, setFormData] = useState<any>({
    name: "",
    email: "",
    phone: "",
    // Client-specific fields
    companyName: "",
    address: "",
  });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    const userRole = localStorage.getItem("userRole");
    const userEmail = localStorage.getItem("userEmail");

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
      // Load saved profile data
      const profileKey =
        userRole === "client"
          ? "clientProfile"
          : userRole === "tester"
          ? "testerProfile"
          : userRole === "developer"
          ? "developerProfile"
          : "superadminProfile";
      const savedProfile = localStorage.getItem(profileKey);
      
      if (savedProfile) {
        const parsedProfile = JSON.parse(savedProfile);
        setProfileData(parsedProfile);
      } else {
        // Update profile data based on role
        const userName = localStorage.getItem("userName") || "User";
        const roleMapping: { [key: string]: string } = {
          superadmin: "Super Admin",
          admin: "Admin",
          client: "Client",
          tester: "Tester",
          developer: "Developer",
        };
        const formattedRole = roleMapping[userRole] || userRole;

        if (userRole === "client") {
          setProfileData({
            name: userName,
            email: userEmail || "client@client.com",
            phone: "+1 234-567-8900",
            role: formattedRole,
            status: "active" as "active" | "inactive",
            joinedDate: "2024-01-15",
            avatar: "",
            // Client-specific fields
            companyName: "",
            address: "",
          });
        } else {
          setProfileData({
            name: userName,
            email: userEmail || `${userRole}@${userRole}.com`,
            phone: "+1 234-567-8900",
            role: formattedRole,
            status: "active" as "active" | "inactive",
            joinedDate: "2024-01-15",
            avatar: "",
          });
        }
      }
    }
  }, [router, role]);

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

  const handleEdit = () => {
    setFormData({
      name: profileData.name,
      email: profileData.email,
      phone: profileData.phone,
      // Client-specific fields
      companyName: profileData.companyName || "",
      address: profileData.address || "",
    });
    setIsEditing(true);
  };

  const handleSave = () => {
    const updatedProfile = {
      ...profileData,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
    };
    
    // Add client-specific fields if role is client
    if (role === "client") {
      updatedProfile.companyName = formData.companyName;
      updatedProfile.address = formData.address;
    }
    
    setProfileData(updatedProfile);
    
    // Save to localStorage
    const profileKey =
      role === "client"
        ? "clientProfile"
        : role === "tester"
        ? "testerProfile"
        : role === "developer"
        ? "developerProfile"
        : "superadminProfile";
    localStorage.setItem(profileKey, JSON.stringify(updatedProfile));
    
    // Also update userName in localStorage if name changed
    if (formData.name) {
      localStorage.setItem("userName", formData.name);
      window.dispatchEvent(new Event("userInfoChange"));
    }
    
    setIsEditing(false);
    toast.success("Profile updated successfully");
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({
      name: profileData.name,
      email: profileData.email,
      phone: profileData.phone,
      // Client-specific fields
      companyName: profileData.companyName || "",
      address: profileData.address || "",
    });
  };

  const handleChangePassword = () => {
    if (!passwordForm.currentPassword || !passwordForm.newPassword) {
      toast.error("Please fill in all password fields");
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    }
    // In a real app, you would make an API call here
    setPasswordDialogOpen(false);
    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    toast.success("Password changed successfully");
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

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
  const textareaClass = isDarkMode
    ? "bg-[#262626] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373] focus:border-[#404040]"
    : "";
  const mutedTextClass = isDarkMode ? "text-[#737373]" : "text-muted-foreground";
  const borderClass = isDarkMode ? "border-[#262626]" : "";
  const dialogContentClass = isDarkMode
    ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
    : "bg-white";

  if (!isAuthenticated) {
    return (
      <DashboardLayout menuItems={menuItems}>
        <div className="flex items-center justify-center h-[calc(100vh-150px)]">
          <div className="flex flex-col items-center gap-4">
            <div className={`w-8 h-8 border-4 border-t-transparent rounded-full animate-spin ${
              isDarkMode ? "border-[#f5f5f5]" : "border-black"
            }`} />
            <p className={isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"}>Loading...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout menuItems={menuItems}>
      <div className="mb-4 sm:mb-6">
        <h2 className={`text-xl sm:text-2xl font-bold mb-2 ${isDarkMode ? "text-[#f5f5f5]" : ""}`}>
          User Profile
        </h2>
        <p className={`text-sm sm:text-base ${mutedTextClass}`}>
          Manage your account information and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Profile Card */}
        <Card className={`lg:col-span-1 border ${isDarkMode ? "bg-[#171717] border-[#262626]" : "bg-white border-neutral-200"}`}>
          <CardContent className="pt-8 pb-6">
            {/* Avatar Section */}
            <div className="flex flex-col items-center mb-6">
              <div className="relative mb-4">
                <Avatar className={`h-28 w-28 ring-4 ring-offset-4 ${isDarkMode ? "ring-neutral-700 ring-offset-[#171717]" : "ring-neutral-100 ring-offset-white"}`}>
                  <AvatarImage
                    src={profileData.avatar}
                    alt={profileData.name}
                  />
                  <AvatarFallback className={`text-3xl font-semibold ${isDarkMode ? "bg-neutral-800 text-neutral-200" : "bg-neutral-100 text-neutral-700"}`}>
                    {getInitials(profileData.name)}
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="icon"
                  className={`absolute -bottom-1 -right-1 rounded-full h-9 w-9 shadow-md ${isDarkMode ? "bg-neutral-700 hover:bg-neutral-600 text-neutral-200 border border-neutral-600" : "bg-white hover:bg-neutral-50 text-neutral-700 border border-neutral-200"}`}
                  onClick={() => toast.info("Avatar upload coming soon")}
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>
              
              {/* Name & Role */}
              <h3 className={`text-xl font-bold mb-1 ${isDarkMode ? "text-neutral-100" : "text-neutral-900"}`}>
                {profileData.name}
              </h3>
              <span className={`text-sm font-medium px-3 py-1 rounded-full ${isDarkMode ? "bg-neutral-800 text-neutral-300" : "bg-neutral-100 text-neutral-600"}`}>
                {profileData.role}
              </span>
            </div>

            {/* Divider */}
            <div className={`border-t mb-5 ${isDarkMode ? "border-neutral-800" : "border-neutral-100"}`} />

            {/* Contact Info */}
            <div className="space-y-4 px-2">
              <div className="flex items-center gap-3">
                <div className={`flex items-center justify-center h-9 w-9 rounded-lg ${isDarkMode ? "bg-neutral-800" : "bg-neutral-100"}`}>
                  <Mail className={`h-4 w-4 ${isDarkMode ? "text-neutral-400" : "text-neutral-500"}`} />
                </div>
                <span className={`text-sm truncate ${isDarkMode ? "text-neutral-300" : "text-neutral-600"}`}>
                  {profileData.email}
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className={`flex items-center justify-center h-9 w-9 rounded-lg ${isDarkMode ? "bg-neutral-800" : "bg-neutral-100"}`}>
                  <Phone className={`h-4 w-4 ${isDarkMode ? "text-neutral-400" : "text-neutral-500"}`} />
                </div>
                <span className={`text-sm ${isDarkMode ? "text-neutral-300" : "text-neutral-600"}`}>
                  {profileData.phone}
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className={`flex items-center justify-center h-9 w-9 rounded-lg ${isDarkMode ? "bg-neutral-800" : "bg-neutral-100"}`}>
                  <Calendar className={`h-4 w-4 ${isDarkMode ? "text-neutral-400" : "text-neutral-500"}`} />
                </div>
                <span className={`text-sm ${isDarkMode ? "text-neutral-300" : "text-neutral-600"}`}>
                  Joined {new Date(profileData.joinedDate).toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className={`border-t my-5 ${isDarkMode ? "border-neutral-800" : "border-neutral-100"}`} />

            {/* Status */}
            <div className="px-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`flex items-center justify-center h-9 w-9 rounded-lg ${isDarkMode ? "bg-neutral-800" : "bg-neutral-100"}`}>
                    <Shield className={`h-4 w-4 ${isDarkMode ? "text-neutral-400" : "text-neutral-500"}`} />
                  </div>
                  <span className={`text-sm font-medium ${isDarkMode ? "text-neutral-300" : "text-neutral-600"}`}>
                    Status
                  </span>
                </div>
                <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                      profileData.status === "active"
                    ? isDarkMode
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-emerald-50 text-emerald-700"
                    : isDarkMode
                    ? "bg-neutral-700 text-neutral-400"
                    : "bg-neutral-100 text-neutral-500"
                }`}>
                    {profileData.status}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Information */}
        <Card className={`lg:col-span-2 border-2 ${cardClass}`}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className={cardTitleClass}>Profile Information</CardTitle>
                <CardDescription className={cardDescClass}>
                  Update your personal information and contact details
                </CardDescription>
              </div>
              {!isEditing ? (
                <Button onClick={handleEdit} variant="outline" className={`w-full sm:w-auto ${isDarkMode ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]" : ""}`}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Profile
                </Button>
              ) : (
                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <Button onClick={handleCancel} variant="outline" className={`w-full sm:w-auto ${isDarkMode ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]" : ""}`}>
                    Cancel
                  </Button>
                  <Button onClick={handleSave} className={`w-full sm:w-auto ${isDarkMode ? "bg-[#262626] hover:bg-[#404040] text-[#f5f5f5]" : ""}`}>
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className={labelClass}>Full Name</Label>
                  {isEditing ? (
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className={inputClass}
                    />
                  ) : (
                    <div className={`flex items-center space-x-2 p-2 border rounded-md ${borderClass} ${isDarkMode ? "bg-[#262626] text-[#e5e5e5]" : ""}`}>
                      <User className={`h-4 w-4 ${mutedTextClass}`} />
                      <span>{profileData.name}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className={labelClass}>Email Address</Label>
                  {isEditing ? (
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className={inputClass}
                    />
                  ) : (
                    <div className={`flex items-center space-x-2 p-2 border rounded-md ${borderClass} ${isDarkMode ? "bg-[#262626] text-[#e5e5e5]" : ""}`}>
                      <Mail className={`h-4 w-4 ${mutedTextClass}`} />
                      <span>{profileData.email}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className={labelClass}>Phone Number</Label>
                  {isEditing ? (
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className={inputClass}
                    />
                  ) : (
                    <div className={`flex items-center space-x-2 p-2 border rounded-md ${borderClass} ${isDarkMode ? "bg-[#262626] text-[#e5e5e5]" : ""}`}>
                      <Phone className={`h-4 w-4 ${mutedTextClass}`} />
                      <span>{profileData.phone}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role" className={labelClass}>Role</Label>
                  <div className={`flex items-center space-x-2 p-2 border rounded-md ${borderClass} ${isDarkMode ? "bg-[#262626] text-[#e5e5e5]" : ""}`}>
                    <Shield className={`h-4 w-4 ${mutedTextClass}`} />
                    <span>{profileData.role}</span>
                  </div>
                </div>

                {role === "client" && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="companyName" className={labelClass}>Company Name</Label>
                      {isEditing ? (
                        <Input
                          id="companyName"
                          value={formData.companyName}
                          onChange={(e) =>
                            setFormData({ ...formData, companyName: e.target.value })
                          }
                          placeholder="Enter your company name"
                          className={inputClass}
                        />
                      ) : (
                        <div className={`flex items-center space-x-2 p-2 border rounded-md ${borderClass} ${isDarkMode ? "bg-[#262626] text-[#e5e5e5]" : ""}`}>
                          <Building2 className={`h-4 w-4 ${mutedTextClass}`} />
                          <span>{profileData.companyName || "Not set"}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address" className={labelClass}>Address</Label>
                      {isEditing ? (
                        <Textarea
                          id="address"
                          value={formData.address}
                          onChange={(e) =>
                            setFormData({ ...formData, address: e.target.value })
                          }
                          rows={3}
                          placeholder="Enter your company address"
                          className={textareaClass}
                        />
                      ) : (
                        <div className={`flex items-start space-x-2 p-2 border rounded-md ${borderClass} ${isDarkMode ? "bg-[#262626] text-[#e5e5e5]" : ""}`}>
                          <Building2 className={`h-4 w-4 ${mutedTextClass} mt-1`} />
                          <span className="flex-1">{profileData.address || "Not set"}</span>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>

              <Separator className={isDarkMode ? "bg-[#262626]" : ""} />

              <div className="space-y-4">
                <div>
                  <Label className={labelClass}>Security</Label>
                  <p className={`text-sm mb-4 ${mutedTextClass}`}>
                    Change your password to keep your account secure
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setPasswordDialogOpen(true)}
                    className={isDarkMode ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]" : ""}
                  >
                    <Lock className="mr-2 h-4 w-4" />
                    Change Password
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Change Password Dialog */}
      <Dialog open={passwordDialogOpen} onOpenChange={setPasswordDialogOpen}>
        <DialogContent className={`sm:max-w-[425px] border-2 ${dialogContentClass}`}>
          <DialogHeader>
            <DialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>Change Password</DialogTitle>
            <DialogDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
              Enter your current password and choose a new one
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword" className={labelClass}>Current Password</Label>
              <Input
                id="currentPassword"
                type="password"
                value={passwordForm.currentPassword}
                onChange={(e) =>
                  setPasswordForm({
                    ...passwordForm,
                    currentPassword: e.target.value,
                  })
                }
                placeholder="Enter current password"
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword" className={labelClass}>New Password</Label>
              <Input
                id="newPassword"
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) =>
                  setPasswordForm({
                    ...passwordForm,
                    newPassword: e.target.value,
                  })
                }
                placeholder="Enter new password"
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className={labelClass}>Confirm New Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) =>
                  setPasswordForm({
                    ...passwordForm,
                    confirmPassword: e.target.value,
                  })
                }
                placeholder="Confirm new password"
                className={inputClass}
              />
            </div>
          </div>
          <DialogFooter className={`shrink-0 border-t pt-4 mt-4 ${isDarkMode ? "border-[#262626]" : ""}`}>
            <Button
              variant="outline"
              onClick={() => setPasswordDialogOpen(false)}
              className={isDarkMode ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]" : ""}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleChangePassword}
              className={isDarkMode ? "bg-[#262626] hover:bg-[#404040] text-[#f5f5f5]" : ""}
            >
              Change Password
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}

export default ProfilePage;
