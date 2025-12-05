"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface OrganisationFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
}

export function OrganisationFilters({
  searchQuery,
  onSearchChange,
  selectedStatus,
  onStatusChange,
}: OrganisationFiltersProps) {
  const isDarkMode = useDarkMode();
  
  return (
    <Card
      className={`mb-4 sm:mb-6 ${
        isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
      }`}
    >
      <CardContent className="pt-4 sm:pt-6">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <div className="relative flex-1">
            <Search
              className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 ${
                isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
              }`}
            />
            <Input
              placeholder="Search organisations by name, email, phone, or industry..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className={`pl-10 ${
                isDarkMode
                  ? "bg-[#262626] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373] focus:border-[#404040]"
                  : ""
              }`}
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={selectedStatus === "all" ? "dark" : "outline"}
              onClick={() => onStatusChange("all")}
            >
              All
            </Button>
            <Button
              variant={selectedStatus === "active" ? "dark" : "outline"}
              onClick={() => onStatusChange("active")}
            >
              Active
            </Button>
            <Button
              variant={selectedStatus === "inactive" ? "dark" : "outline"}
              onClick={() => onStatusChange("inactive")}
            >
              Inactive
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

