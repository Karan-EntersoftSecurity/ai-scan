"use client";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  FolderKanban,
  Building2,
  Calendar,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
} from "lucide-react";
import { Project } from "./types";
import { getStatusBadgeVariant, getPriorityBadgeVariant } from "./utils";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface ProjectsTableViewProps {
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

export function ProjectsTableView({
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
}: ProjectsTableViewProps) {
  const isDarkMode = useDarkMode();
  
  return (
    <Card
      className={
        isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
      }
    >
      <CardHeader>
        <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
          Projects
        </CardTitle>
        <CardDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
          A list of all projects in the system ({totalItems} total)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <Table className="min-w-[800px]">
          <TableHeader>
            <TableRow
              className={isDarkMode ? "border-[#262626] hover:bg-[#262626]" : ""}
            >
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Project Name
              </TableHead>
              {!organisationId && (
                <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                  Organisation
                </TableHead>
              )}
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Description
              </TableHead>
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Status
              </TableHead>
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Priority
              </TableHead>
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Testing Type
              </TableHead>
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Technology
              </TableHead>
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Start Date
              </TableHead>
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                End Date
              </TableHead>
              <TableHead
                className={`text-right ${isDarkMode ? "text-[#f5f5f5]" : ""}`}
              >
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <TableRow
                key={project.id}
                className={isDarkMode ? "border-[#262626] hover:bg-[#262626]" : ""}
              >
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <Link
                    href={`/dashboard/${role || "superadmin"}/projects/vulnerability?projectId=${
                      project.id
                    }${organisationId ? `&organisationId=${organisationId}` : ""}`}
                    className={isDarkMode ? "text-[#e5e5e5] hover:text-[#f5f5f5]" : ""}
                  >
                    <div className="flex items-center gap-2 hover:underline cursor-pointer">
                      <FolderKanban
                        className={`h-4 w-4 ${
                          isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                        }`}
                      />
                      <span className="font-medium">{project.name}</span>
                    </div>
                  </Link>
                </TableCell>
                {!organisationId && (
                  <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                    <div className="flex items-center gap-2">
                      <Building2
                        className={`h-3 w-3 ${
                          isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                        }`}
                      />
                      <span>{project.organisationName}</span>
                    </div>
                  </TableCell>
                )}
                <TableCell
                  className={`max-w-xs truncate ${
                    isDarkMode ? "text-[#e5e5e5]" : ""
                  }`}
                >
                  {project.description}
                </TableCell>
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <Badge variant={getStatusBadgeVariant(project.status)}>
                    {project.status}
                  </Badge>
                </TableCell>
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <Badge variant={getPriorityBadgeVariant(project.priority)}>
                    {project.priority}
                  </Badge>
                </TableCell>
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <Badge variant="outline">
                    {project.testingType || "N/A"}
                  </Badge>
                </TableCell>
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <span className="text-sm">
                    {project.technology || "N/A"}
                  </span>
                </TableCell>
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <div className="flex items-center gap-2">
                    <Calendar
                      className={`h-3 w-3 ${
                        isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                      }`}
                    />
                    <span>
                      {new Date(project.startDate).toLocaleDateString()}
                    </span>
                  </div>
                </TableCell>
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <div className="flex items-center gap-2">
                    <Calendar
                      className={`h-3 w-3 ${
                        isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                      }`}
                    />
                    <span>
                      {new Date(project.endDate).toLocaleDateString()}
                    </span>
                  </div>
                </TableCell>
                <TableCell
                  className={`text-right ${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                >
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
                      {onEdit && (
                        <DropdownMenuItem
                          className={
                            isDarkMode
                              ? "text-[#e5e5e5] hover:bg-[#262626]"
                              : "bg-accent hover:bg-accent/80"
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
                            : ""
                        }
                        onClick={() => onView(project)}
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        View Project Details
                      </DropdownMenuItem>
                      {onDelete && (
                        <DropdownMenuItem
                          className={
                            isDarkMode
                              ? "text-[#e5e5e5] hover:bg-[#262626]"
                              : "bg-destructive text-destructive-foreground hover:bg-destructive/90 focus:bg-destructive focus:text-destructive-foreground"
                          }
                          onClick={() => onDelete(project)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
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
      </CardContent>
    </Card>
  );
}

