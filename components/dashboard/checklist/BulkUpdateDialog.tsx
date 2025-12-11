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
import type { BulkUpdateData } from "./types";

interface BulkUpdateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  bulkUpdateData: BulkUpdateData;
  onBulkUpdateDataChange: (data: BulkUpdateData) => void;
  selectedItemsCount: number;
  isDarkMode: boolean;
  onConfirm: () => void;
}

export function BulkUpdateDialog({
  open,
  onOpenChange,
  bulkUpdateData,
  onBulkUpdateDataChange,
  selectedItemsCount,
  isDarkMode,
  onConfirm,
}: BulkUpdateDialogProps) {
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
            Bulk Update Checklist Items
          </DialogTitle>
          <DialogDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
            Update status and pass/fail for {selectedItemsCount} selected
            item(s)
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="grid gap-2">
            <Label
              htmlFor="bulk-status"
              className={isDarkMode ? "text-[#e5e5e5]" : ""}
            >
              Status *
            </Label>
            <select
              id="bulk-status"
              className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                isDarkMode
                  ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                  : "border-input bg-background"
              }`}
              value={bulkUpdateData.status}
              onChange={(e) =>
                onBulkUpdateDataChange({
                  ...bulkUpdateData,
                  status: e.target.value as
                    | "not tested"
                    | "applicable"
                    | "not display NA",
                })
              }
              required
            >
              <option value="not tested">Not Tested</option>
              <option value="applicable">Applicable</option>
              <option value="not display NA">Not Display NA</option>
            </select>
          </div>
          <div className="grid gap-2">
            <Label
              htmlFor="bulk-passFail"
              className={isDarkMode ? "text-[#e5e5e5]" : ""}
            >
              Pass/Fail *
            </Label>
            <select
              id="bulk-passFail"
              className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                isDarkMode
                  ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                  : "border-input bg-background"
              }`}
              value={bulkUpdateData.passFail}
              onChange={(e) =>
                onBulkUpdateDataChange({
                  ...bulkUpdateData,
                  passFail: e.target.value as
                    | "not vulnerable"
                    | "vulnerable"
                    | "Informational"
                    | "observational",
                })
              }
              required
            >
              <option value="not vulnerable">Not Vulnerable</option>
              <option value="vulnerable">Vulnerable</option>
              <option value="Informational">Informational</option>
              <option value="observational">Observational</option>
            </select>
          </div>
        </div>
        <DialogFooter
          className={`shrink-0 border-t pt-4 mt-4 flex justify-end gap-2 ${
            isDarkMode ? "border-[#262626] bg-[#171717]" : "bg-[#f5f5f5]"
          }`}
        >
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
          <Button type="button" variant="dark" onClick={onConfirm}>
            Update {selectedItemsCount} Item(s)
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

