"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  FolderKanban,
  Building2,
  User,
  Shield,
  Globe,
  Calendar,
} from "lucide-react";
import { Project } from "./types";
import { getStatusBadgeVariant, getPriorityBadgeVariant } from "./utils";

interface ProjectDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: Project | null;
  organisationId?: string | null;
}

export function ProjectDetailsDialog({
  open,
  onOpenChange,
  project,
  organisationId,
}: ProjectDetailsDialogProps) {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] bg-[#f5f5f5] flex flex-col max-h-[90vh]">
        <DialogHeader className="shrink-0 pb-4">
          <DialogTitle className="text-2xl">Project Details</DialogTitle>
          <DialogDescription>
            Complete information about the project
          </DialogDescription>
        </DialogHeader>
        <div className="overflow-y-auto flex-1 pr-2">
          <div className="grid gap-6">
            {/* Project Header Card */}
            <Card className="bg-white border-2">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="h-16 w-16 rounded-lg bg-foreground flex items-center justify-center shrink-0">
                    <FolderKanban className="h-8 w-8 text-background" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-1">{project.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Project ID: {project.id}
                    </p>
                    <div className="flex items-center gap-3 flex-wrap">
                      <Badge
                        variant={getStatusBadgeVariant(project.status)}
                        className="text-sm px-3 py-1"
                      >
                        {project.status}
                      </Badge>
                      <Badge
                        variant={getPriorityBadgeVariant(project.priority)}
                        className="text-sm px-3 py-1"
                      >
                        {project.priority}
                      </Badge>
                      <Badge variant="outline" className="text-sm px-3 py-1">
                        {project.testingType || "N/A"}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description Card */}
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <FolderKanban className="h-5 w-5" />
                  Description
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-foreground">
                  {project.description}
                </p>
              </CardContent>
            </Card>

            {/* Organisation & Team Card */}
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Organisation & Team
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {!organisationId && (
                    <div className="flex items-center gap-3 p-3 rounded-md bg-accent/50">
                      <Building2 className="h-5 w-5 text-muted-foreground shrink-0" />
                      <div className="flex-1">
                        <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                          Organisation
                        </Label>
                        <p className="text-sm font-medium mt-0.5">
                          {project.organisationName}
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-3 p-3 rounded-md bg-accent/50">
                    <User className="h-5 w-5 text-muted-foreground shrink-0" />
                    <div className="flex-1">
                      <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                        Project Manager
                      </Label>
                      <p className="text-sm font-medium mt-0.5">
                        {project.projectManager}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-md bg-accent/50">
                    <User className="h-5 w-5 text-muted-foreground shrink-0" />
                    <div className="flex-1">
                      <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                        Assign Tester
                      </Label>
                      <p className="text-sm font-medium mt-0.5">
                        {project.assignTester || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-md bg-accent/50">
                    <User className="h-5 w-5 text-muted-foreground shrink-0" />
                    <div className="flex-1">
                      <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                        Reviewer
                      </Label>
                      <p className="text-sm font-medium mt-0.5">
                        {project.reviewer || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testing Information Card */}
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Testing Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <div className="flex items-start gap-3 p-3 rounded-md bg-accent/50">
                    <Globe className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                        Target URL/IP
                      </Label>
                      <p className="text-sm font-medium mt-0.5 break-all">
                        {project.targetUrl || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-md bg-accent/50">
                    <Shield className="h-5 w-5 text-muted-foreground shrink-0" />
                    <div className="flex-1">
                      <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                        Testing Type
                      </Label>
                      <div className="mt-0.5">
                        <Badge variant="outline" className="text-sm">
                          {project.testingType || "N/A"}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-md bg-accent/50">
                    <Globe className="h-5 w-5 text-muted-foreground shrink-0" />
                    <div className="flex-1">
                      <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                        Project Technology
                      </Label>
                      <p className="text-sm font-medium mt-0.5">
                        {project.technology || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Timeline Card */}
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-start gap-3 p-3 rounded-md bg-accent/50">
                    <Calendar className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                        Start Date
                      </Label>
                      <p className="text-sm font-medium mt-0.5">
                        {new Date(project.startDate).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          }
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-md bg-accent/50">
                    <Calendar className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                        End Date
                      </Label>
                      <p className="text-sm font-medium mt-0.5">
                        {new Date(project.endDate).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-md bg-accent/50">
                    <Calendar className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                        Created At
                      </Label>
                      <p className="text-sm font-medium mt-0.5">
                        {new Date(project.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          }
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        <DialogFooter className="shrink-0 border-t pt-4 mt-4">
          <Button
            type="button"
            variant="dark"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

