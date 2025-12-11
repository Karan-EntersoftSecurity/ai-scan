"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Eye,
  Edit,
  MoreVertical,
  CheckCircle,
  XCircle,
  UserPlus,
  ArrowRightLeft,
  Calendar,
} from "lucide-react";
import type { TestCase, ChecklistCategory } from "./types";

interface ChecklistGridViewProps {
  testCases: TestCase[];
  category: ChecklistCategory;
  role: string;
  isDarkMode: boolean;
  isAdmin: boolean;
  isItemSelected: (category: string, id: string) => boolean;
  onItemSelectionToggle: (category: string, id: string) => void;
  onViewClick: (testCase: TestCase, category: ChecklistCategory) => void;
  onEditClick: (testCase: TestCase, category: ChecklistCategory) => void;
  onManagementAction: (
    action: "assign" | "transfer" | "reject" | "extend",
    testCase: TestCase,
    category: string
  ) => void;
  onMarkAsTested: (testCase: TestCase, category: ChecklistCategory) => void;
}

export function ChecklistGridView({
  testCases,
  category,
  role,
  isDarkMode,
  isAdmin,
  isItemSelected,
  onItemSelectionToggle,
  onViewClick,
  onEditClick,
  onManagementAction,
  onMarkAsTested,
}: ChecklistGridViewProps) {
  const getStatusColor = (status: string) => {
    if (isDarkMode) {
      return "bg-[#262626] text-[#e5e5e5]";
    }
    return "bg-gray-100 text-gray-700";
  };

  const getPassFailColor = (passFail: string) => {
    if (isDarkMode) {
      return "bg-[#262626] text-[#e5e5e5]";
    }
    return "bg-gray-100 text-gray-700";
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {testCases.map((testCase, index) => (
        <Card
          key={testCase.id}
          className={`${
            isDarkMode
              ? "bg-[#171717] border-[#262626] text-[#e5e5e5] hover:border-[#404040] transition-colors"
              : "bg-white border-gray-200 hover:border-gray-300 transition-colors shadow-sm hover:shadow-md"
          }`}
        >
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                {isAdmin && (
                  <Checkbox
                    checked={isItemSelected(category, testCase.id)}
                    onCheckedChange={() =>
                      onItemSelectionToggle(category, testCase.id)
                    }
                    aria-label={`Select ${testCase.name}`}
                    className="mt-1 shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded ${
                        isDarkMode
                          ? "bg-[#262626] text-[#a3a3a3]"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      #{index + 1}
                    </span>
                    {testCase.status === "applicable" ? (
                      <div
                        className={`flex items-center justify-center w-5 h-5 rounded-full ${
                          isDarkMode
                            ? "bg-[#262626] text-[#e5e5e5] border border-[#404040]"
                            : "bg-gray-100 text-gray-600 border border-gray-300"
                        }`}
                      >
                        <CheckCircle className="h-3 w-3" />
                      </div>
                    ) : testCase.status === "not tested" ? (
                      <div
                        className={`flex items-center justify-center w-5 h-5 rounded-full ${
                          isDarkMode
                            ? "bg-[#262626] text-[#e5e5e5] border border-[#404040]"
                            : "bg-gray-100 text-gray-600 border border-gray-300"
                        }`}
                      >
                        <XCircle className="h-3 w-3" />
                      </div>
                    ) : null}
                  </div>
                  <h3
                    className={`font-semibold text-base leading-tight ${
                      isDarkMode ? "text-[#f5f5f5]" : "text-gray-900"
                    }`}
                  >
                    {testCase.name}
                  </h3>
                </div>
              </div>
            </div>

            {testCase.description && (
              <p
                className={`text-sm mb-3 line-clamp-2 ${
                  isDarkMode ? "text-[#a3a3a3]" : "text-gray-600"
                }`}
              >
                {testCase.description}
              </p>
            )}

            <div className="flex flex-wrap gap-2 mb-3">
              <Badge
                className={`text-xs font-medium ${getStatusColor(
                  testCase.status
                )}`}
              >
                {testCase.status.replace(/-/g, " ")}
              </Badge>
              <Badge
                className={`text-xs font-medium ${getPassFailColor(
                  testCase.passFail
                )}`}
              >
                {testCase.passFail}
              </Badge>
            </div>

            <div className="space-y-2 pt-3">
              {role !== "client" && (
                <>
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={
                        isDarkMode ? "text-[#a3a3a3]" : "text-gray-500"
                      }
                    >
                      Created By:
                    </span>
                    <span
                      className={`font-medium ${
                        isDarkMode ? "text-[#e5e5e5]" : "text-gray-700"
                      }`}
                    >
                      {testCase.createdBy}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={
                        isDarkMode ? "text-[#a3a3a3]" : "text-gray-500"
                      }
                    >
                      Updated By:
                    </span>
                    <span
                      className={`font-medium ${
                        isDarkMode ? "text-[#e5e5e5]" : "text-gray-700"
                      }`}
                    >
                      {testCase.updatedBy}
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 mt-4 pt-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onViewClick(testCase, category)}
                className={`h-8 w-8 ${
                  isDarkMode
                    ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                    : "hover:bg-gray-100"
                }`}
              >
                <Eye className="h-4 w-4" />
              </Button>
              {role !== "client" && role !== "developer" && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEditClick(testCase, category)}
                    className={`h-8 w-8 ${
                      isDarkMode
                        ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className={`h-8 w-8 ${
                          isDarkMode
                            ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className={
                        isDarkMode
                          ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                          : "bg-white"
                      }
                    >
                      <DropdownMenuItem
                        onClick={() =>
                          onManagementAction("assign", testCase, category)
                        }
                        className={
                          isDarkMode
                            ? "hover:bg-[#262626] focus:bg-[#262626]"
                            : "hover:bg-neutral-100"
                        }
                      >
                        <UserPlus className="mr-2 h-4 w-4" />
                        Assign
                      </DropdownMenuItem>
                      {role === "tester" && (
                        <DropdownMenuItem
                          onClick={() => onMarkAsTested(testCase, category)}
                          className={
                            isDarkMode
                              ? "hover:bg-[#262626] focus:bg-[#262626]"
                              : "hover:bg-neutral-100"
                          }
                        >
                          <CheckCircle className="mr-2 h-4 w-4" />
                          {testCase.status === "not tested"
                            ? "Mark as Tested"
                            : "Mark as Not Tested"}
                        </DropdownMenuItem>
                      )}
                      {role !== "tester" && (
                        <>
                          <DropdownMenuItem
                            onClick={() =>
                              onManagementAction("transfer", testCase, category)
                            }
                            className={
                              isDarkMode
                                ? "hover:bg-[#262626] focus:bg-[#262626]"
                                : "hover:bg-neutral-100"
                            }
                          >
                            <ArrowRightLeft className="mr-2 h-4 w-4" />
                            Transfer
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              onManagementAction("reject", testCase, category)
                            }
                            className={
                              isDarkMode
                                ? "hover:bg-[#262626] focus:bg-[#262626] text-red-500"
                                : "text-red-500 hover:bg-neutral-100"
                            }
                          >
                            <XCircle className="mr-2 h-4 w-4" />
                            Reject
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              onManagementAction("extend", testCase, category)
                            }
                            className={
                              isDarkMode
                                ? "hover:bg-[#262626] focus:bg-[#262626]"
                                : "hover:bg-neutral-100"
                            }
                          >
                            <Calendar className="mr-2 h-4 w-4" />
                            Extend
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

