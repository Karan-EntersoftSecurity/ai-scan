"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams, useParams } from "next/navigation";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { useDarkMode } from "@/hooks/use-dark-mode";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import {
  LayoutDashboard,
  Users,
  Settings,
  Building2,
  BarChart3,
  FileText,
  Eye,
  Edit,
  MoreVertical,
  CheckCircle,
  XCircle,
  UserPlus,
  ArrowRightLeft,
  Calendar,
} from "lucide-react";
import {
  ChecklistHeader,
  ChecklistGridView,
  ChecklistTableView,
  ChecklistFormDialog,
  BulkUpdateDialog,
  ManagementDialog,
  type TestCase,
  type ChecklistCategory,
  type ChecklistFormData,
  type BulkUpdateData,
  type ManagementFormData,
  type ManagementAction,
} from "@/components/dashboard/checklist";

function ChecklistPage() {
  const router = useRouter();
  const params = useParams();
  const role = params?.role as string;
  const searchParams = useSearchParams();
  const projectId = searchParams.get("projectId");
  const projectType = searchParams.get("projectType");
  const organisationId = searchParams.get("organisationId");
  const isDarkMode = useDarkMode();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState("owasp");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [isViewMode, setIsViewMode] = useState(false);
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingCategory, setEditingCategory] = useState<
    | "owasp"
    | "wasc"
    | "mapt"
    | "scr"
    | "wspt"
    | "static-analysis"
    | "dynamic-analysis"
    | null
  >(null);
  const [formData, setFormData] = useState({
    name: "",
    status: "applicable" as "not tested" | "applicable" | "not display NA",
    passFail: "not vulnerable" as
      | "not vulnerable"
      | "vulnerable"
      | "Informational"
      | "observational",
    description: "",
    pocs: null as File | null,
    toolName: "",
    smartContractFile: "",
    // Dynamic Analysis fields
    smartContract: "",
    functionName: "",
    accessSpecifier: "",
    result: "positive" as
      | "positive"
      | "negative"
      | "informational"
      | "not applicable",
    additionalModifiers: "",
    inputParameters: "",
    secure: "yes" as "yes" | "no",
    functionCode: "",
    observation: "",
    location: "",
    remediation: "",
    reference: "",
    reentrancy: "not applicable" as
      | "vulnerable"
      | "not vulnerable"
      | "not applicable",
    accessControl: "not applicable" as
      | "vulnerable"
      | "not vulnerable"
      | "not applicable",
    arithmetic: "not applicable" as
      | "vulnerable"
      | "not vulnerable"
      | "not applicable",
    businessLogic: "not applicable" as
      | "vulnerable"
      | "not vulnerable"
      | "not applicable",
    denialOfService: "not applicable" as
      | "vulnerable"
      | "not vulnerable"
      | "not applicable",
    timeManipulation: "not applicable" as
      | "vulnerable"
      | "not vulnerable"
      | "not applicable",
  });
  const [pocPreview, setPocPreview] = useState<string | null>(null);

  // State for test cases
  const [owaspTestCases, setOwaspTestCases] = useState<TestCase[]>([
    {
      id: "1",
      name: "Broken Access Control",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "2",
      name: "Cryptographic Failures",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "3",
      name: "Injection",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "4",
      name: "Insecure Design",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "5",
      name: "Security Misconfiguration",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "6",
      name: "Vulnerable and Outdated Components",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "7",
      name: "Identification and Authentication Failures",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "8",
      name: "Software and Data Integrity Failures",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "9",
      name: "Security Logging and Monitoring Failures",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "10",
      name: "Server Side Request Forgery",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "11",
      name: "Abuse of Functionality",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
  ]);

  const [wascTestCases, setWascTestCases] = useState<TestCase[]>([
    {
      id: "1",
      name: "Brute Force",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "2",
      name: "Buffer Overflow",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "3",
      name: "Content Spoofing",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "4",
      name: "Credential/Session Prediction",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "5",
      name: "Cross-site Scripting",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "6",
      name: "Cross-Site Request Forgery",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "7",
      name: "Denial of Service",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "8",
      name: "Fingerprinting",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "9",
      name: "Format String",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
  ]);

  // MAPT Test Cases
  const [maptTestCases, setMaptTestCases] = useState<TestCase[]>([
    {
      id: "1",
      name: "Password Complexity",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "2",
      name: "Failed Login Attempts",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "3",
      name: "Forgot Password Implementation",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "4",
      name: "Reusing old password for new password",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "5",
      name: "Log Analysis",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "6",
      name: "Shared Preferences Analysis",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "7",
      name: "SQLite Database Analysis",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "8",
      name: "Session Management",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "9",
      name: "Authorization Checks",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "10",
      name: "Input Sanitization",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "11",
      name: "Components Protection Checks",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "12",
      name: "SQL Injection",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "13",
      name: "Cross Site Scripting",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "14",
      name: "HTTP Method Manipulation",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "15",
      name: "Sensitive information through exceptions and errors",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "16",
      name: "Information Disclosure through Response Headers",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "17",
      name: "Directory Traversal",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "18",
      name: "Insecure Direct Object Reference",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "19",
      name: "Transport Layer Protection",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
    {
      id: "20",
      name: "SSL/TLS Version Based Exploit Check",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "Alice",
      updatedBy: "Alice",
    },
  ]);

  // SCR Test Cases
  const [scrTestCases, setScrTestCases] = useState<TestCase[]>([
    {
      id: "1",
      name: "Input Validation",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "2",
      name: "Output Encoding",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "3",
      name: "Authentication and Password Management",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "4",
      name: "Session Management",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "5",
      name: "Access Control",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "6",
      name: "Cryptographic Practices",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "7",
      name: "Error Handling and Logging",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "8",
      name: "Data Protection",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "9",
      name: "Communication Security",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "10",
      name: "System Configuration",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "11",
      name: "Database Security",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "12",
      name: "File Management",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "13",
      name: "Memory Management",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
  ]);

  // WSPT Test Cases
  const [wsptTestCases, setWsptTestCases] = useState<TestCase[]>([
    {
      id: "1",
      name: "HTTP Method Manipulation",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "2",
      name: "HTTPS Bypass",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "3",
      name: "SQL Injection",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "4",
      name: "Cross Site Scripting",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "5",
      name: "Broken Object Level Authorization",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "6",
      name: "Broken Access Control",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "7",
      name: "Sensitive Information Leakage",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "8",
      name: "Path Traversal Attack",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "9",
      name: "Errors and Exceptions",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "10",
      name: "JSON Fuzzing",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "11",
      name: "Invalid Types",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "12",
      name: "X Path Injection",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "13",
      name: "Improper Input Length Validation",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "14",
      name: "TLS Healthmap",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "15",
      name: "TLS 1.0 Enabled",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "16",
      name: "TLS Weak Signatures",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "17",
      name: "Bruteforce Attack at Login",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "18",
      name: "XML Related Issues",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "19",
      name: "Server Side information Disclosure",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
    {
      id: "20",
      name: "Weak Password Policy",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      createdBy: "John",
      updatedBy: "Alice",
    },
  ]);

  // Smart Contract Audit Test Cases
  const [staticAnalysisTestCases, setStaticAnalysisTestCases] = useState<
    TestCase[]
  >([]);
  const [dynamicAnalysisTestCases, setDynamicAnalysisTestCases] = useState<
    TestCase[]
  >([]);

  // State for bulk selection and update
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [bulkUpdateDialogOpen, setBulkUpdateDialogOpen] = useState(false);
  const [bulkUpdateData, setBulkUpdateData] = useState<{
    status: "not tested" | "applicable" | "not display NA";
    passFail:
      | "not vulnerable"
      | "vulnerable"
      | "Informational"
      | "observational";
  }>({
    status: "applicable",
    passFail: "not vulnerable",
  });

  // Check if user is admin (not client or developer)
  const isAdmin = role !== "client" && role !== "developer";

  // State for management actions
  const [managementDialogOpen, setManagementDialogOpen] = useState(false);
  const [managementAction, setManagementAction] = useState<
    "assign" | "transfer" | "reject" | "extend" | null
  >(null);
  const [managementTestCase, setManagementTestCase] = useState<{
    testCase: TestCase;
    category: string;
  } | null>(null);
  const [managementFormData, setManagementFormData] = useState({
    assignTo: "",
    transferTo: "",
    rejectionReason: "",
    extendedDate: "",
  });

  // Sample users list for assignment/transfer
  const availableUsers = [
    "John Doe",
    "Alice Smith",
    "Bob Johnson",
    "Emma Wilson",
    "Michael Brown",
  ];

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    const userRole = localStorage.getItem("userRole");

    if (
      auth !== "true" ||
      !userRole ||
      (userRole !== "superadmin" &&
        userRole !== "client" &&
        userRole !== "tester" &&
        userRole !== "developer")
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

    // Developer role has restricted access - only Dashboard, Projects, and Settings
    if (role === "developer") {
      baseItems.push({
        icon: FileText,
        label: "Projects",
        href: `/dashboard/${role}/projects`,
      });
      baseItems.push({
        icon: Settings,
        label: "Settings",
        href: `/dashboard/${role}/settings`,
      });
      return baseItems;
    }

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

  const handleAddClick = (
    category:
      | "owasp"
      | "wasc"
      | "mapt"
      | "scr"
      | "wspt"
      | "static-analysis"
      | "dynamic-analysis"
  ) => {
    setIsViewMode(false);
    setEditingId(null);
    setEditingCategory(category);
    setFormData({
      name: "",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      pocs: null,
      toolName: "",
      smartContractFile: "",
      smartContract: "",
      functionName: "",
      accessSpecifier: "",
      result: "positive",
      additionalModifiers: "",
      inputParameters: "",
      secure: "yes",
      functionCode: "",
      observation: "",
      location: "",
      remediation: "",
      reference: "",
      reentrancy: "not applicable",
      accessControl: "not applicable",
      arithmetic: "not applicable",
      businessLogic: "not applicable",
      denialOfService: "not applicable",
      timeManipulation: "not applicable",
    });
    setPocPreview(null);
    setDialogOpen(true);
  };

  const [viewingTestCase, setViewingTestCase] = useState<TestCase | null>(null);

  const handleViewClick = (
    testCase: TestCase,
    category:
      | "owasp"
      | "wasc"
      | "mapt"
      | "scr"
      | "wspt"
      | "static-analysis"
      | "dynamic-analysis"
  ) => {
    setIsViewMode(true);
    setEditingId(testCase.id);
    setEditingCategory(category);
    setViewingTestCase(testCase);
    setFormData({
      name: testCase.name,
      status: testCase.status,
      passFail: testCase.passFail,
      description: testCase.description,
      pocs: typeof testCase.pocs === "string" ? null : testCase.pocs || null,
      toolName: testCase.toolName || "",
      smartContractFile: testCase.smartContractFile || "",
      smartContract: testCase.smartContract || "",
      functionName: testCase.functionName || "",
      accessSpecifier: testCase.accessSpecifier || "",
      result: testCase.result || "positive",
      additionalModifiers: testCase.additionalModifiers || "",
      inputParameters: testCase.inputParameters || "",
      secure: testCase.secure || "yes",
      functionCode: testCase.functionCode || "",
      observation: testCase.observation || "",
      location: testCase.location || "",
      remediation: testCase.remediation || "",
      reference: testCase.reference || "",
      reentrancy: testCase.reentrancy || "not applicable",
      accessControl: testCase.accessControl || "not applicable",
      arithmetic: testCase.arithmetic || "not applicable",
      businessLogic: testCase.businessLogic || "not applicable",
      denialOfService: testCase.denialOfService || "not applicable",
      timeManipulation: testCase.timeManipulation || "not applicable",
    });
    setPocPreview(typeof testCase.pocs === "string" ? testCase.pocs : null);
    setDialogOpen(true);
  };

  const handleEditClick = (
    testCase: TestCase,
    category:
      | "owasp"
      | "wasc"
      | "mapt"
      | "scr"
      | "wspt"
      | "static-analysis"
      | "dynamic-analysis"
  ) => {
    setIsViewMode(false);
    setEditingId(testCase.id);
    setEditingCategory(category);
    setFormData({
      name: testCase.name,
      status: testCase.status,
      passFail: testCase.passFail,
      description: testCase.description,
      pocs: typeof testCase.pocs === "string" ? null : testCase.pocs || null,
      toolName: testCase.toolName || "",
      smartContractFile: testCase.smartContractFile || "",
      smartContract: testCase.smartContract || "",
      functionName: testCase.functionName || "",
      accessSpecifier: testCase.accessSpecifier || "",
      result: testCase.result || "positive",
      additionalModifiers: testCase.additionalModifiers || "",
      inputParameters: testCase.inputParameters || "",
      secure: testCase.secure || "yes",
      functionCode: testCase.functionCode || "",
      observation: testCase.observation || "",
      location: testCase.location || "",
      remediation: testCase.remediation || "",
      reference: testCase.reference || "",
      reentrancy: testCase.reentrancy || "not applicable",
      accessControl: testCase.accessControl || "not applicable",
      arithmetic: testCase.arithmetic || "not applicable",
      businessLogic: testCase.businessLogic || "not applicable",
      denialOfService: testCase.denialOfService || "not applicable",
      timeManipulation: testCase.timeManipulation || "not applicable",
    });
    setPocPreview(typeof testCase.pocs === "string" ? testCase.pocs : null);
    setDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent submission in view mode
    if (isViewMode) return;

    if (!editingCategory) return;

    if (editingId) {
      // Update existing test case
      const existingCase =
        editingCategory === "owasp"
          ? owaspTestCases.find((tc) => tc.id === editingId)
          : editingCategory === "wasc"
          ? wascTestCases.find((tc) => tc.id === editingId)
          : editingCategory === "mapt"
          ? maptTestCases.find((tc) => tc.id === editingId)
          : editingCategory === "scr"
          ? scrTestCases.find((tc) => tc.id === editingId)
          : editingCategory === "wspt"
          ? wsptTestCases.find((tc) => tc.id === editingId)
          : editingCategory === "static-analysis"
          ? staticAnalysisTestCases.find((tc) => tc.id === editingId)
          : dynamicAnalysisTestCases.find((tc) => tc.id === editingId);

      const updatedTestCase: TestCase = {
        id: editingId,
        name:
          editingCategory === "static-analysis"
            ? formData.toolName
            : editingCategory === "dynamic-analysis"
            ? formData.functionName
            : formData.name,
        status: formData.status,
        passFail: formData.passFail,
        description: formData.description,
        pocs: formData.pocs || existingCase?.pocs || null,
        createdBy: existingCase?.createdBy || "",
        updatedBy: existingCase?.updatedBy || "",
        toolName:
          editingCategory === "static-analysis" ? formData.toolName : undefined,
        smartContractFile:
          editingCategory === "static-analysis"
            ? formData.smartContractFile
            : undefined,
        smartContract:
          editingCategory === "dynamic-analysis"
            ? formData.smartContract
            : undefined,
        functionName:
          editingCategory === "dynamic-analysis"
            ? formData.functionName
            : undefined,
        accessSpecifier:
          editingCategory === "dynamic-analysis"
            ? formData.accessSpecifier
            : undefined,
        result:
          editingCategory === "dynamic-analysis" ? formData.result : undefined,
        additionalModifiers:
          editingCategory === "dynamic-analysis"
            ? formData.additionalModifiers
            : undefined,
        inputParameters:
          editingCategory === "dynamic-analysis"
            ? formData.inputParameters
            : undefined,
        secure:
          editingCategory === "dynamic-analysis" ? formData.secure : undefined,
        functionCode:
          editingCategory === "dynamic-analysis"
            ? formData.functionCode
            : undefined,
        observation:
          editingCategory === "dynamic-analysis"
            ? formData.observation
            : undefined,
        location:
          editingCategory === "dynamic-analysis"
            ? formData.location
            : undefined,
        remediation:
          editingCategory === "dynamic-analysis"
            ? formData.remediation
            : undefined,
        reference:
          editingCategory === "dynamic-analysis"
            ? formData.reference
            : undefined,
        reentrancy:
          editingCategory === "dynamic-analysis"
            ? formData.reentrancy
            : undefined,
        accessControl:
          editingCategory === "dynamic-analysis"
            ? formData.accessControl
            : undefined,
        arithmetic:
          editingCategory === "dynamic-analysis"
            ? formData.arithmetic
            : undefined,
        businessLogic:
          editingCategory === "dynamic-analysis"
            ? formData.businessLogic
            : undefined,
        denialOfService:
          editingCategory === "dynamic-analysis"
            ? formData.denialOfService
            : undefined,
        timeManipulation:
          editingCategory === "dynamic-analysis"
            ? formData.timeManipulation
            : undefined,
      };

      if (editingCategory === "owasp") {
        setOwaspTestCases(
          owaspTestCases.map((tc) =>
            tc.id === editingId ? updatedTestCase : tc
          )
        );
      } else if (editingCategory === "wasc") {
        setWascTestCases(
          wascTestCases.map((tc) =>
            tc.id === editingId ? updatedTestCase : tc
          )
        );
      } else if (editingCategory === "mapt") {
        setMaptTestCases(
          maptTestCases.map((tc) =>
            tc.id === editingId ? updatedTestCase : tc
          )
        );
      } else if (editingCategory === "scr") {
        setScrTestCases(
          scrTestCases.map((tc) => (tc.id === editingId ? updatedTestCase : tc))
        );
      } else if (editingCategory === "wspt") {
        setWsptTestCases(
          wsptTestCases.map((tc) =>
            tc.id === editingId ? updatedTestCase : tc
          )
        );
      } else if (editingCategory === "static-analysis") {
        setStaticAnalysisTestCases(
          staticAnalysisTestCases.map((tc) =>
            tc.id === editingId ? updatedTestCase : tc
          )
        );
      } else if (editingCategory === "dynamic-analysis") {
        setDynamicAnalysisTestCases(
          dynamicAnalysisTestCases.map((tc) =>
            tc.id === editingId ? updatedTestCase : tc
          )
        );
      }
      toast.success("Test case updated successfully!");
    } else {
      // Add new test case
      const newTestCase: TestCase = {
        id: Date.now().toString(),
        name:
          editingCategory === "static-analysis"
            ? formData.toolName
            : editingCategory === "dynamic-analysis"
            ? formData.functionName
            : formData.name,
        status: formData.status,
        passFail: formData.passFail,
        description: formData.description,
        pocs: formData.pocs || null,
        createdBy: editingCategory === "mapt" ? "Alice" : "John",
        updatedBy: "Alice",
        toolName:
          editingCategory === "static-analysis" ? formData.toolName : undefined,
        smartContractFile:
          editingCategory === "static-analysis"
            ? formData.smartContractFile
            : undefined,
        smartContract:
          editingCategory === "dynamic-analysis"
            ? formData.smartContract
            : undefined,
        functionName:
          editingCategory === "dynamic-analysis"
            ? formData.functionName
            : undefined,
        accessSpecifier:
          editingCategory === "dynamic-analysis"
            ? formData.accessSpecifier
            : undefined,
        result:
          editingCategory === "dynamic-analysis" ? formData.result : undefined,
        additionalModifiers:
          editingCategory === "dynamic-analysis"
            ? formData.additionalModifiers
            : undefined,
        inputParameters:
          editingCategory === "dynamic-analysis"
            ? formData.inputParameters
            : undefined,
        secure:
          editingCategory === "dynamic-analysis" ? formData.secure : undefined,
        functionCode:
          editingCategory === "dynamic-analysis"
            ? formData.functionCode
            : undefined,
        observation:
          editingCategory === "dynamic-analysis"
            ? formData.observation
            : undefined,
        location:
          editingCategory === "dynamic-analysis"
            ? formData.location
            : undefined,
        remediation:
          editingCategory === "dynamic-analysis"
            ? formData.remediation
            : undefined,
        reference:
          editingCategory === "dynamic-analysis"
            ? formData.reference
            : undefined,
        reentrancy:
          editingCategory === "dynamic-analysis"
            ? formData.reentrancy
            : undefined,
        accessControl:
          editingCategory === "dynamic-analysis"
            ? formData.accessControl
            : undefined,
        arithmetic:
          editingCategory === "dynamic-analysis"
            ? formData.arithmetic
            : undefined,
        businessLogic:
          editingCategory === "dynamic-analysis"
            ? formData.businessLogic
            : undefined,
        denialOfService:
          editingCategory === "dynamic-analysis"
            ? formData.denialOfService
            : undefined,
        timeManipulation:
          editingCategory === "dynamic-analysis"
            ? formData.timeManipulation
            : undefined,
      };

      if (editingCategory === "owasp") {
        setOwaspTestCases([...owaspTestCases, newTestCase]);
      } else if (editingCategory === "wasc") {
        setWascTestCases([...wascTestCases, newTestCase]);
      } else if (editingCategory === "mapt") {
        setMaptTestCases([...maptTestCases, newTestCase]);
      } else if (editingCategory === "scr") {
        setScrTestCases([...scrTestCases, newTestCase]);
      } else if (editingCategory === "wspt") {
        setWsptTestCases([...wsptTestCases, newTestCase]);
      } else if (editingCategory === "static-analysis") {
        setStaticAnalysisTestCases([...staticAnalysisTestCases, newTestCase]);
      } else if (editingCategory === "dynamic-analysis") {
        setDynamicAnalysisTestCases([...dynamicAnalysisTestCases, newTestCase]);
      }
      toast.success("Test case added successfully!");
    }

    setDialogOpen(false);
    setFormData({
      name: "",
      status: "applicable",
      passFail: "not vulnerable",
      description: "",
      pocs: null,
      toolName: "",
      smartContractFile: "",
      smartContract: "",
      functionName: "",
      accessSpecifier: "",
      result: "positive",
      additionalModifiers: "",
      inputParameters: "",
      secure: "yes",
      functionCode: "",
      observation: "",
      location: "",
      remediation: "",
      reference: "",
      reentrancy: "not applicable",
      accessControl: "not applicable",
      arithmetic: "not applicable",
      businessLogic: "not applicable",
      denialOfService: "not applicable",
      timeManipulation: "not applicable",
    });
    setPocPreview(null);
    setEditingId(null);
    setEditingCategory(null);
  };

  const handleDialogClose = (open: boolean) => {
    if (!open) {
      setIsViewMode(false);
      setViewingTestCase(null);
    }
    setDialogOpen(open);
    if (!open) {
      setFormData({
        name: "",
        status: "applicable",
        passFail: "not vulnerable",
        description: "",
        pocs: null,
        toolName: "",
        smartContractFile: "",
        smartContract: "",
        functionName: "",
        accessSpecifier: "",
        result: "positive",
        additionalModifiers: "",
        inputParameters: "",
        secure: "yes",
        functionCode: "",
        observation: "",
        location: "",
        remediation: "",
        reference: "",
        reentrancy: "not applicable",
        accessControl: "not applicable",
        arithmetic: "not applicable",
        businessLogic: "not applicable",
        denialOfService: "not applicable",
        timeManipulation: "not applicable",
      });
      setPocPreview(null);
      setEditingId(null);
      setEditingCategory(null);
    }
  };

  // Bulk selection handlers
  const getItemKey = (category: string, id: string): string => {
    return `${category}:${id}`;
  };

  const toggleItemSelection = (category: string, id: string) => {
    const key = getItemKey(category, id);
    setSelectedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(key)) {
        newSet.delete(key);
      } else {
        newSet.add(key);
      }
      return newSet;
    });
  };

  const toggleSelectAll = (category: string, items: TestCase[]) => {
    const allSelected = items.every((item) =>
      selectedItems.has(getItemKey(category, item.id))
    );

    setSelectedItems((prev) => {
      const newSet = new Set(prev);
      if (allSelected) {
        // Deselect all items in this category
        items.forEach((item) => {
          newSet.delete(getItemKey(category, item.id));
        });
      } else {
        // Select all items in this category
        items.forEach((item) => {
          newSet.add(getItemKey(category, item.id));
        });
      }
      return newSet;
    });
  };

  const isItemSelected = (category: string, id: string): boolean => {
    return selectedItems.has(getItemKey(category, id));
  };

  const isAllSelected = (category: string, items: TestCase[]): boolean => {
    if (items.length === 0) return false;
    return items.every((item) =>
      selectedItems.has(getItemKey(category, item.id))
    );
  };

  // Bulk update handler
  const handleBulkUpdate = () => {
    if (selectedItems.size === 0) {
      toast.error("Please select at least one item to update");
      return;
    }

    // Update all selected items
    selectedItems.forEach((key) => {
      const [category, id] = key.split(":");

      if (category === "owasp") {
        setOwaspTestCases((prev) =>
          prev.map((tc) =>
            tc.id === id
              ? {
                  ...tc,
                  status: bulkUpdateData.status,
                  passFail: bulkUpdateData.passFail,
                }
              : tc
          )
        );
      } else if (category === "wasc") {
        setWascTestCases((prev) =>
          prev.map((tc) =>
            tc.id === id
              ? {
                  ...tc,
                  status: bulkUpdateData.status,
                  passFail: bulkUpdateData.passFail,
                }
              : tc
          )
        );
      } else if (category === "mapt") {
        setMaptTestCases((prev) =>
          prev.map((tc) =>
            tc.id === id
              ? {
                  ...tc,
                  status: bulkUpdateData.status,
                  passFail: bulkUpdateData.passFail,
                }
              : tc
          )
        );
      } else if (category === "scr") {
        setScrTestCases((prev) =>
          prev.map((tc) =>
            tc.id === id
              ? {
                  ...tc,
                  status: bulkUpdateData.status,
                  passFail: bulkUpdateData.passFail,
                }
              : tc
          )
        );
      } else if (category === "wspt") {
        setWsptTestCases((prev) =>
          prev.map((tc) =>
            tc.id === id
              ? {
                  ...tc,
                  status: bulkUpdateData.status,
                  passFail: bulkUpdateData.passFail,
                }
              : tc
          )
        );
      } else if (category === "static-analysis") {
        setStaticAnalysisTestCases((prev) =>
          prev.map((tc) =>
            tc.id === id
              ? {
                  ...tc,
                  status: bulkUpdateData.status,
                  passFail: bulkUpdateData.passFail,
                }
              : tc
          )
        );
      } else if (category === "dynamic-analysis") {
        setDynamicAnalysisTestCases((prev) =>
          prev.map((tc) =>
            tc.id === id
              ? {
                  ...tc,
                  status: bulkUpdateData.status,
                  passFail: bulkUpdateData.passFail,
                }
              : tc
          )
        );
      }
    });

    toast.success(`Successfully updated ${selectedItems.size} item(s)!`);
    setSelectedItems(new Set());
    setBulkUpdateDialogOpen(false);
    setBulkUpdateData({
      status: "applicable",
      passFail: "not vulnerable",
    });
  };

  // Handler for marking as tested/not tested
  const handleMarkAsTested = (
    testCase: TestCase,
    category:
      | "owasp"
      | "wasc"
      | "mapt"
      | "scr"
      | "wspt"
      | "static-analysis"
      | "dynamic-analysis"
  ) => {
    const updatedTestCase: TestCase = {
      ...testCase,
      status: testCase.status === "not tested" ? "applicable" : "not tested",
    };

    // Update the test case in the appropriate state
    if (category === "owasp") {
      setOwaspTestCases((prev) =>
        prev.map((tc) => (tc.id === testCase.id ? updatedTestCase : tc))
      );
    } else if (category === "wasc") {
      setWascTestCases((prev) =>
        prev.map((tc) => (tc.id === testCase.id ? updatedTestCase : tc))
      );
    } else if (category === "mapt") {
      setMaptTestCases((prev) =>
        prev.map((tc) => (tc.id === testCase.id ? updatedTestCase : tc))
      );
    } else if (category === "scr") {
      setScrTestCases((prev) =>
        prev.map((tc) => (tc.id === testCase.id ? updatedTestCase : tc))
      );
    } else if (category === "wspt") {
      setWsptTestCases((prev) =>
        prev.map((tc) => (tc.id === testCase.id ? updatedTestCase : tc))
      );
    } else if (category === "static-analysis") {
      setStaticAnalysisTestCases((prev) =>
        prev.map((tc) => (tc.id === testCase.id ? updatedTestCase : tc))
      );
    } else if (category === "dynamic-analysis") {
      setDynamicAnalysisTestCases((prev) =>
        prev.map((tc) => (tc.id === testCase.id ? updatedTestCase : tc))
      );
    }

    toast.success(
      updatedTestCase.status === "applicable"
        ? "Marked as tested"
        : "Marked as not tested"
    );
  };

  // Management action handlers
  const handleManagementAction = (
    action: "assign" | "transfer" | "reject" | "extend",
    testCase: TestCase,
    category: string
  ) => {
    // Testers can only assign, not transfer, reject, or extend
    if (role === "tester" && action !== "assign") {
      toast.error("You don't have permission to perform this action");
      return;
    }

    setManagementAction(action);
    setManagementTestCase({ testCase, category });
    setManagementFormData({
      assignTo: testCase.assignedTo || "",
      transferTo: testCase.transferredTo || "",
      rejectionReason: testCase.rejectionReason || "",
      extendedDate: testCase.extendedDate || "",
    });
    setManagementDialogOpen(true);
  };

  const handleManagementSubmit = () => {
    if (!managementTestCase) return;

    const { testCase, category } = managementTestCase;
    const updatedTestCase: TestCase = { ...testCase };

    switch (managementAction) {
      case "assign":
        if (!managementFormData.assignTo) {
          toast.error("Please select a user to assign");
          return;
        }
        updatedTestCase.assignedTo = managementFormData.assignTo;
        toast.success(`Checklist assigned to ${managementFormData.assignTo}`);
        break;

      case "transfer":
        if (!managementFormData.transferTo) {
          toast.error("Please select a user to transfer to");
          return;
        }
        updatedTestCase.transferredTo = managementFormData.transferTo;
        updatedTestCase.assignedTo = managementFormData.transferTo;
        toast.success(
          `Checklist transferred to ${managementFormData.transferTo}`
        );
        break;

      case "reject":
        if (!managementFormData.rejectionReason.trim()) {
          toast.error("Please provide a rejection reason");
          return;
        }
        updatedTestCase.rejected = true;
        updatedTestCase.rejectionReason = managementFormData.rejectionReason;
        toast.success("Checklist rejected");
        break;

      case "extend":
        if (!managementFormData.extendedDate) {
          toast.error("Please select an extended date");
          return;
        }
        if (!updatedTestCase.originalDueDate) {
          updatedTestCase.originalDueDate = new Date()
            .toISOString()
            .split("T")[0];
        }
        updatedTestCase.extendedDate = managementFormData.extendedDate;
        toast.success(
          `Checklist extended to ${managementFormData.extendedDate}`
        );
        break;
    }

    // Update the test case in the appropriate state
    if (category === "owasp") {
      setOwaspTestCases((prev) =>
        prev.map((tc) => (tc.id === testCase.id ? updatedTestCase : tc))
      );
    } else if (category === "wasc") {
      setWascTestCases((prev) =>
        prev.map((tc) => (tc.id === testCase.id ? updatedTestCase : tc))
      );
    } else if (category === "mapt") {
      setMaptTestCases((prev) =>
        prev.map((tc) => (tc.id === testCase.id ? updatedTestCase : tc))
      );
    } else if (category === "scr") {
      setScrTestCases((prev) =>
        prev.map((tc) => (tc.id === testCase.id ? updatedTestCase : tc))
      );
    } else if (category === "wspt") {
      setWsptTestCases((prev) =>
        prev.map((tc) => (tc.id === testCase.id ? updatedTestCase : tc))
      );
    } else if (category === "static-analysis") {
      setStaticAnalysisTestCases((prev) =>
        prev.map((tc) => (tc.id === testCase.id ? updatedTestCase : tc))
      );
    } else if (category === "dynamic-analysis") {
      setDynamicAnalysisTestCases((prev) =>
        prev.map((tc) => (tc.id === testCase.id ? updatedTestCase : tc))
      );
    }

    setManagementDialogOpen(false);
    setManagementAction(null);
    setManagementTestCase(null);
    setManagementFormData({
      assignTo: "",
      transferTo: "",
      rejectionReason: "",
      extendedDate: "",
    });
  };

  // Render grid view with professional cards - now using component
  const renderGridView = (
    testCases: TestCase[],
    category: ChecklistCategory
  ) => {
    return (
      <ChecklistGridView
        testCases={testCases}
        category={category}
        role={role}
        isDarkMode={isDarkMode}
        isAdmin={isAdmin}
        isItemSelected={isItemSelected}
        onItemSelectionToggle={toggleItemSelection}
        onViewClick={handleViewClick}
        onEditClick={handleEditClick}
        onManagementAction={handleManagementAction}
        onMarkAsTested={handleMarkAsTested}
      />
    );
  };

  // Legacy renderGridView function removed - using component above
  const _renderGridView = (
    testCases: TestCase[],
    category:
      | "owasp"
      | "wasc"
      | "mapt"
      | "scr"
      | "wspt"
      | "static-analysis"
      | "dynamic-analysis"
  ) => {
    const getStatusColor = (status: string) => {
      if (isDarkMode) {
        return "bg-[#262626] text-[#e5e5e5]";
      }
      return "bg-gray-100 text-gray-700";
    };

    const getPassFailColor = (passFail: string) => {
      if (isDarkMode) {
        return "bg-[#262626] text-[#e5e5e5]";
      }
      return "bg-gray-100 text-gray-700";
    };

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {testCases.map((testCase, index) => (
          <Card
            key={testCase.id}
            className={`${
              isDarkMode
                ? "bg-[#171717] border-[#262626] text-[#e5e5e5] hover:border-[#404040] transition-colors"
                : "bg-white border-gray-200 hover:border-gray-300 transition-colors shadow-sm hover:shadow-md"
            }`}
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  {isAdmin && (
                    <Checkbox
                      checked={isItemSelected(category, testCase.id)}
                      onCheckedChange={() =>
                        toggleItemSelection(category, testCase.id)
                      }
                      aria-label={`Select ${testCase.name}`}
                      className="mt-1 shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded ${
                          isDarkMode
                            ? "bg-[#262626] text-[#a3a3a3]"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        #{index + 1}
                      </span>
                      {testCase.status === "applicable" ? (
                        <div
                          className={`flex items-center justify-center w-5 h-5 rounded-full ${
                            isDarkMode
                              ? "bg-[#262626] text-[#e5e5e5] border border-[#404040]"
                              : "bg-gray-100 text-gray-600 border border-gray-300"
                          }`}
                        >
                          <CheckCircle className="h-3 w-3" />
                        </div>
                      ) : testCase.status === "not tested" ? (
                        <div
                          className={`flex items-center justify-center w-5 h-5 rounded-full ${
                            isDarkMode
                              ? "bg-[#262626] text-[#e5e5e5] border border-[#404040]"
                              : "bg-gray-100 text-gray-600 border border-gray-300"
                          }`}
                        >
                          <XCircle className="h-3 w-3" />
                        </div>
                      ) : null}
                    </div>
                    <h3
                      className={`font-semibold text-base leading-tight ${
                        isDarkMode ? "text-[#f5f5f5]" : "text-gray-900"
                      }`}
                    >
                      {testCase.name}
                    </h3>
                  </div>
                </div>
              </div>

              {testCase.description && (
                <p
                  className={`text-sm mb-3 line-clamp-2 ${
                    isDarkMode ? "text-[#a3a3a3]" : "text-gray-600"
                  }`}
                >
                  {testCase.description}
                </p>
              )}

              <div className="flex flex-wrap gap-2 mb-3">
                <Badge
                  className={`text-xs font-medium ${getStatusColor(
                    testCase.status
                  )}`}
                >
                  {testCase.status.replace(/-/g, " ")}
                </Badge>
                <Badge
                  className={`text-xs font-medium ${getPassFailColor(
                    testCase.passFail
                  )}`}
                >
                  {testCase.passFail}
                </Badge>
              </div>

              <div className="space-y-2 pt-3">
                {role !== "client" && (
                  <>
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={
                          isDarkMode ? "text-[#a3a3a3]" : "text-gray-500"
                        }
                      >
                        Created By:
                      </span>
                      <span
                        className={`font-medium ${
                          isDarkMode ? "text-[#e5e5e5]" : "text-gray-700"
                        }`}
                      >
                        {testCase.createdBy}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={
                          isDarkMode ? "text-[#a3a3a3]" : "text-gray-500"
                        }
                      >
                        Updated By:
                      </span>
                      <span
                        className={`font-medium ${
                          isDarkMode ? "text-[#e5e5e5]" : "text-gray-700"
                        }`}
                      >
                        {testCase.updatedBy}
                      </span>
                    </div>
                  </>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 mt-4 pt-3">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleViewClick(testCase, category)}
                  className={`h-8 w-8 ${
                    isDarkMode
                      ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <Eye className="h-4 w-4" />
                </Button>
                {role !== "client" && role !== "developer" && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEditClick(testCase, category)}
                      className={`h-8 w-8 ${
                        isDarkMode
                          ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                          : "hover:bg-gray-100"
                      }`}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className={`h-8 w-8 ${
                            isDarkMode
                              ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                              : "hover:bg-gray-100"
                          }`}
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className={
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                            : "bg-white"
                        }
                      >
                        <DropdownMenuItem
                          onClick={() =>
                            handleManagementAction("assign", testCase, category)
                          }
                          className={
                            isDarkMode
                              ? "hover:bg-[#262626] focus:bg-[#262626]"
                              : "hover:bg-neutral-100"
                          }
                        >
                          <UserPlus className="mr-2 h-4 w-4" />
                          Assign
                        </DropdownMenuItem>
                        {role === "tester" && (
                          <DropdownMenuItem
                            onClick={() =>
                              handleMarkAsTested(testCase, category)
                            }
                            className={
                              isDarkMode
                                ? "hover:bg-[#262626] focus:bg-[#262626]"
                                : "hover:bg-neutral-100"
                            }
                          >
                            <CheckCircle className="mr-2 h-4 w-4" />
                            {testCase.status === "not tested"
                              ? "Mark as Tested"
                              : "Mark as Not Tested"}
                          </DropdownMenuItem>
                        )}
                        {role !== "tester" && (
                          <>
                            <DropdownMenuItem
                              onClick={() =>
                                handleManagementAction(
                                  "transfer",
                                  testCase,
                                  category
                                )
                              }
                              className={
                                isDarkMode
                                  ? "hover:bg-[#262626] focus:bg-[#262626]"
                                  : "hover:bg-neutral-100"
                              }
                            >
                              <ArrowRightLeft className="mr-2 h-4 w-4" />
                              Transfer
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() =>
                                handleManagementAction(
                                  "reject",
                                  testCase,
                                  category
                                )
                              }
                              className={
                                isDarkMode
                                  ? "hover:bg-[#262626] focus:bg-[#262626] text-red-500"
                                  : "text-red-500 hover:bg-neutral-100"
                              }
                            >
                              <XCircle className="mr-2 h-4 w-4" />
                              Reject
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() =>
                                handleManagementAction(
                                  "extend",
                                  testCase,
                                  category
                                )
                              }
                              className={
                                isDarkMode
                                  ? "hover:bg-[#262626] focus:bg-[#262626]"
                                  : "hover:bg-neutral-100"
                              }
                            >
                              <Calendar className="mr-2 h-4 w-4" />
                              Extend
                            </DropdownMenuItem>
                          </>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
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

  const getAddButtonLabel = () => {
    if (projectType === "smart contract audit") {
      return activeTab === "static-analysis"
        ? "Upload Scanner Result"
        : "Add Manual Analysis";
    }
    return "Add Checklist";
  };

  const handleAddButtonClick = () => {
    if (projectType === "WAPT") {
      handleAddClick(activeTab as "owasp" | "wasc");
    } else if (projectType === "MAPT") {
      handleAddClick("mapt");
    } else if (projectType === "SCR") {
      handleAddClick("scr");
    } else if (projectType === "WSPT") {
      handleAddClick("wspt");
    } else if (projectType === "smart contract audit") {
      handleAddClick(activeTab as "static-analysis" | "dynamic-analysis");
    }
  };

  return (
    <DashboardLayout menuItems={menuItems}>
      <ChecklistHeader
        role={role}
        projectId={projectId}
        projectType={projectType}
        organisationId={organisationId}
        isDarkMode={isDarkMode}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        selectedItemsCount={selectedItems.size}
        onBulkUpdateClick={() => setBulkUpdateDialogOpen(true)}
        onAddClick={() => {
          if (
            (projectType === "WAPT" ||
              projectType === "MAPT" ||
              projectType === "SCR" ||
              projectType === "WSPT" ||
              projectType === "smart contract audit") &&
            role !== "client" &&
            role !== "developer"
          ) {
            handleAddButtonClick();
          }
        }}
        isAdmin={isAdmin}
      />

      {/* Show test cases for WAPT, MAPT, and smart contract audit project types */}
      {projectType === "WAPT" ? (
        <Tabs
          defaultValue="owasp"
          className="w-full"
          onValueChange={setActiveTab}
        >
          <TabsList
            className={`mb-4 ${
              isDarkMode ? "bg-[#171717] border-[#262626]" : ""
            }`}
          >
            <TabsTrigger
              value="owasp"
              className={`flex items-center gap-2 ${
                isDarkMode
                  ? "data-[state=active]:bg-[#262626] data-[state=active]:text-[#f5f5f5] text-[#a3a3a3]"
                  : ""
              }`}
            >
              OWASP
            </TabsTrigger>
            <TabsTrigger
              value="wasc"
              className={`flex items-center gap-2 ${
                isDarkMode
                  ? "data-[state=active]:bg-[#262626] data-[state=active]:text-[#f5f5f5] text-[#a3a3a3]"
                  : ""
              }`}
            >
              WASC
            </TabsTrigger>
          </TabsList>

          {/* OWASP Tab Content */}
          <TabsContent value="owasp" className="mt-0">
            {viewMode === "grid" ? (
              renderGridView(owaspTestCases, "owasp")
            ) : (
              <ChecklistTableView
                testCases={owaspTestCases}
                category="owasp"
                role={role}
                isDarkMode={isDarkMode}
                isAdmin={isAdmin}
                isItemSelected={isItemSelected}
                isAllSelected={isAllSelected}
                onItemSelectionToggle={toggleItemSelection}
                onSelectAllToggle={toggleSelectAll}
                onViewClick={handleViewClick}
                onEditClick={handleEditClick}
                onManagementAction={handleManagementAction}
                onMarkAsTested={handleMarkAsTested}
              />
            )}
          </TabsContent>

          {/* WASC Tab Content */}
          <TabsContent value="wasc" className="mt-0">
            {viewMode === "grid" ? (
              renderGridView(wascTestCases, "wasc")
            ) : (
              <ChecklistTableView
                testCases={wascTestCases}
                category="wasc"
                role={role}
                isDarkMode={isDarkMode}
                isAdmin={isAdmin}
                isItemSelected={isItemSelected}
                isAllSelected={isAllSelected}
                onItemSelectionToggle={toggleItemSelection}
                onSelectAllToggle={toggleSelectAll}
                onViewClick={handleViewClick}
                onEditClick={handleEditClick}
                onManagementAction={handleManagementAction}
                onMarkAsTested={handleMarkAsTested}
              />
            )}
          </TabsContent>
        </Tabs>
      ) : projectType === "MAPT" ? (
        viewMode === "grid" ? (
          renderGridView(maptTestCases, "mapt")
        ) : (
          <ChecklistTableView
            testCases={maptTestCases}
            category="mapt"
            role={role}
            isDarkMode={isDarkMode}
            isAdmin={isAdmin}
            isItemSelected={isItemSelected}
            isAllSelected={isAllSelected}
            onItemSelectionToggle={toggleItemSelection}
            onSelectAllToggle={toggleSelectAll}
            onViewClick={handleViewClick}
            onEditClick={handleEditClick}
            onManagementAction={handleManagementAction}
            onMarkAsTested={handleMarkAsTested}
          />
        )
      ) : projectType === "SCR" ? (
        viewMode === "grid" ? (
          renderGridView(scrTestCases, "scr")
        ) : (
          <ChecklistTableView
            testCases={scrTestCases}
            category="scr"
            role={role}
            isDarkMode={isDarkMode}
            isAdmin={isAdmin}
            isItemSelected={isItemSelected}
            isAllSelected={isAllSelected}
            onItemSelectionToggle={toggleItemSelection}
            onSelectAllToggle={toggleSelectAll}
            onViewClick={handleViewClick}
            onEditClick={handleEditClick}
            onManagementAction={handleManagementAction}
            onMarkAsTested={handleMarkAsTested}
          />
        )
      ) : projectType === "WSPT" ? (
        viewMode === "grid" ? (
          renderGridView(wsptTestCases, "wspt")
        ) : (
          <ChecklistTableView
            testCases={wsptTestCases}
            category="wspt"
            role={role}
            isDarkMode={isDarkMode}
            isAdmin={isAdmin}
            isItemSelected={isItemSelected}
            isAllSelected={isAllSelected}
            onItemSelectionToggle={toggleItemSelection}
            onSelectAllToggle={toggleSelectAll}
            onViewClick={handleViewClick}
            onEditClick={handleEditClick}
            onManagementAction={handleManagementAction}
            onMarkAsTested={handleMarkAsTested}
          />
        )
      ) : projectType === "smart contract audit" ? (
        <Tabs
          defaultValue="static-analysis"
          className="w-full"
          onValueChange={setActiveTab}
        >
          <TabsList
            className={`mb-4 ${
              isDarkMode ? "bg-[#171717] border-[#262626]" : ""
            }`}
          >
            <TabsTrigger
              value="static-analysis"
              className={`flex items-center gap-2 ${
                isDarkMode
                  ? "data-[state=active]:bg-[#262626] data-[state=active]:text-[#f5f5f5] text-[#a3a3a3]"
                  : ""
              }`}
            >
              Static Analysis
            </TabsTrigger>
            <TabsTrigger
              value="dynamic-analysis"
              className={`flex items-center gap-2 ${
                isDarkMode
                  ? "data-[state=active]:bg-[#262626] data-[state=active]:text-[#f5f5f5] text-[#a3a3a3]"
                  : ""
              }`}
            >
              Dynamic Analysis
            </TabsTrigger>
          </TabsList>

          {/* Static Analysis Tab Content */}
          <TabsContent value="static-analysis" className="mt-0">
            {viewMode === "grid" ? (
              renderGridView(staticAnalysisTestCases, "static-analysis")
            ) : (
              <ChecklistTableView
                testCases={staticAnalysisTestCases}
                category="static-analysis"
                role={role}
                isDarkMode={isDarkMode}
                isAdmin={isAdmin}
                isItemSelected={isItemSelected}
                isAllSelected={isAllSelected}
                onItemSelectionToggle={toggleItemSelection}
                onSelectAllToggle={toggleSelectAll}
                onViewClick={handleViewClick}
                onEditClick={handleEditClick}
                onManagementAction={handleManagementAction}
                onMarkAsTested={handleMarkAsTested}
                nameColumnLabel="Tool Name"
                emptyMessage='No scanner results yet. Click "Upload Scanner Result" to add one.'
                getName={(testCase: TestCase) =>
                  testCase.toolName || testCase.name
                }
              />
            )}
          </TabsContent>

          {/* Dynamic Analysis Tab Content */}
          <TabsContent value="dynamic-analysis" className="mt-0">
            {viewMode === "grid" ? (
              renderGridView(dynamicAnalysisTestCases, "dynamic-analysis")
            ) : (
              <ChecklistTableView
                testCases={dynamicAnalysisTestCases}
                category="dynamic-analysis"
                role={role}
                isDarkMode={isDarkMode}
                isAdmin={isAdmin}
                isItemSelected={isItemSelected}
                isAllSelected={isAllSelected}
                onItemSelectionToggle={toggleItemSelection}
                onSelectAllToggle={toggleSelectAll}
                onViewClick={handleViewClick}
                onEditClick={handleEditClick}
                onManagementAction={handleManagementAction}
                onMarkAsTested={handleMarkAsTested}
                nameColumnLabel="Function Name"
                emptyMessage='No manual analysis yet. Click "Add Manual Analysis" to add one.'
                getName={(testCase: TestCase) =>
                  testCase.functionName || testCase.name
                }
              />
            )}
          </TabsContent>
        </Tabs>
      ) : (
        <Card
          className={
            isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
          }
        >
          <CardContent className="py-12 text-center">
            <FileText
              className={`h-12 w-12 mx-auto mb-4 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <p
              className={`font-medium ${
                isDarkMode ? "text-[#e5e5e5]" : "text-muted-foreground"
              }`}
            >
              Test cases for {projectType || "this project type"} will be added
              soon
            </p>
            <p
              className={`text-sm mt-2 ${
                isDarkMode ? "text-[#737373]" : "text-muted-foreground"
              }`}
            >
              Check back later for test cases specific to this project type.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Add/Edit Checklist Dialog */}
      <ChecklistFormDialog
        open={dialogOpen}
        onOpenChange={handleDialogClose}
        isDarkMode={isDarkMode}
        isViewMode={isViewMode}
        editingId={editingId}
        editingCategory={editingCategory}
        formData={formData}
        onFormDataChange={setFormData}
        pocPreview={pocPreview}
        onPocPreviewChange={setPocPreview}
        viewingTestCase={viewingTestCase}
        onSubmit={handleSubmit}
      />

      {/* Bulk Update Dialog */}
      <BulkUpdateDialog
        open={bulkUpdateDialogOpen}
        onOpenChange={setBulkUpdateDialogOpen}
        bulkUpdateData={bulkUpdateData}
        onBulkUpdateDataChange={setBulkUpdateData}
        selectedItemsCount={selectedItems.size}
        isDarkMode={isDarkMode}
        onConfirm={handleBulkUpdate}
      />

      {/* Management Action Dialog */}
      <ManagementDialog
        open={managementDialogOpen}
        onOpenChange={setManagementDialogOpen}
        action={managementAction}
        formData={managementFormData}
        onFormDataChange={setManagementFormData}
        availableUsers={availableUsers}
        isDarkMode={isDarkMode}
        onConfirm={handleManagementSubmit}
        onCancel={() => {
          setManagementDialogOpen(false);
          setManagementAction(null);
          setManagementTestCase(null);
          setManagementFormData({
            assignTo: "",
            transferTo: "",
            rejectionReason: "",
            extendedDate: "",
          });
        }}
      />
    </DashboardLayout>
  );
}

function ChecklistPageWrapper() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          Loading...
        </div>
      }
    >
      <ChecklistPage />
    </Suspense>
  );
}

export default ChecklistPageWrapper;
