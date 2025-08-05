
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CircleAlert, AlertTriangle, CircleMinus, CircleCheck } from "lucide-react";
import { Vulnerability, SeverityLevel } from "./VulnerabilityCard";

interface StatisticsPanelProps {
  vulnerabilities: Vulnerability[];
}

interface StatCard {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}

const StatisticsPanel: React.FC<StatisticsPanelProps> = ({ vulnerabilities }) => {
  const countBySeverity = (severity: SeverityLevel) => {
    return vulnerabilities.filter((vuln) => vuln.severity === severity).length;
  };

  const stats: StatCard[] = [
    {
      title: "Critical",
      value: countBySeverity("Critical"),
      icon: <CircleAlert className="h-5 w-5" />,
      color: "text-security-critical",
    },
    {
      title: "High",
      value: countBySeverity("High"),
      icon: <AlertTriangle className="h-5 w-5" />,
      color: "text-security-high",
    },
    {
      title: "Medium",
      value: countBySeverity("Medium"),
      icon: <CircleMinus className="h-5 w-5" />,
      color: "text-security-medium",
    },
    {
      title: "Low",
      value: countBySeverity("Low"),
      icon: <CircleCheck className="h-5 w-5" />,
      color: "text-security-low",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card 
          key={index} 
          className="bg-[#222733] border border-gray-700/50 overflow-hidden"
        >
          <div className={`w-1.5 absolute left-0 top-0 bottom-0 ${stat.color.replace('text-', 'bg-')}`}></div>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-white text-sm font-medium">{stat.title}</CardTitle>
            <div className={`${stat.color}`}>{stat.icon}</div>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            <p className="text-xs text-gray-400 mt-1">vulnerabilities</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatisticsPanel;
