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
import { getStatusBadgeVariant } from "./utils";
import { useDarkMode } from "@/hooks/use-dark-mode";

// Color helpers for priority badges
const getPriorityColor = (priority: string, isDarkMode: boolean) => {
  switch (priority) {
    case "critical":
      return isDarkMode
        ? "bg-red-500/20 text-red-400 border-red-500/30"
        : "bg-red-50 text-red-700 border-red-200";
    case "high":
      return isDarkMode
        ? "bg-orange-500/20 text-orange-400 border-orange-500/30"
        : "bg-orange-50 text-orange-700 border-orange-200";
    case "medium":
      return isDarkMode
        ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
        : "bg-yellow-50 text-yellow-700 border-yellow-200";
    case "low":
      return isDarkMode
        ? "bg-sky-500/20 text-sky-400 border-sky-500/30"
        : "bg-sky-50 text-sky-700 border-sky-200";
    default:
      return isDarkMode
        ? "bg-neutral-500/20 text-neutral-400 border-neutral-500/30"
        : "bg-neutral-100 text-neutral-600 border-neutral-300";
  }
};

interface ProjectCardProps {
  project: Project;
  organisationId?: string | null;
  onEdit?: (project: Project) => void;
  onDelete?: (project: Project) => void;
  onView: (project: Project) => void;
  role?: string;
}

export function ProjectCard({
  project,
  organisationId,
  onEdit,
  onDelete,
  onView,
  role,
}: ProjectCardProps) {
  const isDarkMode = useDarkMode();

  const handleCardClick = (e: React.MouseEvent) => {
    // Don't navigate if clicking on the dropdown menu or its trigger
    const target = e.target as HTMLElement;
    if (
      target.closest('[role="menu"]') ||
      target.closest('[data-radix-popper-content-wrapper]') ||
      target.closest('button[data-state]')
    ) {
      return;
    }
    // Navigate to vulnerabilities page for this project
    window.location.href = `/dashboard/${
      role || "superadmin"
    }/projects/vulnerability?projectId=${project.id}${
      organisationId ? `&organisationId=${organisationId}` : ""
    }`;
  };

  return (
    <Card
      onClick={handleCardClick}
      className={`flex flex-col hover:shadow-xl transition-all duration-300 border cursor-pointer ${
        isDarkMode
          ? "bg-[#171717] border-[#262626] text-[#e5e5e5] hover:border-[#404040]"
          : "bg-white border-gray-200 hover:border-gray-300 shadow-sm"
      }`}
    >
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4 flex-1 min-w-0">
            <div
              className={`h-12 w-12 rounded-lg flex items-center justify-center shrink-0 ${
                isDarkMode ? "bg-[#262626]" : "bg-gray-100"
              }`}
            >
              <FolderKanban
                className={`h-6 w-6 ${
                  isDarkMode ? "text-[#f5f5f5]" : "text-gray-700"
                }`}
              />
            </div>
            <div className="flex-1 min-w-0">
              <CardTitle
                className={`text-xl font-bold mb-1 transition-colors ${
                  isDarkMode
                    ? "text-[#f5f5f5]"
                    : "text-gray-900"
                }`}
              >
                {project.name}
              </CardTitle>
              <CardDescription
                className={`text-sm mt-0 ${
                  isDarkMode ? "text-[#737373]" : "text-gray-500"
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
                    : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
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
                  : "bg-white border-gray-200"
              }
            >
              {onEdit && (
                <DropdownMenuItem
                  className={
                    isDarkMode
                      ? "text-[#e5e5e5] hover:bg-[#262626]"
                      : "hover:bg-gray-100"
                  }
                  onClick={() => onEdit(project)}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
              )}
              <DropdownMenuItem
                className={
                  isDarkMode
                    ? "text-[#e5e5e5] hover:bg-[#262626]"
                    : "hover:bg-gray-100"
                }
                onClick={() => onView(project)}
              >
                <Eye className="mr-2 h-4 w-4" />
                View Details
              </DropdownMenuItem>
              {onDelete && (
                <DropdownMenuItem
                  className={
                    isDarkMode
                      ? "text-[#e5e5e5] hover:bg-[#262626]"
                      : "text-red-600 hover:bg-red-50 focus:bg-red-50"
                  }
                  onClick={() => onDelete(project)}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="flex items-center gap-2 mt-4 flex-wrap">

        <Badge
            variant="outline"
            className={`text-xs font-medium px-2.5 py-0.5 border ${getPriorityColor(project.priority, isDarkMode)}`}
          >
            {project.priority}
          </Badge>

          <Badge
            variant={getStatusBadgeVariant(project.status)}
            className="text-xs font-medium px-2.5 py-0.5"
          >
            {project.status}
          </Badge>
         
          {project.projectType && (
            <Badge
              variant="outline"
              className={`text-xs font-medium px-2 py-0.5 ${
                isDarkMode
                  ? "border-[#404040] text-[#e5e5e5]"
                  : "border-gray-300 text-gray-700"
              }`}
            >
              {project.projectType}
            </Badge>
          )}
          {project.testingType && (
            <Badge
              variant="outline"
              className={`text-xs font-medium px-2 py-0.5 ${
                isDarkMode
                  ? "border-[#404040] text-[#e5e5e5]"
                  : "border-gray-300 text-gray-700"
              }`}
            >
              {project.testingType}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-5 pt-0">
        {/* Description */}
        <div>
          <p
            className={`text-sm leading-relaxed ${
              isDarkMode ? "text-[#e5e5e5]" : "text-gray-700"
            }`}
          >
            {project.description || "No description available"}
          </p>
        </div>

        {/* Organisation */}
        {!organisationId && project.organisationName && (
          <div className="flex items-center gap-3">
            <Building2
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-gray-500"
              }`}
            />
            <div className="flex-1 min-w-0">
              <span
                className={`text-xs font-semibold uppercase tracking-wide block mb-0.5 ${
                  isDarkMode ? "text-[#737373]" : "text-gray-500"
                }`}
              >
                Organisation
              </span>
              <span
                className={`text-sm font-medium truncate block ${
                  isDarkMode ? "text-[#e5e5e5]" : "text-gray-900"
                }`}
              >
                {project.organisationName}
              </span>
            </div>
          </div>
        )}

        {/* Team Information */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <User
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-gray-500"
              }`}
            />
            <div className="flex-1 min-w-0">
              <span
                className={`text-xs font-semibold uppercase tracking-wide block mb-0.5 ${
                  isDarkMode ? "text-[#737373]" : "text-gray-500"
                }`}
              >
                Manager
              </span>
              <p
                className={`text-sm font-medium truncate ${
                  isDarkMode ? "text-[#e5e5e5]" : "text-gray-900"
                }`}
              >
                {project.projectManager || "N/A"}
              </p>
            </div>
          </div>
          {role !== "tester" && (
            <div className="flex items-center gap-3">
              <User
                className={`h-4 w-4 shrink-0 ${
                  isDarkMode ? "text-[#a3a3a3]" : "text-gray-500"
                }`}
              />
              <div className="flex-1 min-w-0">
                <span
                  className={`text-xs font-semibold uppercase tracking-wide block mb-0.5 ${
                    isDarkMode ? "text-[#737373]" : "text-gray-500"
                  }`}
                >
                  Tester
                </span>
                <p
                  className={`text-sm font-medium truncate ${
                    isDarkMode ? "text-[#e5e5e5]" : "text-gray-900"
                  }`}
                >
                  {project.assignTester?.replace("@", "") || "N/A"}
                </p>
              </div>
            </div>
          )}
          <div className="flex items-center gap-3">
            <User
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-gray-500"
              }`}
            />
            <div className="flex-1 min-w-0">
              <span
                className={`text-xs font-semibold uppercase tracking-wide block mb-0.5 ${
                  isDarkMode ? "text-[#737373]" : "text-gray-500"
                }`}
              >
                Reviewer
              </span>
              <p
                className={`text-sm font-medium truncate ${
                  isDarkMode ? "text-[#e5e5e5]" : "text-gray-900"
                }`}
              >
                {project.reviewer?.replace("@", "") || "N/A"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <User
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-gray-500"
              }`}
            />
            <div className="flex-1 min-w-0">
              <span
                className={`text-xs font-semibold uppercase tracking-wide block mb-0.5 ${
                  isDarkMode ? "text-[#737373]" : "text-gray-500"
                }`}
              >
                Client
              </span>
              <p
                className={`text-sm font-medium truncate ${
                  isDarkMode ? "text-[#e5e5e5]" : "text-gray-900"
                }`}
              >
                {project.client || "N/A"}
              </p>
            </div>
          </div>
        </div>

        {/* Target URL */}
        <div className="flex items-start gap-3">
          <Globe
            className={`h-4 w-4 shrink-0 mt-0.5 ${
              isDarkMode ? "text-[#a3a3a3]" : "text-gray-500"
            }`}
          />
          <div className="flex-1 min-w-0">
            <span
              className={`text-xs font-semibold uppercase tracking-wide block mb-0.5 ${
                isDarkMode ? "text-[#737373]" : "text-gray-500"
              }`}
            >
              Target
            </span>
            <p
              className={`text-sm font-medium break-all ${
                isDarkMode ? "text-[#e5e5e5]" : "text-gray-900"
              }`}
            >
              {project.targetUrl || "N/A"}
            </p>
          </div>
        </div>

        {/* Dates */}
        <div
          className={`grid grid-cols-2 gap-4 pt-4 border-t ${
            isDarkMode ? "border-[#262626]" : "border-gray-200"
          }`}
        >
          <div className="flex items-center gap-2">
            <Calendar
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-gray-500"
              }`}
            />
            <div className="flex-1 min-w-0">
              <span
                className={`text-xs font-semibold uppercase tracking-wide block mb-0.5 ${
                  isDarkMode ? "text-[#737373]" : "text-gray-500"
                }`}
              >
                Start
              </span>
              <span
                className={`text-sm font-medium ${
                  isDarkMode ? "text-[#e5e5e5]" : "text-gray-900"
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
              className={`h-4 w-4 shrink-0 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-gray-500"
              }`}
            />
            <div className="flex-1 min-w-0">
              <span
                className={`text-xs font-semibold uppercase tracking-wide block mb-0.5 ${
                  isDarkMode ? "text-[#737373]" : "text-gray-500"
                }`}
              >
                End
              </span>
              <span
                className={`text-sm font-medium ${
                  isDarkMode ? "text-[#e5e5e5]" : "text-gray-900"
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
