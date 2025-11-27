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
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-foreground flex items-center justify-center">
              <Building2 className="h-6 w-6 text-background" />
            </div>
            <div>
              <Link
                href={`/dashboard/superadmin/projects?organisationId=${organisation.id}`}
              >
                <CardTitle className="text-lg hover:underline cursor-pointer">
                  {organisation.name}
                </CardTitle>
              </Link>
              <CardDescription className="mt-1">ID: {organisation.id}</CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={getStatusBadgeVariant(organisation.status)}>
              {organisation.status}
            </Badge>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-neutral-300">
                <DropdownMenuItem
                  className="bg-accent hover:bg-accent/80"
                  onClick={() => onEdit(organisation)}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90 focus:bg-destructive focus:text-destructive-foreground"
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
            <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="text-muted-foreground min-w-[80px]">Email:</span>
            <span className="font-medium break-all">{organisation.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="text-muted-foreground min-w-[80px]">
              Contact No:
            </span>
            <span className="font-medium">{organisation.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Globe className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="text-muted-foreground min-w-[80px]">Website:</span>
            <span className="font-medium break-all">{organisation.website}</span>
          </div>
          {organisation.salesPerson && (
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className="text-muted-foreground min-w-[80px]">
                Sales Person:
              </span>
              <span className="font-medium break-all">
                {organisation.salesPerson}
              </span>
            </div>
          )}
        </div>

        <Separator />

        {/* Additional Information */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="text-muted-foreground min-w-[100px]">
              Created At:
            </span>
            <span className="font-medium">
              {new Date(organisation.createdAt).toLocaleDateString()}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <FolderKanban className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="text-muted-foreground min-w-[100px]">
              No of Projects:
            </span>
            <Badge variant="outline">{organisation.projectsCount}</Badge>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Briefcase className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="text-muted-foreground min-w-[100px]">Industry:</span>
            <Badge variant="outline">{organisation.industry}</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

