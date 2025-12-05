"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LayoutGrid, Table2, Plus, ArrowLeft, User, FileText } from "lucide-react";
import { ViewMode } from "./types";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface ProjectsHeaderProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onAddProject?: () => void;
  onAddClient?: () => void;
  onProjectSummary?: () => void;
  onAddDeveloper?: () => void;
  organisationId?: string | null;
  organisationName?: string | null;
  role?: string;
}

export function ProjectsHeader({
  viewMode,
  onViewModeChange,
  onAddProject,
  onAddClient,
  onProjectSummary,
  onAddDeveloper,
  organisationId,
  organisationName,
  role,
}: ProjectsHeaderProps) {
  const isDarkMode = useDarkMode();
  
  return (
    <div className="mb-4 sm:mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 sm:gap-3 mb-2">
            {organisationId && role && (
              <Link href={`/dashboard/${role}/organisation`}>
                <Button
                  variant="ghost"
                  size="icon"
                  className={isDarkMode ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]" : ""}
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
            )}
            <div className="min-w-0">
              <h2
                className={`text-xl sm:text-2xl font-bold ${
                  isDarkMode ? "text-[#f5f5f5]" : ""
                }`}
              >
                Projects
              </h2>
              {organisationId && organisationName && (
                <p
                  className={`mt-1 truncate text-sm sm:text-base ${
                    isDarkMode ? "text-[#e5e5e5]" : "text-muted-foreground"
                  }`}
                >
                  Projects for {organisationName}
                </p>
              )}
            </div>
          </div>
          {!organisationId && (
            <p
              className={`text-sm sm:text-base ${isDarkMode ? "text-[#e5e5e5]" : "text-muted-foreground"}`}
            >
              Manage and view all projects in the system
            </p>
          )}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div
            className={`flex items-center border rounded-md ${
              isDarkMode ? "border-[#262626]" : ""
            }`}
          >
            <Button
              variant={viewMode === "cards" ? "dark" : "ghost"}
              size="icon"
              onClick={() => onViewModeChange("cards")}
              className={`rounded-r-none ${
                isDarkMode && viewMode !== "cards"
                  ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                  : ""
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "table" ? "dark" : "ghost"}
              size="icon"
              onClick={() => onViewModeChange("table")}
              className={`rounded-l-none ${
                isDarkMode && viewMode !== "table"
                  ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                  : ""
              }`}
            >
              <Table2 className="h-4 w-4" />
            </Button>
          </div>
          {organisationId && onAddClient && (
            <Button
              variant="outline"
              onClick={onAddClient}
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626] hover:text-[#f5f5f5]"
                  : ""
              }
            >
              <User className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Add Client</span>
              <span className="sm:hidden">Client</span>
            </Button>
          )}
          {role === "client" && onAddDeveloper && (
            <Button
              variant="outline"
              onClick={onAddDeveloper}
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626] hover:text-[#f5f5f5]"
                  : ""
              }
            >
              <User className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Add Developer</span>
              <span className="sm:hidden">Developer</span>
            </Button>
          )}
          {role !== "client" && onProjectSummary && (
            <Button
              variant="outline"
              onClick={onProjectSummary}
              className={
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626] hover:text-[#f5f5f5]"
                  : ""
              }
            >
              <FileText className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Project Summary</span>
              <span className="sm:hidden">Summary</span>
            </Button>
          )}
          {onAddProject && (
            <Button variant="dark" onClick={onAddProject}>
              <Plus className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Add Project</span>
              <span className="sm:hidden">Add</span>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

