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
import { ClientFormData } from "./types";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface ClientFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  formData: ClientFormData;
  onFormDataChange: (data: ClientFormData) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function ClientFormDialog({
  open,
  onOpenChange,
  formData,
  onFormDataChange,
  onSubmit,
}: ClientFormDialogProps) {
  const isDarkMode = useDarkMode();
  const inputClass = isDarkMode
    ? "bg-[#262626] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373] focus:border-[#404040]"
    : "";
  const labelClass = isDarkMode ? "text-[#f5f5f5]" : "";
  const selectTriggerClass = isDarkMode
    ? "bg-[#262626] border-[#262626] text-[#e5e5e5]"
    : "";
  const selectContentClass = isDarkMode
    ? "bg-[#171717] border-[#262626]"
    : "bg-white border shadow-lg";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`sm:max-w-[600px] ${
          isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : "bg-[#f5f5f5]"
        }`}
      >
        <DialogHeader>
          <DialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
            Add New Client
          </DialogTitle>
          <DialogDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
            Create a new client by filling in the details below.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="client-name" className={labelClass}>
                Full Name *
              </Label>
              <Input
                id="client-name"
                placeholder="Enter client's full name"
                value={formData.name}
                onChange={(e) =>
                  onFormDataChange({ ...formData, name: e.target.value })
                }
                required
                className={inputClass}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="client-email" className={labelClass}>
                Email *
              </Label>
              <Input
                id="client-email"
                type="email"
                placeholder="Enter client's email address"
                value={formData.email}
                onChange={(e) =>
                  onFormDataChange({ ...formData, email: e.target.value })
                }
                required
                className={inputClass}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="client-phone" className={labelClass}>
                Phone Number *
              </Label>
              <Input
                id="client-phone"
                type="tel"
                placeholder="Enter client's phone number"
                value={formData.phone}
                onChange={(e) =>
                  onFormDataChange({ ...formData, phone: e.target.value })
                }
                required
                className={inputClass}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="client-status" className={labelClass}>
                Status *
              </Label>
              <Select
                value={formData.status}
                onValueChange={(value: "active" | "inactive") =>
                  onFormDataChange({ ...formData, status: value })
                }
                required
              >
                <SelectTrigger id="client-status" className={selectTriggerClass}>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent className={selectContentClass}>
                  <SelectItem
                    value="active"
                    className={
                      isDarkMode
                        ? "data-[highlighted]:bg-[#262626] data-[state=checked]:bg-[#262626] data-[state=checked]:text-[#f5f5f5] text-[#e5e5e5]"
                        : ""
                    }
                  >
                    Active
                  </SelectItem>
                  <SelectItem
                    value="inactive"
                    className={
                      isDarkMode
                        ? "data-[highlighted]:bg-[#262626] data-[state=checked]:bg-[#262626] data-[state=checked]:text-[#f5f5f5] text-[#e5e5e5]"
                        : ""
                    }
                  >
                    Inactive
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className={isDarkMode ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]" : ""}
            >
              Cancel
            </Button>
            <Button type="submit" variant="dark">
              Add Client
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

