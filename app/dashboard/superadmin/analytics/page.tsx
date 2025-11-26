"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
} from "@/components/ui/chart";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import {
  LayoutDashboard,
  Users,
  Settings,
  Building2,
  BarChart3,
  FolderKanban,
  Shield,
  TrendingUp,
  TrendingDown,
  Activity,
  Download,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
  Line,
  LineChart,
} from "recharts";

const COLORS = {
  primary: "#000000",
  secondary: "#6b7280",
  success: "#10b981",
  warning: "#f59e0b",
  danger: "#ef4444",
  info: "#3b82f6",
};

const PIE_COLORS = [
  "#000000",
  "#6b7280",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#3b82f6",
];

function AnalyticsPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<"csv" | "excel" | "pdf">(
    "csv"
  );

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    const role = localStorage.getItem("userRole");

    if (auth !== "true" || role !== "superadmin") {
      router.push("/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: "Dashboard",
      href: "/dashboard/superadmin",
    },
    {
      icon: Users,
      label: "Users",
      href: "/dashboard/superadmin/users",
    },
    {
      icon: Building2,
      label: "Organisation",
      href: "/dashboard/superadmin/organisation",
    },
    {
      icon: BarChart3,
      label: "Analytics",
      href: "/dashboard/superadmin/analytics",
    },
    {
      icon: Settings,
      label: "Settings",
      href: "/dashboard/superadmin/settings",
    },
  ];

  // Sample data for analytics
  const vulnerabilityTrendData = [
    { month: "Jan", open: 20, fixed: 15, closed: 10 },
    { month: "Feb", open: 25, fixed: 18, closed: 12 },
    { month: "Mar", open: 30, fixed: 22, closed: 15 },
    { month: "Apr", open: 35, fixed: 28, closed: 18 },
    { month: "May", open: 40, fixed: 32, closed: 22 },
    { month: "Jun", open: 45, fixed: 35, closed: 25 },
  ];

  const severityDistribution = [
    { name: "Critical", value: 15, color: COLORS.danger },
    { name: "High", value: 25, color: COLORS.warning },
    { name: "Medium", value: 35, color: COLORS.info },
    { name: "Low", value: 25, color: COLORS.success },
  ];

  const statusDistribution = [
    { name: "Open", value: 25, color: COLORS.warning },
    { name: "In Progress", value: 15, color: COLORS.info },
    { name: "Fixed", value: 10, color: COLORS.success },
    { name: "Closed", value: 34, color: COLORS.secondary },
  ];

  const projectsByStatus = [
    { status: "Active", count: 4, color: COLORS.success },
    { status: "Completed", count: 1, color: COLORS.secondary },
    { status: "On Hold", count: 1, color: COLORS.warning },
  ];

  const monthlyVulnerabilities = [
    { month: "Jan", count: 20 },
    { month: "Feb", count: 28 },
    { month: "Mar", count: 32 },
    { month: "Apr", count: 35 },
    { month: "May", count: 38 },
    { month: "Jun", count: 42 },
  ];

  const organisationStats = [
    { name: "Tech Solutions Inc.", projects: 2, vulnerabilities: 15 },
    { name: "Digital Innovations", projects: 2, vulnerabilities: 12 },
    { name: "Enterprise Solutions", projects: 2, vulnerabilities: 18 },
    { name: "Global Systems", projects: 0, vulnerabilities: 0 },
  ];

  const topUsers = [
    { name: "John Doe", vulnerabilities: 15, projects: 3 },
    { name: "Jane Smith", vulnerabilities: 12, projects: 2 },
    { name: "Mike Johnson", vulnerabilities: 10, projects: 2 },
    { name: "Sarah Williams", vulnerabilities: 8, projects: 2 },
  ];

  const stats = [
    {
      title: "Total Users",
      value: "6",
      change: "+12%",
      changeType: "increase",
      icon: Users,
      color: COLORS.info,
    },
    {
      title: "Total Organisations",
      value: "5",
      change: "+25%",
      changeType: "increase",
      icon: Building2,
      color: COLORS.secondary,
    },
    {
      title: "Active Projects",
      value: "6",
      change: "+8%",
      changeType: "increase",
      icon: FolderKanban,
      color: COLORS.success,
    },
    {
      title: "Total Vulnerabilities",
      value: "84",
      change: "+15%",
      changeType: "increase",
      icon: Shield,
      color: COLORS.danger,
    },
  ];

  const handleDownloadReport = () => {
    // Create CSV content
    const csvContent = [
      // Stats
      ["Metric", "Value", "Change"],
      ...stats.map((stat) => [stat.title, stat.value, stat.change]),
      [],
      // Vulnerability Trends
      ["Vulnerability Trends", "", ""],
      ["Month", "Open", "Fixed", "Closed"],
      ...vulnerabilityTrendData.map((item) => [
        item.month,
        item.open,
        item.fixed,
        item.closed,
      ]),
      [],
      // Severity Distribution
      ["Severity Distribution", "", ""],
      ["Severity", "Count", ""],
      ...severityDistribution.map((item) => [item.name, item.value, ""]),
      [],
      // Status Distribution
      ["Status Distribution", "", ""],
      ["Status", "Count", ""],
      ...statusDistribution.map((item) => [item.name, item.value, ""]),
      [],
      // Projects by Status
      ["Projects by Status", "", ""],
      ["Status", "Count", ""],
      ...projectsByStatus.map((item) => [item.status, item.count, ""]),
      [],
      // Monthly Vulnerabilities
      ["Monthly Vulnerabilities", "", ""],
      ["Month", "Count", ""],
      ...monthlyVulnerabilities.map((item) => [item.month, item.count, ""]),
      [],
      // Organisation Stats
      ["Organisation Statistics", "", ""],
      ["Organisation", "Projects", "Vulnerabilities"],
      ...organisationStats.map((item) => [
        item.name,
        item.projects,
        item.vulnerabilities,
      ]),
      [],
      // Top Users
      ["Top Contributors", "", ""],
      ["User", "Vulnerabilities", "Projects", "Total Activity"],
      ...topUsers.map((user) => [
        user.name,
        user.vulnerabilities,
        user.projects,
        user.vulnerabilities + user.projects,
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    // Create blob and download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `analytics-report-${new Date().toISOString().split("T")[0]}.csv`
    );
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <DashboardLayout menuItems={menuItems}>
      {/* Breadcrumb */}
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/dashboard/superadmin">Dashboard</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Analytics</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Analytics & Insights</h2>
            <p className="text-muted-foreground">
              Comprehensive analytics and insights for your security testing
              platform
            </p>
          </div>
          <Button variant="dark" onClick={handleDownloadReport}>
            <Download className="mr-2 h-4 w-4" />
            Download Report
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border-2">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <Icon
                    className="h-4 w-4 text-muted-foreground"
                    style={{ color: stat.color }}
                  />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p
                    className={`text-xs mt-1 flex items-center ${
                      stat.changeType === "increase"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {stat.changeType === "increase" ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    )}
                    {stat.change} from last month
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Vulnerability Trend */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Vulnerability Trends</CardTitle>
              <CardDescription>
                Vulnerabilities over time by status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  open: { label: "Open", color: COLORS.warning },
                  fixed: { label: "Fixed", color: COLORS.success },
                  closed: { label: "Closed", color: COLORS.secondary },
                }}
                className="h-[300px] w-full !aspect-auto"
              >
                <AreaChart
                  data={vulnerabilityTrendData}
                  width={undefined}
                  height={undefined}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="open"
                    stackId="1"
                    stroke={COLORS.warning}
                    fill={COLORS.warning}
                    fillOpacity={0.6}
                  />
                  <Area
                    type="monotone"
                    dataKey="fixed"
                    stackId="1"
                    stroke={COLORS.success}
                    fill={COLORS.success}
                    fillOpacity={0.6}
                  />
                  <Area
                    type="monotone"
                    dataKey="closed"
                    stackId="1"
                    stroke={COLORS.secondary}
                    fill={COLORS.secondary}
                    fillOpacity={0.6}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Severity Distribution */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Severity Distribution</CardTitle>
              <CardDescription>
                Distribution of vulnerabilities by severity level
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={severityDistribution.reduce(
                  (acc, item) => ({
                    ...acc,
                    [item.name]: { label: item.name, color: item.color },
                  }),
                  {}
                )}
                className="h-[300px] w-full !aspect-auto"
              >
                <PieChart width={undefined} height={undefined}>
                  <Pie
                    data={severityDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`
                    }
                    outerRadius="80%"
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {severityDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Status Distribution */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Status Distribution</CardTitle>
              <CardDescription>
                Current status of all vulnerabilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={statusDistribution.reduce(
                  (acc, item) => ({
                    ...acc,
                    [item.name]: { label: item.name, color: item.color },
                  }),
                  {}
                )}
                className="h-[300px] w-full !aspect-auto"
              >
                <BarChart
                  data={statusDistribution}
                  width={undefined}
                  height={undefined}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="value" fill={COLORS.primary}>
                    {statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Monthly Vulnerabilities */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Monthly Vulnerabilities</CardTitle>
              <CardDescription>
                Total vulnerabilities discovered per month
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  count: { label: "Vulnerabilities", color: COLORS.danger },
                }}
                className="h-[300px] w-full !aspect-auto"
              >
                <LineChart
                  data={monthlyVulnerabilities}
                  width={undefined}
                  height={undefined}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="count"
                    stroke={COLORS.danger}
                    strokeWidth={3}
                    dot={{ fill: COLORS.danger, r: 5 }}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Projects by Status */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Projects by Status</CardTitle>
              <CardDescription>
                Distribution of projects by their current status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={projectsByStatus.reduce(
                  (acc, item) => ({
                    ...acc,
                    [item.status]: { label: item.status, color: item.color },
                  }),
                  {}
                )}
                className="h-[300px] w-full !aspect-auto"
              >
                <BarChart
                  data={projectsByStatus}
                  width={undefined}
                  height={undefined}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="status" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" fill={COLORS.primary}>
                    {projectsByStatus.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Organisation Statistics */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Organisation Statistics</CardTitle>
              <CardDescription>
                Projects and vulnerabilities per organisation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  projects: { label: "Projects", color: COLORS.info },
                  vulnerabilities: {
                    label: "Vulnerabilities",
                    color: COLORS.danger,
                  },
                }}
                className="h-[300px] w-full !aspect-auto"
              >
                <BarChart
                  data={organisationStats}
                  width={undefined}
                  height={undefined}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="name"
                    angle={-45}
                    textAnchor="end"
                    height={100}
                  />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend />
                  <Bar dataKey="projects" fill={COLORS.info} />
                  <Bar dataKey="vulnerabilities" fill={COLORS.danger} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Top Users Table */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Top Contributors</CardTitle>
            <CardDescription>
              Users with most vulnerabilities and projects
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium">User</th>
                    <th className="text-left py-3 px-4 font-medium">
                      Vulnerabilities
                    </th>
                    <th className="text-left py-3 px-4 font-medium">
                      Projects
                    </th>
                    <th className="text-left py-3 px-4 font-medium">
                      Total Activity
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {topUsers.map((user, index) => (
                    <tr key={index} className="border-b hover:bg-muted/50">
                      <td className="py-3 px-4 font-medium">{user.name}</td>
                      <td className="py-3 px-4">{user.vulnerabilities}</td>
                      <td className="py-3 px-4">{user.projects}</td>
                      <td className="py-3 px-4">
                        {user.vulnerabilities + user.projects}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

export default AnalyticsPage;
