"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { useDarkMode } from "@/hooks/use-dark-mode";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  FileText,
  Brain,
  Upload,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Download,
  Save,
  Loader2,
  ChevronRight,
  ChevronLeft,
  FileCheck,
  Shield,
  TrendingUp,
  Target,
  Clock,
  Sparkles,
  FileDown,
  FileSpreadsheet,
  Calendar,
  User,
  Edit,
  History,
  Map,
} from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { getQuestionsForScope, OWASP_LLM_MAPPING } from "./questions";

type AssessmentScope =
  | "Internal Employee AI Usage"
  | "RAG Chatbots"
  | "AI in SDLC (Copilot)"
  | "Customer-facing AI"
  | "Agentic AI Systems";

type QuestionStatus =
  | "not_answered"
  | "auto_filled"
  | "manual_review"
  | "accepted"
  | "rejected";
type AddressedStatus = "yes" | "partially" | "not_addressed";

interface AuditLogEntry {
  timestamp: string;
  questionId: string;
  action: "accept" | "edit" | "reject" | "auto_fill";
  originalScore?: number;
  newScore?: number;
  originalEvidence?: string;
  newEvidence?: string;
  user: string;
}

interface EvidenceCitation {
  document: string;
  page: number;
  snippet: string;
  confidence: number;
}

interface Question {
  id: string;
  text: string;
  domain: string;
  priority: number;
  weight: number;
  score?: number;
  confidence?: number;
  addressed?: AddressedStatus;
  evidence?: string;
  evidenceCitations?: EvidenceCitation[];
  status: QuestionStatus;
  recommendedAddendum?: string;
  originalAISuggestion?: {
    score: number;
    confidence: number;
    addressed: AddressedStatus;
    evidence: string;
  };
  owaspMapping?: string[];
  nistMapping?: string;
  owner?: string;
  effort?: "S" | "M" | "L";
  roadmapPhase?: "30" | "60" | "90";
}

interface AssessmentData {
  organizationName: string;
  industry: string;
  size: string;
  scope: AssessmentScope;
  questions: Question[];
  uploadedPolicies: File[];
  autoFillProgress: number;
  overallScore?: number;
  riskLevel?: "Low" | "Medium" | "High";
  auditLog: AuditLogEntry[];
  createdAt: string;
  lastModified: string;
}

function AIScanPage() {
  const router = useRouter();
  const isDarkMode = useDarkMode();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState<string>("");
  const [isAutoFilling, setIsAutoFilling] = useState(false);
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [loadDialogOpen, setLoadDialogOpen] = useState(false);

  const [assessmentData, setAssessmentData] = useState<AssessmentData>({
    organizationName: "",
    industry: "",
    size: "",
    scope: "Internal Employee AI Usage",
    questions: [],
    uploadedPolicies: [],
    autoFillProgress: 0,
    auditLog: [],
    createdAt: new Date().toISOString(),
    lastModified: new Date().toISOString(),
  });
  const [addendumDialogOpen, setAddendumDialogOpen] = useState(false);
  const [roadmapDialogOpen, setRoadmapDialogOpen] = useState(false);
  const [evidenceExportDialogOpen, setEvidenceExportDialogOpen] =
    useState(false);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questionFilter, setQuestionFilter] = useState<
    "all" | "remaining" | "top25"
  >("all");
  const [activeTab, setActiveTab] = useState("setup");

  // Initialize questions based on scope
  const initializeQuestions = (scope: AssessmentScope) => {
    const baseQuestions = getQuestionsForScope(scope);
    return baseQuestions.map((q) => ({
      ...q,
      status: "not_answered" as QuestionStatus,
    }));
  };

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
    } else {
      setRole(userRole);
      setIsAuthenticated(true);
      // Load saved assessment if exists
      const savedAssessment = localStorage.getItem(
        `aiScanAssessment_${userRole}`
      );
      if (savedAssessment) {
        try {
          const parsed = JSON.parse(savedAssessment);
          setAssessmentData(parsed);
        } catch (e) {
          console.error("Failed to load saved assessment", e);
        }
      } else {
        // Initialize with questions for selected scope
        setAssessmentData((prev) => ({
          ...prev,
          questions: initializeQuestions(prev.scope),
        }));
      }
    }
  }, [router]);

  const getMenuItems = () => {
    // Only return AI Scan menu item
    return [
      {
        icon: Brain,
        label: "AI Scan",
        href: `/dashboard/ai-scan`,
      },
    ];
  };

  const menuItems = getMenuItems();

  const handleSetupSubmit = () => {
    if (
      !assessmentData.organizationName ||
      !assessmentData.industry ||
      !assessmentData.size
    ) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success("Assessment setup saved");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const pdfFiles = files.filter(
      (f) => f.type === "application/pdf" && f.size <= 200 * 1024 * 1024
    );

    if (pdfFiles.length !== files.length) {
      toast.error("Only PDF files up to 200MB are allowed");
    }

    setAssessmentData((prev) => ({
      ...prev,
      uploadedPolicies: [...prev.uploadedPolicies, ...pdfFiles],
    }));
    toast.success(`${pdfFiles.length} file(s) uploaded successfully`);
  };

  const handleRemoveFile = (index: number) => {
    setAssessmentData((prev) => ({
      ...prev,
      uploadedPolicies: prev.uploadedPolicies.filter((_, i) => i !== index),
    }));
  };

  const handleAutoFill = async () => {
    if (assessmentData.uploadedPolicies.length === 0) {
      toast.error("Please upload at least one policy document");
      return;
    }

    setIsAutoFilling(true);
    setAssessmentData((prev) => ({ ...prev, autoFillProgress: 0 }));

    // Simulate auto-fill process
    for (let i = 0; i < assessmentData.questions.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Simulate AI analysis results
      const question = assessmentData.questions[i];
      const mockScore = Math.floor(Math.random() * 6);
      const mockConfidence = 0.6 + Math.random() * 0.4;
      const mockAddressed: AddressedStatus =
        mockScore >= 4 ? "yes" : mockScore >= 2 ? "partially" : "not_addressed";

      setAssessmentData((prev) => {
        const updatedQuestions = [...prev.questions];
        const aiSuggestion = {
          score: mockScore,
          confidence: mockConfidence,
          addressed: mockAddressed,
          evidence: `Evidence from policy document: Section ${i + 1}, Page ${
            Math.floor(Math.random() * 50) + 1
          }`,
        };
        updatedQuestions[i] = {
          ...question,
          ...aiSuggestion,
          originalAISuggestion: aiSuggestion,
          evidenceCitations: [
            {
              document: prev.uploadedPolicies[0]?.name || "Policy Document",
              page: Math.floor(Math.random() * 50) + 1,
              snippet: `Relevant section addressing ${question.domain} requirements`,
              confidence: mockConfidence,
            },
          ],
          status: "auto_filled",
          recommendedAddendum:
            mockAddressed !== "yes"
              ? `Recommended AI policy addendum for ${question.domain} domain.`
              : undefined,
        };

        // Add audit log for auto-fill
        addAuditLog(question.id, "auto_fill", undefined, mockScore);

        return {
          ...prev,
          questions: updatedQuestions,
          autoFillProgress: ((i + 1) / prev.questions.length) * 100,
        };
      });
    }

    setIsAutoFilling(false);
    toast.success("Auto-fill completed! Review and adjust answers as needed.");
    setActiveTab("questions");
  };

  const handleQuestionAnswer = (
    questionId: string,
    score: number,
    evidence: string
  ) => {
    const question = assessmentData.questions.find((q) => q.id === questionId);
    const isEdit = question && question.status === "auto_filled";

    if (isEdit && question.originalAISuggestion) {
      addAuditLog(
        questionId,
        "edit",
        question.originalAISuggestion.score,
        score,
        question.originalAISuggestion.evidence,
        evidence
      );
    }

    setAssessmentData((prev) => ({
      ...prev,
      questions: prev.questions.map((q) => {
        if (q.id === questionId) {
          return {
            ...q,
            score,
            evidence,
            status: isEdit ? ("manual_review" as QuestionStatus) : q.status,
          };
        }
        return q;
      }),
      lastModified: new Date().toISOString(),
    }));
  };

  const addAuditLog = (
    questionId: string,
    action: "accept" | "edit" | "reject" | "auto_fill",
    originalScore?: number,
    newScore?: number,
    originalEvidence?: string,
    newEvidence?: string
  ) => {
    const userName = localStorage.getItem("userName") || "User";
    setAssessmentData((prev) => ({
      ...prev,
      auditLog: [
        ...prev.auditLog,
        {
          timestamp: new Date().toISOString(),
          questionId,
          action,
          originalScore,
          newScore,
          originalEvidence,
          newEvidence,
          user: userName,
        },
      ],
      lastModified: new Date().toISOString(),
    }));
  };

  const handleAcceptAnswer = (questionId: string) => {
    const question = assessmentData.questions.find((q) => q.id === questionId);
    if (question && question.originalAISuggestion) {
      addAuditLog(
        questionId,
        "accept",
        question.originalAISuggestion.score,
        question.score
      );
    }
    setAssessmentData((prev) => ({
      ...prev,
      questions: prev.questions.map((q) => {
        if (q.id === questionId) {
          return { ...q, status: "accepted" as QuestionStatus };
        }
        return q;
      }),
      lastModified: new Date().toISOString(),
    }));
  };

  const handleRejectAnswer = (questionId: string) => {
    const question = assessmentData.questions.find((q) => q.id === questionId);
    if (question && question.originalAISuggestion) {
      addAuditLog(
        questionId,
        "reject",
        question.originalAISuggestion.score,
        undefined,
        question.originalAISuggestion.evidence
      );
    }
    setAssessmentData((prev) => ({
      ...prev,
      questions: prev.questions.map((q) => {
        if (q.id === questionId) {
          return {
            ...q,
            score: undefined,
            evidence: undefined,
            confidence: undefined,
            addressed: undefined,
            status: "not_answered" as QuestionStatus,
          };
        }
        return q;
      }),
      lastModified: new Date().toISOString(),
    }));
  };

  const calculateScores = () => {
    const domainScores: { [key: string]: { total: number; count: number } } =
      {};
    let totalScore = 0;
    let totalWeight = 0;

    assessmentData.questions.forEach((q) => {
      if (q.score !== undefined) {
        if (!domainScores[q.domain]) {
          domainScores[q.domain] = { total: 0, count: 0 };
        }
        domainScores[q.domain].total += q.score * q.weight;
        domainScores[q.domain].count += q.weight;
        totalScore += q.score * q.weight;
        totalWeight += q.weight;
      }
    });

    const overallScore = totalWeight > 0 ? totalScore / totalWeight : 0;
    const riskLevel: "Low" | "Medium" | "High" =
      overallScore >= 4 ? "Low" : overallScore >= 2.5 ? "Medium" : "High";

    return { domainScores, overallScore, riskLevel };
  };

  const getFilteredQuestions = () => {
    let filtered = assessmentData.questions;

    if (questionFilter === "remaining") {
      filtered = filtered.filter(
        (q) => q.status === "not_answered" || q.status === "auto_filled"
      );
    } else if (questionFilter === "top25") {
      filtered = filtered
        .filter((q) => q.score === undefined || q.score < 4)
        .sort((a, b) => {
          const riskA = a.priority * a.weight * (5 - (a.score || 0));
          const riskB = b.priority * b.weight * (5 - (b.score || 0));
          return riskB - riskA;
        })
        .slice(0, 25);
    }

    return filtered;
  };

  const handleSaveAssessment = () => {
    localStorage.setItem(
      `aiScanAssessment_${role}`,
      JSON.stringify(assessmentData)
    );
    toast.success("Assessment saved successfully");
    setSaveDialogOpen(false);
  };

  const handleLoadAssessment = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const loaded = JSON.parse(event.target?.result as string);
        setAssessmentData(loaded);
        toast.success("Assessment loaded successfully");
        setLoadDialogOpen(false);
      } catch (e) {
        toast.error("Failed to load assessment file");
      }
    };
    reader.readAsText(file);
  };

  const handleExportAssessment = () => {
    const dataStr = JSON.stringify(assessmentData, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ai-scan-assessment-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Assessment exported successfully");
  };

  // Evidence Pack Export (CSV/JSON)
  const handleExportEvidencePack = (format: "csv" | "json") => {
    const evidenceData = assessmentData.questions
      .filter((q) => q.score !== undefined)
      .map((q) => ({
        question_id: q.id,
        question_text: q.text,
        domain: q.domain,
        score: q.score,
        confidence: q.confidence || 0,
        addressed: q.addressed || "not_addressed",
        evidence: q.evidence || "",
        document: q.evidenceCitations?.[0]?.document || "N/A",
        page: q.evidenceCitations?.[0]?.page || 0,
        snippet: q.evidenceCitations?.[0]?.snippet || "",
        owasp_mapping: q.owaspMapping?.join(", ") || "",
        status: q.status,
        last_modified: assessmentData.lastModified,
      }));

    if (format === "json") {
      const dataStr = JSON.stringify(evidenceData, null, 2);
      const dataBlob = new Blob([dataStr], { type: "application/json" });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `evidence-pack-${Date.now()}.json`;
      link.click();
      URL.revokeObjectURL(url);
      toast.success("Evidence pack exported as JSON");
    } else {
      // CSV export
      const headers = Object.keys(evidenceData[0] || {});
      const csvRows = [
        headers.join(","),
        ...evidenceData.map((row) =>
          headers
            .map((header) => {
              const value = row[header as keyof typeof row];
              return typeof value === "string" && value.includes(",")
                ? `"${value.replace(/"/g, '""')}"`
                : value;
            })
            .join(",")
        ),
      ];
      const csvContent = csvRows.join("\n");
      const dataBlob = new Blob([csvContent], { type: "text/csv" });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `evidence-pack-${Date.now()}.csv`;
      link.click();
      URL.revokeObjectURL(url);
      toast.success("Evidence pack exported as CSV");
    }
    setEvidenceExportDialogOpen(false);
  };

  // AI Policy Addendum Generator
  const generatePolicyAddendum = () => {
    const gaps = assessmentData.questions.filter(
      (q) =>
        (q.addressed === "not_addressed" || q.addressed === "partially") &&
        (q.confidence === undefined || q.confidence < 0.6)
    );

    const addendumSections = gaps.map((q) => ({
      domain: q.domain,
      question: q.text,
      recommendedControl:
        q.recommendedAddendum ||
        `Implement controls for ${q.domain} domain as per NIST AI RMF ${
          q.nistMapping || ""
        }`,
      priority: q.priority,
      owaspMapping:
        q.owaspMapping?.map((m) => OWASP_LLM_MAPPING[m] || m).join(", ") || "",
    }));

    const addendumText = `AI POLICY ADDENDUM
Generated: ${new Date().toISOString()}
Organization: ${assessmentData.organizationName}
Assessment Scope: ${assessmentData.scope}

EXECUTIVE SUMMARY
This addendum addresses ${
      gaps.length
    } identified gaps in AI governance controls.

POLICY SECTIONS

${addendumSections
  .map(
    (section, idx) => `
${idx + 1}. ${section.domain} Domain
   Question: ${section.question}
   Recommended Control: ${section.recommendedControl}
   Priority: ${section.priority}/5
   OWASP LLM Mapping: ${section.owaspMapping || "N/A"}
`
  )
  .join("\n")}

IMPLEMENTATION NOTES
- Controls should be implemented in alignment with ISO/IEC 42001 and NIST AI RMF
- Priority 5 items require immediate attention
- All controls should be documented and auditable
`;

    return addendumText;
  };

  const handleExportPolicyAddendum = () => {
    const addendumText = generatePolicyAddendum();
    const dataBlob = new Blob([addendumText], { type: "text/plain" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ai-policy-addendum-${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Policy addendum exported");
    setAddendumDialogOpen(false);
  };

  // 30/60/90 Day Roadmap Generator
  const generateRoadmap = () => {
    const gaps = assessmentData.questions.filter(
      (q) => q.score === undefined || q.score < 4
    );

    // Assign roadmap phases based on priority and effort
    const roadmap = {
      "30": [] as Question[],
      "60": [] as Question[],
      "90": [] as Question[],
    };

    gaps.forEach((q) => {
      if (q.priority >= 5) {
        q.roadmapPhase = "30";
        q.owner = "GRC";
        q.effort = q.weight >= 1.0 ? "L" : "M";
        roadmap["30"].push(q);
      } else if (q.priority >= 4) {
        q.roadmapPhase = "60";
        q.owner = "IT";
        q.effort = "M";
        roadmap["60"].push(q);
      } else {
        q.roadmapPhase = "90";
        q.owner = "Security";
        q.effort = "S";
        roadmap["90"].push(q);
      }
    });

    return roadmap;
  };

  const roadmap = generateRoadmap();

  const { domainScores, overallScore, riskLevel } = calculateScores();

  const filteredQuestions = getFilteredQuestions();
  const currentQuestion = filteredQuestions[currentQuestionIndex];
  const autoAnsweredCount = assessmentData.questions.filter(
    (q) => q.status === "auto_filled" || q.status === "accepted"
  ).length;
  const remainingCount = assessmentData.questions.length - autoAnsweredCount;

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

  const cardClass = isDarkMode
    ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
    : "";
  const cardTitleClass = isDarkMode ? "text-[#f5f5f5]" : "";
  const cardDescClass = isDarkMode ? "text-[#e5e5e5]" : "";
  const labelClass = isDarkMode ? "text-[#f5f5f5]" : "";
  const inputClass = isDarkMode
    ? "bg-[#262626] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373] focus:border-[#404040]"
    : "";
  const mutedTextClass = isDarkMode
    ? "text-[#737373]"
    : "text-muted-foreground";

  return (
    <DashboardLayout menuItems={menuItems}>
      <div className="mb-4 sm:mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2
              className={`text-xl sm:text-2xl font-bold mb-2 ${
                isDarkMode ? "text-[#f5f5f5]" : ""
              }`}
            >
              AI Ecosystem Sanity Scan
            </h2>
            <p className={`text-sm sm:text-base ${mutedTextClass}`}>
              Assess your organization's AI readiness and governance
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setSaveDialogOpen(true)}
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                  : ""
              }
            >
              <Save className="mr-2 h-4 w-4" />
              Save
            </Button>
            <Button
              variant="outline"
              onClick={() => setLoadDialogOpen(true)}
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                  : ""
              }
            >
              <Upload className="mr-2 h-4 w-4" />
              Load
            </Button>
            <Button
              variant="outline"
              onClick={handleExportAssessment}
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                  : ""
              }
            >
              <Download className="mr-2 h-4 w-4" />
              Export JSON
            </Button>
            <Button
              variant="outline"
              onClick={() => setEvidenceExportDialogOpen(true)}
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                  : ""
              }
            >
              <FileSpreadsheet className="mr-2 h-4 w-4" />
              Evidence Pack
            </Button>
            <Button
              variant="outline"
              onClick={() => setAddendumDialogOpen(true)}
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                  : ""
              }
            >
              <FileText className="mr-2 h-4 w-4" />
              Policy Addendum
            </Button>
            <Button
              variant="outline"
              onClick={() => setRoadmapDialogOpen(true)}
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                  : ""
              }
            >
              <Map className="mr-2 h-4 w-4" />
              Roadmap
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList
          className={`grid w-full grid-cols-4 mb-6 ${
            isDarkMode ? "bg-[#262626] text-[#e5e5e5]" : "bg-muted"
          }`}
        >
          <TabsTrigger
            value="setup"
            className={
              isDarkMode
                ? "data-[state=active]:bg-[#171717] data-[state=active]:text-[#f5f5f5]"
                : ""
            }
          >
            Organization & Assessment Setup
          </TabsTrigger>
          <TabsTrigger
            value="upload"
            className={
              isDarkMode
                ? "data-[state=active]:bg-[#171717] data-[state=active]:text-[#f5f5f5]"
                : ""
            }
          >
            Upload Existing Policies
          </TabsTrigger>
          <TabsTrigger
            value="questions"
            className={
              isDarkMode
                ? "data-[state=active]:bg-[#171717] data-[state=active]:text-[#f5f5f5]"
                : ""
            }
          >
            Assessment Questions
          </TabsTrigger>
          <TabsTrigger
            value="report"
            className={
              isDarkMode
                ? "data-[state=active]:bg-[#171717] data-[state=active]:text-[#f5f5f5]"
                : ""
            }
          >
            Report
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Organization & Assessment Setup */}
        <TabsContent value="setup" className="space-y-4">
          <Card className={`border ${cardClass}`}>
            <CardHeader>
              <CardTitle className={cardTitleClass}>
                Organization & Assessment Setup
              </CardTitle>
              <CardDescription className={cardDescClass}>
                Enter your organization details to start the AI Ecosystem Sanity
                Scan
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="orgName" className={labelClass}>
                    Organization Name *
                  </Label>
                  <Input
                    id="orgName"
                    value={assessmentData.organizationName}
                    onChange={(e) =>
                      setAssessmentData((prev) => ({
                        ...prev,
                        organizationName: e.target.value,
                      }))
                    }
                    placeholder="Enter organization name"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="industry" className={labelClass}>
                    Industry *
                  </Label>
                  <Select
                    value={assessmentData.industry}
                    onValueChange={(value) =>
                      setAssessmentData((prev) => ({
                        ...prev,
                        industry: value,
                      }))
                    }
                  >
                    <SelectTrigger className={inputClass}>
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent
                      className={
                        isDarkMode ? "bg-[#171717] border-[#262626]" : ""
                      }
                    >
                      <SelectItem value="technology">Technology</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                      <SelectItem value="manufacturing">
                        Manufacturing
                      </SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="size" className={labelClass}>
                    Organization Size *
                  </Label>
                  <Select
                    value={assessmentData.size}
                    onValueChange={(value) =>
                      setAssessmentData((prev) => ({ ...prev, size: value }))
                    }
                  >
                    <SelectTrigger className={inputClass}>
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent
                      className={
                        isDarkMode ? "bg-[#171717] border-[#262626]" : ""
                      }
                    >
                      <SelectItem value="small">
                        Small (1-50 employees)
                      </SelectItem>
                      <SelectItem value="medium">
                        Medium (51-250 employees)
                      </SelectItem>
                      <SelectItem value="large">
                        Large (251-1000 employees)
                      </SelectItem>
                      <SelectItem value="enterprise">
                        Enterprise (1000+ employees)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="scope" className={labelClass}>
                    Assessment Scope *
                  </Label>
                  <Select
                    value={assessmentData.scope}
                    onValueChange={(value) => {
                      const newScope = value as AssessmentScope;
                      setAssessmentData((prev) => ({
                        ...prev,
                        scope: newScope,
                        questions: initializeQuestions(newScope),
                      }));
                      setCurrentQuestionIndex(0);
                    }}
                  >
                    <SelectTrigger className={inputClass}>
                      <SelectValue placeholder="Select scope" />
                    </SelectTrigger>
                    <SelectContent
                      className={
                        isDarkMode ? "bg-[#171717] border-[#262626]" : ""
                      }
                    >
                      <SelectItem value="Internal Employee AI Usage">
                        Internal Employee AI Usage
                      </SelectItem>
                      <SelectItem value="RAG Chatbots">RAG Chatbots</SelectItem>
                      <SelectItem value="AI in SDLC (Copilot)">
                        AI in SDLC (Copilot)
                      </SelectItem>
                      <SelectItem value="Customer-facing AI">
                        Customer-facing AI
                      </SelectItem>
                      <SelectItem value="Agentic AI Systems">
                        Agentic AI Systems
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 2: Upload Existing Policies */}
        <TabsContent value="upload" className="space-y-4">
          <Card className={`border ${cardClass}`}>
            <CardHeader>
              <CardTitle className={cardTitleClass}>
                Upload Existing Policies
              </CardTitle>
              <CardDescription className={cardDescClass}>
                Upload your ISO/SOC2/PCI/HIPAA policies to auto-fill the
                assessment
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="policies" className={labelClass}>
                  Policy Documents (PDF, max 200MB each)
                </Label>
                <Input
                  id="policies"
                  type="file"
                  accept=".pdf"
                  multiple
                  onChange={handleFileUpload}
                  className={`cursor-pointer ${inputClass}`}
                />
                <p className={`text-xs ${mutedTextClass}`}>
                  Upload multiple PDF files. Each file should be up to 200MB.
                </p>
              </div>

              {assessmentData.uploadedPolicies.length > 0 && (
                <div className="space-y-2">
                  <Label className={labelClass}>Uploaded Files</Label>
                  <div className="space-y-2">
                    {assessmentData.uploadedPolicies.map((file, index) => (
                      <div
                        key={index}
                        className={`flex items-center justify-between p-3 rounded-md border ${
                          isDarkMode
                            ? "bg-[#262626] border-[#404040]"
                            : "bg-muted"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <FileText className={`h-4 w-4 ${mutedTextClass}`} />
                          <span
                            className={`text-sm ${
                              isDarkMode ? "text-[#e5e5e5]" : ""
                            }`}
                          >
                            {file.name} ({(file.size / 1024 / 1024).toFixed(2)}{" "}
                            MB)
                          </span>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveFile(index)}
                          className={
                            isDarkMode
                              ? "text-[#a3a3a3] hover:bg-[#404040]"
                              : ""
                          }
                        >
                          <XCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-end">
                <Button
                  onClick={handleAutoFill}
                  disabled={
                    isAutoFilling ||
                    assessmentData.uploadedPolicies.length === 0
                  }
                  className={
                    isDarkMode
                      ? "bg-[#262626] hover:bg-[#404040] text-[#f5f5f5]"
                      : ""
                  }
                >
                  {isAutoFilling ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Auto-filling...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Start Auto-Fill
                    </>
                  )}
                </Button>
              </div>

              {isAutoFilling && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Processing policies...
                    </span>
                    <span className={mutedTextClass}>
                      {Math.round(assessmentData.autoFillProgress)}%
                    </span>
                  </div>
                  <Progress
                    value={assessmentData.autoFillProgress}
                    className="h-2"
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 3: Assessment Questions */}
        <TabsContent value="questions" className="space-y-4">
          <Card className={`border ${cardClass}`}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className={cardTitleClass}>
                    Assessment Questions
                  </CardTitle>
                  <CardDescription className={cardDescClass}>
                    Review and answer questions about your AI governance
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={
                      isDarkMode ? "border-[#404040] text-[#e5e5e5]" : ""
                    }
                  >
                    {autoAnsweredCount} Auto-answered
                  </Badge>
                  <Badge
                    variant="outline"
                    className={
                      isDarkMode ? "border-[#404040] text-[#e5e5e5]" : ""
                    }
                  >
                    {remainingCount} Remaining
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <Label className={labelClass}>Filter:</Label>
                <Select
                  value={questionFilter}
                  onValueChange={(value: any) => setQuestionFilter(value)}
                >
                  <SelectTrigger className={`w-[200px] ${inputClass}`}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent
                    className={
                      isDarkMode ? "bg-[#171717] border-[#262626]" : ""
                    }
                  >
                    <SelectItem value="all">All Questions</SelectItem>
                    <SelectItem value="remaining">
                      Remaining Questions
                    </SelectItem>
                    <SelectItem value="top25">Top 25 Most Important</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {currentQuestion && (
                <div className="space-y-4">
                  <div
                    className={`p-4 rounded-lg border ${
                      isDarkMode ? "bg-[#262626] border-[#404040]" : "bg-muted"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge
                            className={
                              isDarkMode ? "bg-[#404040] text-[#e5e5e5]" : ""
                            }
                          >
                            {currentQuestion.domain}
                          </Badge>
                          <Badge
                            variant="outline"
                            className={
                              isDarkMode
                                ? "border-[#404040] text-[#e5e5e5]"
                                : ""
                            }
                          >
                            Priority: {currentQuestion.priority}
                          </Badge>
                          {currentQuestion.status === "auto_filled" && (
                            <Badge
                              variant="outline"
                              className="bg-blue-500/10 text-blue-500 border-blue-500"
                            >
                              Auto-filled
                            </Badge>
                          )}
                        </div>
                        <p
                          className={`text-base font-medium ${
                            isDarkMode ? "text-[#f5f5f5]" : ""
                          }`}
                        >
                          {currentQuestion.text}
                        </p>
                      </div>
                    </div>

                    {currentQuestion.confidence !== undefined && (
                      <div className="mt-2">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className={mutedTextClass}>Confidence</span>
                          <span className={mutedTextClass}>
                            {(currentQuestion.confidence * 100).toFixed(0)}%
                          </span>
                        </div>
                        <Progress
                          value={currentQuestion.confidence * 100}
                          className="h-1"
                        />
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className={labelClass}>Score (0-5)</Label>
                    <div className="flex gap-2">
                      {[0, 1, 2, 3, 4, 5].map((score) => (
                        <Button
                          key={score}
                          variant={
                            currentQuestion.score === score
                              ? "default"
                              : "outline"
                          }
                          size="sm"
                          onClick={() =>
                            handleQuestionAnswer(
                              currentQuestion.id,
                              score,
                              currentQuestion.evidence || ""
                            )
                          }
                          className={
                            currentQuestion.score === score
                              ? isDarkMode
                                ? "bg-[#262626] hover:bg-[#404040] text-[#f5f5f5]"
                                : ""
                              : isDarkMode
                              ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                              : ""
                          }
                        >
                          {score}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className={labelClass}>Evidence</Label>
                    <Textarea
                      value={currentQuestion.evidence || ""}
                      onChange={(e) =>
                        handleQuestionAnswer(
                          currentQuestion.id,
                          currentQuestion.score || 0,
                          e.target.value
                        )
                      }
                      placeholder="Enter evidence or citations from your policies"
                      rows={4}
                      className={
                        isDarkMode
                          ? "bg-[#262626] border-[#262626] text-[#e5e5e5]"
                          : ""
                      }
                    />
                  </div>

                  {currentQuestion.recommendedAddendum && (
                    <div
                      className={`p-3 rounded-lg border ${
                        isDarkMode
                          ? "bg-blue-500/10 border-blue-500/50"
                          : "bg-blue-50 border-blue-200"
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <AlertTriangle
                          className={`h-4 w-4 mt-0.5 ${
                            isDarkMode ? "text-blue-400" : "text-blue-600"
                          }`}
                        />
                        <div>
                          <p
                            className={`text-sm font-medium ${
                              isDarkMode ? "text-blue-400" : "text-blue-900"
                            }`}
                          >
                            Recommended Addendum
                          </p>
                          <p
                            className={`text-xs mt-1 ${
                              isDarkMode ? "text-blue-300" : "text-blue-700"
                            }`}
                          >
                            {currentQuestion.recommendedAddendum}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4">
                    <div className="flex gap-2">
                      {currentQuestion.status === "auto_filled" && (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              handleAcceptAnswer(currentQuestion.id)
                            }
                            className={
                              isDarkMode
                                ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                                : ""
                            }
                          >
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Accept
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              handleRejectAnswer(currentQuestion.id)
                            }
                            className={
                              isDarkMode
                                ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                                : ""
                            }
                          >
                            <XCircle className="mr-2 h-4 w-4" />
                            Reject
                          </Button>
                        </>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        onClick={() =>
                          setCurrentQuestionIndex((prev) =>
                            Math.max(0, prev - 1)
                          )
                        }
                        disabled={currentQuestionIndex === 0}
                        className={
                          isDarkMode
                            ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                            : ""
                        }
                      >
                        <ChevronLeft className="mr-2 h-4 w-4" />
                        Previous
                      </Button>
                      <Button
                        onClick={() =>
                          setCurrentQuestionIndex((prev) =>
                            Math.min(filteredQuestions.length - 1, prev + 1)
                          )
                        }
                        disabled={
                          currentQuestionIndex === filteredQuestions.length - 1
                        }
                        className={
                          isDarkMode
                            ? "bg-[#262626] hover:bg-[#404040] text-[#f5f5f5]"
                            : ""
                        }
                      >
                        Next
                        <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="text-center text-sm text-muted-foreground">
                    Question {currentQuestionIndex + 1} of{" "}
                    {filteredQuestions.length}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 4: Report */}
        <TabsContent value="report" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className={`border ${cardClass}`}>
              <CardHeader>
                <CardTitle className={`text-lg ${cardTitleClass}`}>
                  Overall Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold mb-2">
                  {overallScore.toFixed(1)}/5.0
                </div>
                <Badge
                  className={
                    riskLevel === "Low"
                      ? "bg-green-500"
                      : riskLevel === "Medium"
                      ? "bg-yellow-500"
                      : "bg-red-500"
                  }
                >
                  {riskLevel} Risk
                </Badge>
              </CardContent>
            </Card>

            <Card className={`border ${cardClass}`}>
              <CardHeader>
                <CardTitle className={`text-lg ${cardTitleClass}`}>
                  Domain Scores
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {Object.entries(domainScores).map(([domain, data]) => {
                  const score = data.count > 0 ? data.total / data.count : 0;
                  return (
                    <div
                      key={domain}
                      className="flex items-center justify-between"
                    >
                      <span className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {domain}
                      </span>
                      <span
                        className={`font-semibold ${
                          isDarkMode ? "text-[#f5f5f5]" : ""
                        }`}
                      >
                        {score.toFixed(1)}
                      </span>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card className={`border ${cardClass}`}>
              <CardHeader>
                <CardTitle className={`text-lg ${cardTitleClass}`}>
                  Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Answered
                    </span>
                    <span className={mutedTextClass}>
                      {
                        assessmentData.questions.filter(
                          (q) => q.score !== undefined
                        ).length
                      }{" "}
                      / {assessmentData.questions.length}
                    </span>
                  </div>
                  <Progress
                    value={
                      (assessmentData.questions.filter(
                        (q) => q.score !== undefined
                      ).length /
                        assessmentData.questions.length) *
                      100
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className={`border ${cardClass}`}>
            <CardHeader>
              <CardTitle className={cardTitleClass}>Top AI Risks</CardTitle>
              <CardDescription className={cardDescClass}>
                Prioritized gaps requiring attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {assessmentData.questions
                  .filter((q) => q.score === undefined || q.score < 4)
                  .sort((a, b) => {
                    const riskA = a.priority * a.weight * (5 - (a.score || 0));
                    const riskB = b.priority * b.weight * (5 - (b.score || 0));
                    return riskB - riskA;
                  })
                  .slice(0, 10)
                  .map((q) => (
                    <div
                      key={q.id}
                      className={`p-3 rounded-lg border ${
                        isDarkMode
                          ? "bg-[#262626] border-[#404040]"
                          : "bg-muted"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p
                            className={`text-sm font-medium ${
                              isDarkMode ? "text-[#f5f5f5]" : ""
                            }`}
                          >
                            {q.text}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge
                              variant="outline"
                              className={
                                isDarkMode
                                  ? "border-[#404040] text-[#e5e5e5]"
                                  : ""
                              }
                            >
                              {q.domain}
                            </Badge>
                            {q.score !== undefined && (
                              <Badge
                                variant="outline"
                                className={
                                  isDarkMode
                                    ? "border-[#404040] text-[#e5e5e5]"
                                    : ""
                                }
                              >
                                Score: {q.score}/5
                              </Badge>
                            )}
                            {q.owaspMapping && q.owaspMapping.length > 0 && (
                              <Badge
                                variant="outline"
                                className={
                                  isDarkMode
                                    ? "border-[#404040] text-[#e5e5e5]"
                                    : ""
                                }
                              >
                                OWASP: {q.owaspMapping.join(", ")}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>

          {/* OWASP LLM Risk Heatmap */}
          <Card className={`border ${cardClass}`}>
            <CardHeader>
              <CardTitle className={cardTitleClass}>
                OWASP LLM Top 10 Mapping
              </CardTitle>
              <CardDescription className={cardDescClass}>
                Coverage of OWASP LLM security risks
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                {Object.entries(OWASP_LLM_MAPPING).map(([code, name]) => {
                  const mappedQuestions = assessmentData.questions.filter((q) =>
                    q.owaspMapping?.includes(code)
                  );
                  const avgScore =
                    mappedQuestions.length > 0
                      ? mappedQuestions.reduce(
                          (sum, q) => sum + (q.score || 0),
                          0
                        ) / mappedQuestions.length
                      : 0;
                  const riskColor =
                    avgScore >= 4
                      ? "bg-green-500"
                      : avgScore >= 2.5
                      ? "bg-yellow-500"
                      : "bg-red-500";

                  return (
                    <div
                      key={code}
                      className={`p-3 rounded-lg border ${
                        isDarkMode
                          ? "bg-[#262626] border-[#404040]"
                          : "bg-muted"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div className={`w-3 h-3 rounded-full ${riskColor}`} />
                        <span
                          className={`text-xs font-medium ${
                            isDarkMode ? "text-[#e5e5e5]" : ""
                          }`}
                        >
                          {code}
                        </span>
                      </div>
                      <p
                        className={`text-xs ${
                          isDarkMode
                            ? "text-[#a3a3a3]"
                            : "text-muted-foreground"
                        }`}
                      >
                        {name}
                      </p>
                      <p
                        className={`text-xs mt-1 ${
                          isDarkMode ? "text-[#e5e5e5]" : ""
                        }`}
                      >
                        Score: {avgScore.toFixed(1)}/5
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Save Dialog */}
      <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
        <DialogContent
          className={
            isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
          }
        >
          <DialogHeader>
            <DialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
              Save Assessment
            </DialogTitle>
            <DialogDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
              Your assessment will be saved locally and can be resumed later.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setSaveDialogOpen(false)}
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                  : ""
              }
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveAssessment}
              className={
                isDarkMode
                  ? "bg-[#262626] hover:bg-[#404040] text-[#f5f5f5]"
                  : ""
              }
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Load Dialog */}
      <Dialog open={loadDialogOpen} onOpenChange={setLoadDialogOpen}>
        <DialogContent
          className={
            isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
          }
        >
          <DialogHeader>
            <DialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
              Load Assessment
            </DialogTitle>
            <DialogDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
              Upload a previously saved assessment JSON file.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Input
              type="file"
              accept=".json"
              onChange={handleLoadAssessment}
              className={inputClass}
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setLoadDialogOpen(false)}
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                  : ""
              }
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Evidence Pack Export Dialog */}
      <Dialog
        open={evidenceExportDialogOpen}
        onOpenChange={setEvidenceExportDialogOpen}
      >
        <DialogContent
          className={
            isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
          }
        >
          <DialogHeader>
            <DialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
              Export Evidence Pack
            </DialogTitle>
            <DialogDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
              Export question answers with evidence citations for audit purposes
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex gap-2">
              <Button
                onClick={() => handleExportEvidencePack("csv")}
                className={
                  isDarkMode
                    ? "bg-[#262626] hover:bg-[#404040] text-[#f5f5f5]"
                    : ""
                }
              >
                <FileSpreadsheet className="mr-2 h-4 w-4" />
                Export CSV
              </Button>
              <Button
                onClick={() => handleExportEvidencePack("json")}
                className={
                  isDarkMode
                    ? "bg-[#262626] hover:bg-[#404040] text-[#f5f5f5]"
                    : ""
                }
              >
                <FileText className="mr-2 h-4 w-4" />
                Export JSON
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setEvidenceExportDialogOpen(false)}
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                  : ""
              }
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Policy Addendum Dialog */}
      <Dialog open={addendumDialogOpen} onOpenChange={setAddendumDialogOpen}>
        <DialogContent
          className={`max-w-4xl ${
            isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
          }`}
        >
          <DialogHeader>
            <DialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
              AI Policy Addendum
            </DialogTitle>
            <DialogDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
              Generated policy addendum for identified gaps
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 max-h-[60vh] overflow-y-auto">
            <pre
              className={`text-sm p-4 rounded-lg border ${
                isDarkMode
                  ? "bg-[#262626] border-[#404040] text-[#e5e5e5]"
                  : "bg-muted"
              }`}
            >
              {generatePolicyAddendum()}
            </pre>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setAddendumDialogOpen(false)}
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                  : ""
              }
            >
              Close
            </Button>
            <Button
              onClick={handleExportPolicyAddendum}
              className={
                isDarkMode
                  ? "bg-[#262626] hover:bg-[#404040] text-[#f5f5f5]"
                  : ""
              }
            >
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Roadmap Dialog */}
      <Dialog open={roadmapDialogOpen} onOpenChange={setRoadmapDialogOpen}>
        <DialogContent
          className={`max-w-4xl ${
            isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
          }`}
        >
          <DialogHeader>
            <DialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
              30/60/90 Day Remediation Roadmap
            </DialogTitle>
            <DialogDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
              Phased action plan for addressing AI governance gaps
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 max-h-[60vh] overflow-y-auto">
            {/* 30 Days */}
            <div>
              <h3
                className={`text-lg font-semibold mb-3 flex items-center gap-2 ${
                  isDarkMode ? "text-[#f5f5f5]" : ""
                }`}
              >
                <Calendar className="h-5 w-5 text-red-500" />
                0-30 Days (Critical)
              </h3>
              <div className="space-y-2">
                {roadmap["30"].map((q) => (
                  <div
                    key={q.id}
                    className={`p-3 rounded-lg border ${
                      isDarkMode ? "bg-[#262626] border-[#404040]" : "bg-muted"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p
                          className={`text-sm font-medium ${
                            isDarkMode ? "text-[#f5f5f5]" : ""
                          }`}
                        >
                          {q.text}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge
                            variant="outline"
                            className={
                              isDarkMode
                                ? "border-[#404040] text-[#e5e5e5]"
                                : ""
                            }
                          >
                            Owner: {q.owner}
                          </Badge>
                          <Badge
                            variant="outline"
                            className={
                              isDarkMode
                                ? "border-[#404040] text-[#e5e5e5]"
                                : ""
                            }
                          >
                            Effort: {q.effort}
                          </Badge>
                          <Badge
                            variant="outline"
                            className={
                              isDarkMode
                                ? "border-[#404040] text-[#e5e5e5]"
                                : ""
                            }
                          >
                            {q.domain}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {roadmap["30"].length === 0 && (
                  <p className={`text-sm ${mutedTextClass}`}>
                    No critical items
                  </p>
                )}
              </div>
            </div>

            {/* 60 Days */}
            <div>
              <h3
                className={`text-lg font-semibold mb-3 flex items-center gap-2 ${
                  isDarkMode ? "text-[#f5f5f5]" : ""
                }`}
              >
                <Calendar className="h-5 w-5 text-yellow-500" />
                31-60 Days (High Priority)
              </h3>
              <div className="space-y-2">
                {roadmap["60"].map((q) => (
                  <div
                    key={q.id}
                    className={`p-3 rounded-lg border ${
                      isDarkMode ? "bg-[#262626] border-[#404040]" : "bg-muted"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p
                          className={`text-sm font-medium ${
                            isDarkMode ? "text-[#f5f5f5]" : ""
                          }`}
                        >
                          {q.text}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge
                            variant="outline"
                            className={
                              isDarkMode
                                ? "border-[#404040] text-[#e5e5e5]"
                                : ""
                            }
                          >
                            Owner: {q.owner}
                          </Badge>
                          <Badge
                            variant="outline"
                            className={
                              isDarkMode
                                ? "border-[#404040] text-[#e5e5e5]"
                                : ""
                            }
                          >
                            Effort: {q.effort}
                          </Badge>
                          <Badge
                            variant="outline"
                            className={
                              isDarkMode
                                ? "border-[#404040] text-[#e5e5e5]"
                                : ""
                            }
                          >
                            {q.domain}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {roadmap["60"].length === 0 && (
                  <p className={`text-sm ${mutedTextClass}`}>
                    No high priority items
                  </p>
                )}
              </div>
            </div>

            {/* 90 Days */}
            <div>
              <h3
                className={`text-lg font-semibold mb-3 flex items-center gap-2 ${
                  isDarkMode ? "text-[#f5f5f5]" : ""
                }`}
              >
                <Calendar className="h-5 w-5 text-green-500" />
                61-90 Days (Medium Priority)
              </h3>
              <div className="space-y-2">
                {roadmap["90"].map((q) => (
                  <div
                    key={q.id}
                    className={`p-3 rounded-lg border ${
                      isDarkMode ? "bg-[#262626] border-[#404040]" : "bg-muted"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p
                          className={`text-sm font-medium ${
                            isDarkMode ? "text-[#f5f5f5]" : ""
                          }`}
                        >
                          {q.text}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge
                            variant="outline"
                            className={
                              isDarkMode
                                ? "border-[#404040] text-[#e5e5e5]"
                                : ""
                            }
                          >
                            Owner: {q.owner}
                          </Badge>
                          <Badge
                            variant="outline"
                            className={
                              isDarkMode
                                ? "border-[#404040] text-[#e5e5e5]"
                                : ""
                            }
                          >
                            Effort: {q.effort}
                          </Badge>
                          <Badge
                            variant="outline"
                            className={
                              isDarkMode
                                ? "border-[#404040] text-[#e5e5e5]"
                                : ""
                            }
                          >
                            {q.domain}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {roadmap["90"].length === 0 && (
                  <p className={`text-sm ${mutedTextClass}`}>
                    No medium priority items
                  </p>
                )}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setRoadmapDialogOpen(false)}
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                  : ""
              }
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}

export default AIScanPage;
