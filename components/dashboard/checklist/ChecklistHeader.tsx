"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ArrowLeft, FileText, Table2, LayoutGrid, Plus, Edit } from "lucide-react";

interface ChecklistHeaderProps {
  role: string;
  projectId: string | null;
  projectType: string | null;
  organisationId: string | null;
  isDarkMode: boolean;
  viewMode: "table" | "grid";
  onViewModeChange: (mode: "table" | "grid") => void;
  selectedItemsCount: number;
  onBulkUpdateClick: () => void;
  onAddClick: () => void;
  isAdmin: boolean;
}

export function ChecklistHeader({
  role,
  projectId,
  projectType,
  organisationId,
  isDarkMode,
  viewMode,
  onViewModeChange,
  selectedItemsCount,
  onBulkUpdateClick,
  onAddClick,
  isAdmin,
}: ChecklistHeaderProps) {
  return (
    <>
      {/* Breadcrumb */}
      <Breadcrumb className="mb-4">
        <BreadcrumbList className={isDarkMode ? "text-[#e5e5e5]" : ""}>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link
                href={`/dashboard/${role}`}
                className={
                  isDarkMode ? "text-[#e5e5e5] hover:text-[#f5f5f5]" : ""
                }
              >
                Dashboard
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          {organisationId && role !== "client" && (
            <>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link
                    href={`/dashboard/${role}/organisation`}
                    className={
                      isDarkMode ? "text-[#e5e5e5] hover:text-[#f5f5f5]" : ""
                    }
                  >
                    Organisation
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </>
          )}
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link
                href={`/dashboard/${role}/projects${
                  organisationId ? `?organisationId=${organisationId}` : ""
                }`}
                className={
                  isDarkMode ? "text-[#e5e5e5] hover:text-[#f5f5f5]" : ""
                }
              >
                Projects
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link
                href={`/dashboard/${role}/projects/vulnerability?projectId=${projectId}${
                  organisationId ? `&organisationId=${organisationId}` : ""
                }`}
                className={
                  isDarkMode ? "text-[#e5e5e5] hover:text-[#f5f5f5]" : ""
                }
              >
                Vulnerability
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className={isDarkMode ? "text-[#f5f5f5]" : ""}>
              Checklist
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <Link
                href={`/dashboard/${role}/projects/vulnerability?projectId=${projectId}${
                  organisationId ? `&organisationId=${organisationId}` : ""
                }`}
              >
                <Button
                  variant="outline"
                  size="icon"
                  className={
                    isDarkMode
                      ? "border-[#262626] text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                      : ""
                  }
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <div className="min-w-0">
                <h2
                  className={`text-2xl font-bold flex items-center gap-2 ${
                    isDarkMode ? "text-[#f5f5f5]" : ""
                  }`}
                >
                  <FileText className="h-6 w-6" />
                  Checklist
                </h2>
                {projectType && (
                  <p
                    className={`mt-1 truncate ${
                      isDarkMode ? "text-[#e5e5e5]" : "text-muted-foreground"
                    }`}
                  >
                    Test Cases for {projectType}
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* View Mode Toggle */}
            <div
              className={`flex items-center border rounded-md ${
                isDarkMode ? "border-[#262626]" : ""
              }`}
            >
              <Button
                variant={viewMode === "table" ? "dark" : "ghost"}
                size="icon"
                onClick={() => onViewModeChange("table")}
                className={`rounded-r-none ${
                  isDarkMode && viewMode !== "table"
                    ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                    : ""
                }`}
              >
                <Table2 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "grid" ? "dark" : "ghost"}
                size="icon"
                onClick={() => onViewModeChange("grid")}
                className={`rounded-l-none ${
                  isDarkMode && viewMode !== "grid"
                    ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                    : ""
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
            </div>
            {isAdmin && selectedItemsCount > 0 && (
              <Button variant="dark" onClick={onBulkUpdateClick}>
                <Edit className="mr-2 h-4 w-4" />
                Bulk Update ({selectedItemsCount})
              </Button>
            )}
            {onAddClick && (
              <Button variant="dark" onClick={onAddClick}>
                <Plus className="mr-2 h-4 w-4" />
                Add Checklist
              </Button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

