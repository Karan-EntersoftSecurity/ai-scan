"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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

interface ChecklistTableViewProps {
  testCases: TestCase[];
  category: ChecklistCategory;
  role: string;
  isDarkMode: boolean;
  isAdmin: boolean;
  isItemSelected: (category: string, id: string) => boolean;
  isAllSelected: (category: string, items: TestCase[]) => boolean;
  onItemSelectionToggle: (category: string, id: string) => void;
  onSelectAllToggle: (category: string, items: TestCase[]) => void;
  onViewClick: (testCase: TestCase, category: ChecklistCategory) => void;
  onEditClick: (testCase: TestCase, category: ChecklistCategory) => void;
  onManagementAction: (
    action: "assign" | "transfer" | "reject" | "extend",
    testCase: TestCase,
    category: string
  ) => void;
  onMarkAsTested: (testCase: TestCase, category: ChecklistCategory) => void;
  nameColumnLabel?: string;
  emptyMessage?: string;
  getName?: (testCase: TestCase) => string;
}

export function ChecklistTableView({
  testCases,
  category,
  role,
  isDarkMode,
  isAdmin,
  isItemSelected,
  isAllSelected,
  onItemSelectionToggle,
  onSelectAllToggle,
  onViewClick,
  onEditClick,
  onManagementAction,
  onMarkAsTested,
  nameColumnLabel = "Test Case Name",
  emptyMessage,
  getName,
}: ChecklistTableViewProps) {
  const getDisplayName = (testCase: TestCase) => {
    if (getName) {
      return getName(testCase);
    }
    if (category === "static-analysis") {
      return testCase.toolName || testCase.name;
    }
    if (category === "dynamic-analysis") {
      return testCase.functionName || testCase.name;
    }
    return testCase.name;
  };

  return (
    <div
      className={`rounded-lg border ${
        isDarkMode
          ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
          : "bg-white"
      }`}
    >
      <Table>
        <TableHeader>
          <TableRow
            className={
              isDarkMode
                ? "border-[#262626] hover:bg-[#262626]"
                : "hover:bg-muted/50"
            }
          >
            {isAdmin && (
              <TableHead className="w-[50px]">
                <Checkbox
                  checked={isAllSelected(category, testCases)}
                  onCheckedChange={() => onSelectAllToggle(category, testCases)}
                  aria-label="Select all"
                />
              </TableHead>
            )}
            <TableHead
              className={`w-[50px] ${isDarkMode ? "text-[#f5f5f5]" : ""}`}
            >
              #
            </TableHead>
            <TableHead className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}>
              {nameColumnLabel}
            </TableHead>
            {role === "client" ? (
              <>
                <TableHead className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}>
                  Status
                </TableHead>
                <TableHead
                  className={`w-[100px] ${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                >
                  Action
                </TableHead>
              </>
            ) : (
              <>
                <TableHead className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}>
                  Created By
                </TableHead>
                <TableHead className={`${isDarkMode ? "text-[#f5f5f5]" : ""}`}>
                  Updated By
                </TableHead>
                <TableHead
                  className={`w-[100px] ${isDarkMode ? "text-[#f5f5f5]" : ""}`}
                >
                  Actions
                </TableHead>
              </>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {testCases.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={role === "client" ? (isAdmin ? 4 : 3) : isAdmin ? 5 : 4}
                className={`text-center py-8 ${
                  isDarkMode
                    ? "text-[#737373]"
                    : "text-muted-foreground"
                }`}
              >
                {emptyMessage ||
                  (category === "static-analysis"
                    ? 'No scanner results yet. Click "Upload Scanner Result" to add one.'
                    : category === "dynamic-analysis"
                    ? 'No manual analysis yet. Click "Add Manual Analysis" to add one.'
                    : "No test cases found.")}
              </TableCell>
            </TableRow>
          ) : (
            testCases.map((testCase, index) => (
              <TableRow
                key={testCase.id}
                className={
                  isDarkMode
                    ? "border-[#262626] hover:bg-[#262626]"
                    : "hover:bg-muted/50"
                }
              >
                {isAdmin && (
                  <TableCell>
                    <Checkbox
                      checked={isItemSelected(category, testCase.id)}
                      onCheckedChange={() =>
                        onItemSelectionToggle(category, testCase.id)
                      }
                      aria-label={`Select ${getDisplayName(testCase)}`}
                    />
                  </TableCell>
                )}
                <TableCell
                  className={`font-medium ${
                    isDarkMode ? "text-[#e5e5e5]" : ""
                  }`}
                >
                  {index + 1}
                </TableCell>
                <TableCell className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}>
                  <div className="flex items-center gap-2">
                    {testCase.status === "applicable" ? (
                      <div
                        className={`flex items-center justify-center w-5 h-5 rounded-full shrink-0 ${
                          isDarkMode
                            ? "bg-[#262626] text-[#e5e5e5] border border-[#404040]"
                            : "bg-gray-100 text-gray-600 border border-gray-300"
                        }`}
                      >
                        <CheckCircle className="h-3 w-3" />
                      </div>
                    ) : testCase.status === "not tested" ? (
                      <div
                        className={`flex items-center justify-center w-5 h-5 rounded-full shrink-0 ${
                          isDarkMode
                            ? "bg-[#262626] text-[#e5e5e5] border border-[#404040]"
                            : "bg-gray-100 text-gray-600 border border-gray-300"
                        }`}
                      >
                        <XCircle className="h-3 w-3" />
                      </div>
                    ) : null}
                    <span>{getDisplayName(testCase)}</span>
                  </div>
                </TableCell>
                {role === "client" ? (
                  <>
                    <TableCell className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}>
                      <span className="capitalize">{testCase.status}</span>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onViewClick(testCase, category)}
                        className={
                          isDarkMode
                            ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                            : ""
                        }
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </>
                ) : (
                  <>
                    <TableCell className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}>
                      {testCase.createdBy}
                    </TableCell>
                    <TableCell className={`${isDarkMode ? "text-[#e5e5e5]" : ""}`}>
                      {testCase.updatedBy}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onViewClick(testCase, category)}
                          className={
                            isDarkMode
                              ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                              : ""
                          }
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        {role !== "developer" && (
                          <>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => onEditClick(testCase, category)}
                              className={
                                isDarkMode
                                  ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                                  : ""
                              }
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className={
                                    isDarkMode
                                      ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                                      : ""
                                  }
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
                                    onClick={() =>
                                      onMarkAsTested(testCase, category)
                                    }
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
                                        onManagementAction(
                                          "transfer",
                                          testCase,
                                          category
                                        )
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
                    </TableCell>
                  </>
                )}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

