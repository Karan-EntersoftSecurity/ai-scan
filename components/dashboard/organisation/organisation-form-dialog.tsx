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

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px] bg-[#f5f5f5] max-h-[90vh] flex flex-col">
        <DialogHeader className="shrink-0">
          <DialogTitle>
            {editingId ? "Edit Organisation" : "Add New Organisation"}
          </DialogTitle>
          <DialogDescription>
            {editingId
              ? "Update the organisation details below."
              : "Create a new organisation by filling in the details below."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="flex flex-col flex-1 min-h-0">
          <div className="grid gap-4 py-4 overflow-y-auto flex-1">
            <div className="grid gap-2">
              <Label htmlFor="name">Organisation Name *</Label>
              <Input
                id="name"
                placeholder="Enter organisation name"
                value={formData.name}
                onChange={(e) =>
                  onFormDataChange({ ...formData, name: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="logo">Company Logo</Label>
              <Input
                id="logo"
                type="file"
                accept="image/*"
                onChange={handleLogoChange}
                className="cursor-pointer"
              />
              {logoPreview && (
                <div className="mt-2">
                  <Label className="text-xs text-muted-foreground mb-1 block">
                    Logo Preview:
                  </Label>
                  <div className="border rounded-md p-2 bg-white dark:bg-card inline-flex items-center justify-center max-w-full">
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
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                placeholder="contact@example.com"
                value={formData.email}
                onChange={(e) =>
                  onFormDataChange({ ...formData, email: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 234-567-8900"
                value={formData.phone}
                onChange={(e) =>
                  onFormDataChange({ ...formData, phone: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                type="url"
                placeholder="www.example.com"
                value={formData.website}
                onChange={(e) =>
                  onFormDataChange({ ...formData, website: e.target.value })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="salesPerson">Sales Person</Label>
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
                    />
                  </div>
                </PopoverTrigger>
                <PopoverContent
                  className="w-[300px] p-0 bg-white dark:bg-card border border-input shadow-lg flex flex-col"
                  align="start"
                  side="bottom"
                  sideOffset={4}
                  onOpenAutoFocus={(e) => e.preventDefault()}
                >
                  <Command
                    shouldFilter={false}
                    className="bg-white dark:bg-card flex flex-col h-full max-h-[300px]"
                  >
                    <CommandInput
                      placeholder="Search sales person..."
                      value={salesPersonQuery}
                      onValueChange={setSalesPersonQuery}
                    />
                    <CommandList className="flex-1 overflow-y-auto max-h-[250px]">
                      <CommandEmpty>No sales person found.</CommandEmpty>
                      <CommandGroup>
                        {filteredSalesPersonUsers.map((user) => (
                          <CommandItem
                            key={user.id}
                            value={`${user.name} ${user.email}`}
                            onSelect={() => handleSalesPersonSelect(user)}
                            className="cursor-pointer aria-selected:bg-accent"
                          >
                            <div className="flex flex-col gap-0.5 py-1.5 w-full">
                              <span className="font-medium text-sm leading-tight">
                                {user.name}
                              </span>
                              <span className="text-xs text-muted-foreground leading-tight">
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
              <Label htmlFor="industry">Industry *</Label>
              <Input
                id="industry"
                placeholder="e.g., Technology, IT Services"
                value={formData.industry}
                onChange={(e) =>
                  onFormDataChange({ ...formData, industry: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="status">Status *</Label>
              <select
                id="status"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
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
          <DialogFooter className="shrink-0 border-t pt-4 mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleClose(false)}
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

