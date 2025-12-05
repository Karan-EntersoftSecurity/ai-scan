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
  Mail,
  Phone,
  Globe,
  Calendar,
  FolderKanban,
  Briefcase,
  Building2,
  Edit,
  Trash2,
  User,
} from "lucide-react";
import { Organisation } from "./types";
import { getStatusBadgeVariant } from "./utils";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface OrganisationsTableViewProps {
  organisations: Organisation[];
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (itemsPerPage: number) => void;
  onEdit: (organisation: Organisation) => void;
  onDelete: (organisation: Organisation) => void;
}

export function OrganisationsTableView({
  organisations,
  currentPage,
  totalPages,
  itemsPerPage,
  totalItems,
  onPageChange,
  onItemsPerPageChange,
  onEdit,
  onDelete,
}: OrganisationsTableViewProps) {
  const isDarkMode = useDarkMode();
  
  return (
    <Card
      className={
        isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
      }
    >
      <CardHeader>
        <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
          Organisations
        </CardTitle>
        <CardDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
          A list of all organisations ({totalItems} total)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <Table className="min-w-[600px]">
          <TableHeader>
            <TableRow
              className={isDarkMode ? "border-[#262626] hover:bg-[#262626]" : ""}
            >
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                ID
              </TableHead>
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Name
              </TableHead>
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Contact
              </TableHead>
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Created At
              </TableHead>
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Projects
              </TableHead>
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Industry
              </TableHead>
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Status
              </TableHead>
              <TableHead
                className={`text-right ${isDarkMode ? "text-[#f5f5f5]" : ""}`}
              >
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {organisations.map((org) => (
              <TableRow
                key={org.id}
                className={isDarkMode ? "border-[#262626] hover:bg-[#262626]" : ""}
              >
                <TableCell
                  className={`font-medium ${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                >
                  {org.id}
                </TableCell>
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <div className="flex items-center gap-2">
                    <Building2
                      className={`h-4 w-4 ${
                        isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                      }`}
                    />
                    <Link
                      href={`/dashboard/superadmin/projects?organisationId=${org.id}`}
                      className={isDarkMode ? "text-[#e5e5e5] hover:text-[#f5f5f5]" : ""}
                    >
                      <span className="font-medium hover:underline cursor-pointer">
                        {org.name}
                      </span>
                    </Link>
                  </div>
                </TableCell>
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Mail
                        className={`h-3 w-3 ${
                          isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                        }`}
                      />
                      <span>{org.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone
                        className={`h-3 w-3 ${
                          isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                        }`}
                      />
                      <span>{org.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Globe
                        className={`h-3 w-3 ${
                          isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                        }`}
                      />
                      <span>{org.website}</span>
                    </div>
                    {org.salesPerson && (
                      <div className="flex items-center gap-2 text-sm">
                        <User
                          className={`h-3 w-3 ${
                            isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                          }`}
                        />
                        <span>{org.salesPerson}</span>
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <div className="flex items-center gap-2">
                    <Calendar
                      className={`h-3 w-3 ${
                        isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                      }`}
                    />
                    <span>{new Date(org.createdAt).toLocaleDateString()}</span>
                  </div>
                </TableCell>
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <Badge variant="outline">
                    <FolderKanban className="h-3 w-3 mr-1" />
                    {org.projectsCount}
                  </Badge>
                </TableCell>
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <Badge variant="outline">
                    <Briefcase className="h-3 w-3 mr-1" />
                    {org.industry}
                  </Badge>
                </TableCell>
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <Badge variant={getStatusBadgeVariant(org.status)}>
                    {org.status}
                  </Badge>
                </TableCell>
                <TableCell
                  className={`text-right ${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                >
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(org)}
                      className={
                        isDarkMode
                          ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                          : ""
                      }
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => onDelete(org)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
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

