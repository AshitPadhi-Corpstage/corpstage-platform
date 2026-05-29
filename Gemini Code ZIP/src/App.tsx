import React, { useState, useEffect } from "react";
import { Sidebar } from "./components/Sidebar";
import { OverviewDashboard } from "./components/OverviewDashboard";
import { SplitScreenAudit } from "./components/SplitScreenAudit";
import { BlueprintCenter } from "./components/BlueprintCenter";
import { AuditLogsView } from "./components/AuditLogsView";
import { CopilotSidebar } from "./components/CopilotSidebar";
import { 
  Sparkles, 
  Menu, 
  Search, 
  User, 
  Building2, 
  HelpCircle,
  FileText
} from "lucide-react";
import { 
  CorpStageTenant, 
  DocumentOnboarding, 
  EsgMetric, 
  EbitdaLink, 
  AuditLogEntry 
} from "./types";

export default function App() {
  // Navigation Tab State ("dashboard" | "audit" | "blueprint" | "log")
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [isCopilotOpen, setIsCopilotOpen] = useState<boolean>(true);

  // Core Corporate States
  const [tenant, setTenant] = useState<CorpStageTenant>({
    tenantId: "tenant-corpstage-steel-001",
    companyName: "CorpStage Steel Co.",
    sector: "Heavy Metal Extraction & Smelting",
    geography: "Western Europe / Rotterdam",
    reportingYear: 2026,
    ebitdaBaseUSD: 185400000,
    currency: "USD",
  });

  const [documents, setDocuments] = useState<DocumentOnboarding[]>([]);
  const [metrics, setMetrics] = useState<EsgMetric[]>([]);
  const [ebitdaLinks, setEbitdaLinks] = useState<EbitdaLink[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [selectedMetric, setSelectedMetric] = useState<EsgMetric | null>(null);

  // Sync state trackers
  const [isLoading, setIsLoading] = useState(true);
  const [searchText, setSearchText] = useState("");

  // Load All Corporate States from server endpoints
  const fetchTenantProfile = async () => {
    try {
      const res = await fetch("/api/tenant");
      if (res.ok) {
        const data = await res.json();
        setTenant(data);
      }
    } catch (err) {
      console.error("Failed fetching tenant context:", err);
    }
  };

  const fetchDocuments = async () => {
    try {
      const res = await fetch("/api/documents");
      if (res.ok) {
        const data = await res.json();
        setDocuments(data);
      }
    } catch (err) {
      console.error("Failed fetching onboarding queue:", err);
    }
  };

  const fetchMetrics = async () => {
    try {
      const res = await fetch("/api/metrics");
      if (res.ok) {
        const data = await res.json();
        setMetrics(data);
      }
    } catch (err) {
      console.error("Failed fetching canonical indicators:", err);
    }
  };

  const fetchEbitdaLinks = async () => {
    try {
      const res = await fetch("/api/ebitda/links");
      if (res.ok) {
        const data = await res.json();
        setEbitdaLinks(data);
      }
    } catch (err) {
      console.error("Failed fetching EBITDA multiplier details:", err);
    }
  };

  const fetchAuditLogs = async () => {
    try {
      const res = await fetch("/api/audit-logs");
      if (res.ok) {
        const data = await res.json();
        setAuditLogs(data);
      }
    } catch (err) {
      console.error("Failed fetching immutable audit logs trail:", err);
    }
  };

  const loadAllState = async () => {
    setIsLoading(true);
    await Promise.all([
      fetchTenantProfile(),
      fetchDocuments(),
      fetchMetrics(),
      fetchEbitdaLinks(),
      fetchAuditLogs()
    ]);
    setIsLoading(false);
  };

  useEffect(() => {
    loadAllState();
  }, []);

  // 1. Onboarding new Document Action
  const handleUploadDocument = async (name: string, framework: string, pages: number) => {
    try {
      const res = await fetch("/api/documents/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          sizeKb: Math.floor(Math.random() * 800) + 120,
          uploader: "ashit.corpstage@gmail.com",
          primaryFramework: framework,
          pages
        })
      });

      if (res.ok) {
        await fetchDocuments();
        await fetchAuditLogs();
      }
    } catch (err) {
      console.error("Failed to upload file:", err);
    }
  };

  // 2. Trigger Layout OCR Parser action on processing documents
  const handleReprocessDocument = async (id: string) => {
    try {
      const res = await fetch(`/api/documents/${id}/reprocess`, {
        method: "POST"
      });
      if (res.ok) {
        await loadAllState();
      }
    } catch (err) {
      console.error("OCR trigger pipeline failed:", err);
    }
  };

  // 3. Manual Calibration / HITL Verification Action
  const handleVerifyMetric = async (id: string, calibratedVal: number) => {
    try {
      const res = await fetch(`/api/metrics/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          extractedValue: calibratedVal,
          status: "verified",
          verifierUser: "ashit.corpstage@gmail.com"
        })
      });

      if (res.ok) {
        // Reload indicators, EBITDA savings, audit trails
        await loadAllState();
        
        // Reset local calibration selection view safely
        const updatedRes = await fetch("/api/metrics");
        if (updatedRes.ok) {
          const freshMetricsList = await updatedRes.json();
          const target = freshMetricsList.find((m: EsgMetric) => m.id === id);
          if (target) {
            setSelectedMetric(target);
          }
        }
      }
    } catch (err) {
      console.error("Failed verification override calibration:", err);
    }
  };

  // Inline filter for global search on metrics list
  const searchedMetrics = React.useMemo(() => {
    if (!searchText.trim()) return metrics;
    const lower = searchText.toLowerCase();
    return metrics.filter(m => 
      m.name.toLowerCase().includes(lower) || 
      m.code.toLowerCase().includes(lower) || 
      m.category.toLowerCase().includes(lower)
    );
  }, [metrics, searchText]);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100 font-sans" id="corpstage-applet">
      
      {/* LEFT PERSISTENT SIDEBAR MENU */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        tenant={tenant} 
      />

      {/* CORE CONTENT LAYOUT COLUMN */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* EXECUTIVE SECURE GLOBAL HEADER BAR */}
        <header className="bg-[#0B192C] text-slate-100 h-16 border-b border-[#1E3046] flex items-center justify-between px-6 z-10">
          <div className="flex items-center space-x-6">
            {/* Global Workspace indicator */}
            <div className="flex items-center space-x-2 text-xs font-semibold text-white">
              <Building2 className="w-4 h-4 text-teal-400" />
              <span className="uppercase tracking-wide font-mono">Workspace: Rotterdam Smelting HQ</span>
            </div>
            
            {/* Context Global Search */}
            <div className="relative hidden md:block">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
              <input 
                type="text" 
                placeholder="Search ESG ontology index..." 
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="bg-[#15304E]/60 text-xs text-white placeholder-slate-400 rounded-lg pl-9 pr-4 py-2 w-64 border border-[#1E3046] focus:outline-none focus:border-teal-400 font-medium"
                id="global-search-bar"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Copilot Sidebar Toggle CTA */}
            <button 
              onClick={() => setIsCopilotOpen(!isCopilotOpen)}
              className="flex items-center space-x-1.5 bg-[#1E3E62] hover:bg-blue-800 transition-colors text-xs font-semibold px-3 py-2 rounded-lg text-teal-300 border border-[#1E3046] cursor-pointer"
              id="toggle-copilot-button"
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-400" />
              <span>{isCopilotOpen ? "Dismiss AI Copilot" : "Active AI Copilot"}</span>
            </button>

            {/* Profile account tag */}
            <div className="flex items-center space-x-2.5 border-l border-[#1E3046] pl-4">
              <div className="bg-teal-500 text-slate-950 w-7 h-7 rounded-full flex items-center justify-center font-extrabold text-xs">
                A
              </div>
              <div className="hidden lg:block text-left text-[11px]">
                <div className="font-bold text-white leading-none">Ashit CorpStage</div>
                <div className="text-slate-400 mt-0.5 leading-none font-mono">Principal Auditor</div>
              </div>
            </div>
          </div>
        </header>

        {/* WORKSPACE PREVIEW ACCORDION TABS */}
        <main className="flex-1 flex overflow-hidden">
          {isLoading ? (
            <div className="flex-grow flex flex-col items-center justify-center bg-slate-50 text-slate-500">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1E3E62] mb-3"></div>
              <span className="text-xs font-semibold font-mono">Parsing isolated structural secure datasets...</span>
            </div>
          ) : (
            <React.Fragment>
              {activeTab === "dashboard" && (
                <OverviewDashboard 
                  metrics={searchedMetrics} 
                  ebitdaLinks={ebitdaLinks} 
                  tenant={tenant}
                  onSelectMetric={(m) => {
                    setSelectedMetric(m);
                    setSearchText("");
                    setActiveTab("audit");
                  }}
                />
              )}

              {activeTab === "audit" && (
                <SplitScreenAudit 
                  documents={documents}
                  metrics={metrics}
                  selectedMetric={selectedMetric}
                  setSelectedMetric={setSelectedMetric}
                  onUploadDocument={handleUploadDocument}
                  onReprocessDocument={handleReprocessDocument}
                  onVerifyMetric={handleVerifyMetric}
                />
              )}

              {activeTab === "blueprint" && (
                <BlueprintCenter />
              )}

              {activeTab === "log" && (
                <AuditLogsView 
                  logs={auditLogs} 
                  onRefresh={fetchAuditLogs} 
                />
              )}
            </React.Fragment>
          )}
        </main>
      </div>

      {/* AI COPILOT FLOATING RIGHT DRAWER */}
      <CopilotSidebar 
        isOpen={isCopilotOpen} 
        onClose={() => setIsCopilotOpen(false)}
        tenantName={tenant.companyName}
      />

    </div>
  );
}
