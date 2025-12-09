"use client";

import { useRef, useState, useEffect } from "react";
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
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { OrganisationFormData } from "./types";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface User {
  id: string;
  name: string;
  email: string;
}

interface OrganisationFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  formData: OrganisationFormData;
  onFormDataChange: (data: OrganisationFormData) => void;
  editingId: string | null;
  onSubmit: (e: React.FormEvent) => void;
  users?: User[];
}

export function OrganisationFormDialog({
  open,
  onOpenChange,
  formData,
  onFormDataChange,
  editingId,
  onSubmit,
  users = [],
}: OrganisationFormDialogProps) {
  const isDarkMode = useDarkMode();
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [salesPersonMentionOpen, setSalesPersonMentionOpen] = useState(false);
  const [salesPersonQuery, setSalesPersonQuery] = useState("");
  const salesPersonRef = useRef<HTMLInputElement>(null);

  // Set logo preview when formData.logo changes (for editing)
  useEffect(() => {
    if (formData.logo && !logoFile) {
      setLogoPreview(formData.logo);
    }
  }, [formData.logo, logoFile]);

  // Filter users for mentions
  const filteredSalesPersonUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(salesPersonQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(salesPersonQuery.toLowerCase())
  );

  const handleClose = (open: boolean) => {
    onOpenChange(open);
    if (!open) {
      setLogoFile(null);
      setLogoPreview(null);
      setSalesPersonMentionOpen(false);
      setSalesPersonQuery("");
    }
  };

  const handleSalesPersonChange = (value: string) => {
    onFormDataChange({ ...formData, salesPerson: value });

    const cursorPosition =
      salesPersonRef.current?.selectionStart || value.length;
    const textBeforeCursor = value.substring(0, cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf("@");

    if (lastAtIndex !== -1) {
      const query = textBeforeCursor.substring(lastAtIndex + 1).trim();
      if (!query.includes(" ") && query.length >= 0) {
        setSalesPersonQuery(query);
        setSalesPersonMentionOpen(true);
      } else {
        setSalesPersonMentionOpen(false);
      }
    } else {
      setSalesPersonMentionOpen(false);
    }
  };

  const handleSalesPersonSelect = (user: User) => {
    const currentValue = formData.salesPerson;
    const cursorPosition =
      salesPersonRef.current?.selectionStart || currentValue.length;
    const textBeforeCursor = currentValue.substring(0, cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf("@");
    const textAfterCursor = currentValue.substring(cursorPosition);

    if (lastAtIndex !== -1) {
      const beforeMention = currentValue.substring(0, lastAtIndex);
      const newValue = `${beforeMention}@${user.name} ${textAfterCursor}`;
      onFormDataChange({ ...formData, salesPerson: newValue });
      setSalesPersonMentionOpen(false);
      setSalesPersonQuery("");

      // Set cursor position after the mention
      setTimeout(() => {
        if (salesPersonRef.current) {
          const newPosition = lastAtIndex + user.name.length + 2; // +2 for @ and space
          salesPersonRef.current.setSelectionRange(newPosition, newPosition);
          salesPersonRef.current.focus();
        }
      }, 0);
    }
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      // Create preview URL and store as base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setLogoPreview(base64String);
        onFormDataChange({ ...formData, logo: base64String });
      };
      reader.readAsDataURL(file);
    }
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
        className={`sm:max-w-[600px] max-h-[90vh] flex flex-col ${
          isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : "bg-[#f5f5f5]"
        }`}
      >
        <DialogHeader className="shrink-0">
          <DialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
            {editingId ? "Edit Organisation" : "Add New Organisation"}
          </DialogTitle>
          <DialogDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
            {editingId
              ? "Update the organisation details below."
              : "Create a new organisation by filling in the details below."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="flex flex-col flex-1 min-h-0">
          <div className="grid gap-4 py-4 overflow-y-auto flex-1 px-2">
            <div className="grid gap-2">
              <Label htmlFor="name" className={labelClass}>
                Organisation Name *
              </Label>
              <Input
                id="name"
                placeholder="Enter organisation name"
                value={formData.name}
                onChange={(e) =>
                  onFormDataChange({ ...formData, name: e.target.value })
                }
                required
                className={inputClass}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="logo" className={labelClass}>
                Company Logo
              </Label>
              <Input
                id="logo"
                type="file"
                accept="image/*"
                onChange={handleLogoChange}
                className={`cursor-pointer ${inputClass}`}
              />
              {logoPreview && (
                <div className="mt-2">
                  <Label
                    className={`text-xs mb-1 block ${
                      isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                    }`}
                  >
                    Logo Preview:
                  </Label>
                  <div
                    className={`border rounded-md p-2 inline-flex items-center justify-center max-w-full ${
                      isDarkMode
                        ? "bg-[#262626] border-[#262626]"
                        : "bg-white"
                    }`}
                  >
                    <img
                      src={logoPreview}
                      alt="Logo preview"
                      className="h-16 w-16 object-contain max-w-full"
                    />
                  </div>
                </div>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email" className={labelClass}>
                Email *
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="contact@example.com"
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
                placeholder="+1 234-567-8900"
                value={formData.phone}
                onChange={(e) =>
                  onFormDataChange({ ...formData, phone: e.target.value })
                }
                required
                className={inputClass}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="website" className={labelClass}>
                Website
              </Label>
              <Input
                id="website"
                type="url"
                placeholder="www.example.com"
                value={formData.website}
                onChange={(e) =>
                  onFormDataChange({ ...formData, website: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="salesPerson" className={labelClass}>
                Sales Person
              </Label>
              <Popover open={salesPersonMentionOpen}>
                <PopoverTrigger asChild>
                  <div className="w-full">
                    <Input
                      ref={salesPersonRef}
                      id="salesPerson"
                      placeholder="Type @ to mention a sales person"
                      value={formData.salesPerson || ""}
                      onChange={(e) => handleSalesPersonChange(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") {
                          setSalesPersonMentionOpen(false);
                        }
                      }}
                      onBlur={() => {
                        setTimeout(
                          () => setSalesPersonMentionOpen(false),
                          200
                        );
                      }}
                      className={inputClass}
                    />
                  </div>
                </PopoverTrigger>
                <PopoverContent
                  className={`w-[300px] p-0 border shadow-lg flex flex-col ${
                    isDarkMode
                      ? "bg-[#171717] border-[#262626]"
                      : "bg-white border-input"
                  }`}
                  align="start"
                  side="bottom"
                  sideOffset={4}
                  onOpenAutoFocus={(e) => e.preventDefault()}
                >
                  <Command
                    shouldFilter={false}
                    className={`flex flex-col h-full max-h-[300px] ${
                      isDarkMode ? "bg-[#171717]" : "bg-white"
                    }`}
                  >
                    <CommandInput
                      placeholder="Search sales person..."
                      value={salesPersonQuery}
                      onValueChange={setSalesPersonQuery}
                      className={isDarkMode ? "text-[#e5e5e5]" : ""}
                    />
                    <CommandList className="flex-1 overflow-y-auto max-h-[250px]">
                      <CommandEmpty
                        className={isDarkMode ? "text-[#737373]" : ""}
                      >
                        No sales person found.
                      </CommandEmpty>
                      <CommandGroup>
                        {filteredSalesPersonUsers.map((user) => (
                          <CommandItem
                            key={user.id}
                            value={`${user.name} ${user.email}`}
                            onSelect={() => handleSalesPersonSelect(user)}
                            className={`cursor-pointer ${
                              isDarkMode
                                ? "text-[#e5e5e5] aria-selected:bg-[#262626]"
                                : "aria-selected:bg-accent"
                            }`}
                          >
                            <div className="flex flex-col gap-0.5 py-1.5 w-full">
                              <span className="font-medium text-sm leading-tight">
                                {user.name}
                              </span>
                              <span
                                className={`text-xs leading-tight ${
                                  isDarkMode
                                    ? "text-[#737373]"
                                    : "text-muted-foreground"
                                }`}
                              >
                                {user.email}
                              </span>
                            </div>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="industry" className={labelClass}>
                Industry *
              </Label>
              <Input
                id="industry"
                placeholder="e.g., Technology, IT Services"
                value={formData.industry}
                onChange={(e) =>
                  onFormDataChange({ ...formData, industry: e.target.value })
                }
                required
                className={inputClass}
              />
            </div>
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
                value={formData.status}
                onChange={(e) =>
                  onFormDataChange({
                    ...formData,
                    status: e.target.value as "active" | "inactive",
                  })
                }
                required
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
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
              className={isDarkMode ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]" : ""}
            >
              Cancel
            </Button>
            <Button type="submit" variant="dark">
              {editingId ? "Update Organisation" : "Create Organisation"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

