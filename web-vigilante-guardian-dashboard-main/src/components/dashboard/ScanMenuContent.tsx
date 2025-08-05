
import React from "react";

const vulnerabilitiesInfo = [
  {
    name: "SQL Injection",
    description:
      "Injection attack exploiting improper sanitization of SQL queries. Allows attackers to manipulate database operations.",
  },
  {
    name: "Cross-Site Scripting (XSS)",
    description:
      "Attackers inject malicious scripts into trusted websites, compromising user data or sessions.",
  },
  {
    name: "Cross-Site Request Forgery (CSRF)",
    description:
      "Attack tricks authenticated users into performing unwanted actions on a web application.",
  },
  {
    name: "Command Injection",
    description:
      "Malicious input sent to execute unexpected commands on the server, often via shell access.",
  },
  {
    name: "Session Management Issues",
    description:
      "Weaknesses in session handling can let attackers hijack legitimate user sessions.",
  },
  {
    name: "Server-Side Request Forgery (SSRF)",
    description:
      "Enables attackers to make requests from the server itself, possibly accessing internal resources.",
  },
];

const ScanMenuContent = () => (
  <div>
    <h3 className="text-white text-base font-semibold mb-3">
      Vulnerability Type Descriptions
    </h3>
    <ul className="space-y-3">
      {vulnerabilitiesInfo.map((vuln) => (
        <li key={vuln.name}>
          <span className="text-security-primary font-semibold">{vuln.name}:</span>{" "}
          <span className="text-gray-300">{vuln.description}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default ScanMenuContent;
