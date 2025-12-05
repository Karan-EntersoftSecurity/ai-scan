"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface UsersFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedRole: string;
  onRoleChange: (role: string) => void;
  userRole?: string; // Current user's role (client or superadmin)
}

export function UsersFilters({
  searchQuery,
  onSearchChange,
  selectedRole,
  onRoleChange,
  userRole,
}: UsersFiltersProps) {
  const isDarkMode = useDarkMode();
  
  // Role-based filter options
  const getRoleFilters = () => {
    if (userRole === "client") {
      // Clients can only see Developers
      return [
        { value: "all", label: "All" },
        { value: "Developer", label: "Developer" },
      ];
    } else {
      // Superadmin can see all roles
      return [
        { value: "all", label: "All" },
        { value: "Admin", label: "Admin" },
        { value: "Client", label: "Client" },
        { value: "Tester", label: "Tester" },
        { value: "Developer", label: "Developer" },
      ];
    }
  };

  const roleFilters = getRoleFilters();
  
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
              placeholder="Search users by name, email, or phone..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className={`pl-10 ${
                isDarkMode
                  ? "bg-[#262626] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373] focus:border-[#404040]"
                  : ""
              }`}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {roleFilters.map((filter) => (
              <Button
                key={filter.value}
                variant={selectedRole === filter.value ? "dark" : "outline"}
                onClick={() => onRoleChange(filter.value)}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

