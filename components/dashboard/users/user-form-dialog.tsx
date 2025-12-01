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
import { useDarkMode } from "@/hooks/use-dark-mode";

interface UserFormData {
  name: string;
  email: string;
  phone: string;
  role: string;
  status: "active" | "inactive";
}

interface UserFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  formData: UserFormData;
  onFormDataChange: (data: UserFormData) => void;
  editingId: string | null;
  onSubmit: (e: React.FormEvent) => void;
  userRole?: string; // Current user's role (client or superadmin)
}

export function UserFormDialog({
  open,
  onOpenChange,
  formData,
  onFormDataChange,
  editingId,
  onSubmit,
  userRole,
}: UserFormDialogProps) {
  const isDarkMode = useDarkMode();
  const handleClose = (open: boolean) => {
    onOpenChange(open);
  };

  // Get role options based on user role
  const getRoleOptions = () => {
    if (userRole === "client") {
      return [{ value: "Developer", label: "Developer" }];
    } else {
      return [
        { value: "Admin", label: "Admin" },
        { value: "Client", label: "Client" },
        { value: "Tester", label: "Tester" },
        { value: "Developer", label: "Developer" },
      ];
    }
  };

  const roleOptions = getRoleOptions();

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
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        className={`sm:max-w-[600px] ${
          isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : "bg-[#f5f5f5]"
        }`}
      >
        <DialogHeader>
          <DialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
            {editingId ? "Edit User" : "Add New User"}
          </DialogTitle>
          <DialogDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
            {editingId
              ? "Update user information below."
              : "Create a new user by filling in the details below."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name" className={labelClass}>
                Full Name *
              </Label>
              <Input
                id="name"
                placeholder="Enter user's full name"
                value={formData.name}
                onChange={(e) =>
                  onFormDataChange({ ...formData, name: e.target.value })
                }
                required
                className={inputClass}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email" className={labelClass}>
                Email *
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter user's email address"
                value={formData.email}
                onChange={(e) =>
                  onFormDataChange({ ...formData, email: e.target.value })
                }
                required
                className={inputClass}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone" className={labelClass}>
                Phone Number *
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="Enter user's phone number"
                value={formData.phone}
                onChange={(e) =>
                  onFormDataChange({ ...formData, phone: e.target.value })
                }
                required
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="role" className={labelClass}>
                  Role *
                </Label>
                <Select
                  value={formData.role}
                  onValueChange={(value) =>
                    onFormDataChange({ ...formData, role: value })
                  }
                  required
                >
                  <SelectTrigger id="role" className={selectTriggerClass}>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent className={selectContentClass}>
                    {roleOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="status" className={labelClass}>
                  Status *
                </Label>
                <Select
                  value={formData.status}
                  onValueChange={(value: "active" | "inactive") =>
                    onFormDataChange({ ...formData, status: value })
                  }
                  required
                >
                  <SelectTrigger id="status" className={selectTriggerClass}>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent className={selectContentClass}>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleClose(false)}
              className={isDarkMode ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]" : ""}
            >
              Cancel
            </Button>
            <Button type="submit" variant="dark">
              {editingId ? "Update User" : "Add User"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

