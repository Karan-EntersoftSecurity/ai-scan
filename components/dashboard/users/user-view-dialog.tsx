"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Label } from "@/components/ui/label";
import { Mail, Phone, Calendar, Shield } from "lucide-react";
import { User } from "./types";
import { getStatusBadgeVariant, getInitials } from "./utils";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface UserViewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: User | null;
}

export function UserViewDialog({
  open,
  onOpenChange,
  user,
}: UserViewDialogProps) {
  const isDarkMode = useDarkMode();
  if (!user) return null;

  const cardClass = isDarkMode
    ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
    : "";
  const cardTitleClass = isDarkMode ? "text-[#f5f5f5]" : "";
  const mutedTextClass = isDarkMode ? "text-[#737373]" : "text-muted-foreground";
  const labelClass = isDarkMode ? "text-[#f5f5f5]" : "";
  const bodyTextClass = isDarkMode ? "text-[#e5e5e5]" : "";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`sm:max-w-[700px] max-h-[90vh] overflow-y-auto ${
          isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : "bg-[#f5f5f5]"
        }`}
      >
        <DialogHeader>
          <DialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
            User Information
          </DialogTitle>
          <DialogDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
            View complete information about the user
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          {/* User Avatar and Name */}
          <Card className={cardClass}>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center gap-4">
                <Avatar className="h-24 w-24">
                  <AvatarFallback
                    className={`font-semibold text-2xl ${
                      isDarkMode
                        ? "bg-[#262626] text-[#f5f5f5]"
                        : "bg-foreground text-background"
                    }`}
                  >
                    {getInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3
                    className={`text-2xl font-bold mb-1 ${
                      isDarkMode ? "text-[#f5f5f5]" : ""
                    }`}
                  >
                    {user.name}
                  </h3>
                  <p className={`text-sm ${mutedTextClass}`}>
                    User ID: {user.id}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className={cardClass}>
            <CardHeader>
              <CardTitle className={`text-lg ${cardTitleClass}`}>
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Mail className={`h-4 w-4 ${mutedTextClass}`} />
                    <Label className={`text-sm font-medium ${mutedTextClass}`}>
                      Email Address
                    </Label>
                  </div>
                  <p className={`text-sm font-medium pl-6 ${bodyTextClass}`}>
                    {user.email}
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Phone className={`h-4 w-4 ${mutedTextClass}`} />
                    <Label className={`text-sm font-medium ${mutedTextClass}`}>
                      Phone Number
                    </Label>
                  </div>
                  <p className={`text-sm font-medium pl-6 ${bodyTextClass}`}>
                    {user.phone}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Account Information */}
          <Card className={cardClass}>
            <CardHeader>
              <CardTitle className={`text-lg ${cardTitleClass}`}>
                Account Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className={`h-4 w-4 ${mutedTextClass}`} />
                    <Label className={`text-sm font-medium ${mutedTextClass}`}>
                      Role
                    </Label>
                  </div>
                  <div className="pl-6">
                    <Badge variant="outline" className="font-medium">
                      {user.role}
                    </Badge>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-4 w-4 shrink-0 flex items-center justify-center">
                      <div
                        className={`h-2 w-2 rounded-full ${
                          user.status === "active"
                            ? "bg-green-500"
                            : "bg-gray-400"
                        }`}
                      />
                    </div>
                    <Label className={`text-sm font-medium ${mutedTextClass}`}>
                      Status
                    </Label>
                  </div>
                  <div className="pl-6">
                    <Badge
                      variant={getStatusBadgeVariant(user.status)}
                      className="font-medium"
                    >
                      {user.status}
                    </Badge>
                  </div>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className={`h-4 w-4 ${mutedTextClass}`} />
                    <Label className={`text-sm font-medium ${mutedTextClass}`}>
                      Created At
                    </Label>
                  </div>
                  <p className={`text-sm font-medium pl-6 ${bodyTextClass}`}>
                    {new Date(user.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className={isDarkMode ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]" : ""}
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

