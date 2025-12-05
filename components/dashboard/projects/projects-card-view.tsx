"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Pagination } from "@/components/ui/pagination";
import { Project } from "./types";
import { ProjectCard } from "./project-card";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface ProjectsCardViewProps {
  projects: Project[];
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  totalItems: number;
  organisationId?: string | null;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (itemsPerPage: number) => void;
  onEdit?: (project: Project) => void;
  onDelete?: (project: Project) => void;
  onView: (project: Project) => void;
  role?: string;
}

export function ProjectsCardView({
  projects,
  currentPage,
  totalPages,
  itemsPerPage,
  totalItems,
  organisationId,
  onPageChange,
  onItemsPerPageChange,
  onEdit,
  onDelete,
  onView,
  role,
}: ProjectsCardViewProps) {
  const isDarkMode = useDarkMode();
  
  if (projects.length === 0) {
    return (
      <Card
        className={
          isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
        }
      >
        <CardContent className="py-12 text-center">
          <p
            className={
              isDarkMode ? "text-[#737373]" : "text-muted-foreground"
            }
          >
            No projects found
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            organisationId={organisationId}
            onEdit={onEdit}
            onDelete={onDelete}
            onView={onView}
            role={role}
          />
        ))}
      </div>
      {totalItems > itemsPerPage && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
          itemsPerPage={itemsPerPage}
          totalItems={totalItems}
          onItemsPerPageChange={(newItemsPerPage) => {
            onItemsPerPageChange(newItemsPerPage);
            onPageChange(1);
          }}
        />
      )}
    </div>
  );
}

