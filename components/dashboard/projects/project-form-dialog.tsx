"use client";

import { useState } from "react";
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
  const handleClose = (open: boolean) => {
    onOpenChange(open);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px] bg-[#f5f5f5] flex flex-col max-h-[90vh]">
        <DialogHeader className="shrink-0">
          <DialogTitle>
            {editingId ? "Edit Project" : "Add New Project"}
          </DialogTitle>
          <DialogDescription>
            {editingId
              ? "Update the project details below."
              : "Create a new project by filling in the details below."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="flex flex-col flex-1 min-h-0">
          <div className="grid gap-4 py-4 overflow-y-auto flex-1 pr-2">
            <div className="grid gap-2">
              <Label htmlFor="name">Project Name *</Label>
              <Input
                id="name"
                placeholder="Enter project name"
                value={formData.name || ""}
                onChange={(e) =>
                  onFormDataChange({ ...formData, name: e.target.value })
                }
                required
              />
            </div>
            {!organisationId && (
              <div className="grid gap-2">
                <Label htmlFor="organisationId">Organisation *</Label>
                <select
                  id="organisationId"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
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
              <Label htmlFor="description">Description *</Label>
              <Input
                id="description"
                placeholder="Enter project description"
                value={formData.description || ""}
                onChange={(e) =>
                  onFormDataChange({ ...formData, description: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="projectType">Project Type *</Label>
              <select
                id="projectType"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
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
              <Label htmlFor="projectManager">Project Manager *</Label>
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
              <Label htmlFor="assignTester">Assign Tester *</Label>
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
              <Label htmlFor="reviewer">Reviewer *</Label>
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
              <Label htmlFor="client">Client *</Label>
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
              <Label htmlFor="targetUrl">Target URL/IP *</Label>
              <Input
                id="targetUrl"
                placeholder="Enter target URL or IP address"
                value={formData.targetUrl || ""}
                onChange={(e) =>
                  onFormDataChange({ ...formData, targetUrl: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="testingType">Testing Type *</Label>
              <select
                id="testingType"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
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
              <Label htmlFor="technology">Project Technology *</Label>
              <Input
                id="technology"
                placeholder="e.g., React, Node.js, Python"
                value={formData.technology || ""}
                onChange={(e) =>
                  onFormDataChange({ ...formData, technology: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="labelingType">Labeling Type *</Label>
              <select
                id="labelingType"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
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
                  <Label htmlFor="whiteLabelClient">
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
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="endClient">End Client *</Label>
                  <Input
                    id="endClient"
                    placeholder="Enter end client name"
                    value={formData.endClient || ""}
                    onChange={(e) =>
                      onFormDataChange({ ...formData, endClient: e.target.value })
                    }
                    required
                  />
                </div>
              </>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="status">Status *</Label>
                <select
                  id="status"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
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
                <Label htmlFor="priority">Priority *</Label>
                <select
                  id="priority"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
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
                <Label htmlFor="startDate">Start Date *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      id="startDate"
                      variant="outline"
                      className={`w-full justify-start text-left font-normal ${
                        !formData.startDate && "text-muted-foreground"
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
                    className="w-auto p-2 bg-white dark:bg-card"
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
                      className="bg-white dark:bg-card rounded-md"
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="endDate">End Date *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      id="endDate"
                      variant="outline"
                      className={`w-full justify-start text-left font-normal ${
                        !formData.endDate && "text-muted-foreground"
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
                    className="w-auto p-2 bg-white dark:bg-card"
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
                      className="bg-white dark:bg-card rounded-md"
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>
          <DialogFooter className="shrink-0 border-t pt-4 mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleClose(false)}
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

