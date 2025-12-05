"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Pagination } from "@/components/ui/pagination";
import { Organisation } from "./types";
import { OrganisationCard } from "./organisation-card";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface OrganisationsCardViewProps {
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

export function OrganisationsCardView({
  organisations,
  currentPage,
  totalPages,
  itemsPerPage,
  totalItems,
  onPageChange,
  onItemsPerPageChange,
  onEdit,
  onDelete,
}: OrganisationsCardViewProps) {
  const isDarkMode = useDarkMode();
  
  if (organisations.length === 0) {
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
            No organisations found
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {organisations.map((organisation) => (
          <OrganisationCard
            key={organisation.id}
            organisation={organisation}
            onEdit={onEdit}
            onDelete={onDelete}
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

