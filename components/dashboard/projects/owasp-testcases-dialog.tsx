"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Save } from "lucide-react";
import { useDarkMode } from "@/hooks/use-dark-mode";
import { OWASPTestcasesFormData } from "./types";

interface OWASPTestcasesDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  formData: OWASPTestcasesFormData;
  onFormDataChange: (data: OWASPTestcasesFormData) => void;
  onSave?: () => void;
}

const OWASP_TOP_10 = [
  { id: "brokenAccessControl", name: "Broken Access Control" },
  { id: "cryptographicFailures", name: "Cryptographic Failures" },
  { id: "injection", name: "Injection", required: true },
  { id: "insecureDesign", name: "Insecure Design" },
  { id: "securityMisconfiguration", name: "Security Misconfiguration", required: true },
  { id: "vulnerableComponents", name: "Vulnerable and Outdated Components" },
  { id: "authFailures", name: "Identification and Authentication Failures" },
  { id: "dataIntegrityFailures", name: "Software and Data Integrity Failures", required: true },
  { id: "loggingFailures", name: "Security Logging and Monitoring Failures" },
  { id: "ssrf", name: "Server Side Request Forgery", required: true },
];

const STATUS_OPTIONS = [
  { value: "pass", label: "Pass" },
  { value: "critical", label: "Critical" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
  { value: "informational", label: "Informational" },
  { value: "na", label: "NA" },
];

export function OWASPTestcasesDialog({
  open,
  onOpenChange,
  formData,
  onFormDataChange,
  onSave,
}: OWASPTestcasesDialogProps) {
  const isDarkMode = useDarkMode();

  const handleSave = () => {
    if (onSave) {
      onSave();
    }
  };

  const handleStatusChange = (testcaseId: string, value: string) => {
    onFormDataChange({
      ...formData,
      [testcaseId]: value as "pass" | "critical" | "high" | "medium" | "low" | "informational" | "na" | "",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`sm:max-w-[800px] max-h-[90vh] flex flex-col ${
          isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : "bg-[#f5f5f5]"
        }`}
      >
        <DialogHeader className="shrink-0">
          <DialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
            OWASP Top 10 Testcases
          </DialogTitle>
          <DialogDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
            Select the status for each OWASP Top 10 test case.
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto py-4">
          <div className="space-y-6">
            {OWASP_TOP_10.map((testcase) => (
              <div
                key={testcase.id}
                className={`p-4 rounded-lg border ${
                  isDarkMode
                    ? "bg-[#262626] border-[#404040]"
                    : "bg-white border-gray-200"
                }`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Label
                    className={`text-sm font-semibold ${
                      isDarkMode ? "text-[#f5f5f5]" : "text-gray-900"
                    }`}
                  >
                    {testcase.name}
                  </Label>
                  {testcase.required && (
                    <span className="text-red-500 text-xs">*</span>
                  )}
                </div>
                <RadioGroup
                  value={formData[testcase.id as keyof OWASPTestcasesFormData] || ""}
                  onValueChange={(value) => handleStatusChange(testcase.id, value)}
                  className="flex flex-wrap gap-4"
                >
                  {STATUS_OPTIONS.map((option) => (
                    <div key={option.value} className="flex items-center space-x-2">
                      <RadioGroupItem
                        value={option.value}
                        id={`${testcase.id}-${option.value}`}
                        className={
                          isDarkMode
                            ? "border-[#404040] data-[state=checked]:border-primary"
                            : ""
                        }
                      />
                      <Label
                        htmlFor={`${testcase.id}-${option.value}`}
                        className={`text-sm font-normal cursor-pointer ${
                          isDarkMode ? "text-[#e5e5e5]" : "text-gray-700"
                        }`}
                      >
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            ))}
          </div>
        </div>

        <DialogFooter className="shrink-0 border-t pt-4 mt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            className={
              isDarkMode
                ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                : ""
            }
          >
            Cancel
          </Button>
          <Button type="button" variant="dark" onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

