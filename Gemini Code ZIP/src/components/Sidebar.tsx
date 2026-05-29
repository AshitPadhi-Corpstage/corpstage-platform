import React from "react";
import { 
  Building2, 
  LayoutDashboard, 
  FileCheck2, 
  Bookmark, 
  TrendingUp, 
  ShieldCheck, 
  History, 
  BookOpen, 
  ExternalLink 
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  tenant: {
    companyName: string;
    sector: string;
    reportingYear: number;
  };
}

export function Sidebar({ activeTab, setActiveTab, tenant }: SidebarProps) {
  const menuItems = [
    { id: "dashboard", name: "Corporate Intelligence", icon: LayoutDashboard },
    { id: "audit", name: "Onboarding & Audit Verification", icon: FileCheck2 },
    { id: "blueprint", name: "Enterprise Blueprint Center", icon: BookOpen },
    { id: "log", name: "Compliance Log Audits", icon: ShieldCheck },
  ];

  return (
    <aside className="w-64 bg-[#0B192C] text-slate-100 flex flex-col border-r border-[#1E3046]" id="corpstage-sidebar">
      {/* Brand Header */}
      <div className="p-5 border-b border-[#1E3046] flex items-center space-x-3">
        <div className="bg-[#1E3E62] text-teal-400 p-2 rounded-md">
          <Building2 className="w-5 h-5" id="brand-icon" />
        </div>
        <div>
          <h1 className="text-md font-bold tracking-tight text-white leading-none">CORPSTAGE</h1>
          <span className="text-[10px] text-teal-400 font-mono tracking-widest uppercase mt-1 block">OPERATIONAL INTEL</span>
        </div>
      </div>

      {/* Tenant Context */}
      <div className="p-4 bg-[#15304E]/50 border-b border-[#1E3046] mx-3 my-4 rounded-lg">
        <div className="text-[10px] text-[#A6C0D9] font-mono uppercase tracking-wider">ACTIVE TENANT</div>
        <div className="font-semibold text-xs text-white truncate mt-0.5">{tenant.companyName}</div>
        <div className="text-[11px] text-[#869FB8] truncate mt-0.5">{tenant.sector}</div>
        <div className="flex items-center space-x-2 mt-2">
          <span className="inline-block w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
          <span className="text-[10px] font-mono text-teal-300">Reporting Term: {tenant.reportingYear}</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 space-y-1">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-md text-xs font-medium transition-all duration-150 ${
                isActive
                  ? "bg-[#1E3E62] text-teal-300 border-l-2 border-teal-400 pl-4.5"
                  : "text-slate-400 hover:text-white hover:bg-[#15304E]/40"
              }`}
              id={`nav-${item.id}`}
            >
              <IconComponent className={`w-4 h-4 ${isActive ? "text-teal-400" : "text-slate-400"}`} />
              <span className="truncate">{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* External Reference Link */}
      <div className="p-4 border-t border-[#1E3046] bg-[#091424] text-xs">
        <a 
          href="https://www.corpstage.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex items-center justify-between text-[#869FB8] hover:text-white transition-colors"
        >
          <span>Corpstage Core Web</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </aside>
  );
}
