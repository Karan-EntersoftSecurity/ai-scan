import type { NmapScanHost } from "../types";

export const parseNmapXml = (xmlText: string): NmapScanHost[] => {
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, "text/xml");

    // Check for parsing errors
    const parserError = xmlDoc.querySelector("parsererror");
    if (parserError) {
      throw new Error("Invalid XML format");
    }

    const hosts = xmlDoc.querySelectorAll("host");
    const scanResults: NmapScanHost[] = [];

    hosts.forEach((host) => {
      // Get host status
      const status = host.querySelector("status");
      const hostState = status?.getAttribute("state") || "unknown";

      // Get address
      const address = host.querySelector("address");
      const ipAddress = address?.getAttribute("addr") || "";

      // Get hostnames
      const hostnames: Array<{ name: string; type: string }> = [];
      const hostnameElements = host.querySelectorAll("hostnames hostname");
      hostnameElements.forEach((hostname) => {
        hostnames.push({
          name: hostname.getAttribute("name") || "",
          type: hostname.getAttribute("type") || "",
        });
      });

      // Get ports
      const ports = host.querySelector("ports");
      const openPorts: any[] = [];
      const filteredPorts: any[] = [];
      const openFilteredPorts: any[] = [];

      // Check for extraports (open|filtered)
      const extraports = ports?.querySelector("extraports");
      if (extraports) {
        const state = extraports.getAttribute("state") || "";
        const count = extraports.getAttribute("count") || "0";
        if (
          state.includes("open|filtered") ||
          state.includes("open|filtered")
        ) {
          openFilteredPorts.push({
            count: parseInt(count),
            reason:
              extraports
                .querySelector("extrareasons")
                ?.getAttribute("reason") || "",
          });
        }
      }

      // Get individual ports
      const portElements = ports?.querySelectorAll("port") || [];
      portElements.forEach((port) => {
        const protocol = port.getAttribute("protocol") || "";
        const portid = port.getAttribute("portid") || "";
        const stateElement = port.querySelector("state");
        const state = stateElement?.getAttribute("state") || "";
        const reason = stateElement?.getAttribute("reason") || "";
        const reasonTtl = stateElement?.getAttribute("reason_ttl") || "";

        // Get service information
        const service = port.querySelector("service");
        const serviceName = service?.getAttribute("name") || "";
        const product = service?.getAttribute("product") || "";
        const version = service?.getAttribute("version") || "";
        const extrainfo = service?.getAttribute("extrainfo") || "";
        const method = service?.getAttribute("method") || "";
        const conf = service?.getAttribute("conf") || "";

        const portData = {
          protocol,
          portid,
          state,
          reason,
          reasonTtl,
          service: {
            name: serviceName,
            product,
            version,
            extrainfo,
            method,
            conf,
          },
        };

        if (state === "open") {
          openPorts.push(portData);
        } else if (state === "filtered") {
          filteredPorts.push(portData);
        } else if (state === "open|filtered") {
          openFilteredPorts.push(portData);
        }
      });

      scanResults.push({
        ipAddress,
        hostState,
        hostnames,
        openPorts,
        filteredPorts,
        openFilteredPorts,
      });
    });

    return scanResults;
  } catch (error) {
    console.error("Error parsing XML:", error);
    throw error;
  }
};

