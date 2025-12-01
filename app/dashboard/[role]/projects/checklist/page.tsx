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
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import {
  LayoutDashboard,
  Users,
  Settings,
  Building2,
  BarChart3,
  ArrowLeft,
  FileText,
  Plus,
  Edit,
  Eye,
  X,
  Info,
  CheckCircle,
  File,
  Building,
} from "lucide-react";
import Link from "next/link";

interface TestCase {
  id: string;
  name: string;
  status: "not tested" | "applicable" | "not display NA";
  passFail: "not vulnerable" | "vulnerable" | "Informational" | "observational";
  description: string;
  pocs?: File | string | null;
  createdBy: string;
  updatedBy: string;
  toolName?: string;
  smartContractFile?: string;
  // Dynamic Analysis fields
  smartContract?: string;
  functionName?: string;
  accessSpecifier?: string;
  result?: "positive" | "negative" | "informational" | "not applicable";
  additionalModifiers?: string;
  inputParameters?: string;
  secure?: "yes" | "no";
  functionCode?: string;
  observation?: string;
  location?: string;
  remediation?: string;
  reference?: string;
  reentrancy?: "vulnerable" | "not vulnerable" | "not applicable";
  accessControl?: "vulnerable" | "not vulnerable" | "not applicable";
  arithmetic?: "vulnerable" | "not vulnerable" | "not applicable";
  businessLogic?: "vulnerable" | "not vulnerable" | "not applicable";
  denialOfService?: "vulnerable" | "not vulnerable" | "not applicable";
  timeManipulation?: "vulnerable" | "not vulnerable" | "not applicable";
}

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

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    const userRole = localStorage.getItem("userRole");

    if (
      auth !== "true" ||
      !userRole ||
      (userRole !== "superadmin" && userRole !== "client")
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
      {
        icon: Users,
        label: "Users",
        href: `/dashboard/${role}/users`,
      },
    ];

    if (role === "client") {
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

    baseItems.push(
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
              Checklist
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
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
                  className={`text-2xl font-bold flex items-center gap-2 ${
                    isDarkMode ? "text-[#f5f5f5]" : ""
                  }`}
                >
                  <FileText className="h-6 w-6" />
                  Checklist
                </h2>
                {projectType && (
                  <p
                    className={`mt-1 truncate ${
                      isDarkMode ? "text-[#e5e5e5]" : "text-muted-foreground"
                    }`}
                  >
                    Test Cases for {projectType}
                  </p>
                )}
              </div>
            </div>
          </div>
          {(projectType === "WAPT" ||
            projectType === "MAPT" ||
            projectType === "SCR" ||
            projectType === "WSPT" ||
            projectType === "smart contract audit") &&
            role !== "client" && (
              <Button
                variant="dark"
                onClick={() => {
                  if (projectType === "WAPT") {
                    handleAddClick(activeTab as "owasp" | "wasc");
                  } else if (projectType === "MAPT") {
                    handleAddClick("mapt");
                  } else if (projectType === "SCR") {
                    handleAddClick("scr");
                  } else if (projectType === "WSPT") {
                    handleAddClick("wspt");
                  } else if (projectType === "smart contract audit") {
                    handleAddClick(
                      activeTab as "static-analysis" | "dynamic-analysis"
                    );
                  }
                }}
              >
                <Plus className="mr-2 h-4 w-4" />
                {projectType === "smart contract audit"
                  ? activeTab === "static-analysis"
                    ? "Upload Scanner Result"
                    : "Add Manual Analysis"
                  : "Add Checklist"}
              </Button>
            )}
        </div>
      </div>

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
            <div
              className={`rounded-lg border ${
                isDarkMode
                  ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                  : "bg-white"
              }`}
            >
              <Table>
                <TableHeader>
                  <TableRow
                    className={
                      isDarkMode
                        ? "border-[#262626] hover:bg-[#262626]"
                        : "hover:bg-muted/50"
                    }
                  >
                    <TableHead
                      className={`w-[50px] ${
                        isDarkMode ? "text-[#f5f5f5]" : ""
                      }`}
                    >
                      #
                    </TableHead>
                    <TableHead
                      className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                    >
                      Test Case Name
                    </TableHead>
                    {role === "client" ? (
                      <>
                        <TableHead
                          className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                        >
                          Status
                        </TableHead>
                        <TableHead
                          className={`w-[100px] ${
                            isDarkMode ? "text-[#f5f5f5]" : ""
                          }`}
                        >
                          Action
                        </TableHead>
                      </>
                    ) : (
                      <>
                        <TableHead
                          className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                        >
                          Created By
                        </TableHead>
                        <TableHead
                          className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                        >
                          Updated By
                        </TableHead>
                        <TableHead
                          className={`w-[100px] ${
                            isDarkMode ? "text-[#f5f5f5]" : ""
                          }`}
                        >
                          Actions
                        </TableHead>
                      </>
                    )}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {owaspTestCases.map((testCase, index) => (
                    <TableRow
                      key={testCase.id}
                      className={
                        isDarkMode
                          ? "border-[#262626] hover:bg-[#262626]"
                          : "hover:bg-muted/50"
                      }
                    >
                      <TableCell
                        className={`font-medium ${
                          isDarkMode ? "text-[#e5e5e5]" : ""
                        }`}
                      >
                        {index + 1}
                      </TableCell>
                      <TableCell
                        className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                      >
                        {testCase.name}
                      </TableCell>
                      {role === "client" ? (
                        <>
                          <TableCell
                            className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                          >
                            <span className="capitalize">
                              {testCase.status}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleViewClick(testCase, "owasp")}
                              className={
                                isDarkMode
                                  ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                                  : ""
                              }
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </>
                      ) : (
                        <>
                          <TableCell
                            className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                          >
                            {testCase.createdBy}
                          </TableCell>
                          <TableCell
                            className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                          >
                            {testCase.updatedBy}
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEditClick(testCase, "owasp")}
                              className={
                                isDarkMode
                                  ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                                  : ""
                              }
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </>
                      )}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* WASC Tab Content */}
          <TabsContent value="wasc" className="mt-0">
            <div
              className={`rounded-lg border ${
                isDarkMode
                  ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                  : "bg-white"
              }`}
            >
              <Table>
                <TableHeader>
                  <TableRow
                    className={
                      isDarkMode
                        ? "border-[#262626] hover:bg-[#262626]"
                        : "hover:bg-muted/50"
                    }
                  >
                    <TableHead
                      className={`w-[50px] ${
                        isDarkMode ? "text-[#f5f5f5]" : ""
                      }`}
                    >
                      #
                    </TableHead>
                    <TableHead
                      className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                    >
                      Test Case Name
                    </TableHead>
                    {role === "client" ? (
                      <>
                        <TableHead
                          className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                        >
                          Status
                        </TableHead>
                        <TableHead
                          className={`w-[100px] ${
                            isDarkMode ? "text-[#f5f5f5]" : ""
                          }`}
                        >
                          Action
                        </TableHead>
                      </>
                    ) : (
                      <>
                        <TableHead
                          className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                        >
                          Created By
                        </TableHead>
                        <TableHead
                          className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                        >
                          Updated By
                        </TableHead>
                        <TableHead
                          className={`w-[100px] ${
                            isDarkMode ? "text-[#f5f5f5]" : ""
                          }`}
                        >
                          Actions
                        </TableHead>
                      </>
                    )}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {wascTestCases.map((testCase, index) => (
                    <TableRow
                      key={testCase.id}
                      className={
                        isDarkMode
                          ? "border-[#262626] hover:bg-[#262626]"
                          : "hover:bg-muted/50"
                      }
                    >
                      <TableCell
                        className={`font-medium ${
                          isDarkMode ? "text-[#e5e5e5]" : ""
                        }`}
                      >
                        {index + 1}
                      </TableCell>
                      <TableCell
                        className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                      >
                        {testCase.name}
                      </TableCell>
                      {role === "client" ? (
                        <>
                          <TableCell
                            className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                          >
                            <span className="capitalize">
                              {testCase.status}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleViewClick(testCase, "wasc")}
                              className={
                                isDarkMode
                                  ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                                  : ""
                              }
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </>
                      ) : (
                        <>
                          <TableCell
                            className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                          >
                            {testCase.createdBy}
                          </TableCell>
                          <TableCell
                            className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                          >
                            {testCase.updatedBy}
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEditClick(testCase, "wasc")}
                              className={
                                isDarkMode
                                  ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                                  : ""
                              }
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </>
                      )}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      ) : projectType === "MAPT" ? (
        <div
          className={`rounded-lg border ${
            isDarkMode
              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
              : "bg-white"
          }`}
        >
          <Table>
            <TableHeader>
              <TableRow
                className={
                  isDarkMode
                    ? "border-[#262626] hover:bg-[#262626]"
                    : "hover:bg-muted/50"
                }
              >
                <TableHead
                  className={`w-[50px] ${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                >
                  #
                </TableHead>
                <TableHead className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}>
                  Test Case Name
                </TableHead>
                {role === "client" ? (
                  <>
                    <TableHead
                      className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                    >
                      Status
                    </TableHead>
                    <TableHead
                      className={`w-[100px] ${
                        isDarkMode ? "text-[#f5f5f5]" : ""
                      }`}
                    >
                      Action
                    </TableHead>
                  </>
                ) : (
                  <>
                    <TableHead
                      className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                    >
                      Created By
                    </TableHead>
                    <TableHead
                      className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                    >
                      Updated By
                    </TableHead>
                    <TableHead
                      className={`w-[100px] ${
                        isDarkMode ? "text-[#f5f5f5]" : ""
                      }`}
                    >
                      Actions
                    </TableHead>
                  </>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {maptTestCases.map((testCase, index) => (
                <TableRow
                  key={testCase.id}
                  className={
                    isDarkMode
                      ? "border-[#262626] hover:bg-[#262626]"
                      : "hover:bg-muted/50"
                  }
                >
                  <TableCell
                    className={`font-medium ${
                      isDarkMode ? "text-[#e5e5e5]" : ""
                    }`}
                  >
                    {index + 1}
                  </TableCell>
                  <TableCell
                    className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                  >
                    {testCase.name}
                  </TableCell>
                  {role === "client" ? (
                    <>
                      <TableCell
                        className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                      >
                        <span className="capitalize">{testCase.status}</span>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleViewClick(testCase, "mapt")}
                          className={
                            isDarkMode
                              ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                              : ""
                          }
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </>
                  ) : (
                    <>
                      <TableCell
                        className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                      >
                        {testCase.createdBy}
                      </TableCell>
                      <TableCell
                        className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                      >
                        {testCase.updatedBy}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditClick(testCase, "mapt")}
                          className={
                            isDarkMode
                              ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                              : ""
                          }
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : projectType === "SCR" ? (
        <div
          className={`rounded-lg border ${
            isDarkMode
              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
              : "bg-white"
          }`}
        >
          <Table>
            <TableHeader>
              <TableRow
                className={
                  isDarkMode
                    ? "border-[#262626] hover:bg-[#262626]"
                    : "hover:bg-muted/50"
                }
              >
                <TableHead
                  className={`w-[50px] ${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                >
                  #
                </TableHead>
                <TableHead className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}>
                  Test Case Name
                </TableHead>
                {role === "client" ? (
                  <>
                    <TableHead
                      className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                    >
                      Status
                    </TableHead>
                    <TableHead
                      className={`w-[100px] ${
                        isDarkMode ? "text-[#f5f5f5]" : ""
                      }`}
                    >
                      Action
                    </TableHead>
                  </>
                ) : (
                  <>
                    <TableHead
                      className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                    >
                      Created By
                    </TableHead>
                    <TableHead
                      className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                    >
                      Updated By
                    </TableHead>
                    <TableHead
                      className={`w-[100px] ${
                        isDarkMode ? "text-[#f5f5f5]" : ""
                      }`}
                    >
                      Actions
                    </TableHead>
                  </>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {scrTestCases.map((testCase, index) => (
                <TableRow
                  key={testCase.id}
                  className={
                    isDarkMode
                      ? "border-[#262626] hover:bg-[#262626]"
                      : "hover:bg-muted/50"
                  }
                >
                  <TableCell
                    className={`font-medium ${
                      isDarkMode ? "text-[#e5e5e5]" : ""
                    }`}
                  >
                    {index + 1}
                  </TableCell>
                  <TableCell
                    className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                  >
                    {testCase.name}
                  </TableCell>
                  {role === "client" ? (
                    <>
                      <TableCell
                        className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                      >
                        <span className="capitalize">{testCase.status}</span>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleViewClick(testCase, "scr")}
                          className={
                            isDarkMode
                              ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                              : ""
                          }
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </>
                  ) : (
                    <>
                      <TableCell
                        className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                      >
                        {testCase.createdBy}
                      </TableCell>
                      <TableCell
                        className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                      >
                        {testCase.updatedBy}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditClick(testCase, "scr")}
                          className={
                            isDarkMode
                              ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                              : ""
                          }
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : projectType === "WSPT" ? (
        <div
          className={`rounded-lg border ${
            isDarkMode
              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
              : "bg-white"
          }`}
        >
          <Table>
            <TableHeader>
              <TableRow
                className={
                  isDarkMode
                    ? "border-[#262626] hover:bg-[#262626]"
                    : "hover:bg-muted/50"
                }
              >
                <TableHead
                  className={`w-[50px] ${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                >
                  #
                </TableHead>
                <TableHead className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}>
                  Test Case Name
                </TableHead>
                {role === "client" ? (
                  <>
                    <TableHead
                      className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                    >
                      Status
                    </TableHead>
                    <TableHead
                      className={`w-[100px] ${
                        isDarkMode ? "text-[#f5f5f5]" : ""
                      }`}
                    >
                      Action
                    </TableHead>
                  </>
                ) : (
                  <>
                    <TableHead
                      className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                    >
                      Created By
                    </TableHead>
                    <TableHead
                      className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                    >
                      Updated By
                    </TableHead>
                    <TableHead
                      className={`w-[100px] ${
                        isDarkMode ? "text-[#f5f5f5]" : ""
                      }`}
                    >
                      Actions
                    </TableHead>
                  </>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {wsptTestCases.map((testCase, index) => (
                <TableRow
                  key={testCase.id}
                  className={
                    isDarkMode
                      ? "border-[#262626] hover:bg-[#262626]"
                      : "hover:bg-muted/50"
                  }
                >
                  <TableCell
                    className={`font-medium ${
                      isDarkMode ? "text-[#e5e5e5]" : ""
                    }`}
                  >
                    {index + 1}
                  </TableCell>
                  <TableCell
                    className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                  >
                    {testCase.name}
                  </TableCell>
                  {role === "client" ? (
                    <>
                      <TableCell
                        className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                      >
                        <span className="capitalize">{testCase.status}</span>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleViewClick(testCase, "wspt")}
                          className={
                            isDarkMode
                              ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                              : ""
                          }
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </>
                  ) : (
                    <>
                      <TableCell
                        className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                      >
                        {testCase.createdBy}
                      </TableCell>
                      <TableCell
                        className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                      >
                        {testCase.updatedBy}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditClick(testCase, "wspt")}
                          className={
                            isDarkMode
                              ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                              : ""
                          }
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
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
            <div
              className={`rounded-lg border ${
                isDarkMode
                  ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                  : "bg-white"
              }`}
            >
              <Table>
                <TableHeader>
                  <TableRow
                    className={
                      isDarkMode
                        ? "border-[#262626] hover:bg-[#262626]"
                        : "hover:bg-muted/50"
                    }
                  >
                    <TableHead
                      className={`w-[50px] ${
                        isDarkMode ? "text-[#f5f5f5]" : ""
                      }`}
                    >
                      #
                    </TableHead>
                    <TableHead
                      className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                    >
                      Tool Name
                    </TableHead>
                    {role === "client" ? (
                      <>
                        <TableHead
                          className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                        >
                          Status
                        </TableHead>
                        <TableHead
                          className={`w-[100px] ${
                            isDarkMode ? "text-[#f5f5f5]" : ""
                          }`}
                        >
                          Action
                        </TableHead>
                      </>
                    ) : (
                      <>
                        <TableHead
                          className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                        >
                          Created By
                        </TableHead>
                        <TableHead
                          className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                        >
                          Updated By
                        </TableHead>
                        <TableHead
                          className={`w-[100px] ${
                            isDarkMode ? "text-[#f5f5f5]" : ""
                          }`}
                        >
                          Actions
                        </TableHead>
                      </>
                    )}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {staticAnalysisTestCases.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={role === "client" ? 4 : 5}
                        className={`text-center py-8 ${
                          isDarkMode
                            ? "text-[#737373]"
                            : "text-muted-foreground"
                        }`}
                      >
                        No scanner results yet. Click "Upload Scanner Result" to
                        add one.
                      </TableCell>
                    </TableRow>
                  ) : (
                    staticAnalysisTestCases.map((testCase, index) => (
                      <TableRow
                        key={testCase.id}
                        className={
                          isDarkMode
                            ? "border-[#262626] hover:bg-[#262626]"
                            : "hover:bg-muted/50"
                        }
                      >
                        <TableCell
                          className={`font-medium ${
                            isDarkMode ? "text-[#e5e5e5]" : ""
                          }`}
                        >
                          {index + 1}
                        </TableCell>
                        <TableCell
                          className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                        >
                          {testCase.toolName || testCase.name}
                        </TableCell>
                        {role === "client" ? (
                          <>
                            <TableCell
                              className={`${
                                isDarkMode ? "text-[#e5e5e5]" : ""
                              }`}
                            >
                              <span className="capitalize">
                                {testCase.status}
                              </span>
                            </TableCell>
                            <TableCell>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  handleViewClick(testCase, "static-analysis")
                                }
                                className={
                                  isDarkMode
                                    ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                                    : ""
                                }
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </>
                        ) : (
                          <>
                            <TableCell
                              className={`${
                                isDarkMode ? "text-[#e5e5e5]" : ""
                              }`}
                            >
                              {testCase.createdBy}
                            </TableCell>
                            <TableCell
                              className={`${
                                isDarkMode ? "text-[#e5e5e5]" : ""
                              }`}
                            >
                              {testCase.updatedBy}
                            </TableCell>
                            <TableCell>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  handleEditClick(testCase, "static-analysis")
                                }
                                className={
                                  isDarkMode
                                    ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                                    : ""
                                }
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </>
                        )}
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Dynamic Analysis Tab Content */}
          <TabsContent value="dynamic-analysis" className="mt-0">
            <div
              className={`rounded-lg border ${
                isDarkMode
                  ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                  : "bg-white"
              }`}
            >
              <Table>
                <TableHeader>
                  <TableRow
                    className={
                      isDarkMode
                        ? "border-[#262626] hover:bg-[#262626]"
                        : "hover:bg-muted/50"
                    }
                  >
                    <TableHead
                      className={`w-[50px] ${
                        isDarkMode ? "text-[#f5f5f5]" : ""
                      }`}
                    >
                      #
                    </TableHead>
                    <TableHead
                      className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                    >
                      Function Name
                    </TableHead>
                    {role === "client" ? (
                      <>
                        <TableHead
                          className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                        >
                          Status
                        </TableHead>
                        <TableHead
                          className={`w-[100px] ${
                            isDarkMode ? "text-[#f5f5f5]" : ""
                          }`}
                        >
                          Action
                        </TableHead>
                      </>
                    ) : (
                      <>
                        <TableHead
                          className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                        >
                          Created By
                        </TableHead>
                        <TableHead
                          className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                        >
                          Updated By
                        </TableHead>
                        <TableHead
                          className={`w-[100px] ${
                            isDarkMode ? "text-[#f5f5f5]" : ""
                          }`}
                        >
                          Actions
                        </TableHead>
                      </>
                    )}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dynamicAnalysisTestCases.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={role === "client" ? 4 : 5}
                        className={`text-center py-8 ${
                          isDarkMode
                            ? "text-[#737373]"
                            : "text-muted-foreground"
                        }`}
                      >
                        No manual analysis yet. Click "Add Manual Analysis" to
                        add one.
                      </TableCell>
                    </TableRow>
                  ) : (
                    dynamicAnalysisTestCases.map((testCase, index) => (
                      <TableRow
                        key={testCase.id}
                        className={
                          isDarkMode
                            ? "border-[#262626] hover:bg-[#262626]"
                            : "hover:bg-muted/50"
                        }
                      >
                        <TableCell
                          className={`font-medium ${
                            isDarkMode ? "text-[#e5e5e5]" : ""
                          }`}
                        >
                          {index + 1}
                        </TableCell>
                        <TableCell
                          className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                        >
                          {testCase.functionName || testCase.name}
                        </TableCell>
                        {role === "client" ? (
                          <>
                            <TableCell
                              className={`${
                                isDarkMode ? "text-[#e5e5e5]" : ""
                              }`}
                            >
                              <span className="capitalize">
                                {testCase.status}
                              </span>
                            </TableCell>
                            <TableCell>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  handleViewClick(testCase, "dynamic-analysis")
                                }
                                className={
                                  isDarkMode
                                    ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                                    : ""
                                }
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </>
                        ) : (
                          <>
                            <TableCell
                              className={`${
                                isDarkMode ? "text-[#e5e5e5]" : ""
                              }`}
                            >
                              {testCase.createdBy}
                            </TableCell>
                            <TableCell
                              className={`${
                                isDarkMode ? "text-[#e5e5e5]" : ""
                              }`}
                            >
                              {testCase.updatedBy}
                            </TableCell>
                            <TableCell>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  handleEditClick(testCase, "dynamic-analysis")
                                }
                                className={
                                  isDarkMode
                                    ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                                    : ""
                                }
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </>
                        )}
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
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
      <Dialog open={dialogOpen} onOpenChange={handleDialogClose}>
        <DialogContent
          className={`sm:max-w-[800px] flex flex-col max-h-[90vh] ${
            isDarkMode
              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
              : "bg-[#f5f5f5]"
          }`}
        >
          {isViewMode && viewingTestCase ? (
            <>
              {/* View Mode - Card Based Layout */}
              <DialogHeader className="shrink-0 pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <DialogTitle
                      className={`text-2xl font-bold mb-1 ${
                        isDarkMode ? "text-[#f5f5f5]" : ""
                      }`}
                    >
                      Checklist Details
                    </DialogTitle>
                    <DialogDescription
                      className={isDarkMode ? "text-[#a3a3a3]" : ""}
                    >
                      Complete information about the checklist item
                    </DialogDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDialogClose(false)}
                    className={
                      isDarkMode ? "text-[#a3a3a3] hover:bg-[#262626]" : ""
                    }
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </DialogHeader>
              <div className="flex-1 overflow-y-auto pr-2 pb-4 space-y-4 max-h-[70vh]">
                {/* Test Case Overview Card */}
                <div
                  className={`rounded-lg border p-4 ${
                    isDarkMode
                      ? "bg-white border-gray-200"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-2 rounded-lg ${
                        isDarkMode ? "bg-gray-100" : "bg-gray-100"
                      }`}
                    >
                      <FileText
                        className={`h-6 w-6 ${
                          isDarkMode ? "text-gray-700" : "text-gray-700"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <h3
                        className={`text-lg font-bold mb-2 ${
                          isDarkMode ? "text-gray-900" : "text-gray-900"
                        }`}
                      >
                        {viewingTestCase.toolName ||
                          viewingTestCase.functionName ||
                          viewingTestCase.name}
                      </h3>
                      <p
                        className={`text-sm mb-3 ${
                          isDarkMode ? "text-gray-600" : "text-gray-600"
                        }`}
                      >
                        Test Case ID: {viewingTestCase.id}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium capitalize ${
                            viewingTestCase.status === "applicable"
                              ? "bg-green-100 text-green-800"
                              : viewingTestCase.status === "not tested"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {viewingTestCase.status}
                        </span>
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            viewingTestCase.passFail === "not vulnerable"
                              ? "bg-green-100 text-green-800"
                              : viewingTestCase.passFail === "vulnerable"
                              ? "bg-red-100 text-red-800"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {viewingTestCase.passFail}
                        </span>
                        {viewingTestCase.result && (
                          <span className="px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800 capitalize">
                            {viewingTestCase.result}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description Card */}
                <div
                  className={`rounded-lg border p-4 ${
                    isDarkMode
                      ? "bg-white border-gray-200"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-2 rounded-lg ${
                        isDarkMode ? "bg-gray-100" : "bg-gray-100"
                      }`}
                    >
                      <Info
                        className={`h-6 w-6 ${
                          isDarkMode ? "text-gray-700" : "text-gray-700"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <h3
                        className={`font-bold mb-2 ${
                          isDarkMode ? "text-gray-900" : "text-gray-900"
                        }`}
                      >
                        Description
                      </h3>
                      <p
                        className={`text-sm ${
                          isDarkMode ? "text-gray-700" : "text-gray-700"
                        }`}
                      >
                        {viewingTestCase.description || "NA"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Additional Details Card */}
                <div
                  className={`rounded-lg border p-4 ${
                    isDarkMode
                      ? "bg-white border-gray-200"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-2 rounded-lg ${
                        isDarkMode ? "bg-gray-100" : "bg-gray-100"
                      }`}
                    >
                      <Building
                        className={`h-6 w-6 ${
                          isDarkMode ? "text-gray-700" : "text-gray-700"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <h3
                        className={`font-bold mb-3 ${
                          isDarkMode ? "text-gray-900" : "text-gray-900"
                        }`}
                      >
                        Additional Information
                      </h3>
                      <div className="space-y-2">
                        {viewingTestCase.createdBy && (
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-gray-900"></div>
                            <span
                              className={`text-sm ${
                                isDarkMode ? "text-gray-700" : "text-gray-700"
                              }`}
                            >
                              Created By:{" "}
                              <span className="font-medium">
                                {viewingTestCase.createdBy}
                              </span>
                            </span>
                          </div>
                        )}
                        {viewingTestCase.updatedBy && (
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-gray-900"></div>
                            <span
                              className={`text-sm ${
                                isDarkMode ? "text-gray-700" : "text-gray-700"
                              }`}
                            >
                              Updated By:{" "}
                              <span className="font-medium">
                                {viewingTestCase.updatedBy}
                              </span>
                            </span>
                          </div>
                        )}
                        {viewingTestCase.toolName && (
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-gray-900"></div>
                            <span
                              className={`text-sm ${
                                isDarkMode ? "text-gray-700" : "text-gray-700"
                              }`}
                            >
                              Tool Name:{" "}
                              <span className="font-medium">
                                {viewingTestCase.toolName}
                              </span>
                            </span>
                          </div>
                        )}
                        {viewingTestCase.smartContractFile && (
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-gray-900"></div>
                            <span
                              className={`text-sm ${
                                isDarkMode ? "text-gray-700" : "text-gray-700"
                              }`}
                            >
                              Smart Contract File:{" "}
                              <span className="font-medium">
                                {viewingTestCase.smartContractFile}
                              </span>
                            </span>
                          </div>
                        )}
                        {viewingTestCase.functionName && (
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-gray-900"></div>
                            <span
                              className={`text-sm ${
                                isDarkMode ? "text-gray-700" : "text-gray-700"
                              }`}
                            >
                              Function Name:{" "}
                              <span className="font-medium">
                                {viewingTestCase.functionName}
                              </span>
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* POCs Card */}
                <div
                  className={`rounded-lg border p-4 ${
                    isDarkMode
                      ? "bg-white border-gray-200"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-2 rounded-lg ${
                        isDarkMode ? "bg-gray-100" : "bg-gray-100"
                      }`}
                    >
                      <File
                        className={`h-6 w-6 ${
                          isDarkMode ? "text-gray-700" : "text-gray-700"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <h3
                        className={`font-bold mb-2 ${
                          isDarkMode ? "text-gray-900" : "text-gray-900"
                        }`}
                      >
                        POCs (Proof of Concept)
                      </h3>
                      {pocPreview ? (
                        typeof pocPreview === "string" &&
                        pocPreview.startsWith("data:") ? (
                          <img
                            src={pocPreview}
                            alt="POC Preview"
                            className="max-w-full h-auto max-h-48 rounded-md border border-gray-200 mt-2"
                          />
                        ) : (
                          <p
                            className={`text-sm ${
                              isDarkMode ? "text-gray-700" : "text-gray-700"
                            }`}
                          >
                            File: {pocPreview}
                          </p>
                        )
                      ) : (
                        <p
                          className={`text-sm ${
                            isDarkMode ? "text-gray-700" : "text-gray-700"
                          }`}
                        >
                          NA
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={`shrink-0 border-t pt-4 mt-4 flex justify-end ${
                  isDarkMode ? "border-[#262626]" : "border-gray-200"
                }`}
              >
                <Button
                  type="button"
                  variant="dark"
                  onClick={() => handleDialogClose(false)}
                  className="min-w-[100px]"
                >
                  Close
                </Button>
              </div>
            </>
          ) : (
            <>
              {/* Edit/Add Mode - Original Form */}
              <DialogHeader className="shrink-0">
                <DialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                  {editingCategory === "static-analysis"
                    ? editingId
                      ? "Edit Scanner Result"
                      : "Upload Scanner Result"
                    : editingCategory === "dynamic-analysis"
                    ? editingId
                      ? "Edit Manual Analysis"
                      : "Add Manual Analysis"
                    : editingId
                    ? "Edit Checklist"
                    : "Add Checklist"}
                </DialogTitle>
                <DialogDescription
                  className={isDarkMode ? "text-[#a3a3a3]" : ""}
                >
                  {editingId
                    ? editingCategory === "static-analysis"
                      ? "Update the scanner result details below."
                      : editingCategory === "dynamic-analysis"
                      ? "Update the manual analysis details below."
                      : "Update the checklist item details below."
                    : editingCategory === "static-analysis"
                    ? "Upload scanner result by filling in the details below."
                    : editingCategory === "dynamic-analysis"
                    ? "Add manual analysis by filling in the details below."
                    : "Create a new checklist item by filling in the details below."}
                </DialogDescription>
              </DialogHeader>
              <form
                onSubmit={handleSubmit}
                className="flex flex-col"
                noValidate
              >
                <div className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto pr-2 pb-6">
                  {editingCategory === "static-analysis" ? (
                    <>
                      {/* Static Analysis Form Fields */}
                      <div className="grid gap-2">
                        <Label
                          htmlFor="toolName"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Tool Name *
                        </Label>
                        <Input
                          id="toolName"
                          placeholder="Enter tool name"
                          value={formData.toolName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              toolName: e.target.value,
                            })
                          }
                          required
                          disabled={isViewMode}
                          className={
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                              : ""
                          }
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="smartContractFile"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Smart Contract File *
                        </Label>
                        <Input
                          id="smartContractFile"
                          type="text"
                          placeholder="Enter smart contract file name or path"
                          value={formData.smartContractFile}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              smartContractFile: e.target.value,
                            })
                          }
                          required
                          disabled={isViewMode}
                          className={
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                              : ""
                          }
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="description"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Description
                        </Label>
                        <textarea
                          id="description"
                          placeholder="Enter description"
                          value={formData.description}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              description: e.target.value,
                            })
                          }
                          rows={4}
                          className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                              : "border-input bg-background"
                          }`}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="pocs"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          POCs (File)
                        </Label>
                        <Input
                          id="pocs"
                          type="file"
                          accept="*/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              setFormData({ ...formData, pocs: file });
                              // Create preview URL for images
                              if (file.type.startsWith("image/")) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  setPocPreview(reader.result as string);
                                };
                                reader.readAsDataURL(file);
                              } else {
                                setPocPreview(file.name);
                              }
                            }
                          }}
                          className={`cursor-pointer ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                              : ""
                          }`}
                        />
                        {pocPreview && (
                          <div className="mt-2">
                            {typeof pocPreview === "string" &&
                            pocPreview.startsWith("data:") ? (
                              <img
                                src={pocPreview}
                                alt="POC Preview"
                                className={`max-w-full h-auto max-h-48 rounded-md border ${
                                  isDarkMode
                                    ? "border-[#262626]"
                                    : "border-input"
                                }`}
                              />
                            ) : (
                              <p
                                className={`text-sm ${
                                  isDarkMode
                                    ? "text-[#e5e5e5]"
                                    : "text-foreground"
                                }`}
                              >
                                File: {pocPreview}
                              </p>
                            )}
                            {!isViewMode && (
                              <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                className="mt-2"
                                onClick={() => {
                                  setPocPreview(null);
                                  setFormData({ ...formData, pocs: null });
                                  const fileInput = document.getElementById(
                                    "pocs"
                                  ) as HTMLInputElement;
                                  if (fileInput) {
                                    fileInput.value = "";
                                  }
                                }}
                              >
                                Remove File
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    </>
                  ) : editingCategory === "dynamic-analysis" ? (
                    <>
                      {/* Dynamic Analysis Form Fields */}
                      <div className="grid gap-2">
                        <Label
                          htmlFor="smartContract"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Smart Contract *
                        </Label>
                        <Input
                          id="smartContract"
                          placeholder="Enter smart contract name"
                          value={formData.smartContract}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              smartContract: e.target.value,
                            })
                          }
                          required
                          disabled={isViewMode}
                          className={
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                              : ""
                          }
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="functionName"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Function Name *
                        </Label>
                        <Input
                          id="functionName"
                          placeholder="Enter function name"
                          value={formData.functionName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              functionName: e.target.value,
                            })
                          }
                          required
                          disabled={isViewMode}
                          className={
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                              : ""
                          }
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="accessSpecifier"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Access Specifier *
                        </Label>
                        <Input
                          id="accessSpecifier"
                          placeholder="Enter access specifier"
                          value={formData.accessSpecifier}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              accessSpecifier: e.target.value,
                            })
                          }
                          required
                          disabled={isViewMode}
                          className={
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                              : ""
                          }
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="result"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Result *
                        </Label>
                        <select
                          id="result"
                          className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                              : "border-input bg-background"
                          }`}
                          value={formData.result}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              result: e.target.value as
                                | "positive"
                                | "negative"
                                | "informational"
                                | "not applicable",
                            })
                          }
                          required
                        >
                          <option value="positive">Positive</option>
                          <option value="negative">Negative</option>
                          <option value="informational">Informational</option>
                          <option value="not applicable">Not Applicable</option>
                        </select>
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="additionalModifiers"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Additional Modifiers *
                        </Label>
                        <Input
                          id="additionalModifiers"
                          placeholder="Enter additional modifiers"
                          value={formData.additionalModifiers}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              additionalModifiers: e.target.value,
                            })
                          }
                          required
                          disabled={isViewMode}
                          className={
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                              : ""
                          }
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="inputParameters"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Input Parameters *
                        </Label>
                        <Input
                          id="inputParameters"
                          placeholder="Enter input parameters"
                          value={formData.inputParameters}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              inputParameters: e.target.value,
                            })
                          }
                          required
                          disabled={isViewMode}
                          className={
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                              : ""
                          }
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="secure"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Secure *
                        </Label>
                        <select
                          id="secure"
                          className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                              : "border-input bg-background"
                          }`}
                          value={formData.secure}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              secure: e.target.value as "yes" | "no",
                            })
                          }
                          required
                        >
                          <option value="yes">Yes</option>
                          <option value="no">No</option>
                        </select>
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="functionCode"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Function Code *
                        </Label>
                        <textarea
                          id="functionCode"
                          placeholder="Enter function code"
                          value={formData.functionCode}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              functionCode: e.target.value,
                            })
                          }
                          rows={4}
                          required
                          disabled={isViewMode}
                          className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                              : "border-input bg-background"
                          }`}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="description"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Description *
                        </Label>
                        <textarea
                          id="description"
                          placeholder="Enter description"
                          value={formData.description}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              description: e.target.value,
                            })
                          }
                          rows={4}
                          required
                          disabled={isViewMode}
                          className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                              : "border-input bg-background"
                          }`}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="observation"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Observation *
                        </Label>
                        <textarea
                          id="observation"
                          placeholder="Enter observation"
                          value={formData.observation}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              observation: e.target.value,
                            })
                          }
                          rows={4}
                          required
                          disabled={isViewMode}
                          className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                              : "border-input bg-background"
                          }`}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="location"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Location *
                        </Label>
                        <textarea
                          id="location"
                          placeholder="Enter location"
                          value={formData.location}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              location: e.target.value,
                            })
                          }
                          rows={4}
                          required
                          disabled={isViewMode}
                          className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                              : "border-input bg-background"
                          }`}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="remediation"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Remediation *
                        </Label>
                        <textarea
                          id="remediation"
                          placeholder="Enter remediation"
                          value={formData.remediation}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              remediation: e.target.value,
                            })
                          }
                          rows={4}
                          required
                          disabled={isViewMode}
                          className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                              : "border-input bg-background"
                          }`}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="reference"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Reference *
                        </Label>
                        <textarea
                          id="reference"
                          placeholder="Enter reference"
                          value={formData.reference}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              reference: e.target.value,
                            })
                          }
                          rows={4}
                          required
                          disabled={isViewMode}
                          className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                              : "border-input bg-background"
                          }`}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="reentrancy"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Reentrancy *
                        </Label>
                        <select
                          id="reentrancy"
                          className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                              : "border-input bg-background"
                          }`}
                          value={formData.reentrancy}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              reentrancy: e.target.value as
                                | "vulnerable"
                                | "not vulnerable"
                                | "not applicable",
                            })
                          }
                          required
                          disabled={isViewMode}
                        >
                          <option value="vulnerable">Vulnerable</option>
                          <option value="not vulnerable">Not Vulnerable</option>
                          <option value="not applicable">Not Applicable</option>
                        </select>
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="accessControl"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Access Control *
                        </Label>
                        <select
                          id="accessControl"
                          className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                              : "border-input bg-background"
                          }`}
                          value={formData.accessControl}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              accessControl: e.target.value as
                                | "vulnerable"
                                | "not vulnerable"
                                | "not applicable",
                            })
                          }
                          required
                          disabled={isViewMode}
                        >
                          <option value="vulnerable">Vulnerable</option>
                          <option value="not vulnerable">Not Vulnerable</option>
                          <option value="not applicable">Not Applicable</option>
                        </select>
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="arithmetic"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Arithmetic *
                        </Label>
                        <select
                          id="arithmetic"
                          className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                              : "border-input bg-background"
                          }`}
                          value={formData.arithmetic}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              arithmetic: e.target.value as
                                | "vulnerable"
                                | "not vulnerable"
                                | "not applicable",
                            })
                          }
                          required
                          disabled={isViewMode}
                        >
                          <option value="vulnerable">Vulnerable</option>
                          <option value="not vulnerable">Not Vulnerable</option>
                          <option value="not applicable">Not Applicable</option>
                        </select>
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="businessLogic"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Business Logic *
                        </Label>
                        <select
                          id="businessLogic"
                          className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                              : "border-input bg-background"
                          }`}
                          value={formData.businessLogic}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              businessLogic: e.target.value as
                                | "vulnerable"
                                | "not vulnerable"
                                | "not applicable",
                            })
                          }
                          required
                          disabled={isViewMode}
                        >
                          <option value="vulnerable">Vulnerable</option>
                          <option value="not vulnerable">Not Vulnerable</option>
                          <option value="not applicable">Not Applicable</option>
                        </select>
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="denialOfService"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Denial of Service *
                        </Label>
                        <select
                          id="denialOfService"
                          className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                              : "border-input bg-background"
                          }`}
                          value={formData.denialOfService}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              denialOfService: e.target.value as
                                | "vulnerable"
                                | "not vulnerable"
                                | "not applicable",
                            })
                          }
                          required
                          disabled={isViewMode}
                        >
                          <option value="vulnerable">Vulnerable</option>
                          <option value="not vulnerable">Not Vulnerable</option>
                          <option value="not applicable">Not Applicable</option>
                        </select>
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="timeManipulation"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Time Manipulation *
                        </Label>
                        <select
                          id="timeManipulation"
                          className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                              : "border-input bg-background"
                          }`}
                          value={formData.timeManipulation}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              timeManipulation: e.target.value as
                                | "vulnerable"
                                | "not vulnerable"
                                | "not applicable",
                            })
                          }
                          required
                          disabled={isViewMode}
                        >
                          <option value="vulnerable">Vulnerable</option>
                          <option value="not vulnerable">Not Vulnerable</option>
                          <option value="not applicable">Not Applicable</option>
                        </select>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Regular Form Fields for other project types */}
                      <div className="grid gap-2">
                        <Label
                          htmlFor="name"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Test Case Name *
                        </Label>
                        <Input
                          id="name"
                          placeholder="Enter test case name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          required
                          disabled={isViewMode}
                          className={
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                              : ""
                          }
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="status"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Status *
                        </Label>
                        <select
                          id="status"
                          className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                              : "border-input bg-background"
                          }`}
                          value={formData.status}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              status: e.target.value as
                                | "not tested"
                                | "applicable"
                                | "not display NA",
                            })
                          }
                          required
                          disabled={isViewMode}
                        >
                          <option value="not tested">Not Tested</option>
                          <option value="applicable">Applicable</option>
                          <option value="not display NA">Not Display NA</option>
                        </select>
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="passFail"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Pass/Fail *
                        </Label>
                        <select
                          id="passFail"
                          className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                              : "border-input bg-background"
                          }`}
                          value={formData.passFail}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              passFail: e.target.value as
                                | "not vulnerable"
                                | "vulnerable"
                                | "Informational"
                                | "observational",
                            })
                          }
                          required
                          disabled={isViewMode}
                        >
                          <option value="not vulnerable">Not Vulnerable</option>
                          <option value="vulnerable">Vulnerable</option>
                          <option value="Informational">Informational</option>
                          <option value="observational">Observational</option>
                        </select>
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="description"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          Description
                        </Label>
                        <textarea
                          id="description"
                          placeholder="Enter description"
                          value={formData.description}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              description: e.target.value,
                            })
                          }
                          rows={4}
                          disabled={isViewMode}
                          className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                              : "border-input bg-background"
                          }`}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label
                          htmlFor="pocs"
                          className={isDarkMode ? "text-[#e5e5e5]" : ""}
                        >
                          POCs (File)
                        </Label>
                        <Input
                          id="pocs"
                          type="file"
                          accept="*/*"
                          disabled={isViewMode}
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              setFormData({ ...formData, pocs: file });
                              // Create preview URL for images
                              if (file.type.startsWith("image/")) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  setPocPreview(reader.result as string);
                                };
                                reader.readAsDataURL(file);
                              } else {
                                setPocPreview(file.name);
                              }
                            }
                          }}
                          className={`cursor-pointer ${
                            isDarkMode
                              ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                              : ""
                          }`}
                        />
                        {pocPreview && (
                          <div className="mt-2">
                            {typeof pocPreview === "string" &&
                            pocPreview.startsWith("data:") ? (
                              <img
                                src={pocPreview}
                                alt="POC Preview"
                                className={`max-w-full h-auto max-h-48 rounded-md border ${
                                  isDarkMode
                                    ? "border-[#262626]"
                                    : "border-input"
                                }`}
                              />
                            ) : (
                              <p
                                className={`text-sm ${
                                  isDarkMode
                                    ? "text-[#e5e5e5]"
                                    : "text-foreground"
                                }`}
                              >
                                File: {pocPreview}
                              </p>
                            )}
                            {!isViewMode && (
                              <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                className="mt-2"
                                onClick={() => {
                                  setPocPreview(null);
                                  setFormData({ ...formData, pocs: null });
                                  const fileInput = document.getElementById(
                                    "pocs"
                                  ) as HTMLInputElement;
                                  if (fileInput) {
                                    fileInput.value = "";
                                  }
                                }}
                              >
                                Remove File
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
                <DialogFooter
                  className={`shrink-0 border-t pt-4 mt-4 flex justify-end gap-2 ${
                    isDarkMode
                      ? "border-[#262626] bg-[#171717]"
                      : "bg-[#f5f5f5]"
                  }`}
                >
                  {isViewMode ? (
                    <Button
                      type="button"
                      variant="dark"
                      onClick={() => handleDialogClose(false)}
                    >
                      Close
                    </Button>
                  ) : (
                    <>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => handleDialogClose(false)}
                        className={
                          isDarkMode
                            ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                            : ""
                        }
                      >
                        Cancel
                      </Button>
                      <Button type="submit" variant="dark">
                        {editingId ? "Update" : "Add"}
                      </Button>
                    </>
                  )}
                </DialogFooter>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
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
