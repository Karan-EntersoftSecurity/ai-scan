export interface Project {
  id: string;
  name: string;
  organisationId: string;
  organisationName: string;
  description: string;
  projectType?: string;
  status: "active" | "inactive" | "completed" | "on-hold";
  priority: "low" | "medium" | "high" | "critical";
  startDate: string;
  endDate: string;
  projectManager: string;
  assignTester: string;
  reviewer: string;
  client: string;
  clientEmail?: string; // Email of the client who owns this project
  targetUrl: string;
  testingType: string;
  technology: string;
  labelingType?: "direct" | "white-label";
  whiteLabelClient?: string;
  endClient?: string;
  createdAt: string;
}

export type ViewMode = "cards" | "table";

export interface ProjectFormData {
  name: string;
  organisationId: string;
  description: string;
  projectType: string;
  status: "active" | "inactive" | "completed" | "on-hold";
  priority: "low" | "medium" | "high" | "critical";
  startDate: string;
  endDate: string;
  projectManager: string;
  assignTester: string;
  reviewer: string;
  client: string;
  targetUrl: string;
  testingType: string;
  technology: string;
  labelingType: "direct" | "white-label";
  whiteLabelClient: string;
  endClient: string;
}

export interface ClientFormData {
  name: string;
  email: string;
  phone: string;
  role: string;
  status: "active" | "inactive";
}

export interface SummaryFormData {
  vulnerabilitiesInSummary: "show" | "hide";
  showAllIssues: "show" | "hide";
  secureOrUnsecure:
    | "unsecure-red"
    | "unsecure-orange"
    | "unsecure-green"
    | "secure";
  companyName: string;
  vulnerabilitySerialNumber: string;
  reviewedBy: string;
  projectStartDate: string;
  commentsDetails: string;
  firstPageTitle: string;
  releaseBy: string;
  projectEndDate: string;
  releaseNumber: string;
  author: string;
  projectReportDate: string;
  executiveSummary: string;
  testMethodAndTools: string;
  testedForScenariosDescription: string;
  testCase1: "" | "Pass" | "Critical" | "High" | "Medium" | "Low" | "Informational" | "NA";
  testCase2: "" | "Pass" | "Critical" | "High" | "Medium" | "Low" | "Informational" | "NA";
  testCase3: "" | "Pass" | "Critical" | "High" | "Medium" | "Low" | "Informational" | "NA";
  testCase4: "" | "Pass" | "Critical" | "High" | "Medium" | "Low" | "Informational" | "NA";
  testCase5: "" | "Pass" | "Critical" | "High" | "Medium" | "Low" | "Informational" | "NA";
  testCase6: "" | "Pass" | "Critical" | "High" | "Medium" | "Low" | "Informational" | "NA";
  testCase7: "" | "Pass" | "Critical" | "High" | "Medium" | "Low" | "Informational" | "NA";
  testCase8: "" | "Pass" | "Critical" | "High" | "Medium" | "Low" | "Informational" | "NA";
  testCase9: "" | "Pass" | "Critical" | "High" | "Medium" | "Low" | "Informational" | "NA";
  testCase10: "" | "Pass" | "Critical" | "High" | "Medium" | "Low" | "Informational" | "NA";
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Organisation {
  id: string;
  name: string;
}

export type TestcaseStatus = "pass" | "critical" | "high" | "medium" | "low" | "informational" | "na" | "";

export interface OWASPTestcasesFormData {
  brokenAccessControl: TestcaseStatus;
  cryptographicFailures: TestcaseStatus;
  injection: TestcaseStatus;
  insecureDesign: TestcaseStatus;
  securityMisconfiguration: TestcaseStatus;
  vulnerableComponents: TestcaseStatus;
  authFailures: TestcaseStatus;
  dataIntegrityFailures: TestcaseStatus;
  loggingFailures: TestcaseStatus;
  ssrf: TestcaseStatus;
}

