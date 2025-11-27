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
  return (
    <Card className="flex flex-col hover:shadow-lg transition-shadow duration-200 border-2">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="h-14 w-14 rounded-lg bg-foreground flex items-center justify-center shrink-0">
              <FolderKanban className="h-7 w-7 text-background" />
            </div>
            <div className="flex-1 min-w-0">
              <Link
                href={`/dashboard/superadmin/projects/vulnerability?projectId=${
                  project.id
                }${organisationId ? `&organisationId=${organisationId}` : ""}`}
              >
                <CardTitle className="text-lg font-bold line-clamp-1 hover:underline cursor-pointer">
                  {project.name}
                </CardTitle>
              </Link>
              <CardDescription className="mt-0.5 text-xs">
                ID: {project.id}
              </CardDescription>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-neutral-300">
              <DropdownMenuItem
                className="bg-accent hover:bg-neutral-200"
                onClick={() => onEdit(project)}
              >
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                className="hover:bg-neutral-200"
                onClick={() => onView(project)}
              >
                <Eye className="mr-2 h-4 w-4" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90 focus:bg-destructive focus:text-destructive-foreground hover:bg-neutral-200"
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
          <Badge variant="outline" className="text-xs">
            {project.testingType || "N/A"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-4 pt-0">
        <div className="rounded-md bg-accent/30">
          <p className="text-sm text-foreground line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        {!organisationId && (
          <div className="flex items-center gap-2 p-2 rounded-md bg-accent/20">
            <Building2 className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="text-xs text-muted-foreground uppercase tracking-wide">
              Organisation:
            </span>
            <span className="text-sm font-medium truncate">
              {project.organisationName}
            </span>
          </div>
        )}

        <div className="">
          <div className="flex items-center gap-2 p-2 rounded-md bg-accent/20">
            <User className="h-4 w-4 text-muted-foreground shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="text-xs text-muted-foreground uppercase tracking-wide">
                Manager:
              </span>
              <p className="text-sm font-medium truncate">
                {project.projectManager}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-md bg-accent/20">
            <User className="h-4 w-4 text-muted-foreground shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="text-xs text-muted-foreground uppercase tracking-wide">
                Tester:
              </span>
              <p className="text-sm font-medium truncate">
                {project.assignTester || "N/A"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-md bg-accent/20">
            <User className="h-4 w-4 text-muted-foreground shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="text-xs text-muted-foreground uppercase tracking-wide">
                Reviewer:
              </span>
              <p className="text-sm font-medium truncate">
                {project.reviewer || "N/A"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-md bg-accent/20">
            <User className="h-4 w-4 text-muted-foreground shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="text-xs text-muted-foreground uppercase tracking-wide">
                Client:
              </span>
              <p className="text-sm font-medium truncate">
                {project.client || "N/A"}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2 p-2 rounded-md bg-accent/20">
          <Globe className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <span className="text-xs text-muted-foreground uppercase tracking-wide">
              Target:
            </span>
            <p className="text-sm font-medium break-all">
              {project.targetUrl || "N/A"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t">
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="text-xs text-muted-foreground block">Start</span>
              <span className="text-xs font-medium truncate">
                {new Date(project.startDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="text-xs text-muted-foreground block">End</span>
              <span className="text-xs font-medium truncate">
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

