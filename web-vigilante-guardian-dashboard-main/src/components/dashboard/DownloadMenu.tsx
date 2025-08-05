import React, { useState } from "react";
import { Vulnerability } from "./VulnerabilityCard";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Download, FileText, FileCode, FileJson } from "lucide-react";

// Helper functions to export report in various formats
const buildHtmlReport = (vuln: Vulnerability) => {
  return `
    <html>
      <head>
        <title>Vulnerability Report - ${vuln.type}</title>
      </head>
      <body>
        <h1>${vuln.type}</h1>
        <p><strong>Severity:</strong> ${vuln.severity}</p>
        <p><strong>URL:</strong> ${vuln.url}</p>
        <p><strong>Description:</strong> ${vuln.description}</p>
        <p><strong>Discovered:</strong> ${vuln.timestamp}</p>
        ${vuln.details ? `<pre><strong>Details:</strong>\n${vuln.details}</pre>` : ""}
      </body>
    </html>
  `;
};

// We use window.open for PDF for simplicity: browser will print the HTML version as PDF
const exportAsPdf = (vuln: Vulnerability) => {
  const win = window.open("", "_blank");
  if (!win) return;
  win.document.write(buildHtmlReport(vuln));
  setTimeout(() => {
    win.print();
  }, 500);
};

const exportAsHtml = (vuln: Vulnerability) => {
  const htmlContent = buildHtmlReport(vuln);
  const blob = new Blob([htmlContent], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `vulnerability-report-${vuln.id}.html`;
  a.click();
  URL.revokeObjectURL(url);
};

const exportAsJson = (vuln: Vulnerability) => {
  const jsonContent = JSON.stringify(vuln, null, 2);
  const blob = new Blob([jsonContent], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `vulnerability-report-${vuln.id}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

const DownloadMenu = ({ vulnerability }: { vulnerability: Vulnerability }) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          size="sm"
          className="bg-security-primary hover:bg-security-primary/90 text-white"
          variant="default"
        >
          <Download className="h-4 w-4 mr-1" />
          Download Report
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="left" align="start">
        <DropdownMenuItem onClick={() => exportAsHtml(vulnerability)}>
          <FileCode className="h-4 w-4 mr-2" />
          HTML
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => exportAsPdf(vulnerability)}>
          <FileText className="h-4 w-4 mr-2" />
          PDF
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => exportAsJson(vulnerability)}>
          <FileJson className="h-4 w-4 mr-2" />
          JSON
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default DownloadMenu;
