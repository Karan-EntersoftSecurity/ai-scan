"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Server, Network, Shield } from "lucide-react";
import type { NmapScanHost } from "./types";

interface NmapScanDetailsProps {
  host: NmapScanHost;
  hostIndex: number;
  isDarkMode: boolean;
}

export function NmapScanDetails({
  host,
  hostIndex,
  isDarkMode,
}: NmapScanDetailsProps) {
  return (
    <Card
      key={hostIndex}
      className={`mt-4 ${
        isDarkMode ? "bg-[#1a1a1a] border-[#262626] text-[#e5e5e5]" : ""
      }`}
    >
      <CardHeader>
        <CardTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
          Host: {host.ipAddress}
        </CardTitle>
        <CardDescription className={isDarkMode ? "text-[#a3a3a3]" : ""}>
          Status: {host.hostState}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Hostnames */}
        {host.hostnames && host.hostnames.length > 0 && (
          <div>
            <Label className={isDarkMode ? "text-[#e5e5e5]" : ""}>
              <div className="flex items-center gap-2">
                <Server className="h-4 w-4" />
                Hostnames:
              </div>
            </Label>
            <div className="mt-2 space-y-1">
              {host.hostnames.map((hostname, idx) => (
                <div
                  key={idx}
                  className={`flex gap-2 text-sm ${
                    isDarkMode ? "text-[#e5e5e5]" : ""
                  }`}
                >
                  <span className="font-medium">{hostname.name}</span>
                  <Badge variant="outline" className="text-xs">
                    {hostname.type}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Open Ports */}
        {host.openPorts && host.openPorts.length > 0 && (
          <div>
            <Label className={isDarkMode ? "text-[#e5e5e5]" : ""}>
              <div className="flex items-center gap-2">
                <Network className="h-4 w-4 text-green-500" />
                Open Ports ({host.openPorts.length}):
              </div>
            </Label>
            <div className="mt-2 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow
                    className={
                      isDarkMode ? "border-[#262626] hover:bg-[#262626]" : ""
                    }
                  >
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Protocol
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Port ID
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      State
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Reason
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Service
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Product
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Version
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Extra Info
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {host.openPorts.map((port, portIdx) => (
                    <TableRow
                      key={portIdx}
                      className={
                        isDarkMode ? "border-[#262626] hover:bg-[#262626]" : ""
                      }
                    >
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.protocol}
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.portid}
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        <Badge variant="default">{port.state}</Badge>
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.reason}
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.service.name || "-"}
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.service.product || "-"}
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.service.version || "-"}
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.service.extrainfo || "-"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}

        {/* Filtered Ports */}
        {host.filteredPorts && host.filteredPorts.length > 0 && (
          <div>
            <Label className={isDarkMode ? "text-[#e5e5e5]" : ""}>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-yellow-500" />
                Filtered Ports ({host.filteredPorts.length}):
              </div>
            </Label>
            <div className="mt-2 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow
                    className={
                      isDarkMode ? "border-[#262626] hover:bg-[#262626]" : ""
                    }
                  >
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Protocol
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Port ID
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      State
                    </TableHead>
                    <TableHead className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                      Reason
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {host.filteredPorts.map((port, portIdx) => (
                    <TableRow
                      key={portIdx}
                      className={
                        isDarkMode ? "border-[#262626] hover:bg-[#262626]" : ""
                      }
                    >
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.protocol}
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.portid}
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        <Badge variant="outline">{port.state}</Badge>
                      </TableCell>
                      <TableCell className={isDarkMode ? "text-[#e5e5e5]" : ""}>
                        {port.reason}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}

        {/* Open/Filtered Ports */}
        {host.openFilteredPorts && host.openFilteredPorts.length > 0 && (
          <div>
            <Label className={isDarkMode ? "text-[#e5e5e5]" : ""}>
              Open/Filtered Ports:
            </Label>
            <div className="mt-2 space-y-2">
              {host.openFilteredPorts.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-md border ${
                    isDarkMode
                      ? "bg-[#1a1a1a] border-[#262626] text-[#e5e5e5]"
                      : "bg-muted/50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">
                      {"count" in item ? item.count || 1 : 1} port(s)
                    </Badge>
                    <span className="text-sm">
                      {"reason" in item ? item.reason || "open|filtered" : "open|filtered"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Summary */}
        <div
          className={`p-4 rounded-md border ${
            isDarkMode ? "bg-[#1a1a1a] border-[#262626]" : "bg-muted/50"
          }`}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span
                className={
                  isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                }
              >
                Open Ports:
              </span>
              <span
                className={`ml-2 font-semibold ${
                  isDarkMode ? "text-[#e5e5e5]" : ""
                }`}
              >
                {host.openPorts?.length || 0}
              </span>
            </div>
            <div>
              <span
                className={
                  isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                }
              >
                Filtered Ports:
              </span>
              <span
                className={`ml-2 font-semibold ${
                  isDarkMode ? "text-[#e5e5e5]" : ""
                }`}
              >
                {host.filteredPorts?.length || 0}
              </span>
            </div>
            <div>
              <span
                className={
                  isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                }
              >
                Open/Filtered:
              </span>
              <span
                className={`ml-2 font-semibold ${
                  isDarkMode ? "text-[#e5e5e5]" : ""
                }`}
              >
                {host.openFilteredPorts?.reduce(
                  (sum: number, item) =>
                    sum + ("count" in item ? item.count || 1 : 1),
                  0
                ) || 0}
              </span>
            </div>
            <div>
              <span
                className={
                  isDarkMode ? "text-[#a3a3a3]" : "text-muted-foreground"
                }
              >
                Total Ports:
              </span>
              <span
                className={`ml-2 font-semibold ${
                  isDarkMode ? "text-[#e5e5e5]" : ""
                }`}
              >
                {(host.openPorts?.length || 0) +
                  (host.filteredPorts?.length || 0) +
                  (host.openFilteredPorts?.reduce(
                    (sum: number, item) =>
                      sum + ("count" in item ? item.count || 1 : 1),
                    0
                  ) || 0)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

