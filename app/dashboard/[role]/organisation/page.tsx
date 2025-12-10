"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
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
} from "lucide-react";
import {
  Organisation,
  ViewMode,
  OrganisationFormData,
  OrganisationHeader,
  OrganisationFilters,
  OrganisationsCardView,
  OrganisationsTableView,
  OrganisationFormDialog,
  DeleteOrganisationDialog,
} from "@/components/dashboard/organisation";

function OrganisationPage() {
  const router = useRouter();
  const params = useParams();
  const role = params?.role as string;
  const isDarkMode = useDarkMode();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("cards");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [organisationToDelete, setOrganisationToDelete] =
    useState<Organisation | null>(null);
  const [formData, setFormData] = useState<OrganisationFormData>({
    name: "",
    email: "",
    phone: "",
    website: "",
    logo: "",
    salesPerson: "",
    industry: "",
    status: "active",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Sample users for mentions
  const users = [
    { id: "1", name: "John Doe", email: "john.doe@example.com" },
    { id: "2", name: "Jane Smith", email: "jane.smith@example.com" },
    { id: "3", name: "Mike Johnson", email: "mike.johnson@example.com" },
    { id: "4", name: "Sarah Williams", email: "sarah.williams@example.com" },
    { id: "5", name: "David Brown", email: "david.brown@example.com" },
    { id: "6", name: "Emily Davis", email: "emily.davis@example.com" },
  ];

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    const userRole = localStorage.getItem("userRole");

    // Organisation page is only accessible to superadmin
    if (auth !== "true" || !userRole || userRole !== "superadmin") {
      router.push("/login");
    } else if (userRole !== role) {
      router.push(`/dashboard/${userRole}`);
    } else {
      setTimeout(() => {
        setIsAuthenticated(true);
      }, 0);
    }
  }, [router, role]);

  // Sample organisation data
  const [organisations, setOrganisations] = useState<Organisation[]>([
    {
      id: "1",
      name: "Tech Solutions Inc.",
      email: "contact@techsolutions.com",
      phone: "+1 234-567-8900",
      website: "www.techsolutions.com",
      status: "active",
      createdAt: "2024-01-15",
      projectsCount: 12,
      industry: "Technology",
    },
    {
      id: "2",
      name: "Digital Innovations Ltd.",
      email: "info@digitalinnovations.com",
      phone: "+1 234-567-8901",
      website: "www.digitalinnovations.com",
      status: "active",
      createdAt: "2024-02-20",
      projectsCount: 8,
      industry: "Software Development",
    },
    {
      id: "3",
      name: "Global Systems Corp.",
      email: "contact@globalsystems.com",
      phone: "+1 234-567-8902",
      website: "www.globalsystems.com",
      status: "inactive",
      createdAt: "2024-03-10",
      projectsCount: 5,
      industry: "IT Services",
    },
    {
      id: "4",
      name: "Enterprise Solutions",
      email: "hello@enterprisesolutions.com",
      phone: "+1 234-567-8903",
      website: "www.enterprisesolutions.com",
      status: "active",
      createdAt: "2024-03-25",
      projectsCount: 15,
      industry: "Enterprise Software",
    },
    {
      id: "5",
      name: "Cloud Services Group",
      email: "support@cloudservices.com",
      phone: "+1 234-567-8904",
      website: "www.cloudservices.com",
      status: "active",
      createdAt: "2024-04-01",
      projectsCount: 20,
      industry: "Cloud Computing",
    },
  ]);

  const getMenuItems = () => {
    const menuItems = [
      {
        icon: LayoutDashboard,
        label: "Dashboard",
        href: `/dashboard/${role}`,
      },
    ];

    // Add Users menu item only if not tester
    if (role !== "tester") {
      menuItems.push({
        icon: Users,
        label: "Users",
        href: `/dashboard/${role}/users`,
      });
    }

    menuItems.push({
      icon: Building2,
      label: "Organisation",
      href: `/dashboard/${role}/organisation`,
    });

    // Add Analytics menu item only if not tester
    if (role !== "tester") {
      menuItems.push({
        icon: BarChart3,
        label: "Analytics",
        href: `/dashboard/${role}/analytics`,
      });
    }

    menuItems.push({
      icon: Settings,
      label: "Settings",
      href: `/dashboard/${role}/settings`,
    });

    return menuItems;
  };

  const menuItems = getMenuItems();

  const filteredOrganisations = organisations.filter((org) => {
    const matchesSearch =
      org.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      org.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      org.phone.includes(searchQuery) ||
      org.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (org.salesPerson || "").toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      selectedStatus === "all" || org.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredOrganisations.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedOrganisations = filteredOrganisations.slice(
    startIndex,
    endIndex
  );

  // Reset to page 1 when filters change
  useEffect(() => {
    setTimeout(() => {
      setCurrentPage(1);
    }, 0);
  }, [searchQuery, selectedStatus]);

  const handleEdit = (org: Organisation) => {
    setEditingId(org.id);
    setFormData({
      name: org.name,
      email: org.email,
      phone: org.phone,
      website: org.website,
      logo: org.logo || "",
      salesPerson: org.salesPerson || "",
      industry: org.industry,
      status: org.status,
    });
    setDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      // Update existing organisation
      const updatedOrganisations = organisations.map((org) =>
        org.id === editingId
          ? {
              ...org,
              name: formData.name,
              email: formData.email,
              phone: formData.phone,
              website: formData.website,
              logo: formData.logo,
              salesPerson: formData.salesPerson || undefined,
              industry: formData.industry,
              status: formData.status,
            }
          : org
      );
      setOrganisations(updatedOrganisations);

      toast.success("Organisation updated successfully!", {
        description: `${formData.name} has been updated.`,
      });
    } else {
      // Create new organisation
      const newOrganisation: Organisation = {
        id: String(organisations.length + 1),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        website: formData.website,
        logo: formData.logo || undefined,
        salesPerson: formData.salesPerson || undefined,
        status: formData.status,
        createdAt: new Date().toISOString().split("T")[0],
        projectsCount: 0,
        industry: formData.industry,
      };

      // Add to organisations list
      setOrganisations([...organisations, newOrganisation]);

      toast.success("Organisation created successfully!", {
        description: `${newOrganisation.name} has been added to the system.`,
      });
    }

    // Reset form and close dialog
    setFormData({
      name: "",
      email: "",
      phone: "",
      website: "",
      logo: "",
      salesPerson: "",
      industry: "",
      status: "active",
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
        email: "",
        phone: "",
        website: "",
        logo: "",
        salesPerson: "",
        industry: "",
        status: "active",
      });
      setEditingId(null);
    }
  };

  const handleDeleteClick = (org: Organisation) => {
    setOrganisationToDelete(org);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (organisationToDelete) {
      const updatedOrganisations = organisations.filter(
        (org) => org.id !== organisationToDelete.id
      );
      setOrganisations(updatedOrganisations);

      toast.success("Organisation deleted successfully!", {
        description: `${organisationToDelete.name} has been removed from the system.`,
      });

      setOrganisationToDelete(null);
      setDeleteDialogOpen(false);
    }
  };

  const handleAddOrganisation = () => {
    setEditingId(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      website: "",
      logo: "",
      salesPerson: "",
      industry: "",
      status: "active",
    });
    setDialogOpen(true);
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
              Organisation
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <OrganisationHeader
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onAddOrganisation={handleAddOrganisation}
      />

      <OrganisationFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
      />

      {/* Organisations View */}
      {viewMode === "cards" ? (
        <OrganisationsCardView
          organisations={paginatedOrganisations}
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          totalItems={filteredOrganisations.length}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={setItemsPerPage}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
        />
      ) : (
        <OrganisationsTableView
          organisations={paginatedOrganisations}
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          totalItems={filteredOrganisations.length}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={setItemsPerPage}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
        />
      )}

      {/* Add/Edit Organisation Dialog */}
      <OrganisationFormDialog
        open={dialogOpen}
        onOpenChange={handleDialogClose}
        formData={formData}
        onFormDataChange={setFormData}
        editingId={editingId}
        onSubmit={handleSubmit}
        users={users}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteOrganisationDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        organisation={organisationToDelete}
        onConfirm={handleDeleteConfirm}
      />
    </DashboardLayout>
  );
}

export default OrganisationPage;
