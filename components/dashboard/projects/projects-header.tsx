"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LayoutGrid, Table2, Plus, ArrowLeft, User, FileText } from "lucide-react";
import { ViewMode } from "./types";

interface ProjectsHeaderProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onAddProject: () => void;
  onAddClient?: () => void;
  onProjectSummary?: () => void;
  organisationId?: string | null;
  organisationName?: string | null;
}

export function ProjectsHeader({
  viewMode,
  onViewModeChange,
  onAddProject,
  onAddClient,
  onProjectSummary,
  organisationId,
  organisationName,
}: ProjectsHeaderProps) {
  return (
    <div className="mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            {organisationId && (
              <Link href="/dashboard/superadmin/organisation">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
            )}
            <div className="min-w-0">
              <h2 className="text-2xl font-bold">Projects</h2>
              {organisationId && organisationName && (
                <p className="text-muted-foreground mt-1 truncate">
                  Projects for {organisationName}
                </p>
              )}
            </div>
          </div>
          {!organisationId && (
            <p className="text-muted-foreground">
              Manage and view all projects in the system
            </p>
          )}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center border rounded-md">
            <Button
              variant={viewMode === "cards" ? "dark" : "ghost"}
              size="icon"
              onClick={() => onViewModeChange("cards")}
              className="rounded-r-none"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "table" ? "dark" : "ghost"}
              size="icon"
              onClick={() => onViewModeChange("table")}
              className="rounded-l-none"
            >
              <Table2 className="h-4 w-4" />
            </Button>
          </div>
          {organisationId && onAddClient && (
            <Button variant="outline" onClick={onAddClient}>
              <User className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Add Client</span>
              <span className="sm:hidden">Client</span>
            </Button>
          )}
          {onProjectSummary && (
            <Button variant="outline" onClick={onProjectSummary}>
              <FileText className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Project Summary</span>
              <span className="sm:hidden">Summary</span>
            </Button>
          )}
          <Button variant="dark" onClick={onAddProject}>
            <Plus className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Add Project</span>
            <span className="sm:hidden">Add</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

