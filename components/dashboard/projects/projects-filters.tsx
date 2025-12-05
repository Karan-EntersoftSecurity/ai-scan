"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface ProjectsFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  selectedPriority: string;
  onPriorityChange: (priority: string) => void;
}

export function ProjectsFilters({
  searchQuery,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  selectedPriority,
  onPriorityChange,
}: ProjectsFiltersProps) {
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
              placeholder="Search projects by name, description, organisation, manager, tester, reviewer, URL, or testing type..."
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
            <Button
              variant={selectedStatus === "all" ? "dark" : "outline"}
              onClick={() => onStatusChange("all")}
            >
              All Status
            </Button>
            <Button
              variant={selectedStatus === "active" ? "dark" : "outline"}
              onClick={() => onStatusChange("active")}
            >
              Active
            </Button>
            <Button
              variant={selectedStatus === "completed" ? "dark" : "outline"}
              onClick={() => onStatusChange("completed")}
            >
              Completed
            </Button>
            <Button
              variant={selectedStatus === "on-hold" ? "dark" : "outline"}
              onClick={() => onStatusChange("on-hold")}
            >
              On Hold
            </Button>
            <Button
              variant={selectedPriority === "all" ? "dark" : "outline"}
              onClick={() => onPriorityChange("all")}
            >
              All Priority
            </Button>
            <Button
              variant={selectedPriority === "critical" ? "dark" : "outline"}
              onClick={() => onPriorityChange("critical")}
            >
              Critical
            </Button>
            <Button
              variant={selectedPriority === "high" ? "dark" : "outline"}
              onClick={() => onPriorityChange("high")}
            >
              High
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

