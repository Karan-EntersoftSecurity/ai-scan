"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { NmapScanConfig } from "./types";

interface DeleteNmapConfigDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  configToDelete: NmapScanConfig | null;
  isDarkMode: boolean;
  onConfirm: () => void;
}

export function DeleteNmapConfigDialog({
  open,
  onOpenChange,
  configToDelete,
  isDarkMode,
  onConfirm,
}: DeleteNmapConfigDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent
        className={
          isDarkMode
            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
            : "bg-[#f5f5f5]"
        }
      >
        <AlertDialogHeader>
          <AlertDialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
            Are you absolutely sure?
          </AlertDialogTitle>
          <AlertDialogDescription
            className={isDarkMode ? "text-[#a3a3a3]" : ""}
          >
            This action cannot be undone. This will permanently delete the
            scanned configuration{" "}
            <span
              className={`font-semibold ${
                isDarkMode ? "text-[#e5e5e5]" : ""
              }`}
            >
              {configToDelete?.fileName}
            </span>{" "}
            and all associated scan data.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            className={
              isDarkMode
                ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                : ""
            }
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

