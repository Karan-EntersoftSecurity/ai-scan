"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams, useParams } from "next/navigation";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { useDarkMode } from "@/hooks/use-dark-mode";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  LayoutDashboard,
  Users,
  Settings,
  Building2,
  BarChart3,
  FileText,
  Settings2,
  History,
} from "lucide-react";
import {
  NmapHeader,
  NmapScanConfigForm,
  NmapScanDetails,
  NmapScannedConfigList,
  DeleteNmapConfigDialog,
  type NmapScanConfig,
  type NmapFormData,
  type NmapScanHost,
} from "@/components/dashboard/nmap";

function NmapPage() {
  const router = useRouter();
  const params = useParams();
  const role = params?.role as string;
  const searchParams = useSearchParams();
  const projectId = searchParams.get("projectId");
  const organisationId = searchParams.get("organisationId");
  const isDarkMode = useDarkMode();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [formData, setFormData] = useState<NmapFormData>({
    fileType: "TCP",
    ipSubnet: "",
    xmlFile: null,
  });
  const [xmlFileName, setXmlFileName] = useState<string>("");
  const [activeTab, setActiveTab] = useState("scan-config");
  const [parsedScanData, setParsedScanData] = useState<NmapScanHost[] | null>(
    null
  );
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [configToDelete, setConfigToDelete] = useState<NmapScanConfig | null>(
    null
  );

  // Scanned configurations data with parsed scan details
  const [scannedConfigurations, setScannedConfigurations] = useState<
    NmapScanConfig[]
  >([
    {
      id: "1",
      fileType: "TCP",
      ipSubnet: "192.168.1.0/24",
      fileName: "nmap_scan_2024_01_15.xml",
      scannedDate: "2024-01-15T10:30:00",
      status: "completed" as const,
      scanData: null, // Will be populated when available
    },
    {
      id: "2",
      fileType: "UDP",
      ipSubnet: "10.0.0.0/16",
      fileName: "nmap_udp_scan_2024_01_20.xml",
      scannedDate: "2024-01-20T14:45:00",
      status: "completed" as const,
      scanData: null,
    },
    {
      id: "3",
      fileType: "TCP",
      ipSubnet: "172.16.0.0/12",
      fileName: "nmap_scan_2024_02_01.xml",
      scannedDate: "2024-02-01T09:15:00",
      status: "completed" as const,
      scanData: null,
    },
  ]);

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    const userRole = localStorage.getItem("userRole");

    if (
      auth !== "true" ||
      !userRole ||
      (userRole !== "superadmin" &&
        userRole !== "client" &&
        userRole !== "tester")
    ) {
      router.push("/login");
    } else if (userRole !== role) {
      router.push(`/dashboard/${userRole}`);
    } else {
      setIsAuthenticated(true);
    }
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
        label: "Analytics",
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.ipSubnet.trim()) {
      toast.error("Validation Error", {
        description: "Please enter an IP subnet.",
      });
      return;
    }

    if (!formData.xmlFile) {
      toast.error("Validation Error", {
        description: "Please upload an NMAP XML file.",
      });
      return;
    }

    // Save the configuration with parsed scan data
    const newConfiguration: NmapScanConfig = {
      id: Date.now().toString(),
      fileType: formData.fileType,
      ipSubnet: formData.ipSubnet,
      fileName: xmlFileName,
      scannedDate: new Date().toISOString(),
      status: "completed",
      scanData: parsedScanData, // Save the parsed scan data
    };

    // Add to scanned configurations
    setScannedConfigurations([newConfiguration, ...scannedConfigurations]);

    // Here you would typically send the data to your backend
    // For now, we'll just show a success message
    toast.success("NMAP data submitted successfully!", {
      description: `File type: ${formData.fileType}, IP Subnet: ${formData.ipSubnet}`,
    });

    // Reset form after successful submission
    setFormData({ fileType: "TCP", ipSubnet: "", xmlFile: null });
    setXmlFileName("");
    setParsedScanData(null);

    // Switch to scanned configuration tab to see the new scan
    setActiveTab("scanned-config");
  };

  const handleDeleteClick = (config: NmapScanConfig, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent accordion from toggling
    setConfigToDelete(config);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (configToDelete) {
      setScannedConfigurations(
        scannedConfigurations.filter(
          (config) => config.id !== configToDelete.id
        )
      );
      toast.success("Configuration deleted successfully!", {
        description: `${configToDelete.fileName} has been removed.`,
      });
      setConfigToDelete(null);
      setDeleteDialogOpen(false);
    }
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
      <NmapHeader
        role={role}
        projectId={projectId}
        organisationId={organisationId}
        isDarkMode={isDarkMode}
      />

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList
          className={`mb-4 ${
            isDarkMode ? "bg-[#171717] border-[#262626]" : ""
          }`}
        >
          <TabsTrigger
            value="scan-config"
            className={`flex items-center gap-2 ${
              isDarkMode
                ? "data-[state=active]:bg-[#262626] data-[state=active]:text-[#f5f5f5] text-[#a3a3a3]"
                : ""
            }`}
          >
            <Settings2 className="h-4 w-4" />
            NMAP Scan Configuration
          </TabsTrigger>
          <TabsTrigger
            value="scanned-config"
            className={`flex items-center gap-2 ${
              isDarkMode
                ? "data-[state=active]:bg-[#262626] data-[state=active]:text-[#f5f5f5] text-[#a3a3a3]"
                : ""
            }`}
          >
            <History className="h-4 w-4" />
            Scanned Configuration
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: NMAP Scan Configuration */}
        <TabsContent value="scan-config" className="mt-0">
          <NmapScanConfigForm
            formData={formData}
            xmlFileName={xmlFileName}
            parsedScanData={parsedScanData}
            role={role}
            projectId={projectId}
            organisationId={organisationId}
            isDarkMode={isDarkMode}
            onFormDataChange={setFormData}
            onXmlFileNameChange={setXmlFileName}
            onParsedScanDataChange={setParsedScanData}
            onSubmit={handleSubmit}
            onTabChange={setActiveTab}
          />
          {/* Parsed Scan Results */}
          {parsedScanData && parsedScanData.length > 0 && (
            <div className="mt-6 space-y-4">
              <div className="border-t pt-6">
                <h3
                  className={`text-lg font-semibold mb-4 ${
                    isDarkMode ? "text-[#f5f5f5]" : ""
                  }`}
                >
                  Scan Results
                </h3>
                {parsedScanData.map((host, hostIndex) => (
                  <NmapScanDetails
                    key={hostIndex}
                    host={host}
                    hostIndex={hostIndex}
                    isDarkMode={isDarkMode}
                  />
                ))}
              </div>
            </div>
          )}
        </TabsContent>

        {/* Tab 2: Scanned Configuration */}
        <TabsContent value="scanned-config" className="mt-0">
          <NmapScannedConfigList
            configurations={scannedConfigurations}
            isDarkMode={isDarkMode}
            onDeleteClick={handleDeleteClick}
          />
        </TabsContent>
      </Tabs>

      {/* Delete Confirmation Dialog */}
      <DeleteNmapConfigDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        configToDelete={configToDelete}
        isDarkMode={isDarkMode}
        onConfirm={handleDeleteConfirm}
      />
    </DashboardLayout>
  );
}

const NmapPageWrapper = () => {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          Loading...
        </div>
      }
    >
      <NmapPage />
    </Suspense>
  );
};

export default NmapPageWrapper;
