
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Shield } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { VulnerabilityType } from "./VulnerabilityCard";

interface ScanFormProps {
  onScanStart: (target: string, vulnerabilityTypes: VulnerabilityType[]) => void;
  isScanning: boolean;
}

const ScanForm: React.FC<ScanFormProps> = ({ onScanStart, isScanning }) => {
  const { toast } = useToast();
  const [target, setTarget] = useState<string>("");
  const [selectedVulnerabilityTypes, setSelectedVulnerabilityTypes] = useState<VulnerabilityType[]>([
    "SQL Injection",
    "Cross-Site Scripting (XSS)",
    "Cross-Site Request Forgery (CSRF)",
    "Command Injection",
    "Session Management Issues",
    "Server-Side Request Forgery (SSRF)",
  ]);

  const vulnerabilityTypes: { value: VulnerabilityType; label: string }[] = [
    { value: "SQL Injection", label: "SQL Injection" },
    { value: "Cross-Site Scripting (XSS)", label: "Cross-Site Scripting (XSS)" },
    { value: "Cross-Site Request Forgery (CSRF)", label: "Cross-Site Request Forgery (CSRF)" },
    { value: "Command Injection", label: "Command Injection" },
    { value: "Session Management Issues", label: "Session Management Issues" },
    { value: "Server-Side Request Forgery (SSRF)", label: "Server-Side Request Forgery (SSRF)" },
  ];

  const handleToggleVulnerabilityType = (type: VulnerabilityType) => {
    if (selectedVulnerabilityTypes.includes(type)) {
      setSelectedVulnerabilityTypes(selectedVulnerabilityTypes.filter((t) => t !== type));
    } else {
      setSelectedVulnerabilityTypes([...selectedVulnerabilityTypes, type]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!target.trim()) {
      toast({
        title: "Error",
        description: "Please enter a target URL",
        variant: "destructive",
      });
      return;
    }

    if (selectedVulnerabilityTypes.length === 0) {
      toast({
        title: "Error",
        description: "Please select at least one vulnerability type to scan",
        variant: "destructive",
      });
      return;
    }

    // Check URL format is valid
    try {
      new URL(target.startsWith('http') ? target : `http://${target}`);
    } catch (err) {
      toast({
        title: "Invalid URL",
        description: "Please enter a valid URL",
        variant: "destructive",
      });
      return;
    }

    onScanStart(target, selectedVulnerabilityTypes);
  };

  return (
    <Card className="bg-[#222733] border border-gray-700/50">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Shield className="h-5 w-5 text-security-primary" />
          <span>Start New Scan</span>
        </CardTitle>
        <CardDescription>Configure and launch a vulnerability scan</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="target" className="text-sm text-gray-300">
              Target URL
            </label>
            <Input
              id="target"
              type="text"
              placeholder="https://example.com"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="bg-[#1A1F2C] border-gray-700/50 text-white"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-300">Vulnerability Types</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-1">
              {vulnerabilityTypes.map((type) => (
                <div key={type.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={type.value}
                    checked={selectedVulnerabilityTypes.includes(type.value)}
                    onCheckedChange={() => handleToggleVulnerabilityType(type.value)}
                    className="data-[state=checked]:bg-security-primary data-[state=checked]:border-security-primary"
                  />
                  <label htmlFor={type.value} className="text-sm text-gray-300">
                    {type.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-security-primary hover:bg-security-primary/90 text-white"
            disabled={isScanning}
          >
            {isScanning ? (
              <>
                <div className="animate-spin mr-2 h-4 w-4 border-2 border-t-transparent border-white rounded-full" />
                Scanning...
              </>
            ) : (
              "Start Scan"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default ScanForm;
