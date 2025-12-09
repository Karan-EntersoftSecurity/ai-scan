"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useDarkMode } from "@/hooks/use-dark-mode";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  LayoutDashboard,
  Users,
  Settings,
  Building2,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Circle,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Shield,
  FolderOpen,
  FileText,
  ClipboardList,
} from "lucide-react";
import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

function DashboardPage() {
  const router = useRouter();
  const params = useParams();
  const role = params.role as string;
  const isDarkMode = useDarkMode();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check authentication
    const auth = localStorage.getItem("isAuthenticated");
    const storedRole = localStorage.getItem("userRole");

    if (auth !== "true" || storedRole !== role) {
      router.push("/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [router, role]);

  // Role-based stats
  const getStats = () => {
    if (role === "client") {
      return [
        {
          title: "Active Projects",
          value: "12",
          change: "+2%",
          changeType: "increase" as const,
          icon: FolderOpen,
        },
        {
          title: "Closed Projects",
          value: "8",
          change: "+1%",
          changeType: "increase" as const,
          icon: CheckCircle,
        },
        {
          title: "Total Vulnerabilities",
          value: "156",
          change: "-5%",
          changeType: "decrease" as const,
          icon: AlertTriangle,
        },
        {
          title: "Resolved Vulnerabilities",
          value: "98",
          change: "+8%",
          changeType: "increase" as const,
          icon: Shield,
        },
      ];
    } else if (role === "tester") {
      // Tester stats
      return [
        {
          title: "Assigned Tests",
          value: "18",
          change: "+3%",
          changeType: "increase" as const,
          icon: FileText,
        },
        {
          title: "Completed Tests",
          value: "12",
          change: "+5%",
          changeType: "increase" as const,
          icon: CheckCircle,
        },
        {
          title: "Pending Tests",
          value: "6",
          change: "-2%",
          changeType: "decrease" as const,
          icon: Clock,
        },
        {
          title: "Issues Found",
          value: "45",
          change: "+8%",
          changeType: "increase" as const,
          icon: AlertTriangle,
        },
      ];
    } else if (role === "developer") {
      // Developer stats
      return [
        {
          title: "Assigned Vulnerabilities",
          value: "24",
          change: "+4%",
          changeType: "increase" as const,
          icon: AlertTriangle,
        },
        {
          title: "In Progress",
          value: "12",
          change: "+2%",
          changeType: "increase" as const,
          icon: Clock,
        },
        {
          title: "Fixed",
          value: "18",
          change: "+6%",
          changeType: "increase" as const,
          icon: CheckCircle,
        },
        {
          title: "Pending Review",
          value: "8",
          change: "-1%",
          changeType: "decrease" as const,
          icon: Shield,
        },
      ];
    } else {
      // Superadmin stats
      return [
        {
          title: "Open",
          value: "25",
          change: "+0%",
          changeType: "increase" as const,
          icon: Circle,
        },
        {
          title: "Closed",
          value: "15",
          change: "+0%",
          changeType: "increase" as const,
          icon: Clock,
        },
        {
          title: "Active Projects",
          value: "20",
          change: "+0%",
          changeType: "increase" as const,
          icon: CheckCircle,
        },
        {
          title: "Organisations",
          value: "34",
          change: "+0%",
          changeType: "increase" as const,
          icon: XCircle,
        },
      ];
    }
  };

  const stats = getStats();

  // Role-based menu items
  const getMenuItems = () => {
    const baseMenuItems = [
      {
        icon: LayoutDashboard,
        label: "Dashboard",
        href: `/dashboard/${role}`,
      },
    ];

    // Developer role has restricted access - only Dashboard, Projects, and Settings
    if (role === "developer") {
      baseMenuItems.push({
        icon: FileText,
        label: "Projects",
        href: `/dashboard/${role}/projects`,
      });
      baseMenuItems.push({
        icon: Settings,
        label: "Settings",
        href: `/dashboard/${role}/settings`,
      });
      return baseMenuItems;
    }

    // Add Users menu item only if not tester
    if (role !== "tester") {
      baseMenuItems.push({
        icon: Users,
        label: "Users",
        href: `/dashboard/${role}/users`,
      });
    }

    // Add role-specific menu item
    if (role === "client") {
      baseMenuItems.push({
        icon: FileText,
        label: "Projects",
        href: `/dashboard/${role}/projects`,
      });
    } else if (role === "tester") {
      baseMenuItems.push({
        icon: FileText,
        label: "Projects",
        href: `/dashboard/${role}/projects`,
      });
    } else {
      baseMenuItems.push({
        icon: Building2,
        label: "Organisation",
        href: `/dashboard/${role}/organisation`,
      });
    }

    // Add Analytics menu item only if not tester
    if (role !== "tester") {
      baseMenuItems.push({
        icon: BarChart3,
        label: "Analytics",
        href: `/dashboard/${role}/analytics`,
      });
    }

    // Add Settings menu item
    baseMenuItems.push({
      icon: Settings,
      label: "Settings",
      href: `/dashboard/${role}/settings`,
    });

    return baseMenuItems;
  };

  const menuItems = getMenuItems();

  const recentActivities = [
    {
      id: 1,
      action: "New user registered",
      time: "2 minutes ago",
      user: "John Doe",
    },
    {
      id: 2,
      action: "Project created",
      time: "15 minutes ago",
      user: "Jane Smith",
    },
    {
      id: 3,
      action: "Task completed",
      time: "1 hour ago",
      user: "Mike Johnson",
    },
    {
      id: 4,
      action: "Settings updated",
      time: "2 hours ago",
      user: "Sarah Williams",
    },
  ];

  // Chart data for Open, In Progress, and Closed
  const chartData = [
    { month: "Jan", open: 45, inProgress: 32, closed: 28 },
    { month: "Feb", open: 52, inProgress: 38, closed: 35 },
    { month: "Mar", open: 48, inProgress: 42, closed: 40 },
    { month: "Apr", open: 61, inProgress: 45, closed: 38 },
    { month: "May", open: 55, inProgress: 50, closed: 45 },
    { month: "Jun", open: 67, inProgress: 55, closed: 52 },
    { month: "Jul", open: 60, inProgress: 58, closed: 55 },
  ];

  const chartConfig = {
    open: {
      label: "Open",
      color: "#000000",
    },
    inProgress: {
      label: "In Progress",
      color: "#666666",
    },
    closed: {
      label: "Closed",
      color: "#999999",
    },
  };

  // Radial Chart 1 - Status Data
  const statusData = [
    { name: "Open", value: 95, fill: "#000000" },
    { name: "Acknowledged", value: 30, fill: "#333333" },
    { name: "In Progress", value: 16, fill: "#666666" },
    { name: "Fixed", value: 24, fill: "#999999" },
    { name: "Closed", value: 50, fill: "#cccccc" },
    { name: "Ready for Retest", value: 16, fill: "#b3b3b3" },
    { name: "False Positive", value: 30, fill: "#999999" },
    { name: "Risk Accepted", value: 75, fill: "#666666" },
  ];

  const statusChartConfig = {
    open: { label: "Open", color: "#000000" },
    acknowledged: { label: "Acknowledged", color: "#333333" },
    inProgress: { label: "In Progress", color: "#666666" },
    fixed: { label: "Fixed", color: "#999999" },
    closed: { label: "Closed", color: "#cccccc" },
    readyForRetest: { label: "Ready for Retest", color: "#b3b3b3" },
    falsePositive: { label: "False Positive", color: "#999999" },
    riskAccepted: { label: "Risk Accepted", color: "#666666" },
  };

  // Radial Chart 2 - Priority Data
  const priorityData = [
    { name: "Critical", value: 25, fill: "#000000" },
    { name: "High", value: 75, fill: "#333333" },
    { name: "Medium", value: 16, fill: "#666666" },
    { name: "Low", value: 50, fill: "#999999" },
    { name: "Info", value: 95, fill: "#cccccc" },
  ];

  const priorityChartConfig = {
    critical: { label: "Critical", color: "#000000" },
    high: { label: "High", color: "#333333" },
    medium: { label: "Medium", color: "#666666" },
    low: { label: "Low", color: "#999999" },
    info: { label: "Info", color: "#cccccc" },
  };

  // Get dashboard title based on role
  const getDashboardTitle = () => {
    const roleMapping: { [key: string]: string } = {
      superadmin: "Admin Dashboard",
      client: "Client Dashboard",
      tester: "Tester Dashboard",
    };
    return roleMapping[role] || "Dashboard";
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
      <div className="mb-4 sm:mb-6">
        <h2
          className={`text-xl sm:text-2xl font-bold mb-2 ${
            isDarkMode ? "text-[#f5f5f5]" : ""
          }`}
        >
          {getDashboardTitle()}
        </h2>
        <p
          className={`text-sm sm:text-base ${
            isDarkMode ? "text-[#e5e5e5]" : "text-muted-foreground"
          }`}
        >
          Welcome back! Here's what's happening with your system today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card
              key={index}
              className={
                isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
              }
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle
                  className={`text-sm font-medium ${
                    isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                  }`}
                >
                  {stat.title}
                </CardTitle>
                <div
                  className={`p-2 rounded-lg ${
                    isDarkMode ? "bg-[#262626]" : "bg-muted"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${isDarkMode ? "text-[#a3a3a3]" : ""}`}
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div
                  className={`text-2xl font-bold mb-1 ${
                    isDarkMode ? "text-[#f5f5f5]" : ""
                  }`}
                >
                  {stat.value}
                </div>
                <div className="flex items-center gap-1 text-xs">
                  {stat.changeType === "increase" ? (
                    <ArrowUpRight className="h-3 w-3 text-green-600" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 text-red-600" />
                  )}
                  <span
                    className={
                      stat.changeType === "increase"
                        ? "text-green-600"
                        : "text-red-600"
                    }
                  >
                    {stat.change}
                  </span>
                  <span
                    className={
                      isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                    }
                  >
                    {" "}
                    from last month
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Area Chart */}
      <Card
        className={`mb-4 sm:mb-6 ${
          isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
        }`}
      >
        <CardHeader>
          <CardTitle
            className={`text-lg sm:text-xl ${
              isDarkMode ? "text-[#f5f5f5]" : ""
            }`}
          >
            Status Overview
          </CardTitle>
          <CardDescription
            className={`text-sm ${isDarkMode ? "text-[#e5e5e5]" : ""}`}
          >
            Open, In Progress, and Closed trends over time
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-hidden">
          <div className="w-full max-w-full overflow-x-auto">
            <ChartContainer
              config={chartConfig}
              className="h-[250px] sm:h-[300px] w-full min-w-0"
            >
              <AreaChart
                data={chartData}
                width={undefined}
                height={undefined}
                margin={{
                  left: 12,
                  right: 12,
                  top: 12,
                  bottom: 12,
                }}
              >
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Area
                  dataKey="open"
                  type="natural"
                  fill="var(--color-open)"
                  fillOpacity={0.4}
                  stroke="var(--color-open)"
                  stackId="a"
                />
                <Area
                  dataKey="inProgress"
                  type="natural"
                  fill="var(--color-inProgress)"
                  fillOpacity={0.4}
                  stroke="var(--color-inProgress)"
                  stackId="a"
                />
                <Area
                  dataKey="closed"
                  type="natural"
                  fill="var(--color-closed)"
                  fillOpacity={0.4}
                  stroke="var(--color-closed)"
                  stackId="a"
                />
              </AreaChart>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>

      {/* Radial Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
        {/* Status Radial Chart */}
        <Card
          className={
            isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
          }
        >
          <CardHeader>
            <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
              Status Distribution
            </CardTitle>
            <CardDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
              Current status breakdown
            </CardDescription>
          </CardHeader>
          <CardContent className="overflow-hidden">
            <div className="w-full max-w-full">
              <ChartContainer
                config={statusChartConfig}
                className="h-[300px] sm:h-[400px] w-full min-w-0"
              >
                <PieChart width={undefined} height={undefined}>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ChartContainer>
            </div>
          </CardContent>
        </Card>

        {/* Priority Radial Chart */}
        <Card
          className={
            isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
          }
        >
          <CardHeader>
            <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
              Priority Distribution
            </CardTitle>
            <CardDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
              Priority level breakdown
            </CardDescription>
          </CardHeader>
          <CardContent className="overflow-hidden">
            <div className="w-full max-w-full">
              <ChartContainer
                config={priorityChartConfig}
                className="h-[300px] sm:h-[400px] w-full min-w-0"
              >
                <PieChart width={undefined} height={undefined}>
                  <Pie
                    data={priorityData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {priorityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ChartContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Content Cards */}
      {role !== "tester" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <Card
            className={
              isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
            }
          >
            <CardHeader>
              <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Recent Activity
              </CardTitle>
              <CardDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                Latest actions in your system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, idx) => (
                  <div key={activity.id}>
                    <div className="flex items-center space-x-4">
                      <Avatar>
                        <AvatarFallback
                          className={
                            isDarkMode ? "bg-[#262626] text-[#f5f5f5]" : ""
                          }
                        >
                          {activity.user
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p
                          className={`text-sm font-medium ${
                            isDarkMode ? "text-[#e5e5e5]" : ""
                          }`}
                        >
                          {activity.action}
                        </p>
                        <p
                          className={`text-xs ${
                            isDarkMode
                              ? "text-[#737373]"
                              : "text-muted-foreground"
                          }`}
                        >
                          {activity.user} • {activity.time}
                        </p>
                      </div>
                    </div>
                    {idx !== recentActivities.length - 1 && (
                      <Separator
                        className={`mt-4 ${isDarkMode ? "bg-[#262626]" : ""}`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card
            className={
              isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
            }
          >
            <CardHeader>
              <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Quick Actions
              </CardTitle>
              <CardDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                Common tasks and shortcuts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <Button
                  variant="outline"
                  className="h-20 flex-col cursor-pointer"
                  onClick={() => router.push(`/dashboard/${role}/users`)}
                >
                  <Users className="h-6 w-6 mb-2" />
                  Manage Users
                </Button>
                {role === "tester" ? (
                  <Button
                    variant="outline"
                    className="h-20 flex-col cursor-pointer"
                    onClick={() => router.push(`/dashboard/${role}/projects`)}
                  >
                    <FileText className="h-6 w-6 mb-2" />
                    View Projects
                  </Button>
                ) : role === "client" ? (
                  <Button
                    variant="outline"
                    className="h-20 flex-col cursor-pointer"
                    onClick={() => router.push(`/dashboard/${role}/projects`)}
                  >
                    <FolderOpen className="h-6 w-6 mb-2" />
                    My Projects
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    className="h-20 flex-col cursor-pointer"
                    onClick={() => router.push(`/dashboard/${role}/organisation`)}
                  >
                    <Building2 className="h-6 w-6 mb-2" />
                    Create Organisation
                  </Button>
                )}
                <Button
                  variant="outline"
                  className="h-20 flex-col cursor-pointer"
                  onClick={() => router.push(`/dashboard/${role}/analytics`)}
                >
                  <BarChart3 className="h-6 w-6 mb-2" />
                  View Reports
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col cursor-pointer"
                  onClick={() => router.push(`/dashboard/${role}/settings`)}
                >
                  <Settings className="h-6 w-6 mb-2" />
                  Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </DashboardLayout>
  );
}

export default DashboardPage;
