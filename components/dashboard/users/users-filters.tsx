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
}

export function UsersFilters({
  searchQuery,
  onSearchChange,
  selectedRole,
  onRoleChange,
}: UsersFiltersProps) {
  const isDarkMode = useDarkMode();
  
  return (
    <Card
      className={`mb-6 ${
        isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
      }`}
    >
      <CardContent className="pt-6">
        <div className="flex flex-col md:flex-row gap-4">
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
          <div className="flex gap-2">
            <Button
              variant={selectedRole === "all" ? "dark" : "outline"}
              onClick={() => onRoleChange("all")}
            >
              All
            </Button>
            <Button
              variant={selectedRole === "Admin" ? "dark" : "outline"}
              onClick={() => onRoleChange("Admin")}
            >
              Admin
            </Button>
            <Button
              variant={selectedRole === "Client" ? "dark" : "outline"}
              onClick={() => onRoleChange("Client")}
            >
              Client
            </Button>
            <Button
              variant={selectedRole === "Tester" ? "dark" : "outline"}
              onClick={() => onRoleChange("Tester")}
            >
              Tester
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

