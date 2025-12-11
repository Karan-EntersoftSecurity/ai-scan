export interface NmapScanHost {
  ipAddress: string;
  hostState: string;
  hostnames: Array<{ name: string; type: string }>;
  openPorts: NmapPort[];
  filteredPorts: NmapPort[];
  openFilteredPorts: Array<{ count?: number; reason?: string } | NmapPort>;
}

export interface NmapPort {
  protocol: string;
  portid: string;
  state: string;
  reason: string;
  reasonTtl?: string;
  service: {
    name: string;
    product: string;
    version: string;
    extrainfo: string;
    method: string;
    conf: string;
  };
}

export interface NmapScanConfig {
  id: string;
  fileType: "TCP" | "UDP";
  ipSubnet: string;
  fileName: string;
  scannedDate: string;
  status: "completed" | "pending" | "failed";
  scanData: NmapScanHost[] | null;
}

export interface NmapFormData {
  fileType: "TCP" | "UDP";
  ipSubnet: string;
  xmlFile: File | null;
}

