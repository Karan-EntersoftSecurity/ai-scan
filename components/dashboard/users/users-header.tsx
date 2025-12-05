"use client";

import { Button } from "@/components/ui/button";
import { LayoutGrid, Table2, Plus } from "lucide-react";
import { ViewMode } from "./types";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface UsersHeaderProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onAddUser: () => void;
}

export function UsersHeader({
  viewMode,
  onViewModeChange,
  onAddUser,
}: UsersHeaderProps) {
  const isDarkMode = useDarkMode();
  
  return (
    <div className="mb-4 sm:mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2
            className={`text-xl sm:text-2xl font-bold mb-2 ${
              isDarkMode ? "text-[#f5f5f5]" : ""
            }`}
          >
            Users Management
          </h2>
          <p
            className={`text-sm sm:text-base ${isDarkMode ? "text-[#e5e5e5]" : "text-muted-foreground"}`}
          >
            Manage and view all system users
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center border rounded-md">
            <Button
              variant={viewMode === "cards" ? "dark" : "ghost"}
              size="icon"
              onClick={() => onViewModeChange("cards")}
              className="rounded-r-none"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "table" ? "dark" : "ghost"}
              size="icon"
              onClick={() => onViewModeChange("table")}
              className="rounded-l-none"
            >
              <Table2 className="h-4 w-4" />
            </Button>
          </div>
          <Button variant="dark" onClick={onAddUser}>
            <Plus className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Add User</span>
            <span className="sm:hidden">Add</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

