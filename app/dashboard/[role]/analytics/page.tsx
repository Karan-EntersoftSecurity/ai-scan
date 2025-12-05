"use client";

import { useState, useRef, useEffect, startTransition } from "react";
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
// import * as XLSX from "xlsx"; // Uncomment when Excel export is needed
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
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
  FileText,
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

function AnalyticsPage() {
  const router = useRouter();
  const params = useParams();
  const role = params?.role as string;
  const isDarkMode = useDarkMode();

  const [authStatus, setAuthStatus] = useState<
    "loading" | "authenticated" | "redirecting"
  >("loading");
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<"csv" | "excel" | "pdf">(
    "csv"
  );

  // Refs for chart containers
  const trendChartRef = useRef<HTMLDivElement>(null);
  const severityChartRef = useRef<HTMLDivElement>(null);
  const monthlyChartRef = useRef<HTMLDivElement>(null);
  const orgChartRef = useRef<HTMLDivElement>(null);

  // Check authentication on client side only
  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    const userRole = localStorage.getItem("userRole");

    if (auth !== "true" || !userRole) {
      router.push("/login");
      return;
    }

    // Block testers from accessing analytics page
    if (userRole === "tester" || role === "tester") {
      router.push(`/dashboard/tester`);
      return;
    }

    if (userRole !== "superadmin" && userRole !== "client") {
      router.push("/login");
      return;
    }

    if (userRole !== role) {
      router.push(`/dashboard/${userRole}`);
      return;
    }

    startTransition(() => {
      setAuthStatus("authenticated");
    });
  }, [router, role]);

  const getMenuItems = () => {
    const baseItems = [
      {
        icon: LayoutDashboard,
        label: "Dashboard",
        href: `/dashboard/${role}`,
      },
    ];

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
        label: role === "client" ? "Analysis" : "Analytics",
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

  // Client-specific data functions (must be defined before use)
  const getClientVulnerabilityTrendData = () => {
    return [
      { month: "Jan", open: 3, fixed: 2, closed: 1 },
      { month: "Feb", open: 4, fixed: 3, closed: 2 },
      { month: "Mar", open: 5, fixed: 4, closed: 2 },
      { month: "Apr", open: 6, fixed: 5, closed: 3 },
      { month: "May", open: 7, fixed: 6, closed: 4 },
      { month: "Jun", open: 8, fixed: 7, closed: 5 },
    ];
  };

  const getClientSeverityDistribution = () => {
    return [
      { name: "Critical", value: 2, color: COLORS.danger },
      { name: "High", value: 4, color: COLORS.warning },
      { name: "Medium", value: 4, color: COLORS.info },
      { name: "Low", value: 2, color: COLORS.success },
    ];
  };

  const getClientStatusDistribution = () => {
    return [
      { name: "Open", value: 3, color: COLORS.warning },
      { name: "In Progress", value: 2, color: COLORS.info },
      { name: "Fixed", value: 4, color: COLORS.success },
      { name: "Closed", value: 3, color: COLORS.secondary },
    ];
  };

  const getClientMonthlyVulnerabilities = () => {
    return [
      { month: "Jan", count: 3 },
      { month: "Feb", count: 5 },
      { month: "Mar", count: 6 },
      { month: "Apr", count: 7 },
      { month: "May", count: 8 },
      { month: "Jun", count: 9 },
    ];
  };

  const getClientProjectsByStatus = () => {
    return [
      { status: "Active", count: 1, color: COLORS.success },
      { status: "Completed", count: 1, color: COLORS.secondary },
      { status: "On Hold", count: 0, color: COLORS.warning },
    ];
  };

  // Sample data for analytics - use client-specific data if client, otherwise superadmin data
  const vulnerabilityTrendData =
    role === "client"
      ? getClientVulnerabilityTrendData()
      : [
          { month: "Jan", open: 20, fixed: 15, closed: 10 },
          { month: "Feb", open: 25, fixed: 18, closed: 12 },
          { month: "Mar", open: 30, fixed: 22, closed: 15 },
          { month: "Apr", open: 35, fixed: 28, closed: 18 },
          { month: "May", open: 40, fixed: 32, closed: 22 },
          { month: "Jun", open: 45, fixed: 35, closed: 25 },
        ];

  const severityDistribution =
    role === "client"
      ? getClientSeverityDistribution()
      : [
          { name: "Critical", value: 15, color: COLORS.danger },
          { name: "High", value: 25, color: COLORS.warning },
          { name: "Medium", value: 35, color: COLORS.info },
          { name: "Low", value: 25, color: COLORS.success },
        ];

  const statusDistribution =
    role === "client"
      ? getClientStatusDistribution()
      : [
          { name: "Open", value: 25, color: COLORS.warning },
          { name: "In Progress", value: 15, color: COLORS.info },
          { name: "Fixed", value: 10, color: COLORS.success },
          { name: "Closed", value: 34, color: COLORS.secondary },
        ];

  const projectsByStatus =
    role === "client"
      ? getClientProjectsByStatus()
      : [
          { status: "Active", count: 4, color: COLORS.success },
          { status: "Completed", count: 1, color: COLORS.secondary },
          { status: "On Hold", count: 1, color: COLORS.warning },
        ];

  const monthlyVulnerabilities =
    role === "client"
      ? getClientMonthlyVulnerabilities()
      : [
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

  // Client-specific stats
  const getClientStats = () => {
    // Sample data - in real app, this would be filtered by client email
    return [
      {
        title: "My Projects",
        value: "2",
        change: "+1",
        changeType: "increase" as const,
        icon: FolderKanban,
        color: COLORS.success,
      },
      {
        title: "Active Projects",
        value: "1",
        change: "0%",
        changeType: "increase" as const,
        icon: Activity,
        color: COLORS.info,
      },
      {
        title: "Total Vulnerabilities",
        value: "12",
        change: "+3",
        changeType: "increase" as const,
        icon: Shield,
        color: COLORS.danger,
      },
      {
        title: "Resolved Vulnerabilities",
        value: "8",
        change: "+2",
        changeType: "increase" as const,
        icon: Shield,
        color: COLORS.success,
      },
    ];
  };

  // Superadmin stats (unchanged)
  const getSuperadminStats = () => {
    return [
      {
        title: "Total Users",
        value: "6",
        change: "+12%",
        changeType: "increase" as const,
        icon: Users,
        color: COLORS.info,
      },
      {
        title: "Total Organisations",
        value: "5",
        change: "+25%",
        changeType: "increase" as const,
        icon: Building2,
        color: COLORS.secondary,
      },
      {
        title: "Active Projects",
        value: "6",
        change: "+8%",
        changeType: "increase" as const,
        icon: FolderKanban,
        color: COLORS.success,
      },
      {
        title: "Total Vulnerabilities",
        value: "84",
        change: "+15%",
        changeType: "increase" as const,
        icon: Shield,
        color: COLORS.danger,
      },
    ];
  };

  const stats = role === "client" ? getClientStats() : getSuperadminStats();

  const handleDownloadReport = async () => {
    if (selectedFormat === "csv") {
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
      setDownloadDialogOpen(false);
    } else if (selectedFormat === "pdf") {
      await handleDownloadPDF();
    }
  };

  const handleDownloadPDF = async () => {
    try {
      // Small delay to ensure charts are fully rendered
      await new Promise((resolve) => setTimeout(resolve, 500));

      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 15;
      const maxWidth = pageWidth - 2 * margin;
      let yPos = margin;

      // Helper function to add a new page if needed
      const checkPageBreak = (requiredHeight: number) => {
        if (yPos + requiredHeight > pageHeight - margin) {
          pdf.addPage();
          yPos = margin;
          return true;
        }
        return false;
      };

      // Helper function to add text with styling
      const addText = (
        text: string,
        fontSize: number,
        isBold: boolean,
        y: number,
        color: number[] = [0, 0, 0],
        align: "left" | "center" | "right" = "left"
      ) => {
        pdf.setFontSize(fontSize);
        pdf.setFont("helvetica", isBold ? "bold" : "normal");
        pdf.setTextColor(color[0], color[1], color[2]);
        const xPos =
          align === "center"
            ? pageWidth / 2
            : align === "right"
            ? pageWidth - margin
            : margin;
        pdf.text(text, xPos, y, { align });
        return y + fontSize * 0.5;
      };

      // Helper function to draw a line
      const drawLine = (y: number, color: number[] = [0, 0, 0]) => {
        pdf.setDrawColor(color[0], color[1], color[2]);
        pdf.setLineWidth(0.5);
        pdf.line(margin, y, pageWidth - margin, y);
      };

      // Helper function to draw a filled rectangle
      const drawRect = (
        x: number,
        y: number,
        w: number,
        h: number,
        fillColor: number[] = [240, 240, 240]
      ) => {
        pdf.setFillColor(fillColor[0], fillColor[1], fillColor[2]);
        pdf.rect(x, y, w, h, "F");
      };

      // Header Section
      pdf.setFillColor(0, 0, 0);
      pdf.rect(0, 0, pageWidth, 35, "F");
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(20);
      pdf.setFont("helvetica", "bold");
      pdf.text("Analytics & Insights Report", pageWidth / 2, 20, {
        align: "center",
      });
      pdf.setFontSize(10);
      pdf.setFont("helvetica", "normal");
      pdf.text(
        `Generated on: ${new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}`,
        pageWidth / 2,
        28,
        { align: "center" }
      );

      yPos = 45;

      // Executive Summary Section
      pdf.setTextColor(0, 0, 0);
      yPos = addText("Executive Summary", 16, true, yPos, [0, 0, 0]);
      yPos += 5;
      drawLine(yPos, [0, 0, 0]);
      yPos += 8;

      // Stats Cards
      const statsPerRow = 2;
      const cardWidth = (maxWidth - 10) / statsPerRow;
      const cardHeight = 25;
      let statsY = yPos;

      stats.forEach((stat, index) => {
        if (index > 0 && index % statsPerRow === 0) {
          statsY += cardHeight + 5;
          if (checkPageBreak(cardHeight + 5)) {
            statsY = yPos;
          }
        }

        const xPos = margin + (index % statsPerRow) * (cardWidth + 10);

        // Draw card background
        drawRect(xPos, statsY - 5, cardWidth, cardHeight, [245, 245, 245]);
        pdf.setDrawColor(200, 200, 200);
        pdf.rect(xPos, statsY - 5, cardWidth, cardHeight);

        // Add stat content
        pdf.setFontSize(10);
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(100, 100, 100);
        pdf.text(stat.title, xPos + 5, statsY + 3);

        pdf.setFontSize(18);
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(0, 0, 0);
        pdf.text(stat.value, xPos + 5, statsY + 10);

        pdf.setFontSize(8);
        pdf.setFont("helvetica", "normal");
        const changeColor =
          stat.changeType === "increase" ? [16, 185, 129] : [239, 68, 68];
        pdf.setTextColor(changeColor[0], changeColor[1], changeColor[2]);
        pdf.text(stat.change + " from last month", xPos + 5, statsY + 16);
      });

      yPos = statsY + cardHeight + 15;
      checkPageBreak(0);

      // Function to capture chart as image
      const captureChart = async (
        element: HTMLElement | null
      ): Promise<string> => {
        if (!element) return "";

        try {
          const canvas = await html2canvas(element, {
            backgroundColor: "#ffffff",
            scale: 2,
            logging: false,
            useCORS: true,
          });
          return canvas.toDataURL("image/png");
        } catch (error) {
          console.error("Error capturing chart:", error);
          return "";
        }
      };

      // Vulnerability Trends Chart
      yPos = addText("Vulnerability Trends", 14, true, yPos, [0, 0, 0]);
      yPos += 3;
      pdf.setFontSize(9);
      pdf.setFont("helvetica", "normal");
      pdf.setTextColor(100, 100, 100);
      pdf.text("Vulnerabilities over time by status", margin, yPos);
      yPos += 8;

      const trendChart = await captureChart(trendChartRef.current);
      if (trendChart) {
        const imgWidth = maxWidth;
        const imgHeight = (imgWidth * 200) / 600;
        if (checkPageBreak(imgHeight + 10)) {
          yPos = margin;
        }
        pdf.addImage(trendChart, "PNG", margin, yPos, imgWidth, imgHeight);
        yPos += imgHeight + 10;
      }

      checkPageBreak(20);

      // Severity Distribution Chart
      yPos = addText("Severity Distribution", 14, true, yPos, [0, 0, 0]);
      yPos += 3;
      pdf.setFontSize(9);
      pdf.setTextColor(100, 100, 100);
      pdf.text(
        "Distribution of vulnerabilities by severity level",
        margin,
        yPos
      );
      yPos += 8;

      const severityChart = await captureChart(severityChartRef.current);
      if (severityChart) {
        const imgWidth = maxWidth;
        const imgHeight = (imgWidth * 200) / 600;
        if (checkPageBreak(imgHeight + 10)) {
          yPos = margin;
        }
        pdf.addImage(severityChart, "PNG", margin, yPos, imgWidth, imgHeight);
        yPos += imgHeight + 10;
      }

      checkPageBreak(20);

      // Status Distribution Chart
      yPos = addText("Status Distribution", 14, true, yPos, [0, 0, 0]);
      yPos += 3;
      pdf.setFontSize(9);
      pdf.setTextColor(100, 100, 100);
      pdf.text("Current status of all vulnerabilities", margin, yPos);
      yPos += 8;

      // Create status distribution table
      const statusTableY = yPos;
      const tableRowHeight = 8;
      const colWidths = [maxWidth * 0.6, maxWidth * 0.4];

      // Table header
      drawRect(margin, statusTableY, maxWidth, tableRowHeight, [0, 0, 0]);
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(10);
      pdf.setFont("helvetica", "bold");
      pdf.text("Status", margin + 3, statusTableY + 5);
      pdf.text("Count", margin + colWidths[0] + 3, statusTableY + 5);

      // Table rows
      pdf.setTextColor(0, 0, 0);
      pdf.setFont("helvetica", "normal");
      statusDistribution.forEach((item, index) => {
        const rowY = statusTableY + tableRowHeight * (index + 1);
        if (index % 2 === 0) {
          drawRect(margin, rowY, maxWidth, tableRowHeight, [250, 250, 250]);
        }
        pdf.setDrawColor(200, 200, 200);
        pdf.rect(margin, rowY, maxWidth, tableRowHeight);

        // Status name with color indicator
        pdf.setFillColor(
          parseInt(item.color.slice(1, 3), 16),
          parseInt(item.color.slice(3, 5), 16),
          parseInt(item.color.slice(5, 7), 16)
        );
        pdf.circle(margin + 2, rowY + 4, 1.5, "F");
        pdf.text(item.name, margin + 6, rowY + 5);
        pdf.text(item.value.toString(), margin + colWidths[0] + 3, rowY + 5);
      });

      yPos =
        statusTableY + tableRowHeight * (statusDistribution.length + 1) + 10;
      checkPageBreak(0);

      // Monthly Vulnerabilities Chart
      yPos = addText("Monthly Vulnerabilities", 14, true, yPos, [0, 0, 0]);
      yPos += 3;
      pdf.setFontSize(9);
      pdf.setTextColor(100, 100, 100);
      pdf.text("Total vulnerabilities discovered per month", margin, yPos);
      yPos += 8;

      const monthlyChart = await captureChart(monthlyChartRef.current);
      if (monthlyChart) {
        const imgWidth = maxWidth;
        const imgHeight = (imgWidth * 200) / 600;
        if (checkPageBreak(imgHeight + 10)) {
          yPos = margin;
        }
        pdf.addImage(monthlyChart, "PNG", margin, yPos, imgWidth, imgHeight);
        yPos += imgHeight + 10;
      }

      checkPageBreak(20);

      // Projects by Status
      yPos = addText("Projects by Status", 14, true, yPos, [0, 0, 0]);
      yPos += 3;
      pdf.setFontSize(9);
      pdf.setTextColor(100, 100, 100);
      pdf.text(
        "Distribution of projects by their current status",
        margin,
        yPos
      );
      yPos += 8;

      const projectsTableY = yPos;
      drawRect(margin, projectsTableY, maxWidth, tableRowHeight, [0, 0, 0]);
      pdf.setTextColor(255, 255, 255);
      pdf.setFont("helvetica", "bold");
      pdf.text("Status", margin + 3, projectsTableY + 5);
      pdf.text("Count", margin + colWidths[0] + 3, projectsTableY + 5);

      pdf.setTextColor(0, 0, 0);
      pdf.setFont("helvetica", "normal");
      projectsByStatus.forEach((item, index) => {
        const rowY = projectsTableY + tableRowHeight * (index + 1);
        if (index % 2 === 0) {
          drawRect(margin, rowY, maxWidth, tableRowHeight, [250, 250, 250]);
        }
        pdf.setDrawColor(200, 200, 200);
        pdf.rect(margin, rowY, maxWidth, tableRowHeight);

        pdf.setFillColor(
          parseInt(item.color.slice(1, 3), 16),
          parseInt(item.color.slice(3, 5), 16),
          parseInt(item.color.slice(5, 7), 16)
        );
        pdf.circle(margin + 2, rowY + 4, 1.5, "F");
        pdf.text(item.status, margin + 6, rowY + 5);
        pdf.text(item.count.toString(), margin + colWidths[0] + 3, rowY + 5);
      });

      yPos =
        projectsTableY + tableRowHeight * (projectsByStatus.length + 1) + 10;
      checkPageBreak(0);

      // Organisation Statistics
      yPos = addText("Organisation Statistics", 14, true, yPos, [0, 0, 0]);
      yPos += 3;
      pdf.setFontSize(9);
      pdf.setTextColor(100, 100, 100);
      pdf.text("Projects and vulnerabilities per organisation", margin, yPos);
      yPos += 8;

      const orgChart = await captureChart(orgChartRef.current);
      if (orgChart) {
        const imgWidth = maxWidth;
        const imgHeight = (imgWidth * 200) / 600;
        if (checkPageBreak(imgHeight + 10)) {
          yPos = margin;
        }
        pdf.addImage(orgChart, "PNG", margin, yPos, imgWidth, imgHeight);
        yPos += imgHeight + 10;
      }

      checkPageBreak(30);

      // Top Contributors Table
      yPos = addText("Top Contributors", 14, true, yPos, [0, 0, 0]);
      yPos += 3;
      pdf.setFontSize(9);
      pdf.setTextColor(100, 100, 100);
      pdf.text("Users with most vulnerabilities and projects", margin, yPos);
      yPos += 8;

      const contributorsTableY = yPos;
      const contributorColWidths = [
        maxWidth * 0.4,
        maxWidth * 0.2,
        maxWidth * 0.2,
        maxWidth * 0.2,
      ];

      // Table header
      drawRect(margin, contributorsTableY, maxWidth, tableRowHeight, [0, 0, 0]);
      pdf.setTextColor(255, 255, 255);
      pdf.setFont("helvetica", "bold");
      pdf.text("User", margin + 3, contributorsTableY + 5);
      pdf.text(
        "Vulnerabilities",
        margin + contributorColWidths[0] + 3,
        contributorsTableY + 5
      );
      pdf.text(
        "Projects",
        margin + contributorColWidths[0] + contributorColWidths[1] + 3,
        contributorsTableY + 5
      );
      pdf.text(
        "Total Activity",
        margin +
          contributorColWidths[0] +
          contributorColWidths[1] +
          contributorColWidths[2] +
          3,
        contributorsTableY + 5
      );

      // Table rows
      pdf.setTextColor(0, 0, 0);
      pdf.setFont("helvetica", "normal");
      topUsers.forEach((user, index) => {
        const rowY = contributorsTableY + tableRowHeight * (index + 1);
        if (index % 2 === 0) {
          drawRect(margin, rowY, maxWidth, tableRowHeight, [250, 250, 250]);
        }
        pdf.setDrawColor(200, 200, 200);
        pdf.rect(margin, rowY, maxWidth, tableRowHeight);

        pdf.text(user.name, margin + 3, rowY + 5);
        pdf.text(
          user.vulnerabilities.toString(),
          margin + contributorColWidths[0] + 3,
          rowY + 5
        );
        pdf.text(
          user.projects.toString(),
          margin + contributorColWidths[0] + contributorColWidths[1] + 3,
          rowY + 5
        );
        pdf.text(
          (user.vulnerabilities + user.projects).toString(),
          margin +
            contributorColWidths[0] +
            contributorColWidths[1] +
            contributorColWidths[2] +
            3,
          rowY + 5
        );
      });

      yPos = contributorsTableY + tableRowHeight * (topUsers.length + 1) + 10;
      checkPageBreak(15);

      // Footer
      const totalPages = pdf.getNumberOfPages();
      for (let i = 1; i <= totalPages; i++) {
        pdf.setPage(i);
        pdf.setFontSize(8);
        pdf.setTextColor(150, 150, 150);
        pdf.text(`Page ${i} of ${totalPages}`, pageWidth / 2, pageHeight - 10, {
          align: "center",
        });
        pdf.text(
          "Enprobe Security Testing Platform",
          pageWidth - margin,
          pageHeight - 10,
          { align: "right" }
        );
      }

      // Save PDF
      pdf.save(
        `analytics-report-${new Date().toISOString().split("T")[0]}.pdf`
      );
      setDownloadDialogOpen(false);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Error generating PDF. Please try again.");
    }
  };

  if (authStatus !== "authenticated") {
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
              {role === "client" ? "Analysis" : "Analytics"}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2
              className={`text-xl sm:text-2xl font-bold mb-2 ${
                isDarkMode ? "text-[#f5f5f5]" : ""
              }`}
            >
              {role === "client" ? "Project Analysis" : "Analytics & Insights"}
            </h2>
            <p
              className={`text-sm sm:text-base ${
                isDarkMode ? "text-[#e5e5e5]" : "text-muted-foreground"
              }`}
            >
              {role === "client"
                ? "Analysis and insights for your projects and vulnerabilities"
                : "Comprehensive analytics and insights for your security testing platform"}
            </p>
          </div>
          <Button
            variant="dark"
            onClick={() => setDownloadDialogOpen(true)}
            className="w-full sm:w-auto"
          >
            <Download className="mr-2 h-4 w-4" />
            Download Report
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className={`border-2 ${
                  isDarkMode
                    ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                    : ""
                }`}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle
                    className={`text-sm font-medium ${
                      isDarkMode ? "text-[#f5f5f5]" : ""
                    }`}
                  >
                    {stat.title}
                  </CardTitle>
                  <Icon
                    className={`h-4 w-4 ${
                      isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                    }`}
                    style={{ color: stat.color }}
                  />
                </CardHeader>
                <CardContent>
                  <div
                    className={`text-2xl font-bold ${
                      isDarkMode ? "text-[#f5f5f5]" : ""
                    }`}
                  >
                    {stat.value}
                  </div>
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Vulnerability Trend */}
          <Card
            className={`border-2 ${
              isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
            }`}
          >
            <CardHeader>
              <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Vulnerability Trends
              </CardTitle>
              <CardDescription className={isDarkMode ? "text-[#a3a3a3]" : ""}>
                Vulnerabilities over time by status
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-hidden">
              <div className="w-full max-w-full overflow-x-auto">
                <ChartContainer
                  ref={trendChartRef}
                  config={{
                    open: { label: "Open", color: COLORS.warning },
                    fixed: { label: "Fixed", color: COLORS.success },
                    closed: { label: "Closed", color: COLORS.secondary },
                  }}
                  className="h-[250px] sm:h-[300px] w-full min-w-0"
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
              </div>
            </CardContent>
          </Card>

          {/* Severity Distribution */}
          <Card
            className={`border-2 ${
              isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
            }`}
          >
            <CardHeader>
              <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Severity Distribution
              </CardTitle>
              <CardDescription className={isDarkMode ? "text-[#a3a3a3]" : ""}>
                Distribution of vulnerabilities by severity level
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-hidden">
              <div className="w-full max-w-full">
                <ChartContainer
                  ref={severityChartRef}
                  config={severityDistribution.reduce(
                    (acc, item) => ({
                      ...acc,
                      [item.name]: { label: item.name, color: item.color },
                    }),
                    {}
                  )}
                  className="h-[250px] sm:h-[300px] w-full min-w-0"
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
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Status Distribution */}
          <Card
            className={`border-2 ${
              isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
            }`}
          >
            <CardHeader>
              <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Status Distribution
              </CardTitle>
              <CardDescription className={isDarkMode ? "text-[#a3a3a3]" : ""}>
                Current status of all vulnerabilities
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-hidden">
              <div className="w-full max-w-full overflow-x-auto">
                <ChartContainer
                  config={statusDistribution.reduce(
                    (acc, item) => ({
                      ...acc,
                      [item.name]: { label: item.name, color: item.color },
                    }),
                    {}
                  )}
                  className="h-[250px] sm:h-[300px] w-full min-w-0"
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
              </div>
            </CardContent>
          </Card>

          {/* Monthly Vulnerabilities */}
          <Card
            className={`border-2 ${
              isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
            }`}
          >
            <CardHeader>
              <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Monthly Vulnerabilities
              </CardTitle>
              <CardDescription className={isDarkMode ? "text-[#a3a3a3]" : ""}>
                Total vulnerabilities discovered per month
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-hidden">
              <div className="w-full max-w-full overflow-x-auto">
                <ChartContainer
                  ref={monthlyChartRef}
                  config={{
                    count: { label: "Vulnerabilities", color: COLORS.danger },
                  }}
                  className="h-[250px] sm:h-[300px] w-full min-w-0"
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
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Projects by Status */}
          <Card
            className={`border-2 ${
              isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
            }`}
          >
            <CardHeader>
              <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Projects by Status
              </CardTitle>
              <CardDescription className={isDarkMode ? "text-[#a3a3a3]" : ""}>
                Distribution of projects by their current status
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-hidden">
              <div className="w-full max-w-full overflow-x-auto">
                <ChartContainer
                  config={projectsByStatus.reduce(
                    (acc, item) => ({
                      ...acc,
                      [item.status]: { label: item.status, color: item.color },
                    }),
                    {}
                  )}
                  className="h-[250px] sm:h-[300px] w-full min-w-0"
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
              </div>
            </CardContent>
          </Card>

          {/* Organisation Statistics - Only for superadmin */}
          {role !== "client" && (
            <Card
              className={`border-2 ${
                isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
              }`}
            >
              <CardHeader>
                <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                  Organisation Statistics
                </CardTitle>
                <CardDescription className={isDarkMode ? "text-[#a3a3a3]" : ""}>
                  Projects and vulnerabilities per organisation
                </CardDescription>
              </CardHeader>
              <CardContent className="overflow-hidden">
                <div className="w-full max-w-full overflow-x-auto">
                  <ChartContainer
                    ref={orgChartRef}
                    config={{
                      projects: { label: "Projects", color: COLORS.info },
                      vulnerabilities: {
                        label: "Vulnerabilities",
                        color: COLORS.danger,
                      },
                    }}
                    className="h-[250px] sm:h-[300px] w-full min-w-0"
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
                </div>
              </CardContent>
            </Card>
          )}

          {/* Client Project Overview - Only for clients */}
          {role === "client" && (
            <Card
              className={`border-2 ${
                isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
              }`}
            >
              <CardHeader>
                <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                  Project Overview
                </CardTitle>
                <CardDescription className={isDarkMode ? "text-[#a3a3a3]" : ""}>
                  Overview of your projects and their status
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div
                      className={`p-4 rounded-lg ${
                        isDarkMode ? "bg-[#262626]" : "bg-muted"
                      }`}
                    >
                      <p
                        className={`text-sm ${
                          isDarkMode
                            ? "text-[#a3a3a3]"
                            : "text-muted-foreground"
                        }`}
                      >
                        Total Projects
                      </p>
                      <p
                        className={`text-2xl font-bold mt-1 ${
                          isDarkMode ? "text-[#f5f5f5]" : ""
                        }`}
                      >
                        2
                      </p>
                    </div>
                    <div
                      className={`p-4 rounded-lg ${
                        isDarkMode ? "bg-[#262626]" : "bg-muted"
                      }`}
                    >
                      <p
                        className={`text-sm ${
                          isDarkMode
                            ? "text-[#a3a3a3]"
                            : "text-muted-foreground"
                        }`}
                      >
                        Active Projects
                      </p>
                      <p
                        className={`text-2xl font-bold mt-1 ${
                          isDarkMode ? "text-[#f5f5f5]" : ""
                        }`}
                      >
                        1
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p
                      className={`text-sm font-medium ${
                        isDarkMode ? "text-[#f5f5f5]" : ""
                      }`}
                    >
                      Project Status Breakdown
                    </p>
                    <div className="w-full max-w-full overflow-x-auto">
                      <ChartContainer
                        config={projectsByStatus.reduce(
                          (acc, item) => ({
                            ...acc,
                            [item.status]: {
                              label: item.status,
                              color: item.color,
                            },
                          }),
                          {}
                        )}
                        className="h-[200px] w-full min-w-0"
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
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Top Users Table - Only for superadmin */}
        {role !== "client" && (
          <Card
            className={`border-2 ${
              isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
            }`}
          >
            <CardHeader>
              <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Top Contributors
              </CardTitle>
              <CardDescription className={isDarkMode ? "text-[#a3a3a3]" : ""}>
                Users with most vulnerabilities and projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto -mx-4 sm:mx-0">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr
                      className={`border-b ${
                        isDarkMode ? "border-[#262626]" : ""
                      }`}
                    >
                      <th
                        className={`text-left py-3 px-4 font-medium ${
                          isDarkMode ? "text-[#f5f5f5]" : ""
                        }`}
                      >
                        User
                      </th>
                      <th
                        className={`text-left py-3 px-4 font-medium ${
                          isDarkMode ? "text-[#f5f5f5]" : ""
                        }`}
                      >
                        Vulnerabilities
                      </th>
                      <th
                        className={`text-left py-3 px-4 font-medium ${
                          isDarkMode ? "text-[#f5f5f5]" : ""
                        }`}
                      >
                        Projects
                      </th>
                      <th
                        className={`text-left py-3 px-4 font-medium ${
                          isDarkMode ? "text-[#f5f5f5]" : ""
                        }`}
                      >
                        Total Activity
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {topUsers.map((user, index) => (
                      <tr
                        key={index}
                        className={`border-b hover:bg-muted/50 ${
                          isDarkMode
                            ? "border-[#262626] hover:bg-[#262626]"
                            : ""
                        }`}
                      >
                        <td
                          className={`py-3 px-4 font-medium ${
                            isDarkMode ? "text-[#e5e5e5]" : ""
                          }`}
                        >
                          {user.name}
                        </td>
                        <td
                          className={`py-3 px-4 ${
                            isDarkMode ? "text-[#e5e5e5]" : ""
                          }`}
                        >
                          {user.vulnerabilities}
                        </td>
                        <td
                          className={`py-3 px-4 ${
                            isDarkMode ? "text-[#e5e5e5]" : ""
                          }`}
                        >
                          {user.projects}
                        </td>
                        <td
                          className={`py-3 px-4 ${
                            isDarkMode ? "text-[#e5e5e5]" : ""
                          }`}
                        >
                          {user.vulnerabilities + user.projects}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Download Dialog */}
      <Dialog open={downloadDialogOpen} onOpenChange={setDownloadDialogOpen}>
        <DialogContent
          className={`sm:max-w-[425px] ${
            isDarkMode
              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
              : "bg-white"
          }`}
        >
          <DialogHeader>
            <DialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
              Download Report
            </DialogTitle>
            <DialogDescription className={isDarkMode ? "text-[#a3a3a3]" : ""}>
              Choose the format you want to download the analytics report in.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <RadioGroup
              value={selectedFormat}
              onValueChange={(value) =>
                setSelectedFormat(value as "csv" | "excel" | "pdf")
              }
            >
              <div className="flex items-center space-x-2 py-2">
                <RadioGroupItem value="csv" id="csv" />
                <Label
                  htmlFor="csv"
                  className={`cursor-pointer flex-1 ${
                    isDarkMode ? "text-[#e5e5e5]" : ""
                  }`}
                >
                  <div>
                    <div
                      className={`font-medium ${
                        isDarkMode ? "text-[#f5f5f5]" : ""
                      }`}
                    >
                      CSV Format
                    </div>
                    <div
                      className={`text-sm ${
                        isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                      }`}
                    >
                      Download data in CSV format
                    </div>
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 py-2">
                <RadioGroupItem value="pdf" id="pdf" />
                <Label
                  htmlFor="pdf"
                  className={`cursor-pointer flex-1 ${
                    isDarkMode ? "text-[#e5e5e5]" : ""
                  }`}
                >
                  <div>
                    <div
                      className={`font-medium ${
                        isDarkMode ? "text-[#f5f5f5]" : ""
                      }`}
                    >
                      PDF Format
                    </div>
                    <div
                      className={`text-sm ${
                        isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                      }`}
                    >
                      Download comprehensive report with charts, stats, and
                      tables in PDF format
                    </div>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDownloadDialogOpen(false)}
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                  : ""
              }
            >
              Cancel
            </Button>
            <Button variant="dark" onClick={handleDownloadReport}>
              <Download className="mr-2 h-4 w-4" />
              Download {selectedFormat.toUpperCase()}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}

export default AnalyticsPage;
