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
import type { ManagementFormData, ManagementAction } from "./types";

interface ManagementDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  action: ManagementAction;
  formData: ManagementFormData;
  onFormDataChange: (data: ManagementFormData) => void;
  availableUsers: string[];
  isDarkMode: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ManagementDialog({
  open,
  onOpenChange,
  action,
  formData,
  onFormDataChange,
  availableUsers,
  isDarkMode,
  onConfirm,
  onCancel,
}: ManagementDialogProps) {
  const getTitle = () => {
    switch (action) {
      case "assign":
        return "Assign Checklist";
      case "transfer":
        return "Transfer Checklist";
      case "reject":
        return "Reject Checklist";
      case "extend":
        return "Extend Checklist";
      default:
        return "";
    }
  };

  const getDescription = () => {
    switch (action) {
      case "assign":
        return "Assign this checklist to a team member";
      case "transfer":
        return "Transfer this checklist to another team member";
      case "reject":
        return "Reject this checklist with a reason";
      case "extend":
        return "Extend the deadline for this checklist";
      default:
        return "";
    }
  };

  const getActionLabel = () => {
    switch (action) {
      case "assign":
        return "Assign";
      case "transfer":
        return "Transfer";
      case "reject":
        return "Reject";
      case "extend":
        return "Extend";
      default:
        return "Confirm";
    }
  };

  if (!action) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`max-w-md ${
          isDarkMode
            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
            : "bg-white"
        }`}
      >
        <DialogHeader>
          <DialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
            {getTitle()}
          </DialogTitle>
          <DialogDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
            {getDescription()}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          {action === "assign" && (
            <div className="grid gap-2">
              <Label
                htmlFor="assignTo"
                className={isDarkMode ? "text-[#e5e5e5]" : ""}
              >
                Assign To *
              </Label>
              <select
                id="assignTo"
                className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                  isDarkMode
                    ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                    : "border-input bg-background"
                }`}
                value={formData.assignTo}
                onChange={(e) =>
                  onFormDataChange({
                    ...formData,
                    assignTo: e.target.value,
                  })
                }
                required
              >
                <option value="">Select a user</option>
                {availableUsers.map((user) => (
                  <option key={user} value={user}>
                    {user}
                  </option>
                ))}
              </select>
            </div>
          )}

          {action === "transfer" && (
            <div className="grid gap-2">
              <Label
                htmlFor="transferTo"
                className={isDarkMode ? "text-[#e5e5e5]" : ""}
              >
                Transfer To *
              </Label>
              <select
                id="transferTo"
                className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                  isDarkMode
                    ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                    : "border-input bg-background"
                }`}
                value={formData.transferTo}
                onChange={(e) =>
                  onFormDataChange({
                    ...formData,
                    transferTo: e.target.value,
                  })
                }
                required
              >
                <option value="">Select a user</option>
                {availableUsers.map((user) => (
                  <option key={user} value={user}>
                    {user}
                  </option>
                ))}
              </select>
            </div>
          )}

          {action === "reject" && (
            <div className="grid gap-2">
              <Label
                htmlFor="rejectionReason"
                className={isDarkMode ? "text-[#e5e5e5]" : ""}
              >
                Rejection Reason *
              </Label>
              <textarea
                id="rejectionReason"
                className={`flex min-h-[100px] w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                  isDarkMode
                    ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                    : "border-input bg-background"
                }`}
                placeholder="Enter rejection reason..."
                value={formData.rejectionReason}
                onChange={(e) =>
                  onFormDataChange({
                    ...formData,
                    rejectionReason: e.target.value,
                  })
                }
                required
              />
            </div>
          )}

          {action === "extend" && (
            <div className="grid gap-2">
              <Label
                htmlFor="extendedDate"
                className={isDarkMode ? "text-[#e5e5e5]" : ""}
              >
                Extended Date *
              </Label>
              <Input
                id="extendedDate"
                type="date"
                className={
                  isDarkMode
                    ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                    : ""
                }
                value={formData.extendedDate}
                onChange={(e) =>
                  onFormDataChange({
                    ...formData,
                    extendedDate: e.target.value,
                  })
                }
                required
                min={new Date().toISOString().split("T")[0]}
              />
            </div>
          )}
        </div>
        <DialogFooter
          className={`shrink-0 border-t pt-4 mt-4 flex justify-end gap-2 ${
            isDarkMode ? "border-[#262626] bg-[#171717]" : "bg-[#f5f5f5]"
          }`}
        >
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className={
              isDarkMode
                ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                : ""
            }
          >
            Cancel
          </Button>
          <Button type="button" variant="dark" onClick={onConfirm}>
            {getActionLabel()}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

