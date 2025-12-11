"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ArrowLeft, Upload } from "lucide-react";

interface NmapHeaderProps {
  role: string;
  projectId: string | null;
  organisationId: string | null;
  isDarkMode: boolean;
}

export function NmapHeader({
  role,
  projectId,
  organisationId,
  isDarkMode,
}: NmapHeaderProps) {
  return (
    <>
      {/* Breadcrumb */}
      <Breadcrumb className="mb-4">
        <BreadcrumbList className={isDarkMode ? "text-[#e5e5e5]" : ""}>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link
                href={`/dashboard/${role}`}
                className={
                  isDarkMode ? "text-[#e5e5e5] hover:text-[#f5f5f5]" : ""
                }
              >
                Dashboard
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link
                href={`/dashboard/${role}/projects${
                  organisationId ? `?organisationId=${organisationId}` : ""
                }`}
                className={
                  isDarkMode ? "text-[#e5e5e5] hover:text-[#f5f5f5]" : ""
                }
              >
                Projects
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link
                href={`/dashboard/${role}/projects/vulnerability?projectId=${projectId}${
                  organisationId ? `&organisationId=${organisationId}` : ""
                }`}
                className={
                  isDarkMode ? "text-[#e5e5e5] hover:text-[#f5f5f5]" : ""
                }
              >
                Vulnerability
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className={isDarkMode ? "text-[#f5f5f5]" : ""}>
              NMAP
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <Link
                href={`/dashboard/${role}/projects/vulnerability?projectId=${projectId}${
                  organisationId ? `&organisationId=${organisationId}` : ""
                }`}
              >
                <Button
                  variant="outline"
                  size="icon"
                  className={
                    isDarkMode
                      ? "border-[#262626] text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                      : ""
                  }
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <div className="min-w-0">
                <h2
                  className={`text-xl sm:text-2xl font-bold flex items-center gap-2 ${
                    isDarkMode ? "text-[#f5f5f5]" : ""
                  }`}
                >
                  <Upload className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
                  <span className="truncate">NMAP Configuration</span>
                </h2>
                <p
                  className={`mt-1 text-sm sm:text-base ${
                    isDarkMode ? "text-[#e5e5e5]" : "text-muted-foreground"
                  }`}
                >
                  Upload NMAP XML file and configure scan parameters
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

