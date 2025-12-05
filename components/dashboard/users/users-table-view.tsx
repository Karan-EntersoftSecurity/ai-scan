"use client";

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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import { Mail, Phone, Calendar, Eye, Edit, Trash2 } from "lucide-react";
import { User } from "./types";
import { getStatusBadgeVariant, getInitials } from "./utils";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface UsersTableViewProps {
  users: User[];
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (itemsPerPage: number) => void;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  onView: (user: User) => void;
}

export function UsersTableView({
  users,
  currentPage,
  totalPages,
  itemsPerPage,
  totalItems,
  onPageChange,
  onItemsPerPageChange,
  onEdit,
  onDelete,
  onView,
}: UsersTableViewProps) {
  const isDarkMode = useDarkMode();
  
  return (
    <Card
      className={
        isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
      }
    >
      <CardHeader>
        <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
          Users
        </CardTitle>
        <CardDescription className={isDarkMode ? "text-[#e5e5e5]" : ""}>
          A list of all users in the system ({totalItems} total)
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
                User
              </TableHead>
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Contact
              </TableHead>
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Role
              </TableHead>
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Status
              </TableHead>
              <TableHead className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                Created
              </TableHead>
              <TableHead
                className={`text-right ${isDarkMode ? "text-[#f5f5f5]" : ""}`}
              >
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow
                key={user.id}
                className={isDarkMode ? "border-[#262626] hover:bg-[#262626]" : ""}
              >
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback
                        className={`font-semibold ${
                          isDarkMode
                            ? "bg-[#262626] text-[#f5f5f5]"
                            : "bg-foreground text-background"
                        }`}
                      >
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p
                        className={`font-medium ${
                          isDarkMode ? "text-[#e5e5e5]" : ""
                        }`}
                      >
                        {user.name}
                      </p>
                      <p
                        className={`text-sm ${
                          isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                        }`}
                      >
                        ID: {user.id}
                      </p>
                    </div>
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
                      <span className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {user.email}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone
                        className={`h-3 w-3 ${
                          isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                        }`}
                      />
                      <span className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {user.phone}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <Badge variant="outline">{user.role}</Badge>
                </TableCell>
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <Badge variant={getStatusBadgeVariant(user.status)}>
                    {user.status}
                  </Badge>
                </TableCell>
                <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                  <div className="flex items-center gap-2">
                    <Calendar
                      className={`h-3 w-3 ${
                        isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        isDarkMode ? "text-[#737373]" : "text-muted-foreground"
                      }`}
                    >
                      {new Date(user.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </TableCell>
                <TableCell
                  className={`text-right ${isDarkMode ? "text-[#e5e5e5]" : ""}`}
                >
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onView(user)}
                      className={
                        isDarkMode
                          ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                          : ""
                      }
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(user)}
                      className={
                        isDarkMode
                          ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                          : ""
                      }
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(user)}
                      className={
                        isDarkMode
                          ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                          : ""
                      }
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

