"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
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
import Link from "next/link";
import {
  Project,
  ViewMode,
  ProjectFormData,
  ClientFormData,
  SummaryFormData,
  User,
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

function ProjectsPage() {
  const router = useRouter();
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
    const role = localStorage.getItem("userRole");

    if (auth !== "true" || role !== "superadmin") {
      router.push("/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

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
      targetUrl: "https://mobileapp.example.com",
      testingType: "White box",
      technology: "React Native, TypeScript",
      projectType: "MAPT",
      createdAt: "2024-01-25",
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
    }
  };

  const handleAddProject = () => {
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

  const handleSummaryDownload = () => {
    setSummaryDialogOpen(false);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <DashboardLayout menuItems={menuItems}>
      {/* Breadcrumb */}
      <Breadcrumb className="mb-4">
        <BreadcrumbList className={isDarkMode ? "text-[#e5e5e5]" : ""}>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link
                href="/dashboard/superadmin"
                className={
                  isDarkMode ? "text-[#e5e5e5] hover:text-[#f5f5f5]" : ""
                }
              >
                Dashboard
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          {organisationId && (
            <>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link
                    href="/dashboard/superadmin/organisation"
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
        onAddProject={handleAddProject}
        onAddClient={organisationId ? handleAddClient : undefined}
        onProjectSummary={handleProjectSummary}
        organisationId={organisationId}
        organisationName={getOrganisationName() || undefined}
      />

      <ProjectsFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        selectedPriority={selectedPriority}
        onPriorityChange={setSelectedPriority}
      />

      {/* Users View */}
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
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
          onView={handleViewDetails}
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
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
          onView={handleViewDetails}
        />
      )}

      {/* Add/Edit Project Dialog */}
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

      {/* View Project Details Dialog */}
      <ProjectDetailsDialog
        open={projectDetailsOpen}
        onOpenChange={setProjectDetailsOpen}
        project={projectToView}
        organisationId={organisationId}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteProjectDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        project={projectToDelete}
        onConfirm={handleDeleteConfirm}
      />

      {/* Add Client Dialog */}
      <ClientFormDialog
        open={clientDialogOpen}
        onOpenChange={setClientDialogOpen}
        formData={clientFormData}
        onFormDataChange={setClientFormData}
        onSubmit={handleClientSubmit}
      />

      {/* Project Summary Dialog */}
      <ProjectSummaryDialog
        open={summaryDialogOpen}
        onOpenChange={setSummaryDialogOpen}
        formData={summaryFormData}
        onFormDataChange={setSummaryFormData}
        onDownload={handleSummaryDownload}
      />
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
