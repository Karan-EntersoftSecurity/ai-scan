"use client";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  Globe,
  Calendar,
  FolderKanban,
  Briefcase,
  Building2,
  User,
} from "lucide-react";
import { Organisation } from "./types";
import { getStatusBadgeVariant } from "./utils";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface OrganisationCardProps {
  organisation: Organisation;
  onEdit: (organisation: Organisation) => void;
  onDelete: (organisation: Organisation) => void;
}

export function OrganisationCard({
  organisation,
  onEdit,
  onDelete,
}: OrganisationCardProps) {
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
            <div
              className={`h-12 w-12 rounded-full flex items-center justify-center ${
                isDarkMode ? "bg-[#262626]" : "bg-foreground"
              }`}
            >
              <Building2
                className={`h-6 w-6 ${
                  isDarkMode ? "text-[#f5f5f5]" : "text-background"
                }`}
              />
            </div>
            <div>
              <Link
                href={`/dashboard/superadmin/projects?organisationId=${organisation.id}`}
                className={isDarkMode ? "text-[#e5e5e5] hover:text-[#f5f5f5]" : ""}
              >
                <CardTitle
                  className={`text-lg hover:underline cursor-pointer ${
                    isDarkMode ? "text-[#f5f5f5]" : ""
                  }`}
                >
                  {organisation.name}
                </CardTitle>
              </Link>
              <CardDescription
                className={`mt-1 ${isDarkMode ? "text-[#737373]" : ""}`}
              >
                ID: {organisation.id}
              </CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={getStatusBadgeVariant(organisation.status)}>
              {organisation.status}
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
                className={isDarkMode ? "bg-[#171717] border-[#262626]" : "bg-neutral-300"}
              >
                <DropdownMenuItem
                  className={
                    isDarkMode
                      ? "text-[#e5e5e5] hover:bg-[#262626]"
                      : "bg-accent hover:bg-accent/80"
                  }
                  onClick={() => onEdit(organisation)}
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
                  onClick={() => onDelete(organisation)}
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
              className={`min-w-[80px] ${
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
              {organisation.email}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <span
              className={`min-w-[80px] ${
                isDarkMode ? "text-[#737373]" : "text-muted-foreground"
              }`}
            >
              Contact No:
            </span>
            <span
              className={`font-medium ${isDarkMode ? "text-[#e5e5e5]" : ""}`}
            >
              {organisation.phone}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Globe
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <span
              className={`min-w-[80px] ${
                isDarkMode ? "text-[#737373]" : "text-muted-foreground"
              }`}
            >
              Website:
            </span>
            <span
              className={`font-medium break-all ${
                isDarkMode ? "text-[#e5e5e5]" : ""
              }`}
            >
              {organisation.website}
            </span>
          </div>
          {organisation.salesPerson && (
            <div className="flex items-center gap-2 text-sm">
              <User
                className={`h-4 w-4 shrink-0 ${
                  isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                }`}
              />
              <span
                className={`min-w-[80px] ${
                  isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                }`}
              >
                Sales Person:
              </span>
              <span
                className={`font-medium break-all ${
                  isDarkMode ? "text-[#e5e5e5]" : ""
                }`}
              >
                {organisation.salesPerson}
              </span>
            </div>
          )}
        </div>

        <Separator className={isDarkMode ? "bg-[#262626]" : ""} />

        {/* Additional Information */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Calendar
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <span
              className={`min-w-[100px] ${
                isDarkMode ? "text-[#737373]" : "text-muted-foreground"
              }`}
            >
              Created At:
            </span>
            <span
              className={`font-medium ${isDarkMode ? "text-[#e5e5e5]" : ""}`}
            >
              {new Date(organisation.createdAt).toLocaleDateString()}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <FolderKanban
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <span
              className={`min-w-[100px] ${
                isDarkMode ? "text-[#737373]" : "text-muted-foreground"
              }`}
            >
              No of Projects:
            </span>
            <Badge variant="outline">{organisation.projectsCount}</Badge>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Briefcase
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <span
              className={`min-w-[100px] ${
                isDarkMode ? "text-[#737373]" : "text-muted-foreground"
              }`}
            >
              Industry:
            </span>
            <Badge variant="outline">{organisation.industry}</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

