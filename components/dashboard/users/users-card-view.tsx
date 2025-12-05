"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Pagination } from "@/components/ui/pagination";
import { User } from "./types";
import { UserCard } from "./user-card";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface UsersCardViewProps {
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

export function UsersCardView({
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
}: UsersCardViewProps) {
  const isDarkMode = useDarkMode();
  
  if (users.length === 0) {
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
            No users found
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onEdit={onEdit}
            onDelete={onDelete}
            onView={onView}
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

