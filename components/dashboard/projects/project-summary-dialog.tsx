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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { Calendar, Download } from "lucide-react";
import { SummaryFormData } from "./types";
import { generateProjectSummaryPDF } from "./pdf-generator";

interface ProjectSummaryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  formData: SummaryFormData;
  onFormDataChange: (data: SummaryFormData) => void;
  onDownload: () => void;
}

export function ProjectSummaryDialog({
  open,
  onOpenChange,
  formData,
  onFormDataChange,
  onDownload,
}: ProjectSummaryDialogProps) {
  const handleDownload = () => {
    generateProjectSummaryPDF(formData);
    onDownload();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[1200px] bg-[#f5f5f5] max-h-[90vh] flex flex-col">
        <DialogHeader className="shrink-0">
          <DialogTitle>Project Summary</DialogTitle>
          <DialogDescription>
            Fill in the project summary details and download as PDF.
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="flex flex-col flex-1 min-h-0"
        >
          <div className="grid gap-6 py-4 overflow-y-auto flex-1">
            {/* Top Section - Control Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4 bg-white rounded-lg border">
              <div className="grid gap-2">
                <Label>Vulnerabilities list in summary section</Label>
                <RadioGroup
                  value={formData.vulnerabilitiesInSummary}
                  onValueChange={(value: "show" | "hide") =>
                    onFormDataChange({
                      ...formData,
                      vulnerabilitiesInSummary: value,
                    })
                  }
                  className="flex flex-row gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="show" id="vuln-show" />
                    <Label
                      htmlFor="vuln-show"
                      className="font-normal cursor-pointer"
                    >
                      Show
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="hide" id="vuln-hide" />
                    <Label
                      htmlFor="vuln-hide"
                      className="font-normal cursor-pointer"
                    >
                      Hide
                    </Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="grid gap-2">
                <Label>Show all issues in Report</Label>
                <RadioGroup
                  value={formData.showAllIssues}
                  onValueChange={(value: "show" | "hide") =>
                    onFormDataChange({
                      ...formData,
                      showAllIssues: value,
                    })
                  }
                  className="flex flex-row gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="show" id="issues-show" />
                    <Label
                      htmlFor="issues-show"
                      className="font-normal cursor-pointer"
                    >
                      Show
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="hide" id="issues-hide" />
                    <Label
                      htmlFor="issues-hide"
                      className="font-normal cursor-pointer"
                    >
                      Hide
                    </Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="grid gap-2">
                <Label>Secure or Unsecure</Label>
                <Select
                  value={formData.secureOrUnsecure}
                  onValueChange={(
                    value:
                      | "unsecure-red"
                      | "unsecure-orange"
                      | "unsecure-green"
                      | "secure"
                  ) =>
                    onFormDataChange({
                      ...formData,
                      secureOrUnsecure: value,
                    })
                  }
                >
                  <SelectTrigger className="!bg-white dark:!bg-background">
                    <SelectValue placeholder="Select security status" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-background">
                    <SelectItem
                      value="unsecure-red"
                      className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                    >
                      Unsecure-Red
                    </SelectItem>
                    <SelectItem
                      value="unsecure-orange"
                      className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                    >
                      Unsecure-Orange
                    </SelectItem>
                    <SelectItem
                      value="unsecure-green"
                      className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                    >
                      Unsecure-Green
                    </SelectItem>
                    <SelectItem
                      value="secure"
                      className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                    >
                      Secure
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Main Form Section - Three Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="companyName">My Company Name *</Label>
                  <Input
                    id="companyName"
                    placeholder="Enter company name"
                    value={formData.companyName}
                    onChange={(e) =>
                      onFormDataChange({
                        ...formData,
                        companyName: e.target.value,
                      })
                    }
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="vulnerabilitySerialNumber">
                    Vulnerability serial Number *
                  </Label>
                  <Input
                    id="vulnerabilitySerialNumber"
                    placeholder="Enter serial number"
                    value={formData.vulnerabilitySerialNumber}
                    onChange={(e) =>
                      onFormDataChange({
                        ...formData,
                        vulnerabilitySerialNumber: e.target.value,
                      })
                    }
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="reviewedBy">Reviewed By *</Label>
                  <Select
                    value={formData.reviewedBy}
                    onValueChange={(value) =>
                      onFormDataChange({
                        ...formData,
                        reviewedBy: value,
                      })
                    }
                    required
                  >
                    <SelectTrigger className="!bg-white dark:!bg-background">
                      <SelectValue placeholder="Select reviewer" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-background">
                      <SelectItem
                        value="manikanta"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        Manikanta Simgamsetti
                      </SelectItem>
                      <SelectItem
                        value="john"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        John Doe
                      </SelectItem>
                      <SelectItem
                        value="jane"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        Jane Smith
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="projectStartDate">
                    Project start Date *
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <Calendar className="mr-2 h-4 w-4" />
                        {formData.projectStartDate ? (
                          format(
                            new Date(formData.projectStartDate),
                            "PPP"
                          )
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent
                        mode="single"
                        selected={
                          formData.projectStartDate
                            ? new Date(formData.projectStartDate)
                            : undefined
                        }
                        onSelect={(date) =>
                          onFormDataChange({
                            ...formData,
                            projectStartDate: date
                              ? date.toISOString().split("T")[0]
                              : "",
                          })
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              {/* Middle Column */}
              <div className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="commentsDetails">Comments/Details *</Label>
                  <Input
                    id="commentsDetails"
                    placeholder="Enter comments"
                    value={formData.commentsDetails}
                    onChange={(e) =>
                      onFormDataChange({
                        ...formData,
                        commentsDetails: e.target.value,
                      })
                    }
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="firstPageTitle">First Page title *</Label>
                  <Select
                    value={formData.firstPageTitle}
                    onValueChange={(value) =>
                      onFormDataChange({
                        ...formData,
                        firstPageTitle: value,
                      })
                    }
                    required
                  >
                    <SelectTrigger className="!bg-white dark:!bg-background">
                      <SelectValue placeholder="Select title" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-background">
                      <SelectItem
                        value="wapt"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        Web Application Penetration Testing
                      </SelectItem>
                      <SelectItem
                        value="mapt"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        Mobile Application Penetration Testing
                      </SelectItem>
                      <SelectItem
                        value="wspt"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        Web Service Penetration Testing
                      </SelectItem>
                      <SelectItem
                        value="ntpt"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        Network Penetration Testing
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="releaseBy">Release By *</Label>
                  <Select
                    value={formData.releaseBy}
                    onValueChange={(value) =>
                      onFormDataChange({
                        ...formData,
                        releaseBy: value,
                      })
                    }
                    required
                  >
                    <SelectTrigger className="!bg-white dark:!bg-background">
                      <SelectValue placeholder="Select release by" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-background">
                      <SelectItem
                        value="paul"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        Paul Kang
                      </SelectItem>
                      <SelectItem
                        value="john"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        John Doe
                      </SelectItem>
                      <SelectItem
                        value="jane"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        Jane Smith
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="projectEndDate">Project end Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <Calendar className="mr-2 h-4 w-4" />
                        {formData.projectEndDate ? (
                          format(new Date(formData.projectEndDate), "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent
                        mode="single"
                        selected={
                          formData.projectEndDate
                            ? new Date(formData.projectEndDate)
                            : undefined
                        }
                        onSelect={(date) =>
                          onFormDataChange({
                            ...formData,
                            projectEndDate: date
                              ? date.toISOString().split("T")[0]
                              : "",
                          })
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="releaseNumber">Release Number *</Label>
                  <Input
                    id="releaseNumber"
                    placeholder="Enter release number"
                    value={formData.releaseNumber}
                    onChange={(e) =>
                      onFormDataChange({
                        ...formData,
                        releaseNumber: e.target.value,
                      })
                    }
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="author">Author *</Label>
                  <Select
                    value={formData.author}
                    onValueChange={(value) =>
                      onFormDataChange({
                        ...formData,
                        author: value,
                      })
                    }
                    required
                  >
                    <SelectTrigger className="!bg-white dark:!bg-background">
                      <SelectValue placeholder="None selected" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-background">
                      <SelectItem
                        value="none"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        None selected
                      </SelectItem>
                      <SelectItem
                        value="john"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        John Doe
                      </SelectItem>
                      <SelectItem
                        value="jane"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        Jane Smith
                      </SelectItem>
                      <SelectItem
                        value="mike"
                        className="data-[highlighted]:!bg-neutral-200 dark:data-[highlighted]:!bg-neutral-200"
                      >
                        Mike Johnson
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="projectReportDate">
                    Project Report Date *
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <Calendar className="mr-2 h-4 w-4" />
                        {formData.projectReportDate ? (
                          format(new Date(formData.projectReportDate), "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent
                        mode="single"
                        selected={
                          formData.projectReportDate
                            ? new Date(formData.projectReportDate)
                            : undefined
                        }
                        onSelect={(date) =>
                          onFormDataChange({
                            ...formData,
                            projectReportDate: date
                              ? date.toISOString().split("T")[0]
                              : "",
                          })
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>

            {/* Rich Text Editor Sections */}
            <div className="space-y-6">
              <div className="grid gap-2">
                <Label htmlFor="executiveSummary">Executive Summary *</Label>
                <textarea
                  id="executiveSummary"
                  placeholder="Enter executive summary..."
                  value={formData.executiveSummary}
                  onChange={(e) =>
                    onFormDataChange({
                      ...formData,
                      executiveSummary: e.target.value,
                    })
                  }
                  className="flex min-h-[200px] w-full rounded-lg border border-input bg-background px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="testMethodAndTools">
                  Test Method and Tools *
                </Label>
                <textarea
                  id="testMethodAndTools"
                  placeholder="Enter test method and tools..."
                  value={formData.testMethodAndTools}
                  onChange={(e) =>
                    onFormDataChange({
                      ...formData,
                      testMethodAndTools: e.target.value,
                    })
                  }
                  className="flex min-h-[200px] w-full rounded-lg border border-input bg-background px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="testedForScenariosDescription">
                  Tested for Scenarios Description
                </Label>
                <textarea
                  id="testedForScenariosDescription"
                  placeholder="Enter tested scenarios description..."
                  value={formData.testedForScenariosDescription}
                  onChange={(e) =>
                    onFormDataChange({
                      ...formData,
                      testedForScenariosDescription: e.target.value,
                    })
                  }
                  className="flex min-h-[200px] w-full rounded-lg border border-input bg-background px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                />
              </div>
            </div>

            {/* Testcases Section */}
            <div className="space-y-4 mt-6 border-t pt-6">
              <h3 className="text-lg font-semibold">Testcases</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column - Test Cases 1, 3, 5, 7, 9 */}
                <div className="space-y-4">
                  {[1, 3, 5, 7, 9].map((num) => {
                    const testCases = {
                      1: { title: "Broken Access Control", required: false },
                      3: { title: "Injection", required: true },
                      5: {
                        title: "Security Misconfiguration",
                        required: true,
                      },
                      7: {
                        title: "Identification and Authentication Failures",
                        required: false,
                      },
                      9: {
                        title: "Security Logging and Monitoring Failures",
                        required: false,
                      },
                    };
                    const options = [
                      "Pass",
                      "Critical",
                      "High",
                      "Medium",
                      "Low",
                      "Informational",
                      "NA",
                    ];
                    const fieldName =
                      `testCase${num}` as keyof typeof formData;
                    return (
                      <div key={num} className="space-y-2">
                        <Label className="text-sm font-medium">
                          {num}.{" "}
                          {testCases[num as keyof typeof testCases].title}{" "}
                          {testCases[num as keyof typeof testCases]
                            .required && (
                            <span className="text-red-500">*</span>
                          )}
                        </Label>
                        <RadioGroup
                          value={formData[fieldName] as string}
                          onValueChange={(value) =>
                            onFormDataChange({
                              ...formData,
                              [fieldName]: value,
                            })
                          }
                          className="flex flex-row gap-4 flex-wrap"
                        >
                          {options.map((option) => (
                            <div
                              key={option}
                              className="flex items-center space-x-2"
                            >
                              <RadioGroupItem
                                value={option}
                                id={`tc${num}-${option.toLowerCase()}`}
                              />
                              <Label
                                htmlFor={`tc${num}-${option.toLowerCase()}`}
                                className="font-normal cursor-pointer text-sm"
                              >
                                {option}
                              </Label>
                            </div>
                          ))}
                        </RadioGroup>
                      </div>
                    );
                  })}
                </div>

                {/* Right Column - Test Cases 2, 4, 6, 8, 10 */}
                <div className="space-y-4">
                  {[2, 4, 6, 8, 10].map((num) => {
                    const testCases = {
                      2: { title: "Cryptographic Failures", required: false },
                      4: { title: "Insecure Design", required: false },
                      6: {
                        title: "Vulnerable and Outdated Components",
                        required: false,
                      },
                      8: {
                        title: "Software and Data Integrity Failures",
                        required: true,
                      },
                      10: {
                        title: "Server Side Request Forgery",
                        required: true,
                      },
                    };
                    const options = [
                      "Pass",
                      "Critical",
                      "High",
                      "Medium",
                      "Low",
                      "Informational",
                      "NA",
                    ];
                    const fieldName =
                      `testCase${num}` as keyof typeof formData;
                    return (
                      <div key={num} className="space-y-2">
                        <Label className="text-sm font-medium">
                          {num}.{" "}
                          {testCases[num as keyof typeof testCases].title}{" "}
                          {testCases[num as keyof typeof testCases]
                            .required && (
                            <span className="text-red-500">*</span>
                          )}
                        </Label>
                        <RadioGroup
                          value={formData[fieldName] as string}
                          onValueChange={(value) =>
                            onFormDataChange({
                              ...formData,
                              [fieldName]: value,
                            })
                          }
                          className="flex flex-row gap-4 flex-wrap"
                        >
                          {options.map((option) => (
                            <div
                              key={option}
                              className="flex items-center space-x-2"
                            >
                              <RadioGroupItem
                                value={option}
                                id={`tc${num}-${option.toLowerCase()}`}
                              />
                              <Label
                                htmlFor={`tc${num}-${option.toLowerCase()}`}
                                className="font-normal cursor-pointer text-sm"
                              >
                                {option}
                              </Label>
                            </div>
                          ))}
                        </RadioGroup>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          <DialogFooter className="shrink-0 border-t pt-4 mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="button" variant="dark" onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

