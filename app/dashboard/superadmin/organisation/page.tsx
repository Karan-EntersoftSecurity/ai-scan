"use client";

import { useEffect, useState, useRef } from "react";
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
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { toast } from "sonner";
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
  Mail,
  Phone,
  Globe,
  Calendar,
  FolderKanban,
  Briefcase,
  LayoutGrid,
  Table2,
  MoreVertical,
  User,
} from "lucide-react";

interface Organisation {
  id: string;
  name: string;
  email: string;
  phone: string;
  website: string;
  logo?: string;
  salesPerson?: string;
  status: "active" | "inactive";
  createdAt: string;
  projectsCount: number;
  industry: string;
}

function OrganisationPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [organisationToDelete, setOrganisationToDelete] =
    useState<Organisation | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
    logo: "",
    salesPerson: "",
    industry: "",
    status: "active" as "active" | "inactive",
  });
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [salesPersonMentionOpen, setSalesPersonMentionOpen] = useState(false);
  const [salesPersonQuery, setSalesPersonQuery] = useState("");
  const salesPersonRef = useRef<HTMLInputElement>(null);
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

  // Filter users for mentions
  const filteredSalesPersonUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(salesPersonQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(salesPersonQuery.toLowerCase())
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
    setCurrentPage(1);
  }, [searchQuery, selectedStatus]);

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "active":
        return "default";
      case "inactive":
        return "secondary";
      default:
        return "outline";
    }
  };

  // Handle Sales Person mentions
  const handleSalesPersonChange = (value: string) => {
    setFormData({ ...formData, salesPerson: value });

    const cursorPosition =
      salesPersonRef.current?.selectionStart || value.length;
    const textBeforeCursor = value.substring(0, cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf("@");

    if (lastAtIndex !== -1) {
      const query = textBeforeCursor.substring(lastAtIndex + 1).trim();
      if (!query.includes(" ") && query.length >= 0) {
        setSalesPersonQuery(query);
        setSalesPersonMentionOpen(true);
      } else {
        setSalesPersonMentionOpen(false);
      }
    } else {
      setSalesPersonMentionOpen(false);
    }
  };

  const handleSalesPersonSelect = (user: {
    id: string;
    name: string;
    email: string;
  }) => {
    const currentValue = formData.salesPerson;
    const cursorPosition =
      salesPersonRef.current?.selectionStart || currentValue.length;
    const textBeforeCursor = currentValue.substring(0, cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf("@");
    const textAfterCursor = currentValue.substring(cursorPosition);

    if (lastAtIndex !== -1) {
      const beforeMention = currentValue.substring(0, lastAtIndex);
      const newValue = `${beforeMention}@${user.name} ${textAfterCursor}`;
      setFormData({ ...formData, salesPerson: newValue });
      setSalesPersonMentionOpen(false);
      setSalesPersonQuery("");

      // Set cursor position after the mention
      setTimeout(() => {
        if (salesPersonRef.current) {
          const newPosition = lastAtIndex + user.name.length + 2; // +2 for @ and space
          salesPersonRef.current.setSelectionRange(newPosition, newPosition);
          salesPersonRef.current.focus();
        }
      }, 0);
    }
  };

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
    setLogoFile(null);
    setLogoPreview(null);
    setSalesPersonMentionOpen(false);
    setSalesPersonQuery("");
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
      setLogoFile(null);
      setLogoPreview(null);
      setSalesPersonMentionOpen(false);
      setSalesPersonQuery("");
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
            <BreadcrumbPage>Organisation</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Add Organisation Dialog */}
      <Dialog open={dialogOpen} onOpenChange={handleDialogClose}>
        <DialogContent className="sm:max-w-[600px] bg-[#f5f5f5] max-h-[90vh] flex flex-col">
          <DialogHeader className="shrink-0">
            <DialogTitle>
              {editingId ? "Edit Organisation" : "Add New Organisation"}
            </DialogTitle>
            <DialogDescription>
              {editingId
                ? "Update the organisation details below."
                : "Create a new organisation by filling in the details below."}
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col flex-1 min-h-0"
          >
            <div className="grid gap-4 py-4 overflow-y-auto flex-1">
              <div className="grid gap-2">
                <Label htmlFor="name">Organisation Name *</Label>
                <Input
                  id="name"
                  placeholder="Enter organisation name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="logo">Company Logo</Label>
                <Input
                  id="logo"
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setLogoFile(file);
                      // Create preview URL and store as base64
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        const base64String = reader.result as string;
                        setLogoPreview(base64String);
                        setFormData({ ...formData, logo: base64String });
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="cursor-pointer"
                />
                {logoPreview && (
                  <div className="mt-2">
                    <Label className="text-xs text-muted-foreground mb-1 block">
                      Logo Preview:
                    </Label>
                    <div className="border rounded-md p-2 bg-white dark:bg-card inline-flex items-center justify-center max-w-full">
                      <img
                        src={logoPreview}
                        alt="Logo preview"
                        className="h-16 w-16 object-contain max-w-full"
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="contact@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 234-567-8900"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  type="url"
                  placeholder="www.example.com"
                  value={formData.website}
                  onChange={(e) =>
                    setFormData({ ...formData, website: e.target.value })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="salesPerson">Sales Person</Label>
                <Popover open={salesPersonMentionOpen}>
                  <PopoverTrigger asChild>
                    <div className="w-full">
                      <Input
                        ref={salesPersonRef}
                        id="salesPerson"
                        placeholder="Type @ to mention a sales person"
                        value={formData.salesPerson || ""}
                        onChange={(e) =>
                          handleSalesPersonChange(e.target.value)
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Escape") {
                            setSalesPersonMentionOpen(false);
                          }
                        }}
                        onBlur={() => {
                          setTimeout(
                            () => setSalesPersonMentionOpen(false),
                            200
                          );
                        }}
                      />
                    </div>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-[300px] p-0 bg-white dark:bg-card border border-input shadow-lg flex flex-col"
                    align="start"
                    side="bottom"
                    sideOffset={4}
                    onOpenAutoFocus={(e) => e.preventDefault()}
                  >
                    <Command
                      shouldFilter={false}
                      className="bg-white dark:bg-card flex flex-col h-full max-h-[300px]"
                    >
                      <CommandInput
                        placeholder="Search sales person..."
                        value={salesPersonQuery}
                        onValueChange={setSalesPersonQuery}
                      />
                      <CommandList className="flex-1 overflow-y-auto max-h-[250px]">
                        <CommandEmpty>No sales person found.</CommandEmpty>
                        <CommandGroup>
                          {filteredSalesPersonUsers.map((user) => (
                            <CommandItem
                              key={user.id}
                              value={`${user.name} ${user.email}`}
                              onSelect={() => handleSalesPersonSelect(user)}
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
                <Label htmlFor="industry">Industry *</Label>
                <Input
                  id="industry"
                  placeholder="e.g., Technology, IT Services"
                  value={formData.industry}
                  onChange={(e) =>
                    setFormData({ ...formData, industry: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="status">Status *</Label>
                <select
                  id="status"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value as "active" | "inactive",
                    })
                  }
                  required
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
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
                {editingId ? "Update Organisation" : "Create Organisation"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold mb-2">Organisation Management</h2>
            <p className="text-muted-foreground">
              Manage and view all organisations
            </p>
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
            <Button
              variant="dark"
              onClick={() => {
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
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Add Organisation</span>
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
                placeholder="Search organisations by name, email, phone, or industry..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={selectedStatus === "all" ? "dark" : "outline"}
                onClick={() => setSelectedStatus("all")}
              >
                All
              </Button>
              <Button
                variant={selectedStatus === "active" ? "dark" : "outline"}
                onClick={() => setSelectedStatus("active")}
              >
                Active
              </Button>
              <Button
                variant={selectedStatus === "inactive" ? "dark" : "outline"}
                onClick={() => setSelectedStatus("inactive")}
              >
                Inactive
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Organisations View */}
      {filteredOrganisations.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No organisations found</p>
          </CardContent>
        </Card>
      ) : viewMode === "cards" ? (
        /* Cards View */
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedOrganisations.map((org) => (
              <Card key={org.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-foreground flex items-center justify-center">
                        <Building2 className="h-6 w-6 text-background" />
                      </div>
                      <div>
                        <Link
                          href={`/dashboard/superadmin/projects?organisationId=${org.id}`}
                        >
                          <CardTitle className="text-lg hover:underline cursor-pointer">
                            {org.name}
                          </CardTitle>
                        </Link>
                        <CardDescription className="mt-1">
                          ID: {org.id}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={getStatusBadgeVariant(org.status)}>
                        {org.status}
                      </Badge>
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
                            onClick={() => handleEdit(org)}
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90 focus:bg-destructive focus:text-destructive-foreground"
                            onClick={() => handleDeleteClick(org)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  {/* Contact Information Section */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                      <span className="text-muted-foreground min-w-[80px]">
                        Email:
                      </span>
                      <span className="font-medium break-all">{org.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                      <span className="text-muted-foreground min-w-[80px]">
                        Contact No:
                      </span>
                      <span className="font-medium">{org.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Globe className="h-4 w-4 text-muted-foreground shrink-0" />
                      <span className="text-muted-foreground min-w-[80px]">
                        Website:
                      </span>
                      <span className="font-medium break-all">
                        {org.website}
                      </span>
                    </div>
                    {org.salesPerson && (
                      <div className="flex items-center gap-2 text-sm">
                        <User className="h-4 w-4 text-muted-foreground shrink-0" />
                        <span className="text-muted-foreground min-w-[80px]">
                          Sales Person:
                        </span>
                        <span className="font-medium break-all">
                          {org.salesPerson}
                        </span>
                      </div>
                    )}
                  </div>

                  <Separator />

                  {/* Additional Information */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
                      <span className="text-muted-foreground min-w-[100px]">
                        Created At:
                      </span>
                      <span className="font-medium">
                        {new Date(org.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <FolderKanban className="h-4 w-4 text-muted-foreground shrink-0" />
                      <span className="text-muted-foreground min-w-[100px]">
                        No of Projects:
                      </span>
                      <Badge variant="outline">{org.projectsCount}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Briefcase className="h-4 w-4 text-muted-foreground shrink-0" />
                      <span className="text-muted-foreground min-w-[100px]">
                        Industry:
                      </span>
                      <Badge variant="outline">{org.industry}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          {filteredOrganisations.length > itemsPerPage && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              itemsPerPage={itemsPerPage}
              totalItems={filteredOrganisations.length}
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
            <CardTitle>Organisations</CardTitle>
            <CardDescription>
              A list of all organisations ({filteredOrganisations.length} total)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Created At</TableHead>
                  <TableHead>Projects</TableHead>
                  <TableHead>Industry</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedOrganisations.map((org) => (
                  <TableRow key={org.id}>
                    <TableCell className="font-medium">{org.id}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        <Link
                          href={`/dashboard/superadmin/projects?organisationId=${org.id}`}
                        >
                          <span className="font-medium hover:underline cursor-pointer">
                            {org.name}
                          </span>
                        </Link>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Mail className="h-3 w-3 text-muted-foreground" />
                          <span>{org.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="h-3 w-3 text-muted-foreground" />
                          <span>{org.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Globe className="h-3 w-3 text-muted-foreground" />
                          <span>{org.website}</span>
                        </div>
                        {org.salesPerson && (
                          <div className="flex items-center gap-2 text-sm">
                            <User className="h-3 w-3 text-muted-foreground" />
                            <span>{org.salesPerson}</span>
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        <span>
                          {new Date(org.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        <FolderKanban className="h-3 w-3 mr-1" />
                        {org.projectsCount}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        <Briefcase className="h-3 w-3 mr-1" />
                        {org.industry}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(org.status)}>
                        {org.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(org)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="destructive"
                          size="icon"
                          onClick={() => handleDeleteClick(org)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredOrganisations.length > itemsPerPage && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                itemsPerPage={itemsPerPage}
                totalItems={filteredOrganisations.length}
                onItemsPerPageChange={(newItemsPerPage) => {
                  setItemsPerPage(newItemsPerPage);
                  setCurrentPage(1);
                }}
              />
            )}
          </CardContent>
        </Card>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="bg-[#f5f5f5]">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              organisation{" "}
              <span className="font-semibold">
                {organisationToDelete?.name}
              </span>{" "}
              and all associated data.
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
    </DashboardLayout>
  );
}

export default OrganisationPage;
