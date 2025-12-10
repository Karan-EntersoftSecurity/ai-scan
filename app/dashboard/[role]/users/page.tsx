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
  FileText,
} from "lucide-react";
import {
  User,
  ViewMode,
  UsersHeader,
  UsersFilters,
  UsersCardView,
  UsersTableView,
  UserFormDialog,
  UserViewDialog,
  DeleteUserDialog,
} from "@/components/dashboard/users";

function UsersPage() {
  const router = useRouter();
  const params = useParams();
  const role = params.role as string;
  const isDarkMode = useDarkMode();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState<string>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("cards");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [userToView, setUserToView] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: role === "client" ? "Developer" : "Admin",
    status: "active" as "active" | "inactive",
  });

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    const storedRole = localStorage.getItem("userRole");
    const userEmail = localStorage.getItem("userEmail") || "client@client.com"; // Get current user email

    if (auth !== "true" || storedRole !== role) {
      router.push("/login");
    } else if (role === "tester") {
      // Block testers from accessing users page
      router.push(`/dashboard/${role}`);
    } else {
      setIsAuthenticated(true);
      // Store user email for filtering
      if (!localStorage.getItem("userEmail")) {
        localStorage.setItem("userEmail", userEmail);
      }
    }
  }, [router, role]);

  // Get current user email for filtering
  const getCurrentUserEmail = () => {
    return localStorage.getItem("userEmail") || "client@client.com";
  };

  // Sample user data - role-based initialization
  const getInitialUsers = (): User[] => {
    const currentUserEmail = getCurrentUserEmail();

    if (role === "client") {
      // For clients, show only developers created by them
      return [
        {
          id: "1",
          name: "Alex Developer",
          email: "alex.developer@example.com",
          phone: "+1 234-567-8900",
          role: "Developer",
          status: "active",
          createdAt: "2024-01-15",
          createdBy: currentUserEmail,
        },
        {
          id: "2",
          name: "Sarah Developer",
          email: "sarah.developer@example.com",
          phone: "+1 234-567-8901",
          role: "Developer",
          status: "active",
          createdAt: "2024-02-20",
          createdBy: currentUserEmail,
        },
        {
          id: "3",
          name: "Mike Developer",
          email: "mike.developer@example.com",
          phone: "+1 234-567-8902",
          role: "Developer",
          status: "inactive",
          createdAt: "2024-03-10",
          createdBy: currentUserEmail,
        },
      ];
    } else {
      // For superadmin, show all users
      return [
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
          name: "Jane Smith Client",
          email: "jane.smith@example.com",
          phone: "+1 234-567-8901",
          role: "Client",
          status: "active",
          createdAt: "2024-02-20",
        },
        {
          id: "3",
          name: "Mike Johnson Tester",
          email: "mike.johnson@example.com",
          phone: "+1 234-567-8902",
          role: "Tester",
          status: "inactive",
          createdAt: "2024-03-10",
        },
        {
          id: "4",
          name: "Sarah Williams Client",
          email: "sarah.williams@example.com",
          phone: "+1 234-567-8903",
          role: "Client",
          status: "active",
          createdAt: "2024-03-25",
        },
        {
          id: "5",
          name: "David Brown Admin",
          email: "david.brown@example.com",
          phone: "+1 234-567-8904",
          role: "Admin",
          status: "active",
          createdAt: "2024-04-01",
        },
        {
          id: "6",
          name: "Emily Davis Tester",
          email: "emily.davis@example.com",
          phone: "+1 234-567-8905",
          role: "Tester",
          status: "active",
          createdAt: "2024-04-15",
        },
      ];
    }
  };

  const [users, setUsers] = useState<User[]>(getInitialUsers());

  // Role-based menu items
  const getMenuItems = () => {
    const baseMenuItems = [
      {
        icon: LayoutDashboard,
        label: "Dashboard",
        href: `/dashboard/${role}`,
      },
    ];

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

  // Filter users based on role and search
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.phone.includes(searchQuery);

    const matchesRole = selectedRole === "all" || user.role === selectedRole;

    // For client role, only show developers created by them
    if (role === "client") {
      const currentUserEmail = getCurrentUserEmail();
      const isCreatedByClient = user.createdBy === currentUserEmail;
      return matchesSearch && matchesRole && isCreatedByClient;
    }

    // For superadmin, show all users
    return matchesSearch && matchesRole;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

  // Reset to page 1 when filters change
  useEffect(() => {
    setTimeout(() => {
      setCurrentPage(1);
    }, 0);
  }, [searchQuery, selectedRole]);

  const handleEdit = (user: User) => {
    setEditingId(user.id);
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      status: user.status,
    });
    setDialogOpen(true);
  };

  const handleDeleteClick = (user: User) => {
    setUserToDelete(user);
    setDeleteDialogOpen(true);
  };

  const handleViewUser = (user: User) => {
    setUserToView(user);
    setViewDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (userToDelete) {
      setUsers(users.filter((user) => user.id !== userToDelete.id));
      toast.success("User deleted successfully!", {
        description: `${userToDelete.name} has been removed from the system.`,
      });
      setDeleteDialogOpen(false);
      setUserToDelete(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      // Update existing user
      setUsers(
        users.map((user) =>
          user.id === editingId
            ? {
                ...user,
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                role: formData.role,
                status: formData.status,
              }
            : user
        )
      );
      toast.success("User updated successfully!", {
        description: `${formData.name}'s information has been updated.`,
      });
    } else {
      // Add new user
      const currentUserEmail = getCurrentUserEmail();
      const newUser: User = {
        id: `${users.length + 1}`,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        status: formData.status,
        createdAt: new Date().toISOString().split("T")[0],
        createdBy: role === "client" ? currentUserEmail : undefined,
      };

      setUsers([...users, newUser]);
      toast.success("User added successfully!", {
        description: `${newUser.name} has been added to the system.`,
      });
    }

    // Reset form and close dialog
    setFormData({
      name: "",
      email: "",
      phone: "",
      role: role === "client" ? "Developer" : "Admin",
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
        role: role === "client" ? "Developer" : "Admin",
        status: "active",
      });
      setEditingId(null);
    }
  };

  const handleAddUser = () => {
    setEditingId(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      role: role === "client" ? "Developer" : "Admin",
      status: "active",
    });
    setDialogOpen(true);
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
          <BreadcrumbItem>
            <BreadcrumbPage className={isDarkMode ? "text-[#f5f5f5]" : ""}>
              Users
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <UsersHeader
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onAddUser={handleAddUser}
      />

      <UsersFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedRole={selectedRole}
        onRoleChange={setSelectedRole}
        userRole={role}
      />

      {/* Users View */}
      {viewMode === "cards" ? (
        <UsersCardView
          users={paginatedUsers}
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          totalItems={filteredUsers.length}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={setItemsPerPage}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
          onView={handleViewUser}
        />
      ) : (
        <UsersTableView
          users={paginatedUsers}
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          totalItems={filteredUsers.length}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={setItemsPerPage}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
          onView={handleViewUser}
        />
      )}

      {/* Add/Edit User Dialog */}
      <UserFormDialog
        open={dialogOpen}
        onOpenChange={handleDialogClose}
        formData={formData}
        onFormDataChange={setFormData}
        editingId={editingId}
        onSubmit={handleSubmit}
        userRole={role}
      />

      {/* View User Dialog */}
      <UserViewDialog
        open={viewDialogOpen}
        onOpenChange={setViewDialogOpen}
        user={userToView}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteUserDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        user={userToDelete}
        onConfirm={handleDeleteConfirm}
      />
    </DashboardLayout>
  );
}

export default UsersPage;
