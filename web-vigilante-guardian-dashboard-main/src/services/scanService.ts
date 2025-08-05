import { Vulnerability, VulnerabilityType, SeverityLevel } from "../components/dashboard/VulnerabilityCard";

// Map backend vulnerability type strings to frontend VulnerabilityType and SeverityLevel
const mapVulnerability = (vuln: any, i: number): Vulnerability => {
  // Flask backend may return properties like: url, parameter, payload, details, type, severity
  return {
    id: vuln.id?.toString() || `api-${Date.now()}-${i}`,
    type: vuln.type === "XSS" ? "Cross-Site Scripting (XSS)" : vuln.type === "SQL Injection" ? "SQL Injection" : (vuln.type || "Unknown"),
    severity: (typeof vuln.severity === "string" && ["Critical", "High", "Medium", "Low"].includes(vuln.severity))
      ? vuln.severity
      : "Medium",
    url: vuln.url || "",
    description: vuln.details || vuln.payload || "No description provided",
    timestamp: new Date().toISOString(),
    details: JSON.stringify(vuln, null, 2)
  };
};

export const scanWebsite = async (
  target: string,
  vulnerabilityTypes: VulnerabilityType[]
): Promise<Vulnerability[]> => {
  // Map frontend types to API scan_type (e.g., ["SQL Injection", "Cross-Site Scripting (XSS)"] => "all" if all, or e.g. "sql,xss")
  let scan_type = "all";
  if (vulnerabilityTypes.length !== 6) {
    // Map known types to backend keys
    const map: Record<VulnerabilityType, string> = {
      "SQL Injection": "sql",
      "Cross-Site Scripting (XSS)": "xss",
      "Cross-Site Request Forgery (CSRF)": "csrf",
      "Command Injection": "command",
      "Session Management Issues": "session",
      "Server-Side Request Forgery (SSRF)": "ssrf",
    };
    scan_type = vulnerabilityTypes.map(t => map[t] || t).join(",");
  }

  try {
    const res = await fetch("http://127.0.0.1:5000/scan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: target, scan_type }),
    });
    if (!res.ok) {
      throw new Error("Could not reach Python API. Error code: " + res.status);
    }
    const data = await res.json();
    if (!data.Success) {
      throw new Error(data.error || "Scan failed.");
    }
    // data.Vulnerabilities is expected to be an array
    const vulns = Array.isArray(data.Vulnerabilities) ? data.Vulnerabilities : [];
    // Map to frontend Vulnerability type
    return vulns.map(mapVulnerability);
  } catch (e: any) {
    // For the toast error, just throw - UI will catch and display (handled in Index.tsx)
    throw new Error(e && e.message ? e.message : "Unable to connect to backend API.");
  }
};

// Function to get example vulnerabilities for initial display (UNTIL Flask integration is used for scanning)
const mockVulnerabilities: Vulnerability[] = [
  {
    id: "1",
    type: "SQL Injection",
    severity: "Critical",
    url: "https://example.com/products?id=1",
    description: "SQL injection vulnerability in the product query parameter allows an attacker to extract database contents.",
    timestamp: "2023-10-15T14:25:00Z",
    details: "GET /products?id=1' OR 1=1--\n\nResponse indicated successful SQL injection with multiple unauthorized records returned."
  },
  {
    id: "2",
    type: "Cross-Site Scripting (XSS)",
    severity: "High",
    url: "https://example.com/search?q=test",
    description: "Reflected XSS vulnerability in search functionality allows attackers to inject malicious scripts.",
    timestamp: "2023-10-15T14:28:30Z",
    details: "GET /search?q=<script>alert(document.cookie)</script>\n\nThe script was reflected in the response without proper encoding."
  },
  {
    id: "3",
    type: "Cross-Site Request Forgery (CSRF)",
    severity: "Medium",
    url: "https://example.com/account/settings",
    description: "CSRF token missing on user settings form, allowing attackers to force actions on behalf of authenticated users.",
    timestamp: "2023-10-15T14:31:45Z"
  },
  {
    id: "4",
    type: "Command Injection",
    severity: "Critical",
    url: "https://example.com/tools/ping?host=google.com",
    description: "Command injection in ping tool allows executing arbitrary system commands through the host parameter.",
    timestamp: "2023-10-15T14:35:10Z",
    details: "GET /tools/ping?host=google.com;cat%20/etc/passwd\n\nThe response included the contents of /etc/passwd, confirming command injection."
  },
  {
    id: "5",
    type: "Session Management Issues",
    severity: "Medium",
    url: "https://example.com/login",
    description: "Session cookies do not have the secure flag set, allowing them to be transmitted over unencrypted connections.",
    timestamp: "2023-10-15T14:38:55Z"
  },
  {
    id: "6",
    type: "Server-Side Request Forgery (SSRF)",
    severity: "High",
    url: "https://example.com/fetch?url=https://api.internal",
    description: "SSRF vulnerability allows access to internal network resources through the url parameter.",
    timestamp: "2023-10-15T14:42:20Z",
    details: "GET /fetch?url=http://169.254.169.254/latest/meta-data/\n\nThe response revealed AWS metadata, indicating successful SSRF."
  },
  {
    id: "7",
    type: "SQL Injection",
    severity: "Low",
    url: "https://example.com/blog?author=1",
    description: "Possible SQL injection in the author parameter, but impact appears limited due to input filtering.",
    timestamp: "2023-10-15T14:45:40Z"
  },
  {
    id: "8",
    type: "Cross-Site Scripting (XSS)",
    severity: "Medium",
    url: "https://example.com/comments/post",
    description: "Stored XSS in comment functionality allows attackers to inject scripts that execute when users view comments.",
    timestamp: "2023-10-15T14:48:15Z"
  }
];

export const getExampleVulnerabilities = (): Vulnerability[] => {
  return mockVulnerabilities;
};
