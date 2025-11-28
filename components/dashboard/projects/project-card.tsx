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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  FolderKanban,
  Building2,
  User,
  Globe,
  Calendar,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
} from "lucide-react";
import { Project } from "./types";
import { getStatusBadgeVariant, getPriorityBadgeVariant } from "./utils";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface ProjectCardProps {
  project: Project;
  organisationId?: string | null;
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
  onView: (project: Project) => void;
}

export function ProjectCard({
  project,
  organisationId,
  onEdit,
  onDelete,
  onView,
}: ProjectCardProps) {
  const isDarkMode = useDarkMode();
  
  return (
    <Card
      className={`flex flex-col hover:shadow-lg transition-shadow duration-200 border-2 ${
        isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
      }`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div
              className={`h-14 w-14 rounded-lg flex items-center justify-center shrink-0 ${
                isDarkMode ? "bg-[#262626]" : "bg-foreground"
              }`}
            >
              <FolderKanban
                className={`h-7 w-7 ${
                  isDarkMode ? "text-[#f5f5f5]" : "text-background"
                }`}
              />
            </div>
            <div className="flex-1 min-w-0">
              <Link
                href={`/dashboard/superadmin/projects/vulnerability?projectId=${
                  project.id
                }${organisationId ? `&organisationId=${organisationId}` : ""}`}
                className={isDarkMode ? "text-[#e5e5e5] hover:text-[#f5f5f5]" : ""}
              >
                <CardTitle
                  className={`text-lg font-bold line-clamp-1 hover:underline cursor-pointer ${
                    isDarkMode ? "text-[#f5f5f5]" : ""
                  }`}
                >
                  {project.name}
                </CardTitle>
              </Link>
              <CardDescription
                className={`mt-0.5 text-xs ${
                  isDarkMode ? "text-[#737373]" : ""
                }`}
              >
                ID: {project.id}
              </CardDescription>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={`h-8 w-8 shrink-0 ${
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
                    : "bg-accent hover:bg-neutral-200"
                }
                onClick={() => onEdit(project)}
              >
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                className={
                  isDarkMode
                    ? "text-[#e5e5e5] hover:bg-[#262626]"
                    : "hover:bg-neutral-200"
                }
                onClick={() => onView(project)}
              >
                <Eye className="mr-2 h-4 w-4" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem
                className={
                  isDarkMode
                    ? "text-[#e5e5e5] hover:bg-[#262626]"
                    : "bg-destructive text-destructive-foreground hover:bg-destructive/90 focus:bg-destructive focus:text-destructive-foreground hover:bg-neutral-200"
                }
                onClick={() => onDelete(project)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <Badge
            variant={getStatusBadgeVariant(project.status)}
            className="text-xs"
          >
            {project.status}
          </Badge>
          <Badge
            variant={getPriorityBadgeVariant(project.priority)}
            className="text-xs"
          >
            {project.priority}
          </Badge>
          {project.projectType && (
            <Badge variant="outline" className="text-xs">
              {project.projectType}
            </Badge>
          )}
          <Badge variant="outline" className="text-xs">
            {project.testingType || "N/A"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-4 pt-0">
        <div
          className={`rounded-md ${
            isDarkMode ? "bg-[#262626]" : "bg-accent/30"
          }`}
        >
          <p
            className={`text-sm line-clamp-2 leading-relaxed ${
              isDarkMode ? "text-[#e5e5e5]" : "text-foreground"
            }`}
          >
            {project.description}
          </p>
        </div>

        {!organisationId && (
          <div
            className={`flex items-center gap-2 p-2 rounded-md ${
              isDarkMode ? "bg-[#262626]" : "bg-accent/20"
            }`}
          >
            <Building2
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <span
              className={`text-xs uppercase tracking-wide ${
                isDarkMode ? "text-[#737373]" : "text-muted-foreground"
              }`}
            >
              Organisation:
            </span>
            <span
              className={`text-sm font-medium truncate ${
                isDarkMode ? "text-[#e5e5e5]" : ""
              }`}
            >
              {project.organisationName}
            </span>
          </div>
        )}

        <div className="">
          <div
            className={`flex items-center gap-2 p-2 rounded-md ${
              isDarkMode ? "bg-[#262626]" : "bg-accent/20"
            }`}
          >
            <User
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <div className="flex-1 min-w-0">
              <span
                className={`text-xs uppercase tracking-wide ${
                  isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                }`}
              >
                Manager:
              </span>
              <p
                className={`text-sm font-medium truncate ${
                  isDarkMode ? "text-[#e5e5e5]" : ""
                }`}
              >
                {project.projectManager}
              </p>
            </div>
          </div>
          <div
            className={`flex items-center gap-2 p-2 rounded-md ${
              isDarkMode ? "bg-[#262626]" : "bg-accent/20"
            }`}
          >
            <User
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <div className="flex-1 min-w-0">
              <span
                className={`text-xs uppercase tracking-wide ${
                  isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                }`}
              >
                Tester:
              </span>
              <p
                className={`text-sm font-medium truncate ${
                  isDarkMode ? "text-[#e5e5e5]" : ""
                }`}
              >
                {project.assignTester || "N/A"}
              </p>
            </div>
          </div>
          <div
            className={`flex items-center gap-2 p-2 rounded-md ${
              isDarkMode ? "bg-[#262626]" : "bg-accent/20"
            }`}
          >
            <User
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <div className="flex-1 min-w-0">
              <span
                className={`text-xs uppercase tracking-wide ${
                  isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                }`}
              >
                Reviewer:
              </span>
              <p
                className={`text-sm font-medium truncate ${
                  isDarkMode ? "text-[#e5e5e5]" : ""
                }`}
              >
                {project.reviewer || "N/A"}
              </p>
            </div>
          </div>
          <div
            className={`flex items-center gap-2 p-2 rounded-md ${
              isDarkMode ? "bg-[#262626]" : "bg-accent/20"
            }`}
          >
            <User
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <div className="flex-1 min-w-0">
              <span
                className={`text-xs uppercase tracking-wide ${
                  isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                }`}
              >
                Client:
              </span>
              <p
                className={`text-sm font-medium truncate ${
                  isDarkMode ? "text-[#e5e5e5]" : ""
                }`}
              >
                {project.client || "N/A"}
              </p>
            </div>
          </div>
        </div>

        <div
          className={`flex items-start gap-2 p-2 rounded-md ${
            isDarkMode ? "bg-[#262626]" : "bg-accent/20"
          }`}
        >
          <Globe
            className={`h-4 w-4 shrink-0 mt-0.5 ${
              isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
            }`}
          />
          <div className="flex-1 min-w-0">
            <span
              className={`text-xs uppercase tracking-wide ${
                isDarkMode ? "text-[#737373]" : "text-muted-foreground"
              }`}
            >
              Target:
            </span>
            <p
              className={`text-sm font-medium break-all ${
                isDarkMode ? "text-[#e5e5e5]" : ""
              }`}
            >
              {project.targetUrl || "N/A"}
            </p>
          </div>
        </div>

        <div
          className={`grid grid-cols-2 gap-2 pt-2 border-t ${
            isDarkMode ? "border-[#262626]" : ""
          }`}
        >
          <div className="flex items-center gap-2">
            <Calendar
              className={`h-3.5 w-3.5 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <div className="flex-1 min-w-0">
              <span
                className={`text-xs block ${
                  isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                }`}
              >
                Start
              </span>
              <span
                className={`text-xs font-medium truncate ${
                  isDarkMode ? "text-[#e5e5e5]" : ""
                }`}
              >
                {new Date(project.startDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar
              className={`h-3.5 w-3.5 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <div className="flex-1 min-w-0">
              <span
                className={`text-xs block ${
                  isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                }`}
              >
                End
              </span>
              <span
                className={`text-xs font-medium truncate ${
                  isDarkMode ? "text-[#e5e5e5]" : ""
                }`}
              >
                {new Date(project.endDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

