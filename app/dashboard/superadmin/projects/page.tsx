"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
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
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Pagination } from "@/components/ui/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import jsPDF from "jspdf";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  LayoutDashboard,
  Users,
  Settings,
  Building2,
  BarChart3,
  Search,
  Plus,
  Edit,
  Trash2,
  FolderKanban,
  Calendar,
  User,
  ArrowLeft,
  LayoutGrid,
  Table2,
  MoreVertical,
  Shield,
  Globe,
  Eye,
  FileText,
  Download,
} from "lucide-react";
import Link from "next/link";

interface Project {
  id: string;
  name: string;
  organisationId: string;
  organisationName: string;
  description: string;
  projectType?: string;
  status: "active" | "inactive" | "completed" | "on-hold";
  priority: "low" | "medium" | "high" | "critical";
  startDate: string;
  endDate: string;
  projectManager: string;
  assignTester: string;
  reviewer: string;
  client: string;
  targetUrl: string;
  testingType: string;
  technology: string;
  labelingType?: "direct" | "white-label";
  whiteLabelClient?: string;
  endClient?: string;
  createdAt: string;
}

function ProjectsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const organisationId = searchParams.get("organisationId") ?? "";
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedPriority, setSelectedPriority] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [projectDetailsOpen, setProjectDetailsOpen] = useState(false);
  const [projectToView, setProjectToView] = useState<Project | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [clientDialogOpen, setClientDialogOpen] = useState(false);
  const [clientFormData, setClientFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Client",
    status: "active" as "active" | "inactive",
  });
  const [summaryDialogOpen, setSummaryDialogOpen] = useState(false);
  const [summaryFormData, setSummaryFormData] = useState({
    vulnerabilitiesInSummary: "hide" as "show" | "hide",
    showAllIssues: "hide" as "show" | "hide",
    secureOrUnsecure: "unsecure-red" as
      | "unsecure-red"
      | "unsecure-orange"
      | "unsecure-green"
      | "secure",
    companyName: "",
    vulnerabilitySerialNumber: "",
    reviewedBy: "",
    projectStartDate: "",
    commentsDetails: "",
    firstPageTitle: "",
    releaseBy: "",
    projectEndDate: "",
    releaseNumber: "",
    author: "",
    projectReportDate: "",
    executiveSummary: "",
    testMethodAndTools: "",
    testedForScenariosDescription: "",
    testCase1: "" as
      | ""
      | "Pass"
      | "Critical"
      | "High"
      | "Medium"
      | "Low"
      | "Informational"
      | "NA",
    testCase2: "" as
      | ""
      | "Pass"
      | "Critical"
      | "High"
      | "Medium"
      | "Low"
      | "Informational"
      | "NA",
    testCase3: "" as
      | ""
      | "Pass"
      | "Critical"
      | "High"
      | "Medium"
      | "Low"
      | "Informational"
      | "NA",
    testCase4: "" as
      | ""
      | "Pass"
      | "Critical"
      | "High"
      | "Medium"
      | "Low"
      | "Informational"
      | "NA",
    testCase5: "" as
      | ""
      | "Pass"
      | "Critical"
      | "High"
      | "Medium"
      | "Low"
      | "Informational"
      | "NA",
    testCase6: "" as
      | ""
      | "Pass"
      | "Critical"
      | "High"
      | "Medium"
      | "Low"
      | "Informational"
      | "NA",
    testCase7: "" as
      | ""
      | "Pass"
      | "Critical"
      | "High"
      | "Medium"
      | "Low"
      | "Informational"
      | "NA",
    testCase8: "" as
      | ""
      | "Pass"
      | "Critical"
      | "High"
      | "Medium"
      | "Low"
      | "Informational"
      | "NA",
    testCase9: "" as
      | ""
      | "Pass"
      | "Critical"
      | "High"
      | "Medium"
      | "Low"
      | "Informational"
      | "NA",
    testCase10: "" as
      | ""
      | "Pass"
      | "Critical"
      | "High"
      | "Medium"
      | "Low"
      | "Informational"
      | "NA",
  });
  const [mentionQuery, setMentionQuery] = useState("");
  const [mentionOpen, setMentionOpen] = useState(false);
  const [assignTesterMentionOpen, setAssignTesterMentionOpen] = useState(false);
  const [reviewerMentionOpen, setReviewerMentionOpen] = useState(false);
  const [clientMentionOpen, setClientMentionOpen] = useState(false);
  const [assignTesterQuery, setAssignTesterQuery] = useState("");
  const [reviewerQuery, setReviewerQuery] = useState("");
  const [clientQuery, setClientQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const assignTesterRef = useRef<HTMLInputElement>(null);
  const reviewerRef = useRef<HTMLInputElement>(null);
  const clientRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    organisationId: organisationId || "",
    description: "",
    projectType: "",
    status: "active" as "active" | "inactive" | "completed" | "on-hold",
    priority: "medium" as "low" | "medium" | "high" | "critical",
    startDate: "",
    endDate: "",
    projectManager: "",
    assignTester: "",
    reviewer: "",
    client: "",
    targetUrl: "",
    testingType: "",
    technology: "",
    labelingType: "direct" as "direct" | "white-label",
    whiteLabelClient: "",
    endClient: "",
  });

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    const role = localStorage.getItem("userRole");

    if (auth !== "true" || role !== "superadmin") {
      router.push("/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  // Sample organisations for dropdown
  const organisations = [
    { id: "1", name: "Tech Solutions Inc." },
    { id: "2", name: "Digital Innovations Ltd." },
    { id: "3", name: "Global Systems Corp." },
    { id: "4", name: "Enterprise Solutions" },
    { id: "5", name: "Cloud Services Group" },
  ];

  // Sample users for mentions
  const users = [
    { id: "1", name: "John Doe", email: "john.doe@example.com" },
    { id: "2", name: "Jane Smith", email: "jane.smith@example.com" },
    { id: "3", name: "Mike Johnson", email: "mike.johnson@example.com" },
    { id: "4", name: "Sarah Williams", email: "sarah.williams@example.com" },
    { id: "5", name: "David Brown", email: "david.brown@example.com" },
    { id: "6", name: "Emily Davis", email: "emily.davis@example.com" },
  ];

  // Sample project data
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      name: "Website Redesign",
      organisationId: "1",
      organisationName: "Tech Solutions Inc.",
      description: "Complete redesign of company website",
      status: "active",
      priority: "high",
      startDate: "2024-01-15",
      endDate: "2024-06-30",
      projectManager: "John Doe",
      assignTester: "@Mike Johnson",
      reviewer: "@Sarah Williams",
      client: "ABC Corporation",
      targetUrl: "https://example.com",
      testingType: "Blackbox",
      technology: "React, Node.js",
      createdAt: "2024-01-10",
    },
    {
      id: "2",
      name: "Mobile App Development",
      organisationId: "1",
      organisationName: "Tech Solutions Inc.",
      description: "iOS and Android mobile application",
      status: "active",
      priority: "critical",
      startDate: "2024-02-01",
      endDate: "2024-08-31",
      projectManager: "Jane Smith",
      assignTester: "@Emily Davis",
      reviewer: "@Mike Johnson",
      client: "XYZ Industries",
      targetUrl: "https://mobileapp.example.com",
      testingType: "White box",
      technology: "React Native, TypeScript",
      createdAt: "2024-01-25",
    },
    {
      id: "3",
      name: "Cloud Migration",
      organisationId: "2",
      organisationName: "Digital Innovations Ltd.",
      description: "Migrate infrastructure to cloud",
      status: "active",
      priority: "high",
      startDate: "2024-03-01",
      endDate: "2024-09-30",
      projectManager: "Mike Johnson",
      assignTester: "@Sarah Williams",
      reviewer: "@John Doe",
      client: "Global Tech Services",
      targetUrl: "192.168.1.100",
      testingType: "Grey box",
      technology: "AWS, Docker, Kubernetes",
      createdAt: "2024-02-15",
    },
    {
      id: "4",
      name: "API Integration",
      organisationId: "2",
      organisationName: "Digital Innovations Ltd.",
      description: "Third-party API integration project",
      status: "completed",
      priority: "medium",
      startDate: "2024-01-01",
      endDate: "2024-03-31",
      projectManager: "Sarah Williams",
      assignTester: "@Emily Davis",
      reviewer: "@David Brown",
      client: "Data Solutions Co.",
      targetUrl: "https://api.example.com",
      testingType: "Blackbox",
      technology: "Python, FastAPI",
      createdAt: "2023-12-20",
    },
    {
      id: "5",
      name: "Security Audit",
      organisationId: "4",
      organisationName: "Enterprise Solutions",
      description: "Comprehensive security audit",
      status: "active",
      priority: "critical",
      startDate: "2024-04-01",
      endDate: "2024-05-31",
      projectManager: "David Brown",
      assignTester: "@Mike Johnson",
      reviewer: "@Jane Smith",
      client: "Secure Systems Inc.",
      targetUrl: "https://secure.example.com",
      testingType: "White box",
      technology: "Java, Spring Boot",
      createdAt: "2024-03-20",
    },
    {
      id: "6",
      name: "Database Optimization",
      organisationId: "4",
      organisationName: "Enterprise Solutions",
      description: "Optimize database performance",
      status: "on-hold",
      priority: "medium",
      startDate: "2024-05-01",
      endDate: "2024-07-31",
      projectManager: "Emily Davis",
      assignTester: "@Sarah Williams",
      reviewer: "@John Doe",
      client: "Performance Corp",
      targetUrl: "192.168.1.200",
      testingType: "Grey box",
      technology: "PostgreSQL, Redis",
      createdAt: "2024-04-15",
    },
  ]);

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

  // Filter projects by organisation if organisationId is provided
  const filteredByOrganisation = organisationId
    ? projects.filter((project) => project.organisationId === organisationId)
    : projects;

  const filteredProjects = filteredByOrganisation.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.organisationName
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      project.projectManager
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      (project.assignTester || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      (project.reviewer || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      (project.targetUrl || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      (project.testingType || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
    const matchesStatus =
      selectedStatus === "all" || project.status === selectedStatus;
    const matchesPriority =
      selectedPriority === "all" || project.priority === selectedPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProjects = filteredProjects.slice(startIndex, endIndex);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedStatus, selectedPriority, organisationId]);

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "active":
        return "default";
      case "inactive":
        return "secondary";
      case "completed":
        return "outline";
      case "on-hold":
        return "secondary";
      default:
        return "outline";
    }
  };

  const getPriorityBadgeVariant = (priority: string) => {
    switch (priority) {
      case "critical":
        return "destructive";
      case "high":
        return "default";
      case "medium":
        return "outline";
      case "low":
        return "secondary";
      default:
        return "outline";
    }
  };

  const getOrganisationName = () => {
    if (!organisationId) return null;
    const project = projects.find((p) => p.organisationId === organisationId);
    return project?.organisationName || null;
  };

  const handleEdit = (project: Project) => {
    setEditingId(project.id);
    setFormData({
      name: project.name || "",
      organisationId: project.organisationId || "",
      description: project.description || "",
      projectType: project.projectType || "",
      status: project.status || "active",
      priority: project.priority || "medium",
      startDate: project.startDate || "",
      endDate: project.endDate || "",
      projectManager: project.projectManager || "",
      assignTester: project.assignTester || "",
      reviewer: project.reviewer || "",
      client: project.client || "",
      targetUrl: project.targetUrl || "",
      testingType: project.testingType || "",
      technology: project.technology || "",
      labelingType: project.labelingType || "direct",
      whiteLabelClient: project.whiteLabelClient || "",
      endClient: project.endClient || "",
    });
    setDialogOpen(true);
  };

  const handleDeleteClick = (project: Project) => {
    setProjectToDelete(project);
    setDeleteDialogOpen(true);
  };

  const handleViewDetails = (project: Project) => {
    setProjectToView(project);
    setProjectDetailsOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (projectToDelete) {
      const updatedProjects = projects.filter(
        (p) => p.id !== projectToDelete.id
      );
      setProjects(updatedProjects);

      toast.success("Project deleted successfully!", {
        description: `${projectToDelete.name} has been removed from the system.`,
      });

      setProjectToDelete(null);
      setDeleteDialogOpen(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate white labeling fields
    if (formData.labelingType === "white-label") {
      if (!formData.whiteLabelClient || !formData.endClient) {
        toast.error(
          "White Label Client and End Client are required when White Labeling is selected."
        );
        return;
      }
    }

    const selectedOrg = organisations.find(
      (org) => org.id === formData.organisationId
    );

    if (editingId) {
      // Update existing project
      const updatedProjects = projects.map((project) =>
        project.id === editingId
          ? {
              ...project,
              name: formData.name,
              organisationId: formData.organisationId,
              organisationName: selectedOrg?.name || "",
              description: formData.description,
              projectType: formData.projectType,
              status: formData.status,
              priority: formData.priority,
              startDate: formData.startDate,
              endDate: formData.endDate,
              projectManager: formData.projectManager,
              assignTester: formData.assignTester,
              reviewer: formData.reviewer,
              client: formData.client,
              targetUrl: formData.targetUrl,
              testingType: formData.testingType,
              technology: formData.technology,
              labelingType: formData.labelingType,
              whiteLabelClient:
                formData.labelingType === "white-label"
                  ? formData.whiteLabelClient
                  : undefined,
              endClient:
                formData.labelingType === "white-label"
                  ? formData.endClient
                  : undefined,
            }
          : project
      );
      setProjects(updatedProjects);

      toast.success("Project updated successfully!", {
        description: `${formData.name} has been updated.`,
      });
    } else {
      // Create new project
      const newProject: Project = {
        id: String(projects.length + 1),
        name: formData.name,
        organisationId: formData.organisationId,
        organisationName: selectedOrg?.name || "",
        description: formData.description,
        projectType: formData.projectType,
        status: formData.status,
        priority: formData.priority,
        startDate: formData.startDate,
        endDate: formData.endDate,
        projectManager: formData.projectManager,
        assignTester: formData.assignTester,
        reviewer: formData.reviewer,
        client: formData.client,
        targetUrl: formData.targetUrl,
        testingType: formData.testingType,
        technology: formData.technology,
        labelingType: formData.labelingType,
        whiteLabelClient:
          formData.labelingType === "white-label"
            ? formData.whiteLabelClient
            : undefined,
        endClient:
          formData.labelingType === "white-label"
            ? formData.endClient
            : undefined,
        createdAt: new Date().toISOString().split("T")[0],
      };

      setProjects([...projects, newProject]);

      toast.success("Project created successfully!", {
        description: `${newProject.name} has been added to the system.`,
      });
    }

    // Reset form and close dialog
    setFormData({
      name: "",
      organisationId: organisationId || "",
      description: "",
      projectType: "",
      status: "active",
      priority: "medium",
      startDate: "",
      endDate: "",
      projectManager: "",
      assignTester: "",
      reviewer: "",
      client: "",
      targetUrl: "",
      testingType: "",
      technology: "",
      labelingType: "direct",
      whiteLabelClient: "",
      endClient: "",
    });
    setEditingId(null);
    setDialogOpen(false);
  };

  const handleDialogClose = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      // Reset form when dialog closes
      setFormData({
        name: "",
        organisationId: organisationId || "",
        description: "",
        projectType: "",
        status: "active",
        priority: "medium",
        startDate: "",
        endDate: "",
        projectManager: "",
        assignTester: "",
        reviewer: "",
        client: "",
        targetUrl: "",
        testingType: "",
        technology: "",
        labelingType: "direct",
        whiteLabelClient: "",
        endClient: "",
      });
      setEditingId(null);
      setMentionOpen(false);
      setAssignTesterMentionOpen(false);
      setReviewerMentionOpen(false);
      setClientMentionOpen(false);
      setMentionQuery("");
      setAssignTesterQuery("");
      setReviewerQuery("");
    }
  };

  // Handle mentions
  const handleProjectManagerChange = (value: string) => {
    setFormData({ ...formData, projectManager: value });

    // Check for @ mention
    const cursorPosition = inputRef.current?.selectionStart || value.length;
    const textBeforeCursor = value.substring(0, cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf("@");

    if (lastAtIndex !== -1) {
      const query = textBeforeCursor.substring(lastAtIndex + 1).trim();
      // Check if there's a space after @ (meaning mention is complete)
      if (!query.includes(" ") && query.length >= 0) {
        setMentionQuery(query);
        setMentionOpen(true);
      } else {
        setMentionOpen(false);
      }
    } else {
      setMentionOpen(false);
    }
  };

  const handleMentionSelect = (user: {
    id: string;
    name: string;
    email: string;
  }) => {
    const currentValue = formData.projectManager;
    const cursorPosition =
      inputRef.current?.selectionStart || currentValue.length;
    const textBeforeCursor = currentValue.substring(0, cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf("@");
    const textAfterCursor = currentValue.substring(cursorPosition);

    if (lastAtIndex !== -1) {
      const beforeMention = currentValue.substring(0, lastAtIndex);
      const newValue = `${beforeMention}@${user.name} ${textAfterCursor}`;
      setFormData({ ...formData, projectManager: newValue });
      setMentionOpen(false);
      setMentionQuery("");

      // Set cursor position after the mention
      setTimeout(() => {
        if (inputRef.current) {
          const newPosition = lastAtIndex + user.name.length + 2; // +2 for @ and space
          inputRef.current.setSelectionRange(newPosition, newPosition);
          inputRef.current.focus();
        }
      }, 0);
    }
  };

  // Handle assignTester mentions
  const handleAssignTesterChange = (value: string) => {
    setFormData({ ...formData, assignTester: value });

    const cursorPosition =
      assignTesterRef.current?.selectionStart || value.length;
    const textBeforeCursor = value.substring(0, cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf("@");

    if (lastAtIndex !== -1) {
      const query = textBeforeCursor.substring(lastAtIndex + 1).trim();
      if (!query.includes(" ") && query.length >= 0) {
        setAssignTesterQuery(query);
        setAssignTesterMentionOpen(true);
      } else {
        setAssignTesterMentionOpen(false);
      }
    } else {
      setAssignTesterMentionOpen(false);
    }
  };

  const handleAssignTesterSelect = (user: {
    id: string;
    name: string;
    email: string;
  }) => {
    const currentValue = formData.assignTester;
    const cursorPosition =
      assignTesterRef.current?.selectionStart || currentValue.length;
    const textBeforeCursor = currentValue.substring(0, cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf("@");
    const textAfterCursor = currentValue.substring(cursorPosition);

    if (lastAtIndex !== -1) {
      const beforeMention = currentValue.substring(0, lastAtIndex);
      const newValue = `${beforeMention}@${user.name} ${textAfterCursor}`;
      setFormData({ ...formData, assignTester: newValue });
      setAssignTesterMentionOpen(false);
      setAssignTesterQuery("");

      setTimeout(() => {
        if (assignTesterRef.current) {
          const newPosition = lastAtIndex + user.name.length + 2;
          assignTesterRef.current.setSelectionRange(newPosition, newPosition);
          assignTesterRef.current.focus();
        }
      }, 0);
    }
  };

  // Handle reviewer mentions
  const handleReviewerChange = (value: string) => {
    setFormData({ ...formData, reviewer: value });

    const cursorPosition = reviewerRef.current?.selectionStart || value.length;
    const textBeforeCursor = value.substring(0, cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf("@");

    if (lastAtIndex !== -1) {
      const query = textBeforeCursor.substring(lastAtIndex + 1).trim();
      if (!query.includes(" ") && query.length >= 0) {
        setReviewerQuery(query);
        setReviewerMentionOpen(true);
      } else {
        setReviewerMentionOpen(false);
      }
    } else {
      setReviewerMentionOpen(false);
    }
  };

  const handleReviewerSelect = (user: {
    id: string;
    name: string;
    email: string;
  }) => {
    const currentValue = formData.reviewer;
    const cursorPosition =
      reviewerRef.current?.selectionStart || currentValue.length;
    const textBeforeCursor = currentValue.substring(0, cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf("@");
    const textAfterCursor = currentValue.substring(cursorPosition);

    if (lastAtIndex !== -1) {
      const beforeMention = currentValue.substring(0, lastAtIndex);
      const newValue = `${beforeMention}@${user.name} ${textAfterCursor}`;
      setFormData({ ...formData, reviewer: newValue });
      setReviewerMentionOpen(false);
      setReviewerQuery("");

      setTimeout(() => {
        if (reviewerRef.current) {
          const newPosition = lastAtIndex + user.name.length + 2;
          reviewerRef.current.setSelectionRange(newPosition, newPosition);
          reviewerRef.current.focus();
        }
      }, 0);
    }
  };

  // Handle client mentions
  const handleClientChange = (value: string) => {
    setFormData({ ...formData, client: value });

    const cursorPosition = clientRef.current?.selectionStart || value.length;
    const textBeforeCursor = value.substring(0, cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf("@");

    if (lastAtIndex !== -1) {
      const query = textBeforeCursor.substring(lastAtIndex + 1).trim();
      if (!query.includes(" ") && query.length >= 0) {
        setClientQuery(query);
        setClientMentionOpen(true);
      } else {
        setClientMentionOpen(false);
      }
    } else {
      setClientMentionOpen(false);
    }
  };

  const handleClientSelect = (user: {
    id: string;
    name: string;
    email: string;
  }) => {
    const currentValue = formData.client;
    const cursorPosition =
      clientRef.current?.selectionStart || currentValue.length;
    const textBeforeCursor = currentValue.substring(0, cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf("@");
    const textAfterCursor = currentValue.substring(cursorPosition);

    if (lastAtIndex !== -1) {
      const beforeMention = currentValue.substring(0, lastAtIndex);
      const newValue = `${beforeMention}@${user.name} ${textAfterCursor}`;
      setFormData({ ...formData, client: newValue });
      setClientMentionOpen(false);
      setClientQuery("");

      setTimeout(() => {
        if (clientRef.current) {
          const newPosition = lastAtIndex + user.name.length + 2;
          clientRef.current.setSelectionRange(newPosition, newPosition);
          clientRef.current.focus();
        }
      }, 0);
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(mentionQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(mentionQuery.toLowerCase())
  );

  const filteredAssignTesterUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(assignTesterQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(assignTesterQuery.toLowerCase())
  );

  const filteredReviewerUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(reviewerQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(reviewerQuery.toLowerCase())
  );

  const filteredClientUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(clientQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(clientQuery.toLowerCase())
  );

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
          {organisationId && (
            <>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/dashboard/superadmin/organisation">
                    Organisation
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </>
          )}
          <BreadcrumbItem>
            <BreadcrumbPage>Projects</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              {organisationId && (
                <Link href="/dashboard/superadmin/organisation">
                  <Button variant="ghost" size="icon">
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                </Link>
              )}
              <div className="min-w-0">
                <h2 className="text-2xl font-bold">Projects</h2>
                {organisationId && getOrganisationName() && (
                  <p className="text-muted-foreground mt-1 truncate">
                    Projects for {getOrganisationName()}
                  </p>
                )}
              </div>
            </div>
            {!organisationId && (
              <p className="text-muted-foreground">
                Manage and view all projects in the system
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center border rounded-md">
              <Button
                variant={viewMode === "cards" ? "dark" : "ghost"}
                size="icon"
                onClick={() => setViewMode("cards")}
                className="rounded-r-none"
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "table" ? "dark" : "ghost"}
                size="icon"
                onClick={() => setViewMode("table")}
                className="rounded-l-none"
              >
                <Table2 className="h-4 w-4" />
              </Button>
            </div>
            {organisationId && (
              <Button
                variant="outline"
                onClick={() => {
                  setClientFormData({
                    name: "",
                    email: "",
                    phone: "",
                    role: "Client",
                    status: "active",
                  });
                  setClientDialogOpen(true);
                }}
              >
                <User className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">Add Client</span>
                <span className="sm:hidden">Client</span>
              </Button>
            )}
            <Button
              variant="outline"
              onClick={() => {
                setSummaryFormData({
                  vulnerabilitiesInSummary: "hide",
                  showAllIssues: "hide",
                  secureOrUnsecure: "unsecure-red",
                  companyName: "",
                  vulnerabilitySerialNumber: "",
                  reviewedBy: "",
                  projectStartDate: "",
                  commentsDetails: "",
                  firstPageTitle: "",
                  releaseBy: "",
                  projectEndDate: "",
                  releaseNumber: "",
                  author: "",
                  projectReportDate: "",
                  executiveSummary: "",
                  testMethodAndTools: "",
                  testedForScenariosDescription: "",
                  testCase1: "",
                  testCase2: "",
                  testCase3: "",
                  testCase4: "",
                  testCase5: "",
                  testCase6: "",
                  testCase7: "",
                  testCase8: "",
                  testCase9: "",
                  testCase10: "",
                });
                setSummaryDialogOpen(true);
              }}
            >
              <FileText className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Project Summary</span>
              <span className="sm:hidden">Summary</span>
            </Button>
            <Button
              variant="dark"
              onClick={() => {
                setEditingId(null);
                setFormData({
                  name: "",
                  organisationId: organisationId || "",
                  description: "",
                  projectType: "",
                  status: "active",
                  priority: "medium",
                  startDate: "",
                  endDate: "",
                  projectManager: "",
                  assignTester: "",
                  reviewer: "",
                  client: "",
                  targetUrl: "",
                  testingType: "",
                  technology: "",
                  labelingType: "direct",
                  whiteLabelClient: "",
                  endClient: "",
                });
                setDialogOpen(true);
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Add Project</span>
              <span className="sm:hidden">Add</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search projects by name, description, organisation, manager, tester, reviewer, URL, or testing type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={selectedStatus === "all" ? "dark" : "outline"}
                onClick={() => setSelectedStatus("all")}
              >
                All Status
              </Button>
              <Button
                variant={selectedStatus === "active" ? "dark" : "outline"}
                onClick={() => setSelectedStatus("active")}
              >
                Active
              </Button>
              <Button
                variant={selectedStatus === "completed" ? "dark" : "outline"}
                onClick={() => setSelectedStatus("completed")}
              >
                Completed
              </Button>
              <Button
                variant={selectedStatus === "on-hold" ? "dark" : "outline"}
                onClick={() => setSelectedStatus("on-hold")}
              >
                On Hold
              </Button>
              <Button
                variant={selectedPriority === "all" ? "dark" : "outline"}
                onClick={() => setSelectedPriority("all")}
              >
                All Priority
              </Button>
              <Button
                variant={selectedPriority === "critical" ? "dark" : "outline"}
                onClick={() => setSelectedPriority("critical")}
              >
                Critical
              </Button>
              <Button
                variant={selectedPriority === "high" ? "dark" : "outline"}
                onClick={() => setSelectedPriority("high")}
              >
                High
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {filteredProjects.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No projects found</p>
          </CardContent>
        </Card>
      ) : viewMode === "cards" ? (
        /* Cards View */
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedProjects.map((project) => (
            <Card
              key={project.id}
              className="flex flex-col hover:shadow-lg transition-shadow duration-200 border-2"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="h-14 w-14 rounded-lg bg-foreground flex items-center justify-center shrink-0">
                      <FolderKanban className="h-7 w-7 text-background" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/dashboard/superadmin/projects/vulnerability?projectId=${
                          project.id
                        }${
                          organisationId
                            ? `&organisationId=${organisationId}`
                            : ""
                        }`}
                      >
                        <CardTitle className="text-lg font-bold line-clamp-1 hover:underline cursor-pointer">
                          {project.name}
                        </CardTitle>
                      </Link>
                      <CardDescription className="mt-0.5 text-xs">
                        ID: {project.id}
                      </CardDescription>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 shrink-0"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-neutral-300">
                      <DropdownMenuItem
                        className="bg-accent hover:bg-neutral-200"
                        onClick={() => handleEdit(project)}
                      >
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="hover:bg-neutral-200"
                        onClick={() => handleViewDetails(project)}
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90 focus:bg-destructive focus:text-destructive-foreground hover:bg-neutral-200"
                        onClick={() => handleDeleteClick(project)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="flex items-center gap-2 mt-3 flex-wrap">
                  <Badge
                    variant={getStatusBadgeVariant(project.status)}
                    className="text-xs"
                  >
                    {project.status}
                  </Badge>
                  <Badge
                    variant={getPriorityBadgeVariant(project.priority)}
                    className="text-xs"
                  >
                    {project.priority}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {project.testingType || "N/A"}
                  </Badge>
                </div>
                {/* Technology */}
                {project.technology && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-medium">Technology:</span>
                    <span>{project.technology}</span>
                  </div>
                )}
              </CardHeader>
              <CardContent className="flex-1 space-y-4 pt-0">
                {/* Description */}
                <div className=" rounded-md bg-accent/30">
                  <p className="text-sm text-foreground line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Organisation */}
                {!organisationId && (
                  <div className="flex items-center gap-2 p-2 rounded-md bg-accent/20">
                    <Building2 className="h-4 w-4 text-muted-foreground shrink-0" />
                    <span className="text-xs text-muted-foreground uppercase tracking-wide">
                      Organisation:
                    </span>
                    <span className="text-sm font-medium truncate">
                      {project.organisationName}
                    </span>
                  </div>
                )}

                {/* Team Section */}
                <div className="">
                  <div className="flex items-center gap-2 p-2 rounded-md bg-accent/20">
                    <User className="h-4 w-4 text-muted-foreground shrink-0" />
                    <div className="flex-1 min-w-0">
                      <span className="text-xs text-muted-foreground uppercase tracking-wide">
                        Manager:
                      </span>
                      <p className="text-sm font-medium truncate">
                        {project.projectManager}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-md bg-accent/20">
                    <User className="h-4 w-4 text-muted-foreground shrink-0" />
                    <div className="flex-1 min-w-0">
                      <span className="text-xs text-muted-foreground uppercase tracking-wide">
                        Tester:
                      </span>
                      <p className="text-sm font-medium truncate">
                        {project.assignTester || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-md bg-accent/20">
                    <User className="h-4 w-4 text-muted-foreground shrink-0" />
                    <div className="flex-1 min-w-0">
                      <span className="text-xs text-muted-foreground uppercase tracking-wide">
                        Reviewer:
                      </span>
                      <p className="text-sm font-medium truncate">
                        {project.reviewer || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-md bg-accent/20">
                    <User className="h-4 w-4 text-muted-foreground shrink-0" />
                    <div className="flex-1 min-w-0">
                      <span className="text-xs text-muted-foreground uppercase tracking-wide">
                        Client:
                      </span>
                      <p className="text-sm font-medium truncate">
                        {project.client || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Target URL/IP */}
                <div className="flex items-start gap-2 p-2 rounded-md bg-accent/20">
                  <Globe className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <span className="text-xs text-muted-foreground uppercase tracking-wide">
                      Target:
                    </span>
                    <p className="text-sm font-medium break-all">
                      {project.targetUrl || "N/A"}
                    </p>
                  </div>
                </div>

                {/* Timeline */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    <div className="flex-1 min-w-0">
                      <span className="text-xs text-muted-foreground block">
                        Start
                      </span>
                      <span className="text-xs font-medium truncate">
                        {new Date(project.startDate).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                          }
                        )}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    <div className="flex-1 min-w-0">
                      <span className="text-xs text-muted-foreground block">
                        End
                      </span>
                      <span className="text-xs font-medium truncate">
                        {new Date(project.endDate).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          </div>
          {filteredProjects.length > itemsPerPage && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              itemsPerPage={itemsPerPage}
              totalItems={filteredProjects.length}
              onItemsPerPageChange={(newItemsPerPage) => {
                setItemsPerPage(newItemsPerPage);
                setCurrentPage(1);
              }}
            />
          )}
        </div>
      ) : (
        /* Table View */
        <Card>
          <CardHeader>
            <CardTitle>Projects</CardTitle>
            <CardDescription>
              A list of all projects in the system ({filteredProjects.length}{" "}
              total)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project Name</TableHead>
                  {!organisationId && <TableHead>Organisation</TableHead>}
                  <TableHead>Description</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Testing Type</TableHead>
                  <TableHead>Technology</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedProjects.map((project) => (
                  <TableRow key={project.id}>
                    <TableCell>
                      <Link
                        href={`/dashboard/superadmin/projects/vulnerability?projectId=${
                          project.id
                        }${
                          organisationId
                            ? `&organisationId=${organisationId}`
                            : ""
                        }`}
                      >
                        <div className="flex items-center gap-2 hover:underline cursor-pointer">
                          <FolderKanban className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{project.name}</span>
                        </div>
                      </Link>
                    </TableCell>
                    {!organisationId && (
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-3 w-3 text-muted-foreground" />
                          <span>{project.organisationName}</span>
                        </div>
                      </TableCell>
                    )}
                    <TableCell className="max-w-xs truncate">
                      {project.description}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(project.status)}>
                        {project.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={getPriorityBadgeVariant(project.priority)}
                      >
                        {project.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {project.testingType || "N/A"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">
                        {project.technology || "N/A"}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        <span>
                          {new Date(project.startDate).toLocaleDateString()}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        <span>
                          {new Date(project.endDate).toLocaleDateString()}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                          >
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          className="bg-neutral-300"
                        >
                          <DropdownMenuItem
                            className="bg-accent hover:bg-accent/80"
                            onClick={() => handleEdit(project)}
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleViewDetails(project)}
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            View Project Details
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90 focus:bg-destructive focus:text-destructive-foreground"
                            onClick={() => handleDeleteClick(project)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredProjects.length > itemsPerPage && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                itemsPerPage={itemsPerPage}
                totalItems={filteredProjects.length}
                onItemsPerPageChange={(newItemsPerPage) => {
                  setItemsPerPage(newItemsPerPage);
                  setCurrentPage(1);
                }}
              />
            )}
          </CardContent>
        </Card>
      )}

      {/* Add/Edit Project Dialog */}
      <Dialog open={dialogOpen} onOpenChange={handleDialogClose}>
        <DialogContent className="sm:max-w-[600px] bg-[#f5f5f5] flex flex-col max-h-[90vh]">
          <DialogHeader className="shrink-0">
            <DialogTitle>
              {editingId ? "Edit Project" : "Add New Project"}
            </DialogTitle>
            <DialogDescription>
              {editingId
                ? "Update the project details below."
                : "Create a new project by filling in the details below."}
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col flex-1 min-h-0"
          >
            <div className="grid gap-4 py-4 overflow-y-auto flex-1 pr-2">
              <div className="grid gap-2">
                <Label htmlFor="name">Project Name *</Label>
                <Input
                  id="name"
                  placeholder="Enter project name"
                  value={formData.name || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
              {!organisationId && (
                <div className="grid gap-2">
                  <Label htmlFor="organisationId">Organisation *</Label>
                  <select
                    id="organisationId"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.organisationId || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        organisationId: e.target.value || "",
                      })
                    }
                    required
                  >
                    <option value="">Select Organisation</option>
                    {organisations.map((org) => (
                      <option key={org.id} value={org.id}>
                        {org.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div className="grid gap-2">
                <Label htmlFor="description">Description *</Label>
                <Input
                  id="description"
                  placeholder="Enter project description"
                  value={formData.description || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="projectType">Project Type *</Label>
                <select
                  id="projectType"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={formData.projectType || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, projectType: e.target.value })
                  }
                  required
                >
                  <option value="">Select Project Type</option>
                  <option value="WAPT">WAPT</option>
                  <option value="MAPT">MAPT</option>
                  <option value="WSPT">WSPT</option>
                  <option value="NTPT">NTPT</option>
                  <option value="SCR">SCR</option>
                  <option value="smart contract audit">
                    smart contract audit
                  </option>
                </select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="projectManager">Project Manager *</Label>
                <Popover open={mentionOpen}>
                  <PopoverTrigger asChild>
                    <div className="w-full">
                      <Input
                        ref={inputRef}
                        id="projectManager"
                        placeholder="Type @ to mention a user"
                        value={formData.projectManager || ""}
                        onChange={(e) =>
                          handleProjectManagerChange(e.target.value)
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Escape") {
                            setMentionOpen(false);
                          }
                        }}
                        onBlur={() => {
                          // Delay to allow click on mention item
                          setTimeout(() => setMentionOpen(false), 200);
                        }}
                        required
                      />
                    </div>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-[300px] p-0 bg-white border border-input shadow-lg flex flex-col"
                    align="start"
                    side="bottom"
                    sideOffset={4}
                    onOpenAutoFocus={(e) => e.preventDefault()}
                  >
                    <Command
                      shouldFilter={false}
                      className="bg-white flex flex-col h-full max-h-[300px]"
                    >
                      <CommandInput
                        placeholder="Search users..."
                        value={mentionQuery}
                        onValueChange={setMentionQuery}
                      />
                      <CommandList className="flex-1 overflow-y-auto max-h-[250px]">
                        <CommandEmpty>No users found.</CommandEmpty>
                        <CommandGroup>
                          {filteredUsers.map((user) => (
                            <CommandItem
                              key={user.id}
                              value={`${user.name} ${user.email}`}
                              onSelect={() => handleMentionSelect(user)}
                              className="cursor-pointer aria-selected:bg-accent"
                            >
                              <div className="flex flex-col gap-0.5 py-1.5 w-full">
                                <span className="font-medium text-sm leading-tight">
                                  {user.name}
                                </span>
                                <span className="text-xs text-muted-foreground leading-tight">
                                  {user.email}
                                </span>
                              </div>
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="assignTester">Assign Tester *</Label>
                <Popover open={assignTesterMentionOpen}>
                  <PopoverTrigger asChild>
                    <div className="w-full">
                      <Input
                        ref={assignTesterRef}
                        id="assignTester"
                        placeholder="Type @ to mention a tester"
                        value={formData.assignTester || ""}
                        onChange={(e) =>
                          handleAssignTesterChange(e.target.value)
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Escape") {
                            setAssignTesterMentionOpen(false);
                          }
                        }}
                        onBlur={() => {
                          setTimeout(
                            () => setAssignTesterMentionOpen(false),
                            200
                          );
                        }}
                        required
                      />
                    </div>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-[300px] p-0 bg-white border border-input shadow-lg flex flex-col"
                    align="start"
                    side="bottom"
                    sideOffset={4}
                    onOpenAutoFocus={(e) => e.preventDefault()}
                  >
                    <Command
                      shouldFilter={false}
                      className="bg-white flex flex-col h-full max-h-[300px]"
                    >
                      <CommandInput
                        placeholder="Search testers..."
                        value={assignTesterQuery}
                        onValueChange={setAssignTesterQuery}
                      />
                      <CommandList className="flex-1 overflow-y-auto max-h-[250px]">
                        <CommandEmpty>No testers found.</CommandEmpty>
                        <CommandGroup>
                          {filteredAssignTesterUsers.map((user) => (
                            <CommandItem
                              key={user.id}
                              value={`${user.name} ${user.email}`}
                              onSelect={() => handleAssignTesterSelect(user)}
                              className="cursor-pointer aria-selected:bg-accent"
                            >
                              <div className="flex flex-col gap-0.5 py-1.5 w-full">
                                <span className="font-medium text-sm leading-tight">
                                  {user.name}
                                </span>
                                <span className="text-xs text-muted-foreground leading-tight">
                                  {user.email}
                                </span>
                              </div>
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="reviewer">Reviewer *</Label>
                <Popover open={reviewerMentionOpen}>
                  <PopoverTrigger asChild>
                    <div className="w-full">
                      <Input
                        ref={reviewerRef}
                        id="reviewer"
                        placeholder="Type @ to mention a reviewer"
                        value={formData.reviewer || ""}
                        onChange={(e) => handleReviewerChange(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Escape") {
                            setReviewerMentionOpen(false);
                          }
                        }}
                        onBlur={() => {
                          setTimeout(() => setReviewerMentionOpen(false), 200);
                        }}
                        required
                      />
                    </div>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-[300px] p-0 bg-white border border-input shadow-lg flex flex-col"
                    align="start"
                    side="bottom"
                    sideOffset={4}
                    onOpenAutoFocus={(e) => e.preventDefault()}
                  >
                    <Command
                      shouldFilter={false}
                      className="bg-white flex flex-col h-full max-h-[300px]"
                    >
                      <CommandInput
                        placeholder="Search reviewers..."
                        value={reviewerQuery}
                        onValueChange={setReviewerQuery}
                      />
                      <CommandList className="flex-1 overflow-y-auto max-h-[250px]">
                        <CommandEmpty>No reviewers found.</CommandEmpty>
                        <CommandGroup>
                          {filteredReviewerUsers.map((user) => (
                            <CommandItem
                              key={user.id}
                              value={`${user.name} ${user.email}`}
                              onSelect={() => handleReviewerSelect(user)}
                              className="cursor-pointer aria-selected:bg-accent"
                            >
                              <div className="flex flex-col gap-0.5 py-1.5 w-full">
                                <span className="font-medium text-sm leading-tight">
                                  {user.name}
                                </span>
                                <span className="text-xs text-muted-foreground leading-tight">
                                  {user.email}
                                </span>
                              </div>
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="client">Client *</Label>
                <Popover open={clientMentionOpen}>
                  <PopoverTrigger asChild>
                    <div className="w-full">
                      <Input
                        ref={clientRef}
                        id="client"
                        placeholder="Type @ to mention a client"
                        value={formData.client || ""}
                        onChange={(e) => handleClientChange(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Escape") {
                            setClientMentionOpen(false);
                          }
                        }}
                        onBlur={() => {
                          setTimeout(() => setClientMentionOpen(false), 200);
                        }}
                        required
                      />
                    </div>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-[300px] p-0 bg-white border border-input shadow-lg flex flex-col"
                    align="start"
                    side="bottom"
                    sideOffset={4}
                    onOpenAutoFocus={(e) => e.preventDefault()}
                  >
                    <Command
                      shouldFilter={false}
                      className="bg-white flex flex-col h-full max-h-[300px]"
                    >
                      <CommandInput
                        placeholder="Search clients..."
                        value={clientQuery}
                        onValueChange={setClientQuery}
                      />
                      <CommandList className="flex-1 overflow-y-auto max-h-[250px]">
                        <CommandEmpty>No clients found.</CommandEmpty>
                        <CommandGroup>
                          {filteredClientUsers.map((user) => (
                            <CommandItem
                              key={user.id}
                              value={`${user.name} ${user.email}`}
                              onSelect={() => handleClientSelect(user)}
                              className="cursor-pointer aria-selected:bg-accent"
                            >
                              <div className="flex flex-col gap-0.5 py-1.5 w-full">
                                <span className="font-medium text-sm leading-tight">
                                  {user.name}
                                </span>
                                <span className="text-xs text-muted-foreground leading-tight">
                                  {user.email}
                                </span>
                              </div>
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="targetUrl">Target URL/IP *</Label>
                <Input
                  id="targetUrl"
                  placeholder="Enter target URL or IP address"
                  value={formData.targetUrl || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, targetUrl: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="testingType">Testing Type *</Label>
                <select
                  id="testingType"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={formData.testingType || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, testingType: e.target.value })
                  }
                  required
                >
                  <option value="">Select Testing Type</option>
                  <option value="Blackbox">Blackbox</option>
                  <option value="White box">White box</option>
                  <option value="Grey box">Grey box</option>
                </select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="technology">Project Technology *</Label>
                <Input
                  id="technology"
                  placeholder="e.g., React, Node.js, Python"
                  value={formData.technology || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, technology: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="labelingType">Labeling Type *</Label>
                <select
                  id="labelingType"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={formData.labelingType || "direct"}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      labelingType: e.target.value as "direct" | "white-label",
                      whiteLabelClient:
                        e.target.value === "white-label"
                          ? formData.whiteLabelClient
                          : "",
                      endClient:
                        e.target.value === "white-label"
                          ? formData.endClient
                          : "",
                    })
                  }
                  required
                >
                  <option value="direct">Direct Labeling</option>
                  <option value="white-label">White Labeling</option>
                </select>
              </div>
              {formData.labelingType === "white-label" && (
                <>
                  <div className="grid gap-2">
                    <Label htmlFor="whiteLabelClient">
                      White Label Client *
                    </Label>
                    <Input
                      id="whiteLabelClient"
                      placeholder="Enter white label client name"
                      value={formData.whiteLabelClient || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          whiteLabelClient: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="endClient">End Client *</Label>
                    <Input
                      id="endClient"
                      placeholder="Enter end client name"
                      value={formData.endClient || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, endClient: e.target.value })
                      }
                      required
                    />
                  </div>
                </>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="status">Status *</Label>
                  <select
                    id="status"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.status || "active"}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        status: e.target.value as
                          | "active"
                          | "inactive"
                          | "completed"
                          | "on-hold",
                      })
                    }
                    required
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="completed">Completed</option>
                    <option value="on-hold">On Hold</option>
                  </select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="priority">Priority *</Label>
                  <select
                    id="priority"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.priority || "medium"}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        priority: e.target.value as
                          | "low"
                          | "medium"
                          | "high"
                          | "critical",
                      })
                    }
                    required
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="startDate">Start Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        id="startDate"
                        variant="outline"
                        className={`w-full justify-start text-left font-normal ${
                          !formData.startDate && "text-muted-foreground"
                        }`}
                      >
                        <Calendar className="mr-2 h-4 w-4" />
                        {formData.startDate ? (
                          format(new Date(formData.startDate), "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent
                      className="w-auto p-2 bg-white dark:bg-card"
                      align="start"
                    >
                      <CalendarComponent
                        mode="single"
                        selected={
                          formData.startDate
                            ? new Date(formData.startDate)
                            : undefined
                        }
                        onSelect={(date) => {
                          if (date) {
                            setFormData({
                              ...formData,
                              startDate: format(date, "yyyy-MM-dd"),
                            });
                          }
                        }}
                        initialFocus
                        className="bg-white dark:bg-card rounded-md"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="endDate">End Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        id="endDate"
                        variant="outline"
                        className={`w-full justify-start text-left font-normal ${
                          !formData.endDate && "text-muted-foreground"
                        }`}
                      >
                        <Calendar className="mr-2 h-4 w-4" />
                        {formData.endDate ? (
                          format(new Date(formData.endDate), "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent
                      className="w-auto p-2 bg-white dark:bg-card"
                      align="start"
                    >
                      <CalendarComponent
                        mode="single"
                        selected={
                          formData.endDate
                            ? new Date(formData.endDate)
                            : undefined
                        }
                        onSelect={(date) => {
                          if (date) {
                            setFormData({
                              ...formData,
                              endDate: format(date, "yyyy-MM-dd"),
                            });
                          }
                        }}
                        initialFocus
                        className="bg-white dark:bg-card rounded-md"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>
            <DialogFooter className="shrink-0 border-t pt-4 mt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleDialogClose(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="dark">
                {editingId ? "Update Project" : "Create Project"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="bg-[#f5f5f5]">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              project{" "}
              <span className="font-semibold">{projectToDelete?.name}</span> and
              all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Project Details Dialog */}
      <Dialog open={projectDetailsOpen} onOpenChange={setProjectDetailsOpen}>
        <DialogContent className="sm:max-w-[800px] bg-[#f5f5f5] flex flex-col max-h-[90vh]">
          <DialogHeader className="shrink-0 pb-4">
            <DialogTitle className="text-2xl">Project Details</DialogTitle>
            <DialogDescription>
              Complete information about the project
            </DialogDescription>
          </DialogHeader>
          {projectToView && (
            <div className="overflow-y-auto flex-1 pr-2">
              <div className="grid gap-6">
                {/* Project Header Card */}
                <Card className="bg-white border-2">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="h-16 w-16 rounded-lg bg-foreground flex items-center justify-center shrink-0">
                        <FolderKanban className="h-8 w-8 text-background" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-1">
                          {projectToView.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Project ID: {projectToView.id}
                        </p>
                        <div className="flex items-center gap-3 flex-wrap">
                          <Badge
                            variant={getStatusBadgeVariant(
                              projectToView.status
                            )}
                            className="text-sm px-3 py-1"
                          >
                            {projectToView.status}
                          </Badge>
                          <Badge
                            variant={getPriorityBadgeVariant(
                              projectToView.priority
                            )}
                            className="text-sm px-3 py-1"
                          >
                            {projectToView.priority}
                          </Badge>
                          <Badge
                            variant="outline"
                            className="text-sm px-3 py-1"
                          >
                            {projectToView.testingType || "N/A"}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Description Card */}
                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <FolderKanban className="h-5 w-5" />
                      Description
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-foreground">
                      {projectToView.description}
                    </p>
                  </CardContent>
                </Card>

                {/* Organisation & Team Card */}
                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Building2 className="h-5 w-5" />
                      Organisation & Team
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      {!organisationId && (
                        <div className="flex items-center gap-3 p-3 rounded-md bg-accent/50">
                          <Building2 className="h-5 w-5 text-muted-foreground shrink-0" />
                          <div className="flex-1">
                            <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                              Organisation
                            </Label>
                            <p className="text-sm font-medium mt-0.5">
                              {projectToView.organisationName}
                            </p>
                          </div>
                        </div>
                      )}
                      <div className="flex items-center gap-3 p-3 rounded-md bg-accent/50">
                        <User className="h-5 w-5 text-muted-foreground shrink-0" />
                        <div className="flex-1">
                          <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                            Project Manager
                          </Label>
                          <p className="text-sm font-medium mt-0.5">
                            {projectToView.projectManager}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-md bg-accent/50">
                        <User className="h-5 w-5 text-muted-foreground shrink-0" />
                        <div className="flex-1">
                          <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                            Assign Tester
                          </Label>
                          <p className="text-sm font-medium mt-0.5">
                            {projectToView.assignTester || "N/A"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-md bg-accent/50">
                        <User className="h-5 w-5 text-muted-foreground shrink-0" />
                        <div className="flex-1">
                          <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                            Reviewer
                          </Label>
                          <p className="text-sm font-medium mt-0.5">
                            {projectToView.reviewer || "N/A"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Testing Information Card */}
                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Testing Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      <div className="flex items-start gap-3 p-3 rounded-md bg-accent/50">
                        <Globe className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                            Target URL/IP
                          </Label>
                          <p className="text-sm font-medium mt-0.5 break-all">
                            {projectToView.targetUrl || "N/A"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-md bg-accent/50">
                        <Shield className="h-5 w-5 text-muted-foreground shrink-0" />
                        <div className="flex-1">
                          <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                            Testing Type
                          </Label>
                          <div className="mt-0.5">
                            <Badge variant="outline" className="text-sm">
                              {projectToView.testingType || "N/A"}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-md bg-accent/50">
                        <Globe className="h-5 w-5 text-muted-foreground shrink-0" />
                        <div className="flex-1">
                          <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                            Project Technology
                          </Label>
                          <p className="text-sm font-medium mt-0.5">
                            {projectToView.technology || "N/A"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Timeline Card */}
                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Timeline
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex items-start gap-3 p-3 rounded-md bg-accent/50">
                        <Calendar className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                            Start Date
                          </Label>
                          <p className="text-sm font-medium mt-0.5">
                            {new Date(
                              projectToView.startDate
                            ).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 rounded-md bg-accent/50">
                        <Calendar className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                            End Date
                          </Label>
                          <p className="text-sm font-medium mt-0.5">
                            {new Date(projectToView.endDate).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              }
                            )}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 rounded-md bg-accent/50">
                        <Calendar className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                            Created At
                          </Label>
                          <p className="text-sm font-medium mt-0.5">
                            {new Date(
                              projectToView.createdAt
                            ).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
          <DialogFooter className="shrink-0 border-t pt-4 mt-4">
            <Button
              type="button"
              variant="dark"
              onClick={() => setProjectDetailsOpen(false)}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Client Dialog */}
      <Dialog open={clientDialogOpen} onOpenChange={setClientDialogOpen}>
        <DialogContent className="sm:max-w-[600px] bg-[#f5f5f5]">
          <DialogHeader>
            <DialogTitle>Add New Client</DialogTitle>
            <DialogDescription>
              Create a new client by filling in the details below.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // Here you would typically save the client to your backend/localStorage
              // For now, we'll show a success message and close the dialog
              toast.success("Client added successfully!", {
                description: `${clientFormData.name} has been added as a client.`,
              });
              setClientFormData({
                name: "",
                email: "",
                phone: "",
                role: "Client",
                status: "active",
              });
              setClientDialogOpen(false);
            }}
          >
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="client-name">Full Name *</Label>
                <Input
                  id="client-name"
                  placeholder="Enter client's full name"
                  value={clientFormData.name}
                  onChange={(e) =>
                    setClientFormData({
                      ...clientFormData,
                      name: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="client-email">Email *</Label>
                <Input
                  id="client-email"
                  type="email"
                  placeholder="Enter client's email address"
                  value={clientFormData.email}
                  onChange={(e) =>
                    setClientFormData({
                      ...clientFormData,
                      email: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="client-phone">Phone Number *</Label>
                <Input
                  id="client-phone"
                  type="tel"
                  placeholder="Enter client's phone number"
                  value={clientFormData.phone}
                  onChange={(e) =>
                    setClientFormData({
                      ...clientFormData,
                      phone: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="client-status">Status *</Label>
                <Select
                  value={clientFormData.status}
                  onValueChange={(value: "active" | "inactive") =>
                    setClientFormData({
                      ...clientFormData,
                      status: value,
                    })
                  }
                  required
                >
                  <SelectTrigger id="client-status">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border shadow-lg">
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setClientDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="dark">
                Add Client
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Project Summary Dialog */}
      <Dialog open={summaryDialogOpen} onOpenChange={setSummaryDialogOpen}>
        <DialogContent className="sm:max-w-[1200px] bg-[#f5f5f5] max-h-[90vh] flex flex-col">
          <DialogHeader className="shrink-0">
            <DialogTitle>Project Summary</DialogTitle>
            <DialogDescription>
              Fill in the project summary details and download as PDF.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
            }}
            className="flex flex-col flex-1 min-h-0"
          >
            <div className="grid gap-6 py-4 overflow-y-auto flex-1">
              {/* Top Section - Control Options */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4 bg-white rounded-lg border">
                <div className="grid gap-2">
                  <Label>Vulnerabilities list in summary section</Label>
                  <RadioGroup
                    value={summaryFormData.vulnerabilitiesInSummary}
                    onValueChange={(value: "show" | "hide") =>
                      setSummaryFormData({
                        ...summaryFormData,
                        vulnerabilitiesInSummary: value,
                      })
                    }
                    className="flex flex-row gap-4"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="show" id="vuln-show" />
                      <Label
                        htmlFor="vuln-show"
                        className="font-normal cursor-pointer"
                      >
                        Show
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="hide" id="vuln-hide" />
                      <Label
                        htmlFor="vuln-hide"
                        className="font-normal cursor-pointer"
                      >
                        Hide
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
                <div className="grid gap-2">
                  <Label>Show all issues in Report</Label>
                  <RadioGroup
                    value={summaryFormData.showAllIssues}
                    onValueChange={(value: "show" | "hide") =>
                      setSummaryFormData({
                        ...summaryFormData,
                        showAllIssues: value,
                      })
                    }
                    className="flex flex-row gap-4"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="show" id="issues-show" />
                      <Label
                        htmlFor="issues-show"
                        className="font-normal cursor-pointer"
                      >
                        Show
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="hide" id="issues-hide" />
                      <Label
                        htmlFor="issues-hide"
                        className="font-normal cursor-pointer"
                      >
                        Hide
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
                <div className="grid gap-2">
                  <Label>Secure or Unsecure</Label>
                  <Select
                    value={summaryFormData.secureOrUnsecure}
                    onValueChange={(
                      value:
                        | "unsecure-red"
                        | "unsecure-orange"
                        | "unsecure-green"
                        | "secure"
                    ) =>
                      setSummaryFormData({
                        ...summaryFormData,
                        secureOrUnsecure: value,
                      })
                    }
                  >
                    <SelectTrigger className="!bg-white dark:!bg-background">
                      <SelectValue placeholder="Select security status" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-background">
                      <SelectItem
                        value="unsecure-red"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        Unsecure-Red
                      </SelectItem>
                      <SelectItem
                        value="unsecure-orange"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        Unsecure-Orange
                      </SelectItem>
                      <SelectItem
                        value="unsecure-green"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        Unsecure-Green
                      </SelectItem>
                      <SelectItem
                        value="secure"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        Secure
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Main Form Section - Three Columns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="companyName">My Company Name *</Label>
                    <Input
                      id="companyName"
                      placeholder="Enter company name"
                      value={summaryFormData.companyName}
                      onChange={(e) =>
                        setSummaryFormData({
                          ...summaryFormData,
                          companyName: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="vulnerabilitySerialNumber">
                      Vulnerability serial Number *
                    </Label>
                    <Input
                      id="vulnerabilitySerialNumber"
                      placeholder="Enter serial number"
                      value={summaryFormData.vulnerabilitySerialNumber}
                      onChange={(e) =>
                        setSummaryFormData({
                          ...summaryFormData,
                          vulnerabilitySerialNumber: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="reviewedBy">Reviewed By *</Label>
                    <Select
                      value={summaryFormData.reviewedBy}
                      onValueChange={(value) =>
                        setSummaryFormData({
                          ...summaryFormData,
                          reviewedBy: value,
                        })
                      }
                      required
                    >
                      <SelectTrigger className="!bg-white dark:!bg-background">
                        <SelectValue placeholder="Select reviewer" />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-background">
                        <SelectItem
                          value="manikanta"
                          className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                        >
                          Manikanta Simgamsetti
                        </SelectItem>
                        <SelectItem
                          value="john"
                          className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                        >
                          John Doe
                        </SelectItem>
                        <SelectItem
                          value="jane"
                          className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                        >
                          Jane Smith
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="projectStartDate">
                      Project start Date *
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal"
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          {summaryFormData.projectStartDate ? (
                            format(
                              new Date(summaryFormData.projectStartDate),
                              "PPP"
                            )
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={
                            summaryFormData.projectStartDate
                              ? new Date(summaryFormData.projectStartDate)
                              : undefined
                          }
                          onSelect={(date) =>
                            setSummaryFormData({
                              ...summaryFormData,
                              projectStartDate: date
                                ? date.toISOString().split("T")[0]
                                : "",
                            })
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                {/* Middle Column */}
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="commentsDetails">Comments/Details *</Label>
                    <Input
                      id="commentsDetails"
                      placeholder="Enter comments"
                      value={summaryFormData.commentsDetails}
                      onChange={(e) =>
                        setSummaryFormData({
                          ...summaryFormData,
                          commentsDetails: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="firstPageTitle">First Page title *</Label>
                    <Select
                      value={summaryFormData.firstPageTitle}
                      onValueChange={(value) =>
                        setSummaryFormData({
                          ...summaryFormData,
                          firstPageTitle: value,
                        })
                      }
                      required
                    >
                      <SelectTrigger className="!bg-white dark:!bg-background">
                        <SelectValue placeholder="Select title" />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-background">
                        <SelectItem
                          value="wapt"
                          className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                        >
                          Web Application Penetration Testing
                        </SelectItem>
                        <SelectItem
                          value="mapt"
                          className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                        >
                          Mobile Application Penetration Testing
                        </SelectItem>
                        <SelectItem
                          value="wspt"
                          className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                        >
                          Web Service Penetration Testing
                        </SelectItem>
                        <SelectItem
                          value="ntpt"
                          className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                        >
                          Network Penetration Testing
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="releaseBy">Release By *</Label>
                    <Select
                      value={summaryFormData.releaseBy}
                      onValueChange={(value) =>
                        setSummaryFormData({
                          ...summaryFormData,
                          releaseBy: value,
                        })
                      }
                      required
                    >
                      <SelectTrigger className="!bg-white dark:!bg-background">
                        <SelectValue placeholder="Select release by" />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-background">
                        <SelectItem
                          value="paul"
                          className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                        >
                          Paul Kang
                        </SelectItem>
                        <SelectItem
                          value="john"
                          className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                        >
                          John Doe
                        </SelectItem>
                        <SelectItem
                          value="jane"
                          className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                        >
                          Jane Smith
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="projectEndDate">Project end Date *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal"
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          {summaryFormData.projectEndDate ? (
                            format(
                              new Date(summaryFormData.projectEndDate),
                              "PPP"
                            )
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={
                            summaryFormData.projectEndDate
                              ? new Date(summaryFormData.projectEndDate)
                              : undefined
                          }
                          onSelect={(date) =>
                            setSummaryFormData({
                              ...summaryFormData,
                              projectEndDate: date
                                ? date.toISOString().split("T")[0]
                                : "",
                            })
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="releaseNumber">Release Number *</Label>
                    <Input
                      id="releaseNumber"
                      placeholder="Enter release number"
                      value={summaryFormData.releaseNumber}
                      onChange={(e) =>
                        setSummaryFormData({
                          ...summaryFormData,
                          releaseNumber: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="author">Author *</Label>
                    <Select
                      value={summaryFormData.author}
                      onValueChange={(value) =>
                        setSummaryFormData({
                          ...summaryFormData,
                          author: value,
                        })
                      }
                      required
                    >
                      <SelectTrigger className="!bg-white dark:!bg-background">
                        <SelectValue placeholder="None selected" />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-background">
                        <SelectItem
                          value="none"
                          className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                        >
                          None selected
                        </SelectItem>
                        <SelectItem
                          value="john"
                          className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                        >
                          John Doe
                        </SelectItem>
                        <SelectItem
                          value="jane"
                          className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                        >
                          Jane Smith
                        </SelectItem>
                        <SelectItem
                          value="mike"
                          className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                        >
                          Mike Johnson
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="projectReportDate">
                      Project Report Date *
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal"
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          {summaryFormData.projectReportDate ? (
                            format(
                              new Date(summaryFormData.projectReportDate),
                              "PPP"
                            )
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={
                            summaryFormData.projectReportDate
                              ? new Date(summaryFormData.projectReportDate)
                              : undefined
                          }
                          onSelect={(date) =>
                            setSummaryFormData({
                              ...summaryFormData,
                              projectReportDate: date
                                ? date.toISOString().split("T")[0]
                                : "",
                            })
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </div>

              {/* Rich Text Editor Sections */}
              <div className="space-y-6">
                <div className="grid gap-2">
                  <Label htmlFor="executiveSummary">Executive Summary *</Label>
                  <textarea
                    id="executiveSummary"
                    placeholder="Enter executive summary..."
                    value={summaryFormData.executiveSummary}
                    onChange={(e) =>
                      setSummaryFormData({
                        ...summaryFormData,
                        executiveSummary: e.target.value,
                      })
                    }
                    className="flex min-h-[200px] w-full rounded-lg border border-input bg-background px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="testMethodAndTools">
                    Test Method and Tools *
                  </Label>
                  <textarea
                    id="testMethodAndTools"
                    placeholder="Enter test method and tools..."
                    value={summaryFormData.testMethodAndTools}
                    onChange={(e) =>
                      setSummaryFormData({
                        ...summaryFormData,
                        testMethodAndTools: e.target.value,
                      })
                    }
                    className="flex min-h-[200px] w-full rounded-lg border border-input bg-background px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="testedForScenariosDescription">
                    Tested for Scenarios Description
                  </Label>
                  <textarea
                    id="testedForScenariosDescription"
                    placeholder="Enter tested scenarios description..."
                    value={summaryFormData.testedForScenariosDescription}
                    onChange={(e) =>
                      setSummaryFormData({
                        ...summaryFormData,
                        testedForScenariosDescription: e.target.value,
                      })
                    }
                    className="flex min-h-[200px] w-full rounded-lg border border-input bg-background px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                  />
                </div>
              </div>

              {/* Testcases Section */}
              <div className="space-y-4 mt-6 border-t pt-6">
                <h3 className="text-lg font-semibold">Testcases</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column - Test Cases 1, 3, 5, 7, 9 */}
                  <div className="space-y-4">
                    {[1, 3, 5, 7, 9].map((num) => {
                      const testCases = {
                        1: { title: "Broken Access Control", required: false },
                        3: { title: "Injection", required: true },
                        5: {
                          title: "Security Misconfiguration",
                          required: true,
                        },
                        7: {
                          title: "Identification and Authentication Failures",
                          required: false,
                        },
                        9: {
                          title: "Security Logging and Monitoring Failures",
                          required: false,
                        },
                      };
                      const options = [
                        "Pass",
                        "Critical",
                        "High",
                        "Medium",
                        "Low",
                        "Informational",
                        "NA",
                      ];
                      const fieldName =
                        `testCase${num}` as keyof typeof summaryFormData;
                      return (
                        <div key={num} className="space-y-2">
                          <Label className="text-sm font-medium">
                            {num}.{" "}
                            {testCases[num as keyof typeof testCases].title}{" "}
                            {testCases[num as keyof typeof testCases]
                              .required && (
                              <span className="text-red-500">*</span>
                            )}
                          </Label>
                          <RadioGroup
                            value={summaryFormData[fieldName] as string}
                            onValueChange={(value) =>
                              setSummaryFormData({
                                ...summaryFormData,
                                [fieldName]: value,
                              })
                            }
                            className="flex flex-row gap-4 flex-wrap"
                          >
                            {options.map((option) => (
                              <div
                                key={option}
                                className="flex items-center space-x-2"
                              >
                                <RadioGroupItem
                                  value={option}
                                  id={`tc${num}-${option.toLowerCase()}`}
                                />
                                <Label
                                  htmlFor={`tc${num}-${option.toLowerCase()}`}
                                  className="font-normal cursor-pointer text-sm"
                                >
                                  {option}
                                </Label>
                              </div>
                            ))}
                          </RadioGroup>
                        </div>
                      );
                    })}
                  </div>

                  {/* Right Column - Test Cases 2, 4, 6, 8, 10 */}
                  <div className="space-y-4">
                    {[2, 4, 6, 8, 10].map((num) => {
                      const testCases = {
                        2: { title: "Cryptographic Failures", required: false },
                        4: { title: "Insecure Design", required: false },
                        6: {
                          title: "Vulnerable and Outdated Components",
                          required: false,
                        },
                        8: {
                          title: "Software and Data Integrity Failures",
                          required: true,
                        },
                        10: {
                          title: "Server Side Request Forgery",
                          required: true,
                        },
                      };
                      const options = [
                        "Pass",
                        "Critical",
                        "High",
                        "Medium",
                        "Low",
                        "Informational",
                        "NA",
                      ];
                      const fieldName =
                        `testCase${num}` as keyof typeof summaryFormData;
                      return (
                        <div key={num} className="space-y-2">
                          <Label className="text-sm font-medium">
                            {num}.{" "}
                            {testCases[num as keyof typeof testCases].title}{" "}
                            {testCases[num as keyof typeof testCases]
                              .required && (
                              <span className="text-red-500">*</span>
                            )}
                          </Label>
                          <RadioGroup
                            value={summaryFormData[fieldName] as string}
                            onValueChange={(value) =>
                              setSummaryFormData({
                                ...summaryFormData,
                                [fieldName]: value,
                              })
                            }
                            className="flex flex-row gap-4 flex-wrap"
                          >
                            {options.map((option) => (
                              <div
                                key={option}
                                className="flex items-center space-x-2"
                              >
                                <RadioGroupItem
                                  value={option}
                                  id={`tc${num}-${option.toLowerCase()}`}
                                />
                                <Label
                                  htmlFor={`tc${num}-${option.toLowerCase()}`}
                                  className="font-normal cursor-pointer text-sm"
                                >
                                  {option}
                                </Label>
                              </div>
                            ))}
                          </RadioGroup>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter className="shrink-0 border-t pt-4 mt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setSummaryDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="dark"
                onClick={() => {
                  const pdf = new jsPDF();
                  const pageWidth = pdf.internal.pageSize.getWidth();
                  const pageHeight = pdf.internal.pageSize.getHeight();
                  const margin = 20;
                  const maxWidth = pageWidth - 2 * margin;
                  let yPos = margin;

                  // Helper function to add text with word wrap
                  const addText = (
                    text: string,
                    fontSize: number,
                    isBold: boolean = false,
                    y: number
                  ) => {
                    pdf.setFontSize(fontSize);
                    if (isBold) {
                      pdf.setFont("helvetica", "bold");
                    } else {
                      pdf.setFont("helvetica", "normal");
                    }

                    const lines = pdf.splitTextToSize(text, maxWidth);
                    let currentY = y;

                    if (
                      currentY + lines.length * (fontSize * 0.4) >
                      pageHeight - margin
                    ) {
                      pdf.addPage();
                      currentY = margin;
                    }

                    lines.forEach((line: string) => {
                      if (currentY + fontSize * 0.4 > pageHeight - margin) {
                        pdf.addPage();
                        currentY = margin;
                      }
                      pdf.text(line, margin, currentY);
                      currentY += fontSize * 0.4;
                    });

                    return currentY + 5;
                  };

                  // Title
                  yPos = addText("PROJECT SUMMARY REPORT", 18, true, yPos);
                  yPos += 10;

                  // Company Information
                  if (summaryFormData.companyName) {
                    yPos = addText("Company Name", 12, true, yPos);
                    yPos = addText(
                      summaryFormData.companyName,
                      10,
                      false,
                      yPos
                    );
                    yPos += 5;
                  }

                  // Project Details
                  yPos = addText("Project Details", 14, true, yPos);
                  if (summaryFormData.vulnerabilitySerialNumber) {
                    yPos = addText(
                      `Vulnerability Serial Number: ${summaryFormData.vulnerabilitySerialNumber}`,
                      10,
                      false,
                      yPos
                    );
                  }
                  if (summaryFormData.releaseNumber) {
                    yPos = addText(
                      `Release Number: ${summaryFormData.releaseNumber}`,
                      10,
                      false,
                      yPos
                    );
                  }
                  if (summaryFormData.firstPageTitle) {
                    yPos = addText(
                      `First Page Title: ${summaryFormData.firstPageTitle}`,
                      10,
                      false,
                      yPos
                    );
                  }
                  yPos += 10;

                  // Dates
                  yPos = addText("Project Dates", 12, true, yPos);
                  if (summaryFormData.projectStartDate) {
                    yPos = addText(
                      `Start Date: ${new Date(
                        summaryFormData.projectStartDate
                      ).toLocaleDateString()}`,
                      10,
                      false,
                      yPos
                    );
                  }
                  if (summaryFormData.projectEndDate) {
                    yPos = addText(
                      `End Date: ${new Date(
                        summaryFormData.projectEndDate
                      ).toLocaleDateString()}`,
                      10,
                      false,
                      yPos
                    );
                  }
                  if (summaryFormData.projectReportDate) {
                    yPos = addText(
                      `Report Date: ${new Date(
                        summaryFormData.projectReportDate
                      ).toLocaleDateString()}`,
                      10,
                      false,
                      yPos
                    );
                  }
                  yPos += 10;

                  // Team Information
                  yPos = addText("Team Information", 12, true, yPos);
                  if (summaryFormData.reviewedBy) {
                    yPos = addText(
                      `Reviewed By: ${summaryFormData.reviewedBy}`,
                      10,
                      false,
                      yPos
                    );
                  }
                  if (summaryFormData.releaseBy) {
                    yPos = addText(
                      `Release By: ${summaryFormData.releaseBy}`,
                      10,
                      false,
                      yPos
                    );
                  }
                  if (
                    summaryFormData.author &&
                    summaryFormData.author !== "none"
                  ) {
                    yPos = addText(
                      `Author: ${summaryFormData.author}`,
                      10,
                      false,
                      yPos
                    );
                  }
                  yPos += 10;

                  // Comments
                  if (summaryFormData.commentsDetails) {
                    yPos = addText("Comments/Details", 12, true, yPos);
                    yPos = addText(
                      summaryFormData.commentsDetails,
                      10,
                      false,
                      yPos
                    );
                    yPos += 10;
                  }

                  // Executive Summary
                  if (summaryFormData.executiveSummary) {
                    yPos = addText("Executive Summary", 14, true, yPos);
                    yPos = addText(
                      summaryFormData.executiveSummary,
                      10,
                      false,
                      yPos
                    );
                    yPos += 10;
                  }

                  // Test Method and Tools
                  if (summaryFormData.testMethodAndTools) {
                    yPos = addText("Test Method and Tools", 14, true, yPos);
                    yPos = addText(
                      summaryFormData.testMethodAndTools,
                      10,
                      false,
                      yPos
                    );
                    yPos += 10;
                  }

                  // Tested for Scenarios Description
                  if (summaryFormData.testedForScenariosDescription) {
                    yPos = addText(
                      "Tested for Scenarios Description",
                      14,
                      true,
                      yPos
                    );
                    yPos = addText(
                      summaryFormData.testedForScenariosDescription,
                      10,
                      false,
                      yPos
                    );
                    yPos += 10;
                  }

                  // Testcases
                  yPos = addText("Testcases", 14, true, yPos);
                  const testCaseTitles = {
                    testCase1: "1. Broken Access Control",
                    testCase2: "2. Cryptographic Failures",
                    testCase3: "3. Injection",
                    testCase4: "4. Insecure Design",
                    testCase5: "5. Security Misconfiguration",
                    testCase6: "6. Vulnerable and Outdated Components",
                    testCase7: "7. Identification and Authentication Failures",
                    testCase8: "8. Software and Data Integrity Failures",
                    testCase9: "9. Security Logging and Monitoring Failures",
                    testCase10: "10. Server Side Request Forgery",
                  };

                  Object.keys(testCaseTitles).forEach((key) => {
                    const testCaseKey = key as keyof typeof testCaseTitles;
                    const testCaseValue =
                      summaryFormData[
                        testCaseKey as keyof typeof summaryFormData
                      ];
                    if (testCaseValue && testCaseValue !== "") {
                      yPos = addText(
                        `${testCaseTitles[testCaseKey]}: ${testCaseValue}`,
                        10,
                        false,
                        yPos
                      );
                    }
                  });
                  yPos += 10;

                  // Configuration
                  yPos = addText("Report Configuration", 12, true, yPos);
                  yPos = addText(
                    `Vulnerabilities in Summary: ${
                      summaryFormData.vulnerabilitiesInSummary === "show"
                        ? "Show"
                        : "Hide"
                    }`,
                    10,
                    false,
                    yPos
                  );
                  yPos = addText(
                    `Show All Issues: ${
                      summaryFormData.showAllIssues === "show" ? "Show" : "Hide"
                    }`,
                    10,
                    false,
                    yPos
                  );
                  yPos = addText(
                    `Security Status: ${summaryFormData.secureOrUnsecure}`,
                    10,
                    false,
                    yPos
                  );

                  // Save PDF
                  pdf.save(
                    `project-summary-${
                      new Date().toISOString().split("T")[0]
                    }.pdf`
                  );

                  toast.success("PDF downloaded successfully!", {
                    description:
                      "The project summary has been downloaded as PDF.",
                  });
                  setSummaryDialogOpen(false);
                }}
              >
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}

function ProjectsPageWrapper() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
      <ProjectsPage />
    </Suspense>
  );
}

export default ProjectsPageWrapper;
