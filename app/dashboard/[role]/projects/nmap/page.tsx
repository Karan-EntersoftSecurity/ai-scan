"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams, useParams } from "next/navigation";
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
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  LayoutDashboard,
  Users,
  Settings,
  Building2,
  BarChart3,
  ArrowLeft,
  FileText,
  Upload,
  X,
  Settings2,
  History,
  Network,
  Server,
  Shield,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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

function NmapPage() {
  const router = useRouter();
  const params = useParams();
  const role = params?.role as string;
  const searchParams = useSearchParams();
  const projectId = searchParams.get("projectId");
  const organisationId = searchParams.get("organisationId");
  const isDarkMode = useDarkMode();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [formData, setFormData] = useState({
    fileType: "TCP" as "TCP" | "UDP",
    ipSubnet: "",
    xmlFile: null as File | null,
  });
  const [xmlFileName, setXmlFileName] = useState<string>("");
  const [activeTab, setActiveTab] = useState("scan-config");
  const [parsedScanData, setParsedScanData] = useState<any>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [configToDelete, setConfigToDelete] = useState<any>(null);

  // Scanned configurations data with parsed scan details
  const [scannedConfigurations, setScannedConfigurations] = useState<any[]>([
    {
      id: "1",
      fileType: "TCP",
      ipSubnet: "192.168.1.0/24",
      fileName: "nmap_scan_2024_01_15.xml",
      scannedDate: "2024-01-15T10:30:00",
      status: "completed",
      scanData: null, // Will be populated when available
    },
    {
      id: "2",
      fileType: "UDP",
      ipSubnet: "10.0.0.0/16",
      fileName: "nmap_udp_scan_2024_01_20.xml",
      scannedDate: "2024-01-20T14:45:00",
      status: "completed",
      scanData: null,
    },
    {
      id: "3",
      fileType: "TCP",
      ipSubnet: "172.16.0.0/12",
      fileName: "nmap_scan_2024_02_01.xml",
      scannedDate: "2024-02-01T09:15:00",
      status: "completed",
      scanData: null,
    },
  ]);

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    const userRole = localStorage.getItem("userRole");

    if (
      auth !== "true" ||
      !userRole ||
      (userRole !== "superadmin" && userRole !== "client" && userRole !== "tester")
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

  const parseNmapXml = (xmlText: string) => {
    try {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlText, "text/xml");

      // Check for parsing errors
      const parserError = xmlDoc.querySelector("parsererror");
      if (parserError) {
        throw new Error("Invalid XML format");
      }

      const hosts = xmlDoc.querySelectorAll("host");
      const scanResults: any[] = [];

      hosts.forEach((host) => {
        // Get host status
        const status = host.querySelector("status");
        const hostState = status?.getAttribute("state") || "unknown";

        // Get address
        const address = host.querySelector("address");
        const ipAddress = address?.getAttribute("addr") || "";

        // Get hostnames
        const hostnames: Array<{ name: string; type: string }> = [];
        const hostnameElements = host.querySelectorAll("hostnames hostname");
        hostnameElements.forEach((hostname) => {
          hostnames.push({
            name: hostname.getAttribute("name") || "",
            type: hostname.getAttribute("type") || "",
          });
        });

        // Get ports
        const ports = host.querySelector("ports");
        const openPorts: any[] = [];
        const filteredPorts: any[] = [];
        const openFilteredPorts: any[] = [];

        // Check for extraports (open|filtered)
        const extraports = ports?.querySelector("extraports");
        if (extraports) {
          const state = extraports.getAttribute("state") || "";
          const count = extraports.getAttribute("count") || "0";
          if (state.includes("open|filtered") || state.includes("open|filtered")) {
            openFilteredPorts.push({
              count: parseInt(count),
              reason: extraports.querySelector("extrareasons")?.getAttribute("reason") || "",
            });
          }
        }

        // Get individual ports
        const portElements = ports?.querySelectorAll("port") || [];
        portElements.forEach((port) => {
          const protocol = port.getAttribute("protocol") || "";
          const portid = port.getAttribute("portid") || "";
          const stateElement = port.querySelector("state");
          const state = stateElement?.getAttribute("state") || "";
          const reason = stateElement?.getAttribute("reason") || "";
          const reasonTtl = stateElement?.getAttribute("reason_ttl") || "";

          // Get service information
          const service = port.querySelector("service");
          const serviceName = service?.getAttribute("name") || "";
          const product = service?.getAttribute("product") || "";
          const version = service?.getAttribute("version") || "";
          const extrainfo = service?.getAttribute("extrainfo") || "";
          const method = service?.getAttribute("method") || "";
          const conf = service?.getAttribute("conf") || "";

          const portData = {
            protocol,
            portid,
            state,
            reason,
            reasonTtl,
            service: {
              name: serviceName,
              product,
              version,
              extrainfo,
              method,
              conf,
            },
          };

          if (state === "open") {
            openPorts.push(portData);
          } else if (state === "filtered") {
            filteredPorts.push(portData);
          } else if (state === "open|filtered") {
            openFilteredPorts.push(portData);
          }
        });

        scanResults.push({
          ipAddress,
          hostState,
          hostnames,
          openPorts,
          filteredPorts,
          openFilteredPorts,
        });
      });

      return scanResults;
    } catch (error) {
      console.error("Error parsing XML:", error);
      throw error;
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check if file is XML
      if (file.type !== "text/xml" && !file.name.endsWith(".xml")) {
        toast.error("Invalid file type", {
          description: "Please upload an XML file.",
        });
        return;
      }

      setFormData({ ...formData, xmlFile: file });
      setXmlFileName(file.name);

      // Parse the XML file
      try {
        const text = await file.text();
        const parsedData = parseNmapXml(text);
        setParsedScanData(parsedData);
        toast.success("XML file parsed successfully!", {
          description: `Found ${parsedData.length} host(s) in the scan results.`,
        });
      } catch (error) {
        toast.error("Failed to parse XML file", {
          description: "Please ensure the file is a valid NMAP XML file.",
        });
        setFormData({ ...formData, xmlFile: null });
        setXmlFileName("");
      }
    }
  };

  const handleRemoveFile = () => {
    setFormData({ ...formData, xmlFile: null });
    setXmlFileName("");
    setParsedScanData(null);
    // Reset file input
    const fileInput = document.getElementById("xmlFile") as HTMLInputElement;
    if (fileInput) {
      fileInput.value = "";
    }
  };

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
    const newConfiguration = {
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

  const handleDeleteClick = (config: any, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent accordion from toggling
    setConfigToDelete(config);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (configToDelete) {
      setScannedConfigurations(
        scannedConfigurations.filter((config) => config.id !== configToDelete.id)
      );
      toast.success("Configuration deleted successfully!", {
        description: `${configToDelete.fileName} has been removed.`,
      });
      setConfigToDelete(null);
      setDeleteDialogOpen(false);
    }
  };

  // Reusable function to render scan details
  const renderScanDetails = (host: any, hostIndex: number) => (
    <Card
      key={hostIndex}
      className={`mt-4 ${
        isDarkMode
          ? "bg-[#1a1a1a] border-[#262626] text-[#e5e5e5]"
          : ""
      }`}
    >
      <CardHeader>
        <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
          Host: {host.ipAddress}
        </CardTitle>
        <CardDescription className={isDarkMode ? "text-[#a3a3a3]" : ""}>
          Status: {host.hostState}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Hostnames */}
        {host.hostnames && host.hostnames.length > 0 && (
          <div>
            <Label className={isDarkMode ? "text-[#e5e5e5]" : ""}>
              <div className="flex items-center gap-2">
                <Server className="h-4 w-4" />
                Hostnames:
              </div>
            </Label>
            <div className="mt-2 space-y-1">
              {host.hostnames.map((hostname: any, idx: number) => (
                <div
                  key={idx}
                  className={`flex gap-2 text-sm ${
                    isDarkMode ? "text-[#e5e5e5]" : ""
                  }`}
                >
                  <span className="font-medium">{hostname.name}</span>
                  <Badge variant="outline" className="text-xs">
                    {hostname.type}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Open Ports */}
        {host.openPorts && host.openPorts.length > 0 && (
          <div>
            <Label className={isDarkMode ? "text-[#e5e5e5]" : ""}>
              <div className="flex items-center gap-2">
                <Network className="h-4 w-4 text-green-500" />
                Open Ports ({host.openPorts.length}):
              </div>
            </Label>
            <div className="mt-2 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow
                    className={
                      isDarkMode
                        ? "border-[#262626] hover:bg-[#262626]"
                        : ""
                    }
                  >
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Protocol
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Port ID
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      State
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Reason
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Service
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Product
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Version
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Extra Info
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {host.openPorts.map((port: any, portIdx: number) => (
                    <TableRow
                      key={portIdx}
                      className={
                        isDarkMode
                          ? "border-[#262626] hover:bg-[#262626]"
                          : ""
                      }
                    >
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.protocol}
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.portid}
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        <Badge variant="default">{port.state}</Badge>
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.reason}
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.service.name || "-"}
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.service.product || "-"}
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.service.version || "-"}
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.service.extrainfo || "-"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}

        {/* Filtered Ports */}
        {host.filteredPorts && host.filteredPorts.length > 0 && (
          <div>
            <Label className={isDarkMode ? "text-[#e5e5e5]" : ""}>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-yellow-500" />
                Filtered Ports ({host.filteredPorts.length}):
              </div>
            </Label>
            <div className="mt-2 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow
                    className={
                      isDarkMode
                        ? "border-[#262626] hover:bg-[#262626]"
                        : ""
                    }
                  >
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Protocol
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Port ID
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      State
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Reason
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {host.filteredPorts.map((port: any, portIdx: number) => (
                    <TableRow
                      key={portIdx}
                      className={
                        isDarkMode
                          ? "border-[#262626] hover:bg-[#262626]"
                          : ""
                      }
                    >
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.protocol}
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.portid}
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        <Badge variant="outline">{port.state}</Badge>
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.reason}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}

        {/* Open/Filtered Ports */}
        {host.openFilteredPorts && host.openFilteredPorts.length > 0 && (
          <div>
            <Label className={isDarkMode ? "text-[#e5e5e5]" : ""}>
              Open/Filtered Ports:
            </Label>
            <div className="mt-2 space-y-2">
              {host.openFilteredPorts.map((item: any, idx: number) => (
                <div
                  key={idx}
                  className={`p-3 rounded-md border ${
                    isDarkMode
                      ? "bg-[#1a1a1a] border-[#262626] text-[#e5e5e5]"
                      : "bg-muted/50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">
                      {item.count || 1} port(s)
                    </Badge>
                    <span className="text-sm">
                      {item.reason || "open|filtered"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Summary */}
        <div
          className={`p-4 rounded-md border ${
            isDarkMode ? "bg-[#1a1a1a] border-[#262626]" : "bg-muted/50"
          }`}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span
                className={
                  isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                }
              >
                Open Ports:
              </span>
              <span
                className={`ml-2 font-semibold ${
                  isDarkMode ? "text-[#e5e5e5]" : ""
                }`}
              >
                {host.openPorts?.length || 0}
              </span>
            </div>
            <div>
              <span
                className={
                  isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                }
              >
                Filtered Ports:
              </span>
              <span
                className={`ml-2 font-semibold ${
                  isDarkMode ? "text-[#e5e5e5]" : ""
                }`}
              >
                {host.filteredPorts?.length || 0}
              </span>
            </div>
            <div>
              <span
                className={
                  isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                }
              >
                Open/Filtered:
              </span>
              <span
                className={`ml-2 font-semibold ${
                  isDarkMode ? "text-[#e5e5e5]" : ""
                }`}
              >
                {host.openFilteredPorts?.reduce(
                  (sum: number, item: any) => sum + (item.count || 1),
                  0
                ) || 0}
              </span>
            </div>
            <div>
              <span
                className={
                  isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                }
              >
                Total Ports:
              </span>
              <span
                className={`ml-2 font-semibold ${
                  isDarkMode ? "text-[#e5e5e5]" : ""
                }`}
              >
                {(host.openPorts?.length || 0) +
                  (host.filteredPorts?.length || 0) +
                  (host.openFilteredPorts?.reduce(
                    (sum: number, item: any) => sum + (item.count || 1),
                    0
                  ) || 0)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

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
            <BreadcrumbLink asChild>
              <Link
                href={`/dashboard/${role}/projects${
                  organisationId ? `?organisationId=${organisationId}` : ""
                }`}
                className={
                  isDarkMode ? "text-[#e5e5e5] hover:text-[#f5f5f5]" : ""
                }
              >
                Projects
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link
                href={`/dashboard/${role}/projects/vulnerability?projectId=${projectId}${
                  organisationId ? `&organisationId=${organisationId}` : ""
                }`}
                className={
                  isDarkMode ? "text-[#e5e5e5] hover:text-[#f5f5f5]" : ""
                }
              >
                Vulnerability
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className={isDarkMode ? "text-[#f5f5f5]" : ""}>
              NMAP
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <Link
                href={`/dashboard/${role}/projects/vulnerability?projectId=${projectId}${
                  organisationId ? `&organisationId=${organisationId}` : ""
                }`}
              >
                <Button
                  variant="outline"
                  size="icon"
                  className={
                    isDarkMode
                      ? "border-[#262626] text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                      : ""
                  }
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <div className="min-w-0">
                <h2
                  className={`text-xl sm:text-2xl font-bold flex items-center gap-2 ${
                    isDarkMode ? "text-[#f5f5f5]" : ""
                  }`}
                >
                  <Upload className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
                  <span className="truncate">NMAP Configuration</span>
                </h2>
                <p
                  className={`mt-1 text-sm sm:text-base ${
                    isDarkMode ? "text-[#e5e5e5]" : "text-muted-foreground"
                  }`}
                >
                  Upload NMAP XML file and configure scan parameters
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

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
          <Card
            className={`${
              isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
            }`}
          >
            <CardHeader>
              <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                NMAP Scan Configuration
              </CardTitle>
              <CardDescription className={isDarkMode ? "text-[#a3a3a3]" : ""}>
                Configure your NMAP scan parameters and upload the XML file
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* File Type */}
                <div className="space-y-2">
                  <Label
                    htmlFor="fileType"
                    className={isDarkMode ? "text-[#e5e5e5]" : ""}
                  >
                    File Type *
                  </Label>
                  <Select
                    value={formData.fileType}
                    onValueChange={(value: "TCP" | "UDP") =>
                      setFormData({ ...formData, fileType: value })
                    }
                  >
                    <SelectTrigger
                      id="fileType"
                      className={
                        isDarkMode
                          ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                          : ""
                      }
                    >
                      <SelectValue placeholder="Select file type" />
                    </SelectTrigger>
                    <SelectContent
                      className={
                        isDarkMode
                          ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                          : ""
                      }
                    >
                      <SelectItem
                        value="TCP"
                        className={isDarkMode ? "hover:bg-[#262626]" : ""}
                      >
                        TCP
                      </SelectItem>
                      <SelectItem
                        value="UDP"
                        className={isDarkMode ? "hover:bg-[#262626]" : ""}
                      >
                        UDP
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* IP Subnet */}
                <div className="space-y-2">
                  <Label
                    htmlFor="ipSubnet"
                    className={isDarkMode ? "text-[#e5e5e5]" : ""}
                  >
                    IP Subnet *
                  </Label>
                  <Input
                    id="ipSubnet"
                    type="text"
                    placeholder="e.g., 192.168.1.0/24 or 10.0.0.0/16"
                    value={formData.ipSubnet}
                    onChange={(e) =>
                      setFormData({ ...formData, ipSubnet: e.target.value })
                    }
                    required
                    className={
                      isDarkMode
                        ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                        : ""
                    }
                  />
                  <p
                    className={`text-xs ${
                      isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                    }`}
                  >
                    Enter the IP subnet in CIDR notation (e.g., 192.168.1.0/24)
                  </p>
                </div>

                {/* NMAP XML File */}
                <div className="space-y-2">
                  <Label
                    htmlFor="xmlFile"
                    className={isDarkMode ? "text-[#e5e5e5]" : ""}
                  >
                    NMAP XML File *
                  </Label>
                  {!formData.xmlFile ? (
                    <div className="flex items-center gap-4">
                      <Input
                        id="xmlFile"
                        type="file"
                        accept=".xml,text/xml"
                        onChange={handleFileChange}
                        className={`cursor-pointer ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                            : ""
                        }`}
                      />
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 p-3 rounded-md border bg-muted/50">
                      <FileText
                        className={`h-5 w-5 ${
                          isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                        }`}
                      />
                      <span
                        className={`flex-1 text-sm ${
                          isDarkMode ? "text-[#e5e5e5]" : ""
                        }`}
                      >
                        {xmlFileName}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={handleRemoveFile}
                        className={`h-8 w-8 ${
                          isDarkMode
                            ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                            : ""
                        }`}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                  <p
                    className={`text-xs ${
                      isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                    }`}
                  >
                    Upload the NMAP scan results in XML format
                  </p>
                </div>

                {/* Submit Button */}
                <div className="flex flex-col sm:flex-row justify-end gap-2 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      router.push(
                        `/dashboard/${role}/projects/vulnerability?projectId=${projectId}${
                          organisationId ? `&organisationId=${organisationId}` : ""
                        }`
                      );
                    }}
                    className={`w-full sm:w-auto ${
                      isDarkMode
                        ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                        : ""
                    }`}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="dark" className="w-full sm:w-auto">
                    Submit
                  </Button>
                </div>
              </form>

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
                    {parsedScanData.map((host: any, hostIndex: number) =>
                      renderScanDetails(host, hostIndex)
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 2: Scanned Configuration */}
        <TabsContent value="scanned-config" className="mt-0">
          {scannedConfigurations.length === 0 ? (
            <Card
              className={`${
                isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
              }`}
            >
              <CardContent className="py-12 text-center">
                <History
                  className={`h-12 w-12 mx-auto mb-4 ${
                    isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                  }`}
                />
                <p
                  className={`font-medium ${
                    isDarkMode ? "text-[#e5e5e5]" : "text-muted-foreground"
                  }`}
                >
                  No scanned configurations found
                </p>
                <p
                  className={`text-sm mt-2 ${
                    isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                  }`}
                >
                  Submit a scan configuration to see it here
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              <Accordion type="single" collapsible className="w-full">
              {scannedConfigurations.map((config) => (
                <AccordionItem
                  key={config.id}
                  value={config.id}
                  className={`${
                    isDarkMode
                      ? "border-[#262626] bg-[#171717] text-[#e5e5e5] rounded-lg"
                      : "border-border bg-white rounded-lg shadow-sm"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <AccordionTrigger
                      className={`no-underline hover:no-underline flex-1 ${
                        isDarkMode
                          ? "hover:text-[#f5f5f5] text-[#e5e5e5] hover:bg-[#1a1a1a]"
                          : "hover:bg-muted/50"
                      } px-4 py-3 rounded-lg transition-colors`}
                    >
                      <div className="flex items-center justify-between w-full pr-2">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <FileText
                            className={`h-5 w-5 flex-shrink-0 ${
                              isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                            }`}
                          />
                          <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span
                                className={`font-semibold text-sm truncate ${
                                  isDarkMode ? "text-[#f5f5f5]" : "text-foreground"
                                }`}
                              >
                                {config.fileName}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 flex-wrap text-xs">
                              <Badge
                                variant="outline"
                                className="text-xs font-normal px-2 py-0.5"
                              >
                                {config.fileType}
                              </Badge>
                              <span
                                className={`${
                                  isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                                }`}
                              >
                                IP: {config.ipSubnet}
                              </span>
                              <span
                                className={`${
                                  isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                                }`}
                              >
                                {new Date(config.scannedDate).toLocaleString("en-US", {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 ml-4 flex-shrink-0">
                          <Badge
                            variant={
                              config.status === "completed" ? "default" : "secondary"
                            }
                            className="text-xs font-normal"
                          >
                            {config.status}
                          </Badge>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => handleDeleteClick(config, e)}
                      className={`h-8 w-8 mr-2 flex-shrink-0 ${
                        isDarkMode
                          ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                          : "text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <AccordionContent
                    className={`${
                      isDarkMode
                        ? "bg-[#1a1a1a] text-[#e5e5e5] border-t border-[#262626]"
                        : "bg-muted/30 border-t"
                    } px-4 pb-4 pt-4`}
                  >
                    {config.scanData && config.scanData.length > 0 ? (
                      <div className="space-y-4 mt-4">
                        {config.scanData.map((host: any, hostIndex: number) =>
                          renderScanDetails(host, hostIndex)
                        )}
                      </div>
                    ) : (
                      <div className="py-8 text-center">
                        <FileText
                          className={`h-8 w-8 mx-auto mb-2 ${
                            isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                          }`}
                        />
                        <p
                          className={`text-sm ${
                            isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                          }`}
                        >
                          No scan details available for this configuration
                        </p>
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
              </Accordion>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent
          className={
            isDarkMode
              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
              : "bg-[#f5f5f5]"
          }
        >
          <AlertDialogHeader>
            <AlertDialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
              Are you absolutely sure?
            </AlertDialogTitle>
            <AlertDialogDescription
              className={isDarkMode ? "text-[#a3a3a3]" : ""}
            >
              This action cannot be undone. This will permanently delete the
              scanned configuration{" "}
              <span
                className={`font-semibold ${
                  isDarkMode ? "text-[#e5e5e5]" : ""
                }`}
              >
                {configToDelete?.fileName}
              </span>{" "}
              and all associated scan data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                  : ""
              }
            >
              Cancel
            </AlertDialogCancel>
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

