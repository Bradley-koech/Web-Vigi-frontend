
import React, { useState } from "react";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Shield, Bug, Database, Code, Lock, Server, Settings, Home, PieChart } from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-security-background text-white">
        <DashboardSidebar />
        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-6">
            <div className="flex items-center mb-6">
              <SidebarTrigger className="mr-4 p-2 hover:bg-security-primary/20 rounded-md" />
              <h1 className="text-2xl font-bold">Web Vigilante</h1>
            </div>
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

const DashboardSidebar = () => {
  const menuItems = [
    { title: "Dashboard", icon: Home, url: "/" },
    { title: "Scan", icon: Shield, url: "#scan" },
    { title: "Results", icon: Bug, url: "#results" },
    { title: "Analytics", icon: PieChart, url: "#analytics" },
    { title: "Settings", icon: Settings, url: "#settings" },
  ];

  return (
    <Sidebar className="bg-[#151824] border-r border-gray-700/30">
      <SidebarContent>
        <div className="p-4">
          <div className="flex items-center space-x-2 mb-6">
            <Shield className="h-6 w-6 text-security-primary" />
            <span className="font-bold text-xl">WebVigil</span>
          </div>
        </div>
        <SidebarGroup>
          <SidebarGroupLabel className="text-gray-400">Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="flex items-center space-x-3 px-3 py-2 hover:bg-security-primary/20 rounded-md">
                    <a href={item.url}>
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};

export default DashboardLayout;
