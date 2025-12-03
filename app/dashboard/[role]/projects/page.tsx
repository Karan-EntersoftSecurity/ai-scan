"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { useDarkMode } from "@/hooks/use-dark-mode";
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
  FileText,
} from "lucide-react";
import {
  Project,
  ViewMode,
  ProjectFormData,
  ClientFormData,
  SummaryFormData,
  Organisation,
  ProjectsHeader,
  ProjectsFilters,
  ProjectsCardView,
  ProjectsTableView,
  DeleteProjectDialog,
  ProjectDetailsDialog,
  ProjectFormDialog,
  ClientFormDialog,
  ProjectSummaryDialog,
} from "@/components/dashboard/projects";
import { UserFormDialog, User } from "@/components/dashboard/users";
import { generateProjectSummaryPDF } from "@/components/dashboard/projects/pdf-generator";

function ProjectsPage() {
  const router = useRouter();
  const params = useParams();
  const role = params.role as string;
  const searchParams = useSearchParams();
  const organisationId = searchParams.get("organisationId") ?? "";
  const isDarkMode = useDarkMode();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedPriority, setSelectedPriority] = useState<string>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("cards");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [projectDetailsOpen, setProjectDetailsOpen] = useState(false);
  const [projectToView, setProjectToView] = useState<Project | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [clientDialogOpen, setClientDialogOpen] = useState(false);
  const [clientFormData, setClientFormData] = useState<ClientFormData>({
    name: "",
    email: "",
    phone: "",
    role: "Client",
    status: "active",
  });
  const [summaryDialogOpen, setSummaryDialogOpen] = useState(false);
  const [summaryFormData, setSummaryFormData] = useState<SummaryFormData>({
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
  const [developerDialogOpen, setDeveloperDialogOpen] = useState(false);
  const [developerFormData, setDeveloperFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Developer",
    status: "active" as "active" | "inactive",
  });
  const [formData, setFormData] = useState<ProjectFormData>({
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

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    const storedRole = localStorage.getItem("userRole");
    const userEmail = localStorage.getItem("userEmail") || "";

    if (auth !== "true" || storedRole !== role) {
      router.push("/login");
    } else {
      setIsAuthenticated(true);
      if (!localStorage.getItem("userEmail") && userEmail) {
        localStorage.setItem("userEmail", userEmail);
      }
    }
  }, [router, role]);

  // Get current user email for filtering
  const getCurrentUserEmail = () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("userEmail") || "";
    }
    return "";
  };

  // Sample organisations for dropdown
  const organisations: Organisation[] = [
    { id: "1", name: "Tech Solutions Inc." },
    { id: "2", name: "Digital Innovations Ltd." },
    { id: "3", name: "Global Systems Corp." },
    { id: "4", name: "Enterprise Solutions" },
    { id: "5", name: "Cloud Services Group" },
  ];

  // Sample users for mentions
  const users: User[] = [
    {
      id: "1",
      name: "John Doe",
      email: "john.doe@example.com",
      phone: "+1 234-567-8900",
      role: "Admin",
      status: "active",
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane.smith@example.com",
      phone: "+1 234-567-8901",
      role: "Admin",
      status: "active",
      createdAt: "2024-01-16",
    },
    {
      id: "3",
      name: "Mike Johnson",
      email: "mike.johnson@example.com",
      phone: "+1 234-567-8902",
      role: "Tester",
      status: "active",
      createdAt: "2024-01-17",
    },
    {
      id: "4",
      name: "Sarah Williams",
      email: "sarah.williams@example.com",
      phone: "+1 234-567-8903",
      role: "Admin",
      status: "active",
      createdAt: "2024-01-18",
    },
    {
      id: "5",
      name: "David Brown",
      email: "david.brown@example.com",
      phone: "+1 234-567-8904",
      role: "Tester",
      status: "active",
      createdAt: "2024-01-19",
    },
    {
      id: "6",
      name: "Emily Davis",
      email: "emily.davis@example.com",
      phone: "+1 234-567-8905",
      role: "Admin",
      status: "active",
      createdAt: "2024-01-20",
    },
  ];

  // Get initial projects based on role
  const getInitialProjects = (): Project[] => {
    const currentUserEmail = getCurrentUserEmail();

    const allProjects: Project[] = [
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
        clientEmail: "client@client.com",
        targetUrl: "https://example.com",
        testingType: "Blackbox",
        technology: "React, Node.js",
        projectType: "WAPT",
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
        clientEmail: "client@client.com",
        targetUrl: "https://mobileapp.example.com",
        testingType: "White box",
        technology: "React Native, TypeScript",
        projectType: "MAPT",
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
        projectType: "WSPT",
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
        projectType: "NTPT",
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
        projectType: "SCR",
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
        projectType: "smart contract audit",
        createdAt: "2024-04-15",
      },
      {
        id: "7",
        name: "Blockchain Security Audit",
        organisationId: "1",
        organisationName: "Tech Solutions Inc.",
        description: "Comprehensive security audit for smart contracts",
        status: "active",
        priority: "high",
        startDate: "2024-03-15",
        endDate: "2024-05-30",
        projectManager: "John Doe",
        assignTester: "@Emily Davis",
        reviewer: "@Sarah Williams",
        client: "Crypto Solutions Ltd.",
        targetUrl: "https://blockchain.example.com",
        testingType: "White box",
        technology: "Solidity, Ethereum",
        projectType: "smart contract audit",
        createdAt: "2024-03-10",
      },
      {
        id: "8",
        name: "Network Penetration Testing",
        organisationId: "1",
        organisationName: "Tech Solutions Inc.",
        description: "Network infrastructure security assessment",
        status: "active",
        priority: "high",
        startDate: "2024-04-01",
        endDate: "2024-06-30",
        projectManager: "Jane Smith",
        assignTester: "@Mike Johnson",
        reviewer: "@David Brown",
        client: "Network Security Corp.",
        targetUrl: "192.168.1.0/24",
        testingType: "Blackbox",
        technology: "Network Infrastructure, Firewalls",
        projectType: "NTPT",
        createdAt: "2024-03-25",
      },
      {
        id: "9",
        name: "Source Code Review",
        organisationId: "1",
        organisationName: "Tech Solutions Inc.",
        description: "Comprehensive source code security review",
        status: "active",
        priority: "critical",
        startDate: "2024-04-15",
        endDate: "2024-07-15",
        projectManager: "John Doe",
        assignTester: "@Sarah Williams",
        reviewer: "@Emily Davis",
        client: "Code Security Solutions",
        targetUrl: "https://github.com/example/repo",
        testingType: "White box",
        technology: "Java, Python, JavaScript",
        projectType: "SCR",
        createdAt: "2024-04-10",
      },
      {
        id: "10",
        name: "Web Service Penetration Testing",
        organisationId: "1",
        organisationName: "Tech Solutions Inc.",
        description: "API and web service security testing",
        status: "active",
        priority: "high",
        startDate: "2024-05-01",
        endDate: "2024-08-31",
        projectManager: "Mike Johnson",
        assignTester: "@David Brown",
        reviewer: "@Jane Smith",
        client: "Web Services Ltd.",
        targetUrl: "https://api.webservices.com",
        testingType: "Grey box",
        technology: "REST API, SOAP, GraphQL",
        projectType: "WSPT",
        createdAt: "2024-04-25",
      },
    ];

    if (role === "client") {
      // For clients, show only projects associated with their email
      return allProjects.filter(
        (project) => project.clientEmail === currentUserEmail
      );
    } else {
      // For superadmin, show all projects
      return allProjects;
    }
  };

  const [projects, setProjects] = useState<Project[]>(getInitialProjects());

  // Role-based menu items
  const getMenuItems = () => {
    const baseMenuItems = [
      {
        icon: LayoutDashboard,
        label: "Dashboard",
        href: `/dashboard/${role}`,
      },
      {
        icon: Users,
        label: "Users",
        href: `/dashboard/${role}/users`,
      },
    ];

    if (role === "client") {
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

    baseMenuItems.push(
      {
        icon: BarChart3,
        label: "Analytics",
        href: `/dashboard/${role}/analytics`,
      },
      {
        icon: Settings,
        label: "Settings",
        href: `/dashboard/${role}/settings`,
      }
    );

    return baseMenuItems;
  };

  const menuItems = getMenuItems();

  // Filter projects by organisation if organisationId is provided
  const filteredByOrganisation = organisationId
    ? projects.filter((project) => project.organisationId === organisationId)
    : projects;

  // For clients, ensure we only show their projects
  const clientFilteredProjects =
    role === "client"
      ? filteredByOrganisation.filter(
          (project) => project.clientEmail === getCurrentUserEmail()
        )
      : filteredByOrganisation;

  const filteredProjects = clientFilteredProjects.filter((project) => {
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

  const getOrganisationName = () => {
    if (!organisationId) return null;
    const project = projects.find((p) => p.organisationId === organisationId);
    return project?.organisationName || null;
  };

  const handleEdit = (project: Project) => {
    // Clients cannot edit projects
    if (role === "client") {
      toast.error("You don't have permission to edit projects");
      return;
    }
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
    // Clients cannot delete projects
    if (role === "client") {
      toast.error("You don't have permission to delete projects");
      return;
    }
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
    }
  };

  const handleAddProject = () => {
    // Clients cannot add projects
    if (role === "client") {
      toast.error("You don't have permission to create projects");
      return;
    }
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
  };

  const handleAddClient = () => {
    setClientFormData({
      name: "",
      email: "",
      phone: "",
      role: "Client",
      status: "active",
    });
    setClientDialogOpen(true);
  };

  const handleClientSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!organisationId) {
      toast.error("No organization selected", {
        description: "Please select an organization first.",
      });
      return;
    }

    // Get existing clients for this organization from localStorage
    const storageKey = `organisation_${organisationId}_clients`;
    const existingClients = localStorage.getItem(storageKey);
    const clients = existingClients ? JSON.parse(existingClients) : [];

    // Create new client with organization association
    const newClient = {
      id: `${Date.now()}`,
      name: clientFormData.name,
      email: clientFormData.email,
      phone: clientFormData.phone,
      role: clientFormData.role,
      status: clientFormData.status,
      organisationId: organisationId,
      organisationName:
        organisations.find((org) => org.id === organisationId)?.name || "",
      createdAt: new Date().toISOString().split("T")[0],
    };

    // Add client to the organization's client list
    clients.push(newClient);
    localStorage.setItem(storageKey, JSON.stringify(clients));

    // Also add to general clients list for easy access
    const allClientsKey = "all_clients";
    const allClients = localStorage.getItem(allClientsKey);
    const allClientsList = allClients ? JSON.parse(allClients) : [];
    allClientsList.push(newClient);
    localStorage.setItem(allClientsKey, JSON.stringify(allClientsList));

    toast.success("Client added successfully!", {
      description: `${clientFormData.name} has been added to ${newClient.organisationName}.`,
    });

    setClientFormData({
      name: "",
      email: "",
      phone: "",
      role: "Client",
      status: "active",
    });
    setClientDialogOpen(false);
  };

  const handleProjectSummary = () => {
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
  };

  const handleAddDeveloper = () => {
    setDeveloperFormData({
      name: "",
      email: "",
      phone: "",
      role: "Developer",
      status: "active",
    });
    setDeveloperDialogOpen(true);
  };

  const handleDeveloperSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Get current user email for associating developer with client
    const currentUserEmail = getCurrentUserEmail();

    // Create new developer user
    const newDeveloper: User = {
      id: `${Date.now()}`, // Simple ID generation
      name: developerFormData.name,
      email: developerFormData.email,
      phone: developerFormData.phone,
      role: developerFormData.role,
      status: developerFormData.status,
      createdAt: new Date().toISOString().split("T")[0],
      createdBy: currentUserEmail, // Associate with current client
    };

    // In a real app, you would make an API call here
    // For now, we'll just show a success message
    toast.success("Developer added successfully!", {
      description: `${newDeveloper.name} has been added as a developer.`,
    });

    // Reset form and close dialog
    setDeveloperFormData({
      name: "",
      email: "",
      phone: "",
      role: "Developer",
      status: "active",
    });
    setDeveloperDialogOpen(false);
  };

  const handleDeveloperDialogClose = (open: boolean) => {
    setDeveloperDialogOpen(open);
    if (!open) {
      // Reset form when dialog closes
      setDeveloperFormData({
        name: "",
        email: "",
        phone: "",
        role: "Developer",
        status: "active",
      });
    }
  };

  const handleSummarySave = () => {
    // Save project summary data to localStorage without downloading PDF
    // Save it for all projects so clients can access it from any project's vulnerability page
    const summaryKey = "projectSummary_latest";
    localStorage.setItem(summaryKey, JSON.stringify(summaryFormData));

    // Also save it for each project in the list so clients can access it
    projects.forEach((project) => {
      const projectSummaryKey = `projectSummary_${project.id}`;
      localStorage.setItem(projectSummaryKey, JSON.stringify(summaryFormData));
    });

    toast.success("Project summary saved successfully!", {
      description:
        "The project summary has been saved and can be downloaded later.",
    });
  };

  const handleSummaryDownload = () => {
    // For admin: Save project summary data to localStorage and download PDF
    // Save it for all projects so clients can access it from any project's vulnerability page
    // In a real app, you'd have a project selector in the summary dialog to associate with specific projects
    generateProjectSummaryPDF(summaryFormData);

    // Save summary data for all projects (clients will access it by their projectId)
    // Save with a general key that clients can access
    const summaryKey = "projectSummary_latest";
    localStorage.setItem(summaryKey, JSON.stringify(summaryFormData));

    // Also save it for each project in the list so clients can access it
    projects.forEach((project) => {
      const projectSummaryKey = `projectSummary_${project.id}`;
      localStorage.setItem(projectSummaryKey, JSON.stringify(summaryFormData));
    });

    setSummaryDialogOpen(false);
    toast.success("Project summary PDF downloaded and saved successfully!");
  };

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
          {organisationId && role !== "client" && (
            <>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link
                    href={`/dashboard/${role}/organisation`}
                    className={
                      isDarkMode ? "text-[#e5e5e5] hover:text-[#f5f5f5]" : ""
                    }
                  >
                    Organisation
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </>
          )}
          <BreadcrumbItem>
            <BreadcrumbPage className={isDarkMode ? "text-[#f5f5f5]" : ""}>
              Projects
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ProjectsHeader
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onAddProject={role !== "client" ? handleAddProject : undefined}
        onAddClient={
          organisationId && role !== "client" ? handleAddClient : undefined
        }
        onProjectSummary={role !== "client" ? handleProjectSummary : undefined}
        onAddDeveloper={role === "client" ? handleAddDeveloper : undefined}
        organisationId={organisationId}
        organisationName={getOrganisationName() || undefined}
        role={role}
      />

      <ProjectsFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        selectedPriority={selectedPriority}
        onPriorityChange={setSelectedPriority}
      />

      {/* Projects View */}
      {viewMode === "cards" ? (
        <ProjectsCardView
          projects={paginatedProjects}
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          totalItems={filteredProjects.length}
          organisationId={organisationId}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={setItemsPerPage}
          onEdit={role !== "client" ? handleEdit : undefined}
          onDelete={role !== "client" ? handleDeleteClick : undefined}
          onView={handleViewDetails}
          role={role}
        />
      ) : (
        <ProjectsTableView
          projects={paginatedProjects}
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          totalItems={filteredProjects.length}
          organisationId={organisationId}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={setItemsPerPage}
          onEdit={role !== "client" ? handleEdit : undefined}
          onDelete={role !== "client" ? handleDeleteClick : undefined}
          onView={handleViewDetails}
          role={role}
        />
      )}

      {/* Add/Edit Project Dialog - Only for superadmin */}
      {role !== "client" && (
        <ProjectFormDialog
          open={dialogOpen}
          onOpenChange={handleDialogClose}
          formData={formData}
          onFormDataChange={setFormData}
          editingId={editingId}
          onSubmit={handleSubmit}
          users={users}
          organisations={organisations}
          organisationId={organisationId}
        />
      )}

      {/* View Project Details Dialog */}
      <ProjectDetailsDialog
        open={projectDetailsOpen}
        onOpenChange={setProjectDetailsOpen}
        project={projectToView}
        organisationId={organisationId}
      />

      {/* Delete Confirmation Dialog - Only for superadmin */}
      {role !== "client" && (
        <DeleteProjectDialog
          open={deleteDialogOpen}
          onOpenChange={setDeleteDialogOpen}
          project={projectToDelete}
          onConfirm={handleDeleteConfirm}
        />
      )}

      {/* Add Client Dialog - Only for superadmin */}
      {role !== "client" && (
        <ClientFormDialog
          open={clientDialogOpen}
          onOpenChange={setClientDialogOpen}
          formData={clientFormData}
          onFormDataChange={setClientFormData}
          onSubmit={handleClientSubmit}
        />
      )}

      {/* Project Summary Dialog */}
      <ProjectSummaryDialog
        open={summaryDialogOpen}
        onOpenChange={setSummaryDialogOpen}
        formData={summaryFormData}
        onFormDataChange={setSummaryFormData}
        onDownload={handleSummaryDownload}
        onSave={handleSummarySave}
      />

      {/* Add Developer Dialog - Only for clients */}
      {role === "client" && (
        <UserFormDialog
          open={developerDialogOpen}
          onOpenChange={handleDeveloperDialogClose}
          formData={developerFormData}
          onFormDataChange={setDeveloperFormData}
          editingId={null}
          onSubmit={handleDeveloperSubmit}
          userRole={role}
        />
      )}
    </DashboardLayout>
  );
}

function ProjectsPageWrapper() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          Loading...
        </div>
      }
    >
      <ProjectsPage />
    </Suspense>
  );
}

export default ProjectsPageWrapper;
