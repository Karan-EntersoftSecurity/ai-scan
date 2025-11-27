import jsPDF from "jspdf";
import { SummaryFormData } from "./types";
import { toast } from "sonner";

export function generateProjectSummaryPDF(summaryFormData: SummaryFormData) {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  const maxWidth = pageWidth - 2 * margin;
  let yPos = margin;

  // Helper function to add text with word wrap
  const addText = (
    text: string,
    fontSize: number,
    isBold: boolean = false,
    y: number
  ) => {
    pdf.setFontSize(fontSize);
    if (isBold) {
      pdf.setFont("helvetica", "bold");
    } else {
      pdf.setFont("helvetica", "normal");
    }

    const lines = pdf.splitTextToSize(text, maxWidth);
    let currentY = y;

    if (
      currentY + lines.length * (fontSize * 0.4) >
      pageHeight - margin
    ) {
      pdf.addPage();
      currentY = margin;
    }

    lines.forEach((line: string) => {
      if (currentY + fontSize * 0.4 > pageHeight - margin) {
        pdf.addPage();
        currentY = margin;
      }
      pdf.text(line, margin, currentY);
      currentY += fontSize * 0.4;
    });

    return currentY + 5;
  };

  // Title
  yPos = addText("PROJECT SUMMARY REPORT", 18, true, yPos);
  yPos += 10;

  // Company Information
  if (summaryFormData.companyName) {
    yPos = addText("Company Name", 12, true, yPos);
    yPos = addText(
      summaryFormData.companyName,
      10,
      false,
      yPos
    );
    yPos += 5;
  }

  // Project Details
  yPos = addText("Project Details", 14, true, yPos);
  if (summaryFormData.vulnerabilitySerialNumber) {
    yPos = addText(
      `Vulnerability Serial Number: ${summaryFormData.vulnerabilitySerialNumber}`,
      10,
      false,
      yPos
    );
  }
  if (summaryFormData.releaseNumber) {
    yPos = addText(
      `Release Number: ${summaryFormData.releaseNumber}`,
      10,
      false,
      yPos
    );
  }
  if (summaryFormData.firstPageTitle) {
    yPos = addText(
      `First Page Title: ${summaryFormData.firstPageTitle}`,
      10,
      false,
      yPos
    );
  }
  yPos += 10;

  // Dates
  yPos = addText("Project Dates", 12, true, yPos);
  if (summaryFormData.projectStartDate) {
    yPos = addText(
      `Start Date: ${new Date(
        summaryFormData.projectStartDate
      ).toLocaleDateString()}`,
      10,
      false,
      yPos
    );
  }
  if (summaryFormData.projectEndDate) {
    yPos = addText(
      `End Date: ${new Date(
        summaryFormData.projectEndDate
      ).toLocaleDateString()}`,
      10,
      false,
      yPos
    );
  }
  if (summaryFormData.projectReportDate) {
    yPos = addText(
      `Report Date: ${new Date(
        summaryFormData.projectReportDate
      ).toLocaleDateString()}`,
      10,
      false,
      yPos
    );
  }
  yPos += 10;

  // Team Information
  yPos = addText("Team Information", 12, true, yPos);
  if (summaryFormData.reviewedBy) {
    yPos = addText(
      `Reviewed By: ${summaryFormData.reviewedBy}`,
      10,
      false,
      yPos
    );
  }
  if (summaryFormData.releaseBy) {
    yPos = addText(
      `Release By: ${summaryFormData.releaseBy}`,
      10,
      false,
      yPos
    );
  }
  if (
    summaryFormData.author &&
    summaryFormData.author !== "none"
  ) {
    yPos = addText(
      `Author: ${summaryFormData.author}`,
      10,
      false,
      yPos
    );
  }
  yPos += 10;

  // Comments
  if (summaryFormData.commentsDetails) {
    yPos = addText("Comments/Details", 12, true, yPos);
    yPos = addText(
      summaryFormData.commentsDetails,
      10,
      false,
      yPos
    );
    yPos += 10;
  }

  // Executive Summary
  if (summaryFormData.executiveSummary) {
    yPos = addText("Executive Summary", 14, true, yPos);
    yPos = addText(
      summaryFormData.executiveSummary,
      10,
      false,
      yPos
    );
    yPos += 10;
  }

  // Test Method and Tools
  if (summaryFormData.testMethodAndTools) {
    yPos = addText("Test Method and Tools", 14, true, yPos);
    yPos = addText(
      summaryFormData.testMethodAndTools,
      10,
      false,
      yPos
    );
    yPos += 10;
  }

  // Tested for Scenarios Description
  if (summaryFormData.testedForScenariosDescription) {
    yPos = addText(
      "Tested for Scenarios Description",
      14,
      true,
      yPos
    );
    yPos = addText(
      summaryFormData.testedForScenariosDescription,
      10,
      false,
      yPos
    );
    yPos += 10;
  }

  // Testcases
  yPos = addText("Testcases", 14, true, yPos);
  const testCaseTitles = {
    testCase1: "1. Broken Access Control",
    testCase2: "2. Cryptographic Failures",
    testCase3: "3. Injection",
    testCase4: "4. Insecure Design",
    testCase5: "5. Security Misconfiguration",
    testCase6: "6. Vulnerable and Outdated Components",
    testCase7: "7. Identification and Authentication Failures",
    testCase8: "8. Software and Data Integrity Failures",
    testCase9: "9. Security Logging and Monitoring Failures",
    testCase10: "10. Server Side Request Forgery",
  };

  Object.keys(testCaseTitles).forEach((key) => {
    const testCaseKey = key as keyof typeof testCaseTitles;
    const testCaseValue =
      summaryFormData[
        testCaseKey as keyof typeof summaryFormData
      ];
    if (testCaseValue && testCaseValue !== "") {
      yPos = addText(
        `${testCaseTitles[testCaseKey]}: ${testCaseValue}`,
        10,
        false,
        yPos
      );
    }
  });
  yPos += 10;

  // Configuration
  yPos = addText("Report Configuration", 12, true, yPos);
  yPos = addText(
    `Vulnerabilities in Summary: ${
      summaryFormData.vulnerabilitiesInSummary === "show"
        ? "Show"
        : "Hide"
    }`,
    10,
    false,
    yPos
  );
  yPos = addText(
    `Show All Issues: ${
      summaryFormData.showAllIssues === "show" ? "Show" : "Hide"
    }`,
    10,
    false,
    yPos
  );
  yPos = addText(
    `Security Status: ${summaryFormData.secureOrUnsecure}`,
    10,
    false,
    yPos
  );

  // Save PDF
  pdf.save(
    `project-summary-${
      new Date().toISOString().split("T")[0]
    }.pdf`
  );

  toast.success("PDF downloaded successfully!", {
    description: "The project summary has been downloaded as PDF.",
  });
}

