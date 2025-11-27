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
import { Organisation } from "./types";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface DeleteOrganisationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organisation: Organisation | null;
  onConfirm: () => void;
}

export function DeleteOrganisationDialog({
  open,
  onOpenChange,
  organisation,
  onConfirm,
}: DeleteOrganisationDialogProps) {
  const isDarkMode = useDarkMode();
  
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent
        className={
          isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : "bg-[#f5f5f5]"
        }
      >
        <AlertDialogHeader>
          <AlertDialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
            Are you sure?
          </AlertDialogTitle>
          <AlertDialogDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
            This action cannot be undone. This will permanently delete the
            organisation{" "}
            <span className="font-semibold">{organisation?.name}</span> and all
            associated data.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            className={isDarkMode ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]" : ""}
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

