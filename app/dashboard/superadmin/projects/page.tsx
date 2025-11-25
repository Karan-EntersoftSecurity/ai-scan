"use client";

import { useEffect, useState, useRef } from "react";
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
import { toast } from "sonner";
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
} from "lucide-react";
import Link from "next/link";

interface Project {
  id: string;
  name: string;
  organisationId: string;
  organisationName: string;
  description: string;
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
  const [clientDialogOpen, setClientDialogOpen] = useState(false);
  const [clientFormData, setClientFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Client",
    status: "active" as "active" | "inactive",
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
              variant="dark"
              onClick={() => {
                setEditingId(null);
                setFormData({
                  name: "",
                  organisationId: organisationId || "",
                  description: "",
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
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
                {filteredProjects.map((project) => (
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
    </DashboardLayout>
  );
}

export default ProjectsPage;
