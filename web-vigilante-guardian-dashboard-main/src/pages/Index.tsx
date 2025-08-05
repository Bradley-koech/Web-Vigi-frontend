import React, { useState, useEffect, useRef } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { VulnerabilityType, SeverityLevel, Vulnerability } from "@/components/dashboard/VulnerabilityCard";
import VulnerabilityCard from "@/components/dashboard/VulnerabilityCard";
import ScanForm from "@/components/dashboard/ScanForm";
import { Button } from "@/components/ui/button";
import StatisticsPanel from "@/components/dashboard/StatisticsPanel";
import VulnerabilityDetails from "@/components/dashboard/VulnerabilityDetails";
import VulnerabilityFilters from "@/components/dashboard/VulnerabilityFilters";
import { scanWebsite, getExampleVulnerabilities } from "@/services/scanService";
import { useToast } from "@/components/ui/use-toast";
import { Shield, Download, Link, FileText, FileCode, FileJson } from "lucide-react";
import DownloadMenu from "@/components/dashboard/DownloadMenu";
import ScanMenuContent from "@/components/dashboard/ScanMenuContent";

const ALL_TYPES: VulnerabilityType[] = [
  "SQL Injection",
  "Cross-Site Scripting (XSS)",
  "Cross-Site Request Forgery (CSRF)",
  "Command Injection",
  "Session Management Issues",
  "Server-Side Request Forgery (SSRF)",
];
const ALL_SEVERITIES: SeverityLevel[] = ["Critical", "High", "Medium", "Low"];

const Index = () => {
  const { toast } = useToast();
  const [isScanning, setIsScanning] = useState(false);
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);
  const [selectedVulnerability, setSelectedVulnerability] = useState<Vulnerability | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedSeverities, setSelectedSeverities] = useState<SeverityLevel[]>(ALL_SEVERITIES);
  const [selectedTypes, setSelectedTypes] = useState<VulnerabilityType[]>(ALL_TYPES);

  const scanMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVulnerabilities(getExampleVulnerabilities());
  }, []);

  const handleScanStart = async (target: string, vulnerabilityTypes: VulnerabilityType[]) => {
    setIsScanning(true);    
    try {
      const results = await scanWebsite(target, vulnerabilityTypes);      
      setVulnerabilities(prev => [...results, ...prev]);      
      toast({
        title: "Scan Completed",
        description: `Found ${results.length} vulnerabilities in ${target}`,
      });
    } catch (error) {
      toast({
        title: "Scan Failed",
        description: "There was an error during the scan. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsScanning(false);
    }
  };

  const handleViewVulnerability = (vulnerability: Vulnerability) => {
    setSelectedVulnerability(vulnerability);
    setDialogOpen(true);
  };

  const filteredVulnerabilities = vulnerabilities.filter(
    (vuln) =>
      selectedSeverities.includes(vuln.severity) &&
      selectedTypes.includes(vuln.type)
  );

  const scrollToScanMenu = () => {
    scanMenuRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">

          <div className="flex items-center space-x-2">
            <Shield className="h-6 w-6 text-security-primary" />
            <h1 className="text-2xl font-bold text-white">Web Vulnerability Guardian</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#222733] border border-gray-700/50 rounded-lg p-4">
              <h2 className="text-white text-lg font-semibold mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-security-primary"></span>
                Severity Levels
              </h2>
              <ul className="mt-2 space-y-1">
                <li className="flex items-center gap-2 text-security-critical">
                  <span className="w-3 h-3 rounded-full bg-security-critical"></span>
                  <span className="text-white font-medium">Critical</span>
                  <span className="text-gray-400">- Immediate action required</span>
                </li>
                <li className="flex items-center gap-2 text-security-high">
                  <span className="w-3 h-3 rounded-full bg-security-high"></span>
                  <span className="text-white font-medium">High</span>
                  <span className="text-gray-400">- Urgent attention needed</span>
                </li>
                <li className="flex items-center gap-2 text-security-medium">
                  <span className="w-3 h-3 rounded-full bg-security-medium"></span>
                  <span className="text-white font-medium">Medium</span>
                  <span className="text-gray-400">- Important to fix</span>
                </li>
                <li className="flex items-center gap-2 text-security-low">
                  <span className="w-3 h-3 rounded-full bg-security-low"></span>
                  <span className="text-white font-medium">Low</span>
                  <span className="text-gray-400">- Should be addressed</span>
                </li>
              </ul>
            </div>
            <div className="bg-[#222733] border border-gray-700/50 rounded-lg p-4">
              <h2 className="text-white text-lg font-semibold mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-security-primary"></span>
                Vulnerabilities Scanned
              </h2>
              <ul className="mt-2 space-y-2">
                {ALL_TYPES.map((type) => (
                  <li key={type} className="flex items-center gap-2 text-gray-300">
                    <span className="w-3 h-3 bg-security-primary rounded-full"></span>
                    <span className="font-medium">{type}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="mt-4 bg-security-primary hover:bg-security-primary/90"
                onClick={scrollToScanMenu}
                variant="default"
              >
                <Link className="h-4 w-4" /> Go to Scan Menu
              </Button>
            </div>
          </div>

          <StatisticsPanel vulnerabilities={vulnerabilities} />

          <VulnerabilityFilters
            selectedSeverities={selectedSeverities}
            setSelectedSeverities={setSelectedSeverities}
            selectedTypes={selectedTypes}
            setSelectedTypes={setSelectedTypes}
            totalResults={filteredVulnerabilities.length}
          />

          <div className="space-y-4">
            {filteredVulnerabilities.length > 0 ? (
              <div className="grid grid-cols-1 gap-4">
                {filteredVulnerabilities.map((vulnerability) => (
                  <div key={vulnerability.id} className="relative">
                    <VulnerabilityCard
                      vulnerability={vulnerability}
                      onClick={handleViewVulnerability}
                    />
                    <div className="absolute top-4 right-4 z-10">
                      <DownloadMenu vulnerability={vulnerability} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-[#222733] border border-gray-700/50 rounded-lg p-8 text-center">
                <p className="text-gray-400">No vulnerabilities found matching your filters.</p>
                {isScanning ? (
                  <p className="text-security-primary mt-2 animate-pulse">Scan in progress...</p>
                ) : (
                  <Button
                    className="mt-4 bg-security-primary hover:bg-security-primary/90"
                    onClick={() => {
                      setSelectedSeverities(ALL_SEVERITIES);
                      setSelectedTypes(ALL_TYPES);
                    }}
                  >
                    Reset Filters
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6" ref={scanMenuRef}>
          <CardWithDescriptions>
            <ScanForm onScanStart={handleScanStart} isScanning={isScanning} />
            <div className="mt-4">
              <ScanMenuContent />
            </div>
          </CardWithDescriptions>

          <div className="bg-[#222733] border border-gray-700/50 rounded-lg p-6">
            <h2 className="text-white text-lg font-medium mb-4 flex items-center gap-2">
              <Info className="h-5 w-5 text-security-primary" />
              Help & Resources
            </h2>
            <div className="space-y-4 text-sm">
              <div>
                <h3 className="text-white font-medium mb-1">About Vulnerability Scanning</h3>
                <p className="text-gray-300">
                  Regular vulnerability scanning helps identify security issues before they can be exploited.
                </p>
              </div>
              <div>
                <h3 className="text-white font-medium mb-1">Severity Levels</h3>
                <ul className="space-y-1 text-gray-300">
                  <li className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-security-critical"></span>
                    <span>Critical - Immediate action required</span>
                  </li>
                  <li className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-security-high"></span>
                    <span>High - Urgent attention needed</span>
                  </li>
                  <li className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-security-medium"></span>
                    <span>Medium - Important to fix</span>
                  </li>
                  <li className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-security-low"></span>
                    <span>Low - Should be addressed</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-medium mb-1">Need Help?</h3>
                <p className="text-gray-300">
                  Contact support or check documentation for more information.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <VulnerabilityDetails
        vulnerability={selectedVulnerability}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </DashboardLayout>
  );
};

const CardWithDescriptions = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-[#222733] border border-gray-700/50 rounded-lg p-4">{children}</div>
);

const Info = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

export default Index;
