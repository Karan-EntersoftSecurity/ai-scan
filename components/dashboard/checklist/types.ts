export interface TestCase {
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
  // Management fields
  assignedTo?: string;
  transferredTo?: string;
  rejected?: boolean;
  rejectionReason?: string;
  extendedDate?: string;
  originalDueDate?: string;
}

export type ChecklistCategory =
  | "owasp"
  | "wasc"
  | "mapt"
  | "scr"
  | "wspt"
  | "static-analysis"
  | "dynamic-analysis";

export interface ChecklistFormData {
  name: string;
  status: "not tested" | "applicable" | "not display NA";
  passFail: "not vulnerable" | "vulnerable" | "Informational" | "observational";
  description: string;
  pocs: File | null;
  toolName: string;
  smartContractFile: string;
  // Dynamic Analysis fields
  smartContract: string;
  functionName: string;
  accessSpecifier: string;
  result: "positive" | "negative" | "informational" | "not applicable";
  additionalModifiers: string;
  inputParameters: string;
  secure: "yes" | "no";
  functionCode: string;
  observation: string;
  location: string;
  remediation: string;
  reference: string;
  reentrancy: "vulnerable" | "not vulnerable" | "not applicable";
  accessControl: "vulnerable" | "not vulnerable" | "not applicable";
  arithmetic: "vulnerable" | "not vulnerable" | "not applicable";
  businessLogic: "vulnerable" | "not vulnerable" | "not applicable";
  denialOfService: "vulnerable" | "not vulnerable" | "not applicable";
  timeManipulation: "vulnerable" | "not vulnerable" | "not applicable";
}

export interface BulkUpdateData {
  status: "not tested" | "applicable" | "not display NA";
  passFail: "not vulnerable" | "vulnerable" | "Informational" | "observational";
}

export interface ManagementFormData {
  assignTo: string;
  transferTo: string;
  rejectionReason: string;
  extendedDate: string;
}

export type ManagementAction = "assign" | "transfer" | "reject" | "extend" | null;

