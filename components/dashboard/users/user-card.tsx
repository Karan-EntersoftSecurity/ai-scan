"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MoreVertical,
  Edit,
  Trash2,
  Mail,
  Phone,
  Calendar,
  Shield,
  Eye,
} from "lucide-react";
import { User } from "./types";
import { getStatusBadgeVariant, getInitials } from "./utils";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface UserCardProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  onView: (user: User) => void;
}

export function UserCard({ user, onEdit, onDelete, onView }: UserCardProps) {
  const isDarkMode = useDarkMode();

  return (
    <Card
      className={`flex flex-col ${
        isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
      }`}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarFallback
                className={`font-semibold ${
                  isDarkMode
                    ? "bg-[#262626] text-[#f5f5f5]"
                    : "bg-foreground text-background"
                }`}
              >
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle
                className={`text-lg ${isDarkMode ? "text-[#f5f5f5]" : ""}`}
              >
                {user.name}
              </CardTitle>
              <CardDescription
                className={`mt-1 ${isDarkMode ? "text-[#737373]" : ""}`}
              >
                ID: {user.id}
              </CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant={getStatusBadgeVariant(user.status)}
              className={`capitalize border ${
                isDarkMode ? "border-[#404040]" : "border-neutral-300"
              }`}
            >
              {user.status}
            </Badge>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`h-8 w-8 ${
                    isDarkMode
                      ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                      : ""
                  }`}
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className={
                  isDarkMode
                    ? "bg-[#171717] border-[#262626]"
                    : "bg-neutral-300"
                }
              >
                <DropdownMenuItem
                  className={
                    isDarkMode
                      ? "text-[#e5e5e5] hover:bg-[#262626]"
                      : "bg-accent hover:bg-accent/80"
                  }
                  onClick={() => onView(user)}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  View User
                </DropdownMenuItem>
                <DropdownMenuItem
                  className={
                    isDarkMode
                      ? "text-[#e5e5e5] hover:bg-[#262626]"
                      : "bg-accent hover:bg-accent/80"
                  }
                  onClick={() => onEdit(user)}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                  className={
                    isDarkMode
                      ? "text-[#e5e5e5] hover:bg-[#262626]"
                      : "bg-destructive text-destructive-foreground hover:bg-destructive/90 focus:bg-destructive focus:text-destructive-foreground"
                  }
                  onClick={() => onDelete(user)}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        {/* Contact Information Section */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Mail
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <span
              className={`min-w-[60px] ${
                isDarkMode ? "text-[#737373]" : "text-muted-foreground"
              }`}
            >
              Email:
            </span>
            <span
              className={`font-medium break-all ${
                isDarkMode ? "text-[#e5e5e5]" : ""
              }`}
            >
              {user.email}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <span
              className={`min-w-[60px] ${
                isDarkMode ? "text-[#737373]" : "text-muted-foreground"
              }`}
            >
              Phone:
            </span>
            <span
              className={`font-medium ${isDarkMode ? "text-[#e5e5e5]" : ""}`}
            >
              {user.phone}
            </span>
          </div>
        </div>

        <Separator className={isDarkMode ? "bg-[#262626]" : ""} />

        {/* Additional Information */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Shield
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <span
              className={`min-w-[60px] ${
                isDarkMode ? "text-[#737373]" : "text-muted-foreground"
              }`}
            >
              Role:
            </span>
            <Badge variant="outline">{user.role}</Badge>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <span
              className={`min-w-[60px] ${
                isDarkMode ? "text-[#737373]" : "text-muted-foreground"
              }`}
            >
              Created:
            </span>
            <span
              className={`font-medium ${isDarkMode ? "text-[#e5e5e5]" : ""}`}
            >
              {new Date(user.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
