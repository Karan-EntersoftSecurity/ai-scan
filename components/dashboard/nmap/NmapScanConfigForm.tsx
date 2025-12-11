"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileText, X } from "lucide-react";
import type { NmapFormData, NmapScanHost } from "./types";
import { parseNmapXml } from "./utils/xml-parser";
import { toast } from "sonner";

interface NmapScanConfigFormProps {
  formData: NmapFormData;
  xmlFileName: string;
  parsedScanData: NmapScanHost[] | null;
  role: string;
  projectId: string | null;
  organisationId: string | null;
  isDarkMode: boolean;
  onFormDataChange: (data: NmapFormData) => void;
  onXmlFileNameChange: (name: string) => void;
  onParsedScanDataChange: (data: NmapScanHost[] | null) => void;
  onSubmit: (e: React.FormEvent) => void;
  onTabChange: (tab: string) => void;
}

export function NmapScanConfigForm({
  formData,
  xmlFileName,
  parsedScanData,
  role,
  projectId,
  organisationId,
  isDarkMode,
  onFormDataChange,
  onXmlFileNameChange,
  onParsedScanDataChange,
  onSubmit,
  onTabChange,
}: NmapScanConfigFormProps) {
  const router = useRouter();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check if file is XML
      if (file.type !== "text/xml" && !file.name.endsWith(".xml")) {
        toast.error("Invalid file type", {
          description: "Please upload an XML file.",
        });
        return;
      }

      onFormDataChange({ ...formData, xmlFile: file });
      onXmlFileNameChange(file.name);

      // Parse the XML file
      try {
        const text = await file.text();
        const parsedData = parseNmapXml(text);
        onParsedScanDataChange(parsedData);
        toast.success("XML file parsed successfully!", {
          description: `Found ${parsedData.length} host(s) in the scan results.`,
        });
      } catch (error) {
        toast.error("Failed to parse XML file", {
          description: "Please ensure the file is a valid NMAP XML file.",
        });
        onFormDataChange({ ...formData, xmlFile: null });
        onXmlFileNameChange("");
      }
    }
  };

  const handleRemoveFile = () => {
    onFormDataChange({ ...formData, xmlFile: null });
    onXmlFileNameChange("");
    onParsedScanDataChange(null);
    // Reset file input
    const fileInput = document.getElementById("xmlFile") as HTMLInputElement;
    if (fileInput) {
      fileInput.value = "";
    }
  };

  return (
    <Card
      className={`${
        isDarkMode ? "bg-[#171717] border-[#262626] text-[#e5e5e5]" : ""
      }`}
    >
      <CardHeader>
        <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
          NMAP Scan Configuration
        </CardTitle>
        <CardDescription className={isDarkMode ? "text-[#a3a3a3]" : ""}>
          Configure your NMAP scan parameters and upload the XML file
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-6">
          {/* File Type */}
          <div className="space-y-2">
            <Label
              htmlFor="fileType"
              className={isDarkMode ? "text-[#e5e5e5]" : ""}
            >
              File Type *
            </Label>
            <Select
              value={formData.fileType}
              onValueChange={(value: "TCP" | "UDP") =>
                onFormDataChange({ ...formData, fileType: value })
              }
            >
              <SelectTrigger
                id="fileType"
                className={
                  isDarkMode
                    ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                    : ""
                }
              >
                <SelectValue placeholder="Select file type" />
              </SelectTrigger>
              <SelectContent
                className={
                  isDarkMode
                    ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                    : ""
                }
              >
                <SelectItem
                  value="TCP"
                  className={isDarkMode ? "hover:bg-[#262626]" : ""}
                >
                  TCP
                </SelectItem>
                <SelectItem
                  value="UDP"
                  className={isDarkMode ? "hover:bg-[#262626]" : ""}
                >
                  UDP
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* IP Subnet */}
          <div className="space-y-2">
            <Label
              htmlFor="ipSubnet"
              className={isDarkMode ? "text-[#e5e5e5]" : ""}
            >
              IP Subnet *
            </Label>
            <Input
              id="ipSubnet"
              type="text"
              placeholder="e.g., 192.168.1.0/24 or 10.0.0.0/16"
              value={formData.ipSubnet}
              onChange={(e) =>
                onFormDataChange({ ...formData, ipSubnet: e.target.value })
              }
              required
              className={
                isDarkMode
                  ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                  : ""
              }
            />
            <p
              className={`text-xs ${
                isDarkMode ? "text-[#737373]" : "text-muted-foreground"
              }`}
            >
              Enter the IP subnet in CIDR notation (e.g., 192.168.1.0/24)
            </p>
          </div>

          {/* NMAP XML File */}
          <div className="space-y-2">
            <Label
              htmlFor="xmlFile"
              className={isDarkMode ? "text-[#e5e5e5]" : ""}
            >
              NMAP XML File *
            </Label>
            {!formData.xmlFile ? (
              <div className="flex items-center gap-4">
                <Input
                  id="xmlFile"
                  type="file"
                  accept=".xml,text/xml"
                  onChange={handleFileChange}
                  className={`cursor-pointer ${
                    isDarkMode
                      ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                      : ""
                  }`}
                />
              </div>
            ) : (
              <div className="flex items-center gap-2 p-3 rounded-md border bg-muted/50">
                <FileText
                  className={`h-5 w-5 ${
                    isDarkMode
                      ? "text-[#a3a3a3]"
                      : "text-muted-foreground"
                  }`}
                />
                <span
                  className={`flex-1 text-sm ${
                    isDarkMode ? "text-[#e5e5e5]" : ""
                  }`}
                >
                  {xmlFileName}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={handleRemoveFile}
                  className={`h-8 w-8 ${
                    isDarkMode
                      ? "text-[#a3a3a3] hover:bg-[#262626] hover:text-[#f5f5f5]"
                      : ""
                  }`}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
            <p
              className={`text-xs ${
                isDarkMode ? "text-[#737373]" : "text-muted-foreground"
              }`}
            >
              Upload the NMAP scan results in XML format
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col sm:flex-row justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                router.push(
                  `/dashboard/${role}/projects/vulnerability?projectId=${projectId}${
                    organisationId
                      ? `&organisationId=${organisationId}`
                      : ""
                  }`
                );
              }}
              className={`w-full sm:w-auto ${
                isDarkMode
                  ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                  : ""
              }`}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="dark"
              className="w-full sm:w-auto"
            >
              Submit
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

