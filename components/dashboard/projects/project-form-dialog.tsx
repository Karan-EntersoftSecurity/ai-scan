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
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { Calendar } from "lucide-react";
import { ProjectFormData, User, Organisation } from "./types";
import { MentionInput } from "./mention-input";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface ProjectFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  formData: ProjectFormData;
  onFormDataChange: (data: ProjectFormData) => void;
  editingId: string | null;
  onSubmit: (e: React.FormEvent) => void;
  users?: User[];
  organisations?: Organisation[];
  organisationId?: string | null;
}

export function ProjectFormDialog({
  open,
  onOpenChange,
  formData,
  onFormDataChange,
  editingId,
  onSubmit,
  users = [],
  organisations = [],
  organisationId,
}: ProjectFormDialogProps) {
  const isDarkMode = useDarkMode();
  const handleClose = (open: boolean) => {
    onOpenChange(open);
  };

  const inputClass = isDarkMode
    ? "bg-[#262626] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373] focus:border-[#404040]"
    : "";
  const labelClass = isDarkMode ? "text-[#f5f5f5]" : "";
  const selectClass = isDarkMode
    ? "bg-[#262626] border-[#262626] text-[#e5e5e5]"
    : "";

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        className={`sm:max-w-[600px] flex flex-col max-h-[90vh] ${
          isDarkMode
            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
            : "bg-[#f5f5f5]"
        }`}
      >
        <DialogHeader className="shrink-0">
          <DialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
            {editingId ? "Edit Project" : "Add New Project"}
          </DialogTitle>
          <DialogDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
            {editingId
              ? "Update the project details below."
              : "Create a new project by filling in the details below."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="flex flex-col flex-1 min-h-0">
          <div className="grid gap-4 py-4 overflow-y-auto flex-1 pr-2">
            <div className="grid gap-2">
              <Label htmlFor="name" className={labelClass}>
                Project Name *
              </Label>
              <Input
                id="name"
                placeholder="Enter project name"
                value={formData.name || ""}
                onChange={(e) =>
                  onFormDataChange({ ...formData, name: e.target.value })
                }
                required
                className={inputClass}
              />
            </div>
            {!organisationId && (
              <div className="grid gap-2">
                <Label htmlFor="organisationId" className={labelClass}>
                  Organisation *
                </Label>
                <select
                  id="organisationId"
                  className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                    isDarkMode
                      ? "bg-[#262626] border-[#262626] text-[#e5e5e5]"
                      : "border-input bg-background"
                  }`}
                  value={formData.organisationId || ""}
                  onChange={(e) =>
                    onFormDataChange({
                      ...formData,
                      organisationId: e.target.value || "",
                    })
                  }
                  required
                >
                  <option value="">Select Organisation</option>
                  {organisations.map((org) => (
                    <option key={org.id} value={org.id}>
                      {org.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="grid gap-2">
              <Label htmlFor="description" className={labelClass}>
                Description *
              </Label>
              <Input
                id="description"
                placeholder="Enter project description"
                value={formData.description || ""}
                onChange={(e) =>
                  onFormDataChange({ ...formData, description: e.target.value })
                }
                required
                className={inputClass}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="projectType" className={labelClass}>
                Project Type *
              </Label>
              <select
                id="projectType"
                className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                  isDarkMode
                    ? "bg-[#262626] border-[#262626] text-[#e5e5e5]"
                    : "border-input bg-background"
                }`}
                value={formData.projectType || ""}
                onChange={(e) =>
                  onFormDataChange({ ...formData, projectType: e.target.value })
                }
                required
              >
                <option value="">Select Project Type</option>
                <option value="WAPT">WAPT</option>
                <option value="MAPT">MAPT</option>
                <option value="WSPT">WSPT</option>
                <option value="NTPT">NTPT</option>
                <option value="SCR">SCR</option>
                <option value="smart contract audit">
                  smart contract audit
                </option>
              </select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="projectManager" className={labelClass}>
                Project Manager *
              </Label>
              <MentionInput
                id="projectManager"
                label="Project Manager"
                placeholder="Type @ to mention a user"
                value={formData.projectManager}
                onChange={(value) =>
                  onFormDataChange({ ...formData, projectManager: value })
                }
                users={users}
                searchPlaceholder="Search users..."
                emptyMessage="No users found."
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="assignTester" className={labelClass}>
                Assign Tester *
              </Label>
              <MentionInput
                id="assignTester"
                label="Assign Tester"
                placeholder="Type @ to mention a tester"
                value={formData.assignTester}
                onChange={(value) =>
                  onFormDataChange({ ...formData, assignTester: value })
                }
                users={users}
                searchPlaceholder="Search testers..."
                emptyMessage="No testers found."
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="reviewer" className={labelClass}>
                Reviewer *
              </Label>
              <MentionInput
                id="reviewer"
                label="Reviewer"
                placeholder="Type @ to mention a reviewer"
                value={formData.reviewer}
                onChange={(value) =>
                  onFormDataChange({ ...formData, reviewer: value })
                }
                users={users}
                searchPlaceholder="Search reviewers..."
                emptyMessage="No reviewers found."
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="client" className={labelClass}>
                Client *
              </Label>
              <MentionInput
                id="client"
                label="Client"
                placeholder="Type @ to mention a client"
                value={formData.client}
                onChange={(value) =>
                  onFormDataChange({ ...formData, client: value })
                }
                users={users}
                searchPlaceholder="Search clients..."
                emptyMessage="No clients found."
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="targetUrl" className={labelClass}>
                Target URL/IP *
              </Label>
              <Input
                id="targetUrl"
                placeholder="Enter target URL or IP address"
                value={formData.targetUrl || ""}
                onChange={(e) =>
                  onFormDataChange({ ...formData, targetUrl: e.target.value })
                }
                required
                className={inputClass}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="testingType" className={labelClass}>
                Testing Type *
              </Label>
              <select
                id="testingType"
                className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                  isDarkMode
                    ? "bg-[#262626] border-[#262626] text-[#e5e5e5]"
                    : "border-input bg-background"
                }`}
                value={formData.testingType || ""}
                onChange={(e) =>
                  onFormDataChange({ ...formData, testingType: e.target.value })
                }
                required
              >
                <option value="">Select Testing Type</option>
                <option value="Blackbox">Blackbox</option>
                <option value="White box">White box</option>
                <option value="Grey box">Grey box</option>
              </select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="technology" className={labelClass}>
                Project Technology *
              </Label>
              <Input
                id="technology"
                placeholder="e.g., React, Node.js, Python"
                value={formData.technology || ""}
                onChange={(e) =>
                  onFormDataChange({ ...formData, technology: e.target.value })
                }
                required
                className={inputClass}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="labelingType" className={labelClass}>
                Labeling Type *
              </Label>
              <select
                id="labelingType"
                className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                  isDarkMode
                    ? "bg-[#262626] border-[#262626] text-[#e5e5e5]"
                    : "border-input bg-background"
                }`}
                value={formData.labelingType || "direct"}
                onChange={(e) =>
                  onFormDataChange({
                    ...formData,
                    labelingType: e.target.value as "direct" | "white-label",
                    whiteLabelClient:
                      e.target.value === "white-label"
                        ? formData.whiteLabelClient
                        : "",
                    endClient:
                      e.target.value === "white-label"
                        ? formData.endClient
                        : "",
                  })
                }
                required
              >
                <option value="direct">Direct Labeling</option>
                <option value="white-label">White Labeling</option>
              </select>
            </div>
            {formData.labelingType === "white-label" && (
              <>
                <div className="grid gap-2">
                  <Label htmlFor="whiteLabelClient" className={labelClass}>
                    White Label Client *
                  </Label>
                  <Input
                    id="whiteLabelClient"
                    placeholder="Enter white label client name"
                    value={formData.whiteLabelClient || ""}
                    onChange={(e) =>
                      onFormDataChange({
                        ...formData,
                        whiteLabelClient: e.target.value,
                      })
                    }
                    required
                    className={inputClass}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="endClient" className={labelClass}>
                    End Client *
                  </Label>
                  <Input
                    id="endClient"
                    placeholder="Enter end client name"
                    value={formData.endClient || ""}
                    onChange={(e) =>
                      onFormDataChange({
                        ...formData,
                        endClient: e.target.value,
                      })
                    }
                    required
                    className={inputClass}
                  />
                </div>
              </>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="status" className={labelClass}>
                  Status *
                </Label>
                <select
                  id="status"
                  className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                    isDarkMode
                      ? "bg-[#262626] border-[#262626] text-[#e5e5e5]"
                      : "border-input bg-background"
                  }`}
                  value={formData.status || "active"}
                  onChange={(e) =>
                    onFormDataChange({
                      ...formData,
                      status: e.target.value as
                        | "active"
                        | "inactive"
                        | "completed"
                        | "on-hold",
                    })
                  }
                  required
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="completed">Completed</option>
                  <option value="on-hold">On Hold</option>
                </select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="priority" className={labelClass}>
                  Priority *
                </Label>
                <select
                  id="priority"
                  className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                    isDarkMode
                      ? "bg-[#262626] border-[#262626] text-[#e5e5e5]"
                      : "border-input bg-background"
                  }`}
                  value={formData.priority || "medium"}
                  onChange={(e) =>
                    onFormDataChange({
                      ...formData,
                      priority: e.target.value as
                        | "low"
                        | "medium"
                        | "high"
                        | "critical",
                    })
                  }
                  required
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="startDate" className={labelClass}>
                  Start Date *
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      id="startDate"
                      variant="outline"
                      className={`w-full justify-start text-left font-normal ${
                        !formData.startDate && "text-muted-foreground"
                      } ${
                        isDarkMode
                          ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                          : ""
                      }`}
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      {formData.startDate ? (
                        format(new Date(formData.startDate), "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className={`w-auto p-2 ${
                      isDarkMode ? "bg-[#171717] border-[#262626]" : "bg-white"
                    }`}
                    align="start"
                  >
                    <CalendarComponent
                      mode="single"
                      selected={
                        formData.startDate
                          ? new Date(formData.startDate)
                          : undefined
                      }
                      onSelect={(date) => {
                        if (date) {
                          onFormDataChange({
                            ...formData,
                            startDate: format(date, "yyyy-MM-dd"),
                          });
                        }
                      }}
                      initialFocus
                      className={
                        isDarkMode
                          ? "bg-[#171717] rounded-md"
                          : "bg-white rounded-md"
                      }
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="endDate" className={labelClass}>
                  End Date *
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      id="endDate"
                      variant="outline"
                      className={`w-full justify-start text-left font-normal ${
                        !formData.endDate && "text-muted-foreground"
                      } ${
                        isDarkMode
                          ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                          : ""
                      }`}
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      {formData.endDate ? (
                        format(new Date(formData.endDate), "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className={`w-auto p-2 ${
                      isDarkMode ? "bg-[#171717] border-[#262626]" : "bg-white"
                    }`}
                    align="start"
                  >
                    <CalendarComponent
                      mode="single"
                      selected={
                        formData.endDate
                          ? new Date(formData.endDate)
                          : undefined
                      }
                      onSelect={(date) => {
                        if (date) {
                          onFormDataChange({
                            ...formData,
                            endDate: format(date, "yyyy-MM-dd"),
                          });
                        }
                      }}
                      initialFocus
                      className={
                        isDarkMode
                          ? "bg-[#171717] rounded-md"
                          : "bg-white rounded-md"
                      }
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>
          <DialogFooter
            className={`shrink-0 border-t pt-4 mt-4 ${
              isDarkMode ? "border-[#262626]" : ""
            }`}
          >
            <Button
              type="button"
              variant="outline"
              onClick={() => handleClose(false)}
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                  : ""
              }
            >
              Cancel
            </Button>
            <Button type="submit" variant="dark">
              {editingId ? "Update Project" : "Create Project"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
