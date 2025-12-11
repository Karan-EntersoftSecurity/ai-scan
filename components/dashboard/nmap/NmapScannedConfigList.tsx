"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FileText, History, Trash2 } from "lucide-react";
import type { NmapScanConfig, NmapScanHost } from "./types";
import { NmapScanDetails } from "./NmapScanDetails";

interface NmapScannedConfigListProps {
  configurations: NmapScanConfig[];
  isDarkMode: boolean;
  onDeleteClick: (config: NmapScanConfig, e: React.MouseEvent) => void;
}

export function NmapScannedConfigList({
  configurations,
  isDarkMode,
  onDeleteClick,
}: NmapScannedConfigListProps) {
  if (configurations.length === 0) {
    return (
      <Card
        className={`${
          isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
        }`}
      >
        <CardContent className="py-12 text-center">
          <History
            className={`h-12 w-12 mx-auto mb-4 ${
              isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
            }`}
          />
          <p
            className={`font-medium ${
              isDarkMode ? "text-[#e5e5e5]" : "text-muted-foreground"
            }`}
          >
            No scanned configurations found
          </p>
          <p
            className={`text-sm mt-2 ${
              isDarkMode ? "text-[#737373]" : "text-muted-foreground"
            }`}
          >
            Submit a scan configuration to see it here
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      <Accordion type="single" collapsible className="w-full">
        {configurations.map((config) => (
          <AccordionItem
            key={config.id}
            value={config.id}
            className={`${
              isDarkMode
                ? "border-[#262626] bg-[#171717] text-[#e5e5e5] rounded-lg"
                : "border-border bg-white rounded-lg shadow-sm"
            }`}
          >
            <div className="flex items-center gap-2">
              <AccordionTrigger
                className={`no-underline hover:no-underline flex-1 ${
                  isDarkMode
                    ? "hover:text-[#f5f5f5] text-[#e5e5e5] hover:bg-[#1a1a1a]"
                    : "hover:bg-muted/50"
                } px-4 py-3 rounded-lg transition-colors`}
              >
                <div className="flex items-center justify-between w-full pr-2">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <FileText
                      className={`h-5 w-5 flex-shrink-0 ${
                        isDarkMode
                          ? "text-[#a3a3a3]"
                          : "text-muted-foreground"
                      }`}
                    />
                    <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-semibold text-sm truncate ${
                            isDarkMode
                              ? "text-[#f5f5f5]"
                              : "text-foreground"
                          }`}
                        >
                          {config.fileName}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 flex-wrap text-xs">
                        <Badge
                          variant="outline"
                          className="text-xs font-normal px-2 py-0.5"
                        >
                          {config.fileType}
                        </Badge>
                        <span
                          className={`${
                            isDarkMode
                              ? "text-[#a3a3a3]"
                              : "text-muted-foreground"
                          }`}
                        >
                          IP: {config.ipSubnet}
                        </span>
                        <span
                          className={`${
                            isDarkMode
                              ? "text-[#a3a3a3]"
                              : "text-muted-foreground"
                          }`}
                        >
                          {new Date(config.scannedDate).toLocaleString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            }
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-4 flex-shrink-0">
                    <Badge
                      variant={
                        config.status === "completed"
                          ? "default"
                          : "secondary"
                      }
                      className="text-xs font-normal"
                    >
                      {config.status}
                    </Badge>
                  </div>
                </div>
              </AccordionTrigger>
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => onDeleteClick(config, e)}
                className={`h-8 w-8 mr-2 flex-shrink-0 ${
                  isDarkMode
                    ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <AccordionContent
              className={`${
                isDarkMode
                  ? "bg-[#1a1a1a] text-[#e5e5e5] border-t border-[#262626]"
                  : "bg-muted/30 border-t"
              } px-4 pb-4 pt-4`}
            >
              {config.scanData && config.scanData.length > 0 ? (
                <div className="space-y-4 mt-4">
                  {config.scanData.map((host: NmapScanHost, hostIndex: number) => (
                    <NmapScanDetails
                      key={hostIndex}
                      host={host}
                      hostIndex={hostIndex}
                      isDarkMode={isDarkMode}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center">
                  <FileText
                    className={`h-8 w-8 mx-auto mb-2 ${
                      isDarkMode
                        ? "text-[#a3a3a3]"
                        : "text-muted-foreground"
                    }`}
                  />
                  <p
                    className={`text-sm ${
                      isDarkMode
                        ? "text-[#737373]"
                        : "text-muted-foreground"
                    }`}
                  >
                    No scan details available for this configuration
                  </p>
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

